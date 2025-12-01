// Advanced Trend Detection Engine
// Analyzes price momentum and direction using slope and candle structure

import type { CandleData } from "./imageProcessor"

export interface TrendResult {
  trend: "uptrend" | "downtrend" | "sideways"
  strength: number // 0-1 scale
  score: number // 0-1 confidence score
  description: string
}

/**
 * Calculate moving average
 */
function calculateMA(candles: CandleData[], period: number): number[] {
  const ma: number[] = []

  for (let i = 0; i < candles.length; i++) {
    if (i < period - 1) {
      ma.push(0)
      continue
    }

    let sum = 0
    for (let j = 0; j < period; j++) {
      sum += candles[i - j].close
    }
    ma.push(sum / period)
  }

  return ma
}

/**
 * Count consecutive green/red candles
 */
function countConsecutiveColors(candles: CandleData[]): { green: number; red: number } {
  let greenCount = 0
  let redCount = 0

  for (let i = candles.length - 1; i >= 0; i--) {
    if (candles[i].color === "green") {
      greenCount++
      if (redCount > 0) break
    } else {
      redCount++
      if (greenCount > 0) break
    }
  }

  return { green: greenCount, red: redCount }
}

/**
 * Calculate price momentum
 */
function calculateMomentum(candles: CandleData[]): number {
  if (candles.length < 5) return 0

  const recentPrices = candles.slice(-5).map((c) => c.close)
  const oldPrices = candles.slice(-10, -5).map((c) => c.close)

  const recentAvg = recentPrices.reduce((a, b) => a + b) / recentPrices.length
  const oldAvg = oldPrices.reduce((a, b) => a + b) / oldPrices.length

  return (recentAvg - oldAvg) / oldAvg
}

/**
 * Detect strong uptrend
 */
function detectUptrend(candles: CandleData[], slope: number): TrendResult | null {
  const { green, red } = countConsecutiveColors(candles)
  const momentum = calculateMomentum(candles)

  // Strong uptrend: positive slope + more green candles + positive momentum
  if (slope > 0.3 && green > red && momentum > 0.02) {
    const strength = Math.min(1, slope + momentum)
    return {
      trend: "uptrend",
      strength,
      score: 0.85,
      description: `Strong uptrend detected - ${green} consecutive green candles`,
    }
  }

  // Moderate uptrend
  if (slope > 0.1 && green >= red && momentum > 0) {
    const strength = Math.min(1, slope + momentum * 0.5)
    return {
      trend: "uptrend",
      strength,
      score: 0.7,
      description: `Moderate uptrend - positive momentum detected`,
    }
  }

  return null
}

/**
 * Detect strong downtrend
 */
function detectDowntrend(candles: CandleData[], slope: number): TrendResult | null {
  const { green, red } = countConsecutiveColors(candles)
  const momentum = calculateMomentum(candles)

  // Strong downtrend: negative slope + more red candles + negative momentum
  if (slope < -0.3 && red > green && momentum < -0.02) {
    const strength = Math.min(1, Math.abs(slope) + Math.abs(momentum))
    return {
      trend: "downtrend",
      strength,
      score: 0.85,
      description: `Strong downtrend detected - ${red} consecutive red candles`,
    }
  }

  // Moderate downtrend
  if (slope < -0.1 && red >= green && momentum < 0) {
    const strength = Math.min(1, Math.abs(slope) + Math.abs(momentum) * 0.5)
    return {
      trend: "downtrend",
      strength,
      score: 0.7,
      description: `Moderate downtrend - negative momentum detected`,
    }
  }

  return null
}

/**
 * Detect sideways/ranging market
 */
function detectSideways(candles: CandleData[], slope: number): TrendResult {
  const priceRange = candles[candles.length - 1].high - candles[candles.length - 1].low
  const avgPrice = candles.reduce((sum, c) => sum + c.close, 0) / candles.length
  const volatility = priceRange / avgPrice

  return {
    trend: "sideways",
    strength: Math.max(0.3, 1 - Math.abs(slope) * 2),
    score: 0.6,
    description: `Sideways market - low directional movement, volatility: ${(volatility * 100).toFixed(2)}%`,
  }
}

/**
 * Main function: Detect market trend
 */
export function detectTrend(candles: CandleData[], trendSlope: number): TrendResult {
  // Try to detect uptrend
  const uptrend = detectUptrend(candles, trendSlope)
  if (uptrend) return uptrend

  // Try to detect downtrend
  const downtrend = detectDowntrend(candles, trendSlope)
  if (downtrend) return downtrend

  // Default to sideways
  return detectSideways(candles, trendSlope)
}
