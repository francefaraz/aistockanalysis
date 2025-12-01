// Using backend services (currently stubs - need to implement actual analysis)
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

    console.log("🖼️ Processing image...")
    // Process the image (currently returns stub data - needs real image analysis)
    const processedImage = await imageProcessor.processImage(image)
    console.log("✅ Image processed:", { processed: processedImage.processed })

    console.log("🔍 Detecting patterns...")
    // Detect patterns (currently returns empty array - needs real pattern detection)
    const patterns = candlePattern.detectPatterns(processedImage) || []
    console.log("📈 Patterns detected:", patterns.length)

    console.log("📊 Analyzing trends...")
    // Analyze trends (currently returns default neutral trend)
    const trends = trendDetector.analyzeTrends(processedImage) || {}
    console.log("✅ Trends analyzed:", { overall: trends.overall })

    console.log("🎯 Finding support/resistance...")
    // Find support and resistance (currently returns empty arrays)
    const levels = supportResistance.findLevels(processedImage) || {}
    console.log("✅ Levels found:", { 
      support: levels.support?.length || 0, 
      resistance: levels.resistance?.length || 0 
    })

    console.log("🤖 Generating decision...")
    // Generate trading decision
    const decision = decisionEngine.generateDecision({
      patterns,
      trends,
      levels,
      ticker,
      timeframe,
    })
    console.log("✅ Decision generated:", { action: decision.action, confidence: decision.confidence })

    // Transform to frontend-expected format
    const topPattern = patterns && patterns.length > 0 ? patterns[0] : { name: "No Pattern Detected", type: "neutral" }
    const trendDirection = trends?.overall?.direction || "neutral"
    
    // Map decision action to signal (HOLD -> WAIT)
    let signal = "WAIT"
    if (decision.action === "BUY") {
      signal = "BUY"
    } else if (decision.action === "SELL") {
      signal = "SELL"
    }

    // Format support/resistance info
    const keyLevels = levels?.keyLevels || []
    const supportLevels = levels?.support || []
    const resistanceLevels = levels?.resistance || []
    
    let supportResistanceText = "No key levels detected"
    if (keyLevels.length > 0) {
      const topLevel = keyLevels[0]
      supportResistanceText = `${topLevel.type === "support" ? "Support" : "Resistance"} at ${topLevel.price || "N/A"}`
    } else if (supportLevels.length > 0) {
      supportResistanceText = `Support at ${supportLevels[0].price || "N/A"}`
    } else if (resistanceLevels.length > 0) {
      supportResistanceText = `Resistance at ${resistanceLevels[0].price || "N/A"}`
    }

    const response = {
      success: true,
      trend: trendDirection === "up" ? "Uptrend" : trendDirection === "down" ? "Downtrend" : "Neutral",
      pattern: topPattern.name || "No Pattern Detected",
      supportResistance: supportResistanceText,
      signal: signal,
      suggestedTimeframe: decision.recommendation ? decision.timeframe || timeframe || "1D" : timeframe || "1D",
      confidence: Math.round(decision.confidence || 50),
      // Include full analysis for future use
      analysis: {
        ticker,
        timeframe,
        patterns,
        trends,
        levels,
        decision: {
          action: decision.action,
          confidence: decision.confidence,
          recommendation: decision.recommendation,
        },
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
