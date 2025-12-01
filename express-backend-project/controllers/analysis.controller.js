// Using backend services - full implementation with image processing, pattern detection, trend analysis, S/R, and decision engine
import * as imageProcessor from "../services/imageProcessor.js"
import * as candlePattern from "../services/candlePattern.js"
import * as trendDetector from "../services/trendDetector.js"
import * as supportResistance from "../services/supportResistance.js"
import * as decisionEngine from "../services/decisionEngine.js"

export const analyzeStock = async (req, res) => {
  try {
    console.log("📊 Analysis request received")
    const { image, ticker, timeframe } = req.body

    if (!image) {
      console.error("❌ No image provided")
      return res.status(400).json({ error: "Image data is required" })
    }

    console.log("🖼️ Processing image and extracting candlestick data...")
    // Process the image and extract candles
    const processed = await imageProcessor.processChartImage(image)
    console.log("✅ Image processed:", { candles: processed.candles.length, hasPriceScale: !!processed.priceScale })

    console.log("🔍 Detecting candlestick patterns...")
    // Detect patterns from extracted candles
    const patterns = candlePattern.detectCandlePatterns(processed.candles) || []
    console.log("📈 Patterns detected:", patterns.length, patterns[0]?.name || "none")

    console.log("📊 Analyzing trends...")
    // Analyze trends from candles
    const trendResult = trendDetector.detectTrend(processed.candles)
    console.log("✅ Trends analyzed:", { trend: trendResult.trend, strength: trendResult.strength })

    console.log("🎯 Finding support/resistance levels...")
    // Find support and resistance from candles
    const srResult = supportResistance.findLevels(processed.candles)
    console.log("✅ Levels found:", { 
      supportNearby: srResult.supportNearby, 
      resistanceNearby: srResult.resistanceNearby 
    })

    console.log("🤖 Generating trading decision...")
    // Generate trading decision combining all factors
    const decision = decisionEngine.generateDecision({
      patterns,
      trendResult,
      srResult,
      candles: processed.candles,
    })
    console.log("✅ Decision generated:", { signal: decision.signal, confidence: decision.confidence })

    // Transform to frontend-expected format
    const topPattern = patterns && patterns.length > 0 ? patterns[0] : { name: "No Pattern Detected", type: "neutral" }
    const trendDirection = trendResult.trend === "uptrend" ? "up" : trendResult.trend === "downtrend" ? "down" : "neutral"
    
    // Map decision signal
    const signal = decision.signal === "BUY" ? "BUY" : decision.signal === "SELL" ? "SELL" : "WAIT"

    // Format support/resistance info
    let supportResistanceText = "No key levels detected"
    if (srResult.supportNearby) {
      supportResistanceText = `Support at ${srResult.supportValue.toFixed(2)} (${srResult.distanceToSupportPct?.toFixed(2) || 0}% away)`
    } else if (srResult.resistanceNearby) {
      supportResistanceText = `Resistance at ${srResult.resistanceValue.toFixed(2)} (${srResult.distanceToResistancePct?.toFixed(2) || 0}% away)`
    }

    const response = {
      success: true,
      trend: trendDirection === "up" ? "Uptrend" : trendDirection === "down" ? "Downtrend" : "Neutral",
      pattern: topPattern.name || "No Pattern Detected",
      supportResistance: supportResistanceText,
      signal: signal,
      suggestedTimeframe: decision.timeframe || timeframe || "1D",
      confidence: Math.round(decision.confidence || 50),
      // Include full analysis for future use
      analysis: {
        ticker,
        timeframe,
        patterns,
        trend: trendResult,
        supportResistance: srResult,
        decision,
        candles: processed.candles,
      },
      timestamp: new Date().toISOString(),
    }

    console.log("✅ Analysis complete, sending response")
    res.json(response)
  } catch (error) {
    console.error("❌ Analysis error:", error)
    console.error("Error stack:", error.stack)
    res.status(500).json({
      error: "Analysis failed",
      message: error.message,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
    })
  }
}

export const getHistory = (req, res) => {
  try {
    // TODO: Implement database query to fetch analysis history
    res.json({
      success: true,
      history: [],
      message: "History retrieval - implementation pending",
    })
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch history",
      message: error.message,
    })
  }
}

export const saveHistory = (req, res) => {
  try {
    const { analysis } = req.body

    if (!analysis) {
      return res.status(400).json({ error: "Analysis data is required" })
    }

    // TODO: Implement database save
    res.json({
      success: true,
      message: "Analysis saved to history",
      id: Date.now().toString(),
    })
  } catch (error) {
    res.status(500).json({
      error: "Failed to save history",
      message: error.message,
    })
  }
}

export const getPricing = (req, res) => {
  try {
    res.json({
      success: true,
      plans: [
        {
          name: "Free",
          price: 0,
          features: ["5 analyses per day", "Basic patterns", "Email support"],
        },
        {
          name: "Pro",
          price: 29,
          features: ["Unlimited analyses", "Advanced patterns", "Priority support", "API access"],
        },
        {
          name: "Enterprise",
          price: 99,
          features: ["Everything in Pro", "Custom integrations", "Dedicated support", "SLA guarantee"],
        },
      ],
    })
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch pricing",
      message: error.message,
    })
  }
}

export const getContact = (req, res) => {
  try {
    res.json({
      success: true,
      contact: {
        email: "support@aistockvision.com",
        support: "Available Monday-Friday, 9am-5pm EST",
      },
    })
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch contact info",
      message: error.message,
    })
  }
}
