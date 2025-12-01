# AI Stock Vision Backend

Complete backend API for analyzing candlestick charts from images.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 2. Install Sharp (Image Processing)

**Option A: Using npm (Recommended)**
```bash
npm install sharp --ignore-scripts=false
```

**Option B: Using pnpm**
```bash
pnpm approve-builds sharp tesseract.js
pnpm rebuild sharp
```

**Option C: Use PowerShell Script**
```powershell
.\install-sharp.ps1
```

**Note**: If sharp installation fails, the app will still work using fallback mode (mock data).

### 3. Start Server

```bash
node server.js
```

Server will run on `http://localhost:5001`

## 📋 API Endpoints

### POST `/api/analyze`
Analyze a candlestick chart image.

**Request:**
```json
{
  "image": "data:image/png;base64,...",
  "ticker": "BTC/USD",
  "timeframe": "1D"
}
```

**Response:**
```json
{
  "success": true,
  "trend": "Uptrend",
  "pattern": "Bullish Engulfing",
  "supportResistance": "Support at 50000.00 (1.5% away)",
  "signal": "BUY",
  "suggestedTimeframe": "15-30 min",
  "confidence": 85,
  "analysis": { ... }
}
```

### GET `/api/health`
Health check endpoint.

### GET `/api/history`
Get analysis history (placeholder).

### POST `/api/history`
Save analysis to history (placeholder).

## 🏗️ Architecture

### Services

1. **imageProcessor.js** - Image processing and candlestick extraction
   - Sharp for image manipulation
   - Tesseract OCR for price extraction
   - Pixel analysis for candle detection
   - Fallback mode when sharp unavailable

2. **trendDetector.js** - Trend analysis
   - EMA(9, 21, 50) calculations
   - Slope via linear regression
   - HH/HL/LH/LL pattern detection

3. **candlePattern.js** - Pattern detection
   - 10 candlestick patterns (bullish & bearish)
   - Pattern scoring and sorting

4. **supportResistance.js** - S/R level detection
   - Swing point detection
   - Clustering algorithm
   - Touch counting

5. **decisionEngine.js** - Trading decision generation
   - Weighted combination of factors
   - Rule-based logic
   - Confidence calculation

## 🔧 Configuration

Create a `.env` file:

```env
PORT=5001
NODE_ENV=development
```

## 🐛 Troubleshooting

### Sharp Installation Issues

If you see `sharp is not a function` or missing native binaries:

1. **Try npm instead of pnpm:**
   ```bash
   npm install sharp --ignore-scripts=false
   ```

2. **Or use the PowerShell script:**
   ```powershell
   .\install-sharp.ps1
   ```

3. **The app will work without sharp** - it uses fallback mode with mock data

### Port Already in Use

Change port in `.env` or `server.js`:
```javascript
const PORT = process.env.PORT || 5002
```

## 📊 Features

✅ Image processing with sharp
✅ OCR price extraction with Tesseract
✅ Candlestick pattern detection (10 patterns)
✅ Trend analysis (EMA, slope, HH/HL)
✅ Support/Resistance detection
✅ Trading decision engine
✅ Fallback mode (works without sharp)
✅ Comprehensive error handling
✅ Detailed logging

## 🧪 Testing

Test the health endpoint:
```bash
curl http://localhost:5001/api/health
```

Test analysis endpoint:
```bash
curl -X POST http://localhost:5001/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"image": "data:image/png;base64,..."}'
```

## 📝 Notes

- The app works in **fallback mode** if sharp isn't installed (uses mock candle data)
- For real image analysis, sharp must be properly installed
- OCR may fail on some images - app continues with normalized prices
- Pattern detection requires clear, visible candles in the image

## 🚀 Production

For production deployment:

1. Set `NODE_ENV=production`
2. Use a process manager (PM2, etc.)
3. Add rate limiting
4. Add caching for identical images
5. Set up worker queues for heavy processing
