OVERVIEW (what we will build)

1. Improve image processing to reliably extract candle OHLC from screenshots (sharp + optional OpenCV).


2. Add OCR price-axis extraction (Tesseract) and a calibration fallback.


3. Implement deterministic TA modules: EMA, slope, fractals, pivot clustering.


4. Implement advanced candlestick pattern detector (many patterns).


5. Implement robust support/resistance via clustering & zone detection.


6. Build a decision engine combining everything into a BUY/SELL/WATCH signal + confidence and timeframe.


7. Add tests, sample dataset, logging, and evaluation metrics.


8. Tune thresholds and add a simple calibration UI (optional but recommended).


9. Deploy & test on device; then build APK.




---

PREP: confirm project state & install deps

Open terminal in your backend folder.

1. Replace backend package.json (if not already) to include needed libs:



{
  "name":"ai-stock-vision-backend",
  "version":"1.0.0",
  "type":"module",
  "main":"server.js",
  "scripts": { "dev":"node --watch server.js", "start":"node server.js" },
  "dependencies": {
    "express":"^4.18.2",
    "cors":"^2.8.5",
    "dotenv":"^16.3.2",
    "sharp":"^0.32.0",
    "tesseract.js":"^4.0.2",
    "numeric":"^1.2.6",
    "morgan":"^1.10.0"
  }
}

2. Install:



npm install

Notes:

If sharp fails, follow OS-specific install notes (libvips). On Windows use windows-build-tools if needed.



---

STEP 1 — Make a reproducible skeleton and enable logging

Files to check/create:

server.js

import express from "express";
import cors from "cors";
import morgan from "morgan";
import analysisRoutes from "./routes/analysis.route.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(morgan("dev"));
app.use("/api", analysisRoutes);

app.get("/", (req,res)=> res.json({status:"ok"}));
const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));

routes/analysis.route.js

import express from "express";
import * as controller from "../controllers/analysis.controller.js";
const router = express.Router();
router.post("/analyze", controller.analyzeStock);
router.get("/health", (req,res)=>res.json({ok:true}));
export default router;

Start server:

npm run dev

Check: http://localhost:5000/api/health returns {ok:true}.


---

STEP 2 — Image processing: robust services/imageProcessor.js

Create/replace /services/imageProcessor.js. Goals:

Accept base64 (data URI or raw) and return array of candles: {open,high,low,close,color,x} with real prices if OCR available or normalized [0..1].

Provide priceScale when OCR works: {topPrice,bottomPrice,topY,bottomY}.


Key points (copy/paste ready skeleton — you already had one; replace with improved trusted version):

Use sharp to resize (e.g. width 1200) for accuracy.

Crop chart area heuristically (skip header/footer). Provide function calibrate(imageBuf) to optionally accept two chosen pixels / price mapping from user later.

Use vertical-column scanning + color detection to extract candles; refine by merging adjacent columns, detect wick extents.

Use tesseract.js on left and right margins for price numbers; parse floats.


Return object:

{
  candles: [{open,high,low,close,color,x}], // price numbers or normalized if OCR failed
  width,height,
  priceScale: { topPrice, bottomPrice } || null,
  raw: { ... } // debugging info: pixel positions, sample image for dev
}

Test: put test-image.png in project root and run:

node scripts/test_process_image.js test-image.png
# should print JSON with candles (at least 10) and priceScale if OCR worked


---

STEP 3 — Trend detection: /services/trendDetector.js

Create a robust module that computes:

EMA(9,21,50), slope via linear regression, HH/HL/LH/LL checks, strength metric (0..1).


Export:

export function detectTrend(candles) {
  // returns { trend: "uptrend"|"downtrend"|"sideways", strength:0..1, ema: {9,21,50}, slope }
}

Test: run with sample candles and assert:

uptrend when closes ascending

downtrend when descending



---

STEP 4 — Candle patterns /services/candlePattern.js

Implement deterministic checks for:

Engulfing (bull, bear)

Hammer / Hanging Man

Doji

Morning/Evening Star

Tweezer Top/Bottom

Inside/Outside Bar

Pin bar, Marubozu, Harami, Three White Soldiers, Three Black Crows


Each pattern returns { name, type: 'bullish'|'bearish'|'neutral', index, score }.

Testing: create unit test patterns (small arrays) and confirm detection.


---

STEP 5 — Support/Resistance /services/supportResistance.js

Advanced approach:

1. Produce array of candidate levels: use highs/lows/closes, round to ticks, cluster using DBSCAN-like simple binning.


2. Compute touch count per level.


3. Convert to zones: [level - tolerance, level + tolerance] where tolerance = ATR * 0.5 or %.


4. Return nearest support & resistance relative to last price and supportNearby/resistanceNearby booleans and distancePct.



Return:

{ levels: [..], supportValue, resistanceValue, supportNearby, resistanceNearby, distanceToSupportPct, distanceToResistancePct }

Test: run on sample arrays with known S/R.


---

STEP 6 — Decision engine /services/decisionEngine.js

Combine:

trend score (weighted)

pattern score (weighted by recency)

sr score (proximity)

volatility (ATR)

timeframe mapping: map trend strength + pattern to timeframe suggestion (e.g., strong uptrend => 1H/4H; small candles => 5m)


Return final:

{ signal: "BUY"|"SELL"|"WAIT"|"BREAKOUT", confidence: 0..100, timeframe: "15m", reasoning: [..], entryPrice, stopLoss, targetPrice }

Make weights configurable via a config file so you can tune later.


---

STEP 7 — Integrate in controller

Replace /controllers/analysis.controller.js analyzeStock to call pipeline:

import { processChartImage } from "../services/imageProcessor.js"
import { detectCandlePatterns } from "../services/candlePattern.js"
import { detectTrend } from "../services/trendDetector.js"
import { findLevels } from "../services/supportResistance.js"
import { generateDecision } from "../services/decisionEngine.js"

export const analyzeStock = async (req,res)=>{
  const { image, ticker='UNKNOWN', timeframe='auto' } = req.body;
  const processed = await processChartImage(image);
  const patterns = detectCandlePatterns(processed.candles);
  const trendResult = detectTrend(processed.candles);
  const srResult = findLevels(processed.candles);
  const decision = generateDecision({patterns, trendResult, srResult, candles: processed.candles});
  return res.json({ success:true, ticker, timeframe, processed, patterns, trendResult, srResult, decision });
}

Test with curl (use a small screenshot base64):

curl -X POST http://localhost:5000/api/analyze \
 -H "Content-Type: application/json" \
 -d '{"image":"data:image/png;base64,...."}'

Expect JSON with fields above.


---

STEP 8 — Dataset & evaluation (very important)

Create a samples/ folder with 30–100 labeled screenshots across providers and timeframes. For each screenshot store a JSON "gold" file with expected:

trend, major pattern, S/R levels, desired signal.


Add a simple evaluation script scripts/evaluate.js:

Runs pipeline against each sample

Compares returned fields to gold labels

Outputs accuracy metrics per component (trend accuracy, pattern F1, S/R recall, signal accuracy) This tells you where to tune.



---

STEP 9 — Calibration UI (recommended)

Add a small dev-only React page /dev/calibrate on frontend where user:

uploads screenshot

shows detected pixel→price mapping overlay

allows marking two points on Y-axis and entering their prices (manual calibration)

stores calibration settings per provider (tradeoff: easy improvement for mixed charts)


This improves pixel→price conversion dramatically.


---

STEP 10 — Performance & production considerations

Offload heavy processChartImage to a worker (BullMQ + Redis) for production.

Add caching for identical images (hash of base64).

Add rate limiting and subscription checks.

For mobile testing, backend can be local (http://<your-machine-ip>:5000); ensure CORS allows it.