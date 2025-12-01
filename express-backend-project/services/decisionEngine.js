/**
 * Trading Decision Engine
 * Combines pattern, trend, S/R, and volatility to generate trading signals
 */

/**
 * Calculate wick accuracy score
 */
function calculateWickAccuracy(candles) {
  if (!candles || candles.length === 0) return 0.5

  const recentCandles = candles.slice(-5)
  let wickScore = 0

  recentCandles.forEach((candle) => {
    const totalRange = candle.high - candle.low
    if (totalRange > 0) {
      const upperWick = candle.high - Math.max(candle.open, candle.close)
      const lowerWick = Math.min(candle.open, candle.close) - candle.low
      if (upperWick > totalRange * 0.1 || lowerWick > totalRange * 0.1) {
        wickScore += 0.2
      }
    }
  })

  return Math.min(1, wickScore)
}

/**
 * Determine timeframe based on pattern and trend strength
 */
function determineTimeframe(patternScore, trendStrength) {
  const combinedStrength = (patternScore + trendStrength) / 2

  if (combinedStrength > 0.75) {
    return "5-10 min"
  } else if (combinedStrength > 0.55) {
    return "15-30 min"
  } else {
    return "1-2 hours"
  }
}

/**
 * Calculate overall confidence
 */
function calculateConfidence(patternScore, trendScore, wickAccuracy) {
  const confidence = patternScore * 0.55 + trendScore * 0.35 + wickAccuracy * 0.1
  return Math.round(Math.min(100, Math.max(0, confidence * 100)))
}

/**
 * Generate BUY signal
 */
function generateBuySignal(pattern, trend, sr, candles) {
  const wickAccuracy = calculateWickAccuracy(candles)
  const timeframe = determineTimeframe(pattern.score, trend.strength)
  const confidence = calculateConfidence(pattern.score, trend.score || trend.strength, wickAccuracy)

  const reasoning = [
    `${pattern.name} pattern detected (${pattern.type})`,
    `Market in ${trend.trend} with ${(trend.strength * 100).toFixed(0)}% strength`,
    sr.supportNearby ? `Near support level at ${sr.supportValue.toFixed(2)}` : "Strong support below",
    `${timeframe} timeframe recommended`,
  ]

  return {
    signal: "BUY",
    timeframe,
    confidence,
    reasoning,
  }
}

/**
 * Generate SELL signal
 */
function generateSellSignal(pattern, trend, sr, candles) {
  const wickAccuracy = calculateWickAccuracy(candles)
  const timeframe = determineTimeframe(pattern.score, trend.strength)
  const confidence = calculateConfidence(pattern.score, trend.score || trend.strength, wickAccuracy)

  const reasoning = [
    `${pattern.name} pattern detected (${pattern.type})`,
    `Market in ${trend.trend} with ${(trend.strength * 100).toFixed(0)}% strength`,
    sr.resistanceNearby ? `Near resistance level at ${sr.resistanceValue.toFixed(2)}` : "Strong resistance above",
    `${timeframe} timeframe recommended`,
  ]

  return {
    signal: "SELL",
    timeframe,
    confidence,
    reasoning,
  }
}

/**
 * Generate WAIT signal
 */
function generateWaitSignal(pattern, trend, candles) {
  const wickAccuracy = calculateWickAccuracy(candles)
  const trendScore = trend.score || trend.strength || 0.5
  const confidence = Math.round((trendScore * 0.7 + wickAccuracy * 0.3) * 100)

  const reasoning = [
    pattern ? `${pattern.name} detected but insufficient confirmation` : "No clear pattern detected",
    `Market in ${trend.trend} - waiting for clearer signal`,
    "Recommended: Wait for breakout or pattern confirmation",
  ]

  return {
    signal: "WAIT",
    timeframe: "15-30 min",
    confidence,
    reasoning,
  }
}

/**
 * Generate BREAKOUT signal
 */
function generateBreakoutSignal(sr, trend, candles) {
  const wickAccuracy = calculateWickAccuracy(candles)
  const trendScore = trend.score || trend.strength || 0.5
  const confidence = Math.round((trendScore * 0.6 + 0.4) * 100)

  const reasoning = [
    `Breakout above resistance at ${sr.resistanceValue.toFixed(2)}`,
    `Strong upward momentum detected`,
    `Distance to resistance: ${sr.distanceToResistancePct?.toFixed(2) || 0}%`,
    "Recommended: Enter on breakout confirmation",
  ]

  return {
    signal: "BREAKOUT",
    timeframe: "5-10 min",
    confidence,
    reasoning,
  }
}

/**
 * Generate BREAKDOWN signal
 */
function generateBreakdownSignal(sr, trend, candles) {
  const wickAccuracy = calculateWickAccuracy(candles)
  const trendScore = trend.score || trend.strength || 0.5
  const confidence = Math.round((trendScore * 0.6 + 0.4) * 100)

  const reasoning = [
    `Breakdown below support at ${sr.supportValue.toFixed(2)}`,
    `Strong downward momentum detected`,
    `Distance to support: ${sr.distanceToSupportPct?.toFixed(2) || 0}%`,
    "Recommended: Exit or short on breakdown confirmation",
  ]

  return {
    signal: "BREAKDOWN",
    timeframe: "5-10 min",
    confidence,
    reasoning,
  }
}

/**
 * Main function: Generate trading decision
 * @param {Object} params - { patterns, trendResult, srResult, candles }
 * @returns {Object} Decision result with signal, confidence, timeframe, reasoning
 */
export function generateDecision({ patterns, trendResult, srResult, candles }) {
  const topPattern = patterns && patterns.length > 0 ? patterns[0] : null
  const currentPrice = candles && candles.length > 0 ? candles[candles.length - 1].close : 0

  // Rule 1: Bullish pattern + uptrend + near support → BUY
  if (topPattern && topPattern.type === "bullish" && trendResult.trend === "uptrend" && srResult.supportNearby) {
    return generateBuySignal(topPattern, trendResult, srResult, candles)
  }

  // Rule 2: Bearish pattern + downtrend + near resistance → SELL
  if (topPattern && topPattern.type === "bearish" && trendResult.trend === "downtrend" && srResult.resistanceNearby) {
    return generateSellSignal(topPattern, trendResult, srResult, candles)
  }

  // Rule 3: Breakout above resistance
  if (currentPrice > srResult.resistanceValue && srResult.distanceToResistancePct < 1) {
    return generateBreakoutSignal(srResult, trendResult, candles)
  }

  // Rule 4: Breakdown below support
  if (currentPrice < srResult.supportValue && srResult.distanceToSupportPct < 1) {
    return generateBreakdownSignal(srResult, trendResult, candles)
  }

  // Rule 5: Strong bullish pattern in any trend → BUY
  if (topPattern && topPattern.type === "bullish" && topPattern.score > 0.8) {
    return generateBuySignal(topPattern, trendResult, srResult, candles)
  }

  // Rule 6: Strong bearish pattern in any trend → SELL
  if (topPattern && topPattern.type === "bearish" && topPattern.score > 0.8) {
    return generateSellSignal(topPattern, trendResult, srResult, candles)
  }

  // Rule 7: Doji + sideways → WAIT
  if (topPattern && topPattern.type === "neutral" && trendResult.trend === "sideways") {
    return generateWaitSignal(topPattern, trendResult, candles)
  }

  // Default: WAIT for clearer signal
  return generateWaitSignal(topPattern, trendResult, candles)
}

// Legacy function for backward compatibility
export const generateDecisionLegacy = ({ patterns, trends, levels, ticker, timeframe }) => {
  // Transform old format to new format
  const trendResult = {
    trend: trends?.overall?.direction === "up" ? "uptrend" : trends?.overall?.direction === "down" ? "downtrend" : "sideways",
    strength: (trends?.overall?.confidence || 50) / 100,
    score: (trends?.overall?.confidence || 50) / 100,
  }

  const srResult = {
    supportNearby: levels?.support?.length > 0,
    resistanceNearby: levels?.resistance?.length > 0,
    supportValue: levels?.support?.[0]?.price || 0,
    resistanceValue: levels?.resistance?.[0]?.price || 0,
    distanceToSupportPct: 5,
    distanceToResistancePct: 5,
  }

  const candles = levels?.candleData || []

  const decision = generateDecision({ patterns: patterns || [], trendResult, srResult, candles })

  return {
    action: decision.signal === "BUY" ? "BUY" : decision.signal === "SELL" ? "SELL" : "HOLD",
    confidence: decision.confidence,
    recommendation: decision.reasoning.join("; "),
    timeframe: decision.timeframe,
  }
}
