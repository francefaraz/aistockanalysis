// Advanced Trading Decision Engine
// Combines pattern, trend, S/R, and wick analysis to generate trading signals

import type { PatternResult } from "./candlePattern"
import type { TrendResult } from "./trendDetector"
import type { SupportResistanceResult } from "./supportResistance"
import type { CandleData } from "./imageProcessor"

export interface DecisionResult {
  signal: "BUY" | "SELL" | "WAIT" | "BREAKOUT" | "BREAKDOWN"
  timeframe: string
  confidence: number
  reasoning: string[]
}

/**
 * Calculate wick accuracy score
 */
function calculateWickAccuracy(candles: CandleData[]): number {
  // Higher score for candles with clear wicks
  const recentCandles = candles.slice(-5)
  let wickScore = 0

  recentCandles.forEach((candle) => {
    if (candle.wickTop > 10 || candle.wickBottom > 10) {
      wickScore += 0.2
    }
  })

  return Math.min(1, wickScore)
}

/**
 * Determine timeframe based on pattern and trend strength
 */
function determineTimeframe(patternScore: number, trendStrength: number): string {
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
function calculateConfidence(patternScore: number, trendScore: number, wickAccuracy: number): number {
  const confidence = patternScore * 0.55 + trendScore * 0.35 + wickAccuracy * 0.1
  return Math.round(confidence * 100)
}

/**
 * Generate BUY signal
 */
function generateBuySignal(
  pattern: PatternResult,
  trend: TrendResult,
  sr: SupportResistanceResult,
  candles: CandleData[],
): DecisionResult {
  const wickAccuracy = calculateWickAccuracy(candles)
  const timeframe = determineTimeframe(pattern.score, trend.strength)
  const confidence = calculateConfidence(pattern.score, trend.score, wickAccuracy)

  const reasoning = [
    `${pattern.name} pattern detected (${pattern.type})`,
    `Market in ${trend.trend} with ${(trend.strength * 100).toFixed(0)}% strength`,
    sr.supportNearby ? `Near support level at ${sr.supportValue}` : "Strong support below",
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
function generateSellSignal(
  pattern: PatternResult,
  trend: TrendResult,
  sr: SupportResistanceResult,
  candles: CandleData[],
): DecisionResult {
  const wickAccuracy = calculateWickAccuracy(candles)
  const timeframe = determineTimeframe(pattern.score, trend.strength)
  const confidence = calculateConfidence(pattern.score, trend.score, wickAccuracy)

  const reasoning = [
    `${pattern.name} pattern detected (${pattern.type})`,
    `Market in ${trend.trend} with ${(trend.strength * 100).toFixed(0)}% strength`,
    sr.resistanceNearby ? `Near resistance level at ${sr.resistanceValue}` : "Strong resistance above",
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
function generateWaitSignal(pattern: PatternResult | null, trend: TrendResult, candles: CandleData[]): DecisionResult {
  const wickAccuracy = calculateWickAccuracy(candles)
  const confidence = Math.round((trend.score * 0.7 + wickAccuracy * 0.3) * 100)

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
function generateBreakoutSignal(
  sr: SupportResistanceResult,
  trend: TrendResult,
  candles: CandleData[],
): DecisionResult {
  const wickAccuracy = calculateWickAccuracy(candles)
  const confidence = Math.round((trend.score * 0.6 + 0.4) * 100)

  const reasoning = [
    `Breakout above resistance at ${sr.resistanceValue}`,
    `Strong upward momentum detected`,
    `Distance to resistance: ${sr.distanceToResistance}%`,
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
function generateBreakdownSignal(
  sr: SupportResistanceResult,
  trend: TrendResult,
  candles: CandleData[],
): DecisionResult {
  const wickAccuracy = calculateWickAccuracy(candles)
  const confidence = Math.round((trend.score * 0.6 + 0.4) * 100)

  const reasoning = [
    `Breakdown below support at ${sr.supportValue}`,
    `Strong downward momentum detected`,
    `Distance to support: ${sr.distanceToSupport}%`,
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
 */
export function generateDecision(
  patterns: PatternResult[],
  trend: TrendResult,
  sr: SupportResistanceResult,
  candles: CandleData[],
): DecisionResult {
  const topPattern = patterns[0] || null
  const currentPrice = candles[candles.length - 1].close

  // Rule 1: Bullish pattern + uptrend + near support → BUY
  if (topPattern && topPattern.type === "bullish" && trend.trend === "uptrend" && sr.supportNearby) {
    return generateBuySignal(topPattern, trend, sr, candles)
  }

  // Rule 2: Bearish pattern + downtrend + near resistance → SELL
  if (topPattern && topPattern.type === "bearish" && trend.trend === "downtrend" && sr.resistanceNearby) {
    return generateSellSignal(topPattern, trend, sr, candles)
  }

  // Rule 3: Breakout above resistance
  if (currentPrice > sr.resistanceValue && sr.distanceToResistance < 1) {
    return generateBreakoutSignal(sr, trend, candles)
  }

  // Rule 4: Breakdown below support
  if (currentPrice < sr.supportValue && sr.distanceToSupport < 1) {
    return generateBreakdownSignal(sr, trend, candles)
  }

  // Rule 5: Strong bullish pattern in any trend → BUY
  if (topPattern && topPattern.type === "bullish" && topPattern.score > 0.8) {
    return generateBuySignal(topPattern, trend, sr, candles)
  }

  // Rule 6: Strong bearish pattern in any trend → SELL
  if (topPattern && topPattern.type === "bearish" && topPattern.score > 0.8) {
    return generateSellSignal(topPattern, trend, sr, candles)
  }

  // Rule 7: Doji + sideways → WAIT
  if (topPattern && topPattern.type === "neutral" && trend.trend === "sideways") {
    return generateWaitSignal(topPattern, trend, candles)
  }

  // Default: WAIT for clearer signal
  return generateWaitSignal(topPattern, trend, candles)
}
