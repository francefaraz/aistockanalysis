// Analysis Controller
// Orchestrates the complete chart analysis pipeline

import { processChartImage, type ProcessedImageData } from "./imageProcessor"
import { detectCandlePatterns, type PatternResult } from "./candlePattern"
import { detectTrend, type TrendResult } from "./trendDetector"
import { detectSupportResistance, type SupportResistanceResult } from "./supportResistance"
import { generateDecision, type DecisionResult } from "./decisionEngine"

export interface AnalysisResponse {
  trend: string
  trendStrength: number
  pattern: string
  patternType: string
  supportNearby: boolean
  resistanceNearby: boolean
  supportValue: number
  resistanceValue: number
  signal: string
  timeframe: string
  confidence: number
  reasoning: string[]
  candles: any[]
  timestamp: string
}

/**
 * Main analysis pipeline
 */
export async function analyzeChartImage(imageBase64: string): Promise<AnalysisResponse> {
  try {
    // Step 1: Process image and extract candle data
    console.log("[v0] Step 1: Processing chart image...")
    const imageData: ProcessedImageData = processChartImage(imageBase64)

    // Step 2: Detect candlestick patterns
    console.log("[v0] Step 2: Detecting candlestick patterns...")
    const patterns: PatternResult[] = detectCandlePatterns(imageData.candles)

    // Step 3: Detect trend
    console.log("[v0] Step 3: Analyzing trend...")
    const trendResult: TrendResult = detectTrend(imageData.candles, imageData.trendSlope)

    // Step 4: Detect support and resistance
    console.log("[v0] Step 4: Finding support/resistance levels...")
    const srResult: SupportResistanceResult = detectSupportResistance(imageData.candles)

    // Step 5: Generate trading decision
    console.log("[v0] Step 5: Generating trading decision...")
    const decision: DecisionResult = generateDecision(patterns, trendResult, srResult, imageData.candles)

    // Build final response
    const topPattern = patterns[0] || { name: "No Pattern", type: "neutral", score: 0 }

    const response: AnalysisResponse = {
      trend: trendResult.trend,
      trendStrength: Math.round(trendResult.strength * 100),
      pattern: topPattern.name,
      patternType: topPattern.type,
      supportNearby: srResult.supportNearby,
      resistanceNearby: srResult.resistanceNearby,
      supportValue: srResult.supportValue,
      resistanceValue: srResult.resistanceValue,
      signal: decision.signal,
      timeframe: decision.timeframe,
      confidence: decision.confidence,
      reasoning: decision.reasoning,
      candles: imageData.candles.map((c) => ({
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
        color: c.color,
      })),
      timestamp: new Date().toISOString(),
    }

    console.log("[v0] Analysis complete!")
    return response
  } catch (error) {
    console.error("[v0] Error in analysis pipeline:", error)
    throw new Error("Chart analysis failed")
  }
}
