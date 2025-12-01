// Support and Resistance Detection Module
// Identifies key price levels using swing highs and lows

import type { CandleData } from "./imageProcessor"

export interface SupportResistanceResult {
  supportNearby: boolean
  resistanceNearby: boolean
  supportValue: number
  resistanceValue: number
  distanceToSupport: number
  distanceToResistance: number
}

/**
 * Find swing lows (potential support levels)
 */
function findSwingLows(candles: CandleData[], lookback = 5): number[] {
  const swingLows: number[] = []

  for (let i = lookback; i < candles.length - lookback; i++) {
    const current = candles[i].low
    let isSwingLow = true

    // Check if current low is lower than surrounding candles
    for (let j = i - lookback; j <= i + lookback; j++) {
      if (j !== i && candles[j].low < current) {
        isSwingLow = false
        break
      }
    }

    if (isSwingLow) {
      swingLows.push(current)
    }
  }

  return swingLows
}

/**
 * Find swing highs (potential resistance levels)
 */
function findSwingHighs(candles: CandleData[], lookback = 5): number[] {
  const swingHighs: number[] = []

  for (let i = lookback; i < candles.length - lookback; i++) {
    const current = candles[i].high
    let isSwingHigh = true

    // Check if current high is higher than surrounding candles
    for (let j = i - lookback; j <= i + lookback; j++) {
      if (j !== i && candles[j].high > current) {
        isSwingHigh = false
        break
      }
    }

    if (isSwingHigh) {
      swingHighs.push(current)
    }
  }

  return swingHighs
}

/**
 * Find nearest support level to current price
 */
function findNearestSupport(currentPrice: number, swingLows: number[]): number {
  if (swingLows.length === 0) return currentPrice * 0.95

  // Find support levels below current price
  const supportLevels = swingLows.filter((low) => low < currentPrice)

  if (supportLevels.length === 0) {
    return Math.min(...swingLows)
  }

  // Return the highest support below current price (nearest)
  return Math.max(...supportLevels)
}

/**
 * Find nearest resistance level to current price
 */
function findNearestResistance(currentPrice: number, swingHighs: number[]): number {
  if (swingHighs.length === 0) return currentPrice * 1.05

  // Find resistance levels above current price
  const resistanceLevels = swingHighs.filter((high) => high > currentPrice)

  if (resistanceLevels.length === 0) {
    return Math.max(...swingHighs)
  }

  // Return the lowest resistance above current price (nearest)
  return Math.min(...resistanceLevels)
}

/**
 * Calculate distance percentage
 */
function calculateDistancePercent(price: number, level: number): number {
  return Math.abs((level - price) / price) * 100
}

/**
 * Main function: Detect support and resistance levels
 */
export function detectSupportResistance(candles: CandleData[]): SupportResistanceResult {
  if (candles.length < 10) {
    // Not enough data - return default values
    const currentPrice = candles[candles.length - 1].close
    return {
      supportNearby: false,
      resistanceNearby: false,
      supportValue: currentPrice * 0.95,
      resistanceValue: currentPrice * 1.05,
      distanceToSupport: 5.0,
      distanceToResistance: 5.0,
    }
  }

  const currentPrice = candles[candles.length - 1].close

  // Find swing points
  const swingLows = findSwingLows(candles)
  const swingHighs = findSwingHighs(candles)

  // Find nearest levels
  const supportValue = findNearestSupport(currentPrice, swingLows)
  const resistanceValue = findNearestResistance(currentPrice, swingHighs)

  // Calculate distances
  const distanceToSupport = calculateDistancePercent(currentPrice, supportValue)
  const distanceToResistance = calculateDistancePercent(currentPrice, resistanceValue)

  // Determine if support/resistance is nearby (within 2%)
  const supportNearby = distanceToSupport < 2.0
  const resistanceNearby = distanceToResistance < 2.0

  return {
    supportNearby,
    resistanceNearby,
    supportValue: Math.round(supportValue),
    resistanceValue: Math.round(resistanceValue),
    distanceToSupport: Math.round(distanceToSupport * 100) / 100,
    distanceToResistance: Math.round(distanceToResistance * 100) / 100,
  }
}
