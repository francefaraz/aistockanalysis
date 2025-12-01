// Advanced Candlestick Pattern Detection Engine
// Rule-based pattern recognition for bullish and bearish formations

import type { CandleData } from "./imageProcessor"

export interface PatternResult {
  name: string
  type: "bullish" | "bearish" | "neutral"
  score: number
  description?: string
}

/**
 * Check if candle is a doji (small body)
 */
function isDoji(candle: CandleData): boolean {
  const bodySize = Math.abs(candle.close - candle.open)
  const totalRange = candle.high - candle.low
  return bodySize < totalRange * 0.1
}

/**
 * Check if candle has long upper shadow
 */
function hasLongUpperShadow(candle: CandleData): boolean {
  return candle.wickTop > 50
}

/**
 * Check if candle has long lower shadow
 */
function hasLongLowerShadow(candle: CandleData): boolean {
  return candle.wickBottom > 50
}

/**
 * Detect Bullish Engulfing Pattern
 * Rules: Red candle followed by larger green candle that engulfs previous
 */
function detectBullishEngulfing(candles: CandleData[]): PatternResult | null {
  if (candles.length < 2) return null

  const prev = candles[candles.length - 2]
  const curr = candles[candles.length - 1]

  if (prev.color === "red" && curr.color === "green") {
    const prevBody = Math.abs(prev.close - prev.open)
    const currBody = Math.abs(curr.close - curr.open)

    if (curr.open <= prev.close && curr.close >= prev.open && currBody > prevBody * 1.2) {
      return {
        name: "Bullish Engulfing",
        type: "bullish",
        score: 0.85,
        description: "Strong reversal signal - larger green candle engulfs previous red",
      }
    }
  }

  return null
}

/**
 * Detect Hammer Pattern
 * Rules: Small body at top, long lower shadow (2x body), minimal upper shadow
 */
function detectHammer(candles: CandleData[]): PatternResult | null {
  const curr = candles[candles.length - 1]

  if (curr.wickBottom > curr.body * 2 && curr.wickTop < 15) {
    return {
      name: "Hammer",
      type: "bullish",
      score: 0.8,
      description: "Bullish reversal - long lower shadow shows buying pressure",
    }
  }

  return null
}

/**
 * Detect Morning Star Pattern
 * Rules: Red candle, small doji, green candle
 */
function detectMorningStar(candles: CandleData[]): PatternResult | null {
  if (candles.length < 3) return null

  const first = candles[candles.length - 3]
  const middle = candles[candles.length - 2]
  const last = candles[candles.length - 1]

  if (first.color === "red" && isDoji(middle) && last.color === "green") {
    const firstBody = Math.abs(first.close - first.open)
    const lastBody = Math.abs(last.close - last.open)

    if (lastBody > firstBody * 0.6) {
      return {
        name: "Morning Star",
        type: "bullish",
        score: 0.88,
        description: "Strong bullish reversal - three candle pattern",
      }
    }
  }

  return null
}

/**
 * Detect Tweezer Bottom Pattern
 * Rules: Two candles with same lows
 */
function detectTweezerBottom(candles: CandleData[]): PatternResult | null {
  if (candles.length < 2) return null

  const prev = candles[candles.length - 2]
  const curr = candles[candles.length - 1]

  const lowDiff = Math.abs(prev.low - curr.low)
  const avgLow = (prev.low + curr.low) / 2

  if (lowDiff < avgLow * 0.005) {
    return {
      name: "Tweezer Bottom",
      type: "bullish",
      score: 0.75,
      description: "Support level confirmed - two candles with same low",
    }
  }

  return null
}

/**
 * Detect Dragonfly Doji Pattern
 * Rules: Doji with long lower shadow, no upper shadow
 */
function detectDragonflyDoji(candles: CandleData[]): PatternResult | null {
  const curr = candles[candles.length - 1]

  if (isDoji(curr) && hasLongLowerShadow(curr) && curr.wickTop < 10) {
    return {
      name: "Dragonfly Doji",
      type: "bullish",
      score: 0.78,
      description: "Bullish reversal doji - rejection of lower prices",
    }
  }

  return null
}

/**
 * Detect Bearish Engulfing Pattern
 * Rules: Green candle followed by larger red candle that engulfs previous
 */
function detectBearishEngulfing(candles: CandleData[]): PatternResult | null {
  if (candles.length < 2) return null

  const prev = candles[candles.length - 2]
  const curr = candles[candles.length - 1]

  if (prev.color === "green" && curr.color === "red") {
    const prevBody = Math.abs(prev.close - prev.open)
    const currBody = Math.abs(curr.close - curr.open)

    if (curr.open >= prev.close && curr.close <= prev.open && currBody > prevBody * 1.2) {
      return {
        name: "Bearish Engulfing",
        type: "bearish",
        score: 0.85,
        description: "Strong reversal signal - larger red candle engulfs previous green",
      }
    }
  }

  return null
}

/**
 * Detect Shooting Star Pattern
 * Rules: Small body at bottom, long upper shadow (2x body), minimal lower shadow
 */
function detectShootingStar(candles: CandleData[]): PatternResult | null {
  const curr = candles[candles.length - 1]

  if (curr.wickTop > curr.body * 2 && curr.wickBottom < 15) {
    return {
      name: "Shooting Star",
      type: "bearish",
      score: 0.8,
      description: "Bearish reversal - long upper shadow shows selling pressure",
    }
  }

  return null
}

/**
 * Detect Evening Star Pattern
 * Rules: Green candle, small doji, red candle
 */
function detectEveningStar(candles: CandleData[]): PatternResult | null {
  if (candles.length < 3) return null

  const first = candles[candles.length - 3]
  const middle = candles[candles.length - 2]
  const last = candles[candles.length - 1]

  if (first.color === "green" && isDoji(middle) && last.color === "red") {
    const firstBody = Math.abs(first.close - first.open)
    const lastBody = Math.abs(last.close - last.open)

    if (lastBody > firstBody * 0.6) {
      return {
        name: "Evening Star",
        type: "bearish",
        score: 0.88,
        description: "Strong bearish reversal - three candle pattern",
      }
    }
  }

  return null
}

/**
 * Detect Tweezer Top Pattern
 * Rules: Two candles with same highs
 */
function detectTweezerTop(candles: CandleData[]): PatternResult | null {
  if (candles.length < 2) return null

  const prev = candles[candles.length - 2]
  const curr = candles[candles.length - 1]

  const highDiff = Math.abs(prev.high - curr.high)
  const avgHigh = (prev.high + curr.high) / 2

  if (highDiff < avgHigh * 0.005) {
    return {
      name: "Tweezer Top",
      type: "bearish",
      score: 0.75,
      description: "Resistance level confirmed - two candles with same high",
    }
  }

  return null
}

/**
 * Detect Gravestone Doji Pattern
 * Rules: Doji with long upper shadow, no lower shadow
 */
function detectGravestoneDoji(candles: CandleData[]): PatternResult | null {
  const curr = candles[candles.length - 1]

  if (isDoji(curr) && hasLongUpperShadow(curr) && curr.wickBottom < 10) {
    return {
      name: "Gravestone Doji",
      type: "bearish",
      score: 0.78,
      description: "Bearish reversal doji - rejection of higher prices",
    }
  }

  return null
}

/**
 * Main function: Detect all candlestick patterns
 */
export function detectCandlePatterns(candles: CandleData[]): PatternResult[] {
  const patterns: PatternResult[] = []

  // Bullish patterns
  const bullishEngulfing = detectBullishEngulfing(candles)
  if (bullishEngulfing) patterns.push(bullishEngulfing)

  const hammer = detectHammer(candles)
  if (hammer) patterns.push(hammer)

  const morningStar = detectMorningStar(candles)
  if (morningStar) patterns.push(morningStar)

  const tweezerBottom = detectTweezerBottom(candles)
  if (tweezerBottom) patterns.push(tweezerBottom)

  const dragonflyDoji = detectDragonflyDoji(candles)
  if (dragonflyDoji) patterns.push(dragonflyDoji)

  // Bearish patterns
  const bearishEngulfing = detectBearishEngulfing(candles)
  if (bearishEngulfing) patterns.push(bearishEngulfing)

  const shootingStar = detectShootingStar(candles)
  if (shootingStar) patterns.push(shootingStar)

  const eveningStar = detectEveningStar(candles)
  if (eveningStar) patterns.push(eveningStar)

  const tweezerTop = detectTweezerTop(candles)
  if (tweezerTop) patterns.push(tweezerTop)

  const gravestoneDoji = detectGravestoneDoji(candles)
  if (gravestoneDoji) patterns.push(gravestoneDoji)

  // Sort by score (highest first)
  return patterns.sort((a, b) => b.score - a.score)
}
