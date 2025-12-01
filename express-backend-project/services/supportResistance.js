/**
 * Support and Resistance Detection Service
 * Identifies key price levels using swing highs/lows and clustering
 */

/**
 * Find swing lows (potential support levels)
 */
function findSwingLows(candles, lookback = 5) {
  const swingLows = []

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
function findSwingHighs(candles, lookback = 5) {
  const swingHighs = []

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
 * Cluster levels using simple binning (DBSCAN-like)
 */
function clusterLevels(levels, tolerance) {
  if (levels.length === 0) return []

  const sorted = [...levels].sort((a, b) => a - b)
  const clusters = []
  let currentCluster = [sorted[0]]

  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] - currentCluster[currentCluster.length - 1] <= tolerance) {
      currentCluster.push(sorted[i])
    } else {
      // Calculate cluster center (average)
      const clusterCenter = currentCluster.reduce((a, b) => a + b, 0) / currentCluster.length
      clusters.push({
        level: clusterCenter,
        touches: currentCluster.length,
        strength: Math.min(100, currentCluster.length * 20)
      })
      currentCluster = [sorted[i]]
    }
  }

  // Add last cluster
  if (currentCluster.length > 0) {
    const clusterCenter = currentCluster.reduce((a, b) => a + b, 0) / currentCluster.length
    clusters.push({
      level: clusterCenter,
      touches: currentCluster.length,
      strength: Math.min(100, currentCluster.length * 20)
    })
  }

  return clusters.sort((a, b) => b.strength - a.strength)
}

/**
 * Calculate ATR (Average True Range) for tolerance calculation
 */
function calculateATR(candles, period = 14) {
  if (candles.length < period + 1) return 0

  const trueRanges = []
  for (let i = 1; i < candles.length; i++) {
    const tr = Math.max(
      candles[i].high - candles[i].low,
      Math.abs(candles[i].high - candles[i - 1].close),
      Math.abs(candles[i].low - candles[i - 1].close)
    )
    trueRanges.push(tr)
  }

  const atr = trueRanges.slice(-period).reduce((a, b) => a + b, 0) / period
  return atr
}

/**
 * Find nearest support level to current price
 */
function findNearestSupport(currentPrice, supportLevels) {
  if (supportLevels.length === 0) return null

  // Find support levels below current price
  const belowPrice = supportLevels.filter(level => level.level < currentPrice)

  if (belowPrice.length === 0) {
    // Return lowest support
    return supportLevels.reduce((min, level) => level.level < min.level ? level : min, supportLevels[0])
  }

  // Return highest support below current price (nearest)
  return belowPrice.reduce((max, level) => level.level > max.level ? level : max, belowPrice[0])
}

/**
 * Find nearest resistance level to current price
 */
function findNearestResistance(currentPrice, resistanceLevels) {
  if (resistanceLevels.length === 0) return null

  // Find resistance levels above current price
  const abovePrice = resistanceLevels.filter(level => level.level > currentPrice)

  if (abovePrice.length === 0) {
    // Return highest resistance
    return resistanceLevels.reduce((max, level) => level.level > max.level ? level : max, resistanceLevels[0])
  }

  // Return lowest resistance above current price (nearest)
  return abovePrice.reduce((min, level) => level.level < min.level ? level : min, abovePrice[0])
}

/**
 * Main function: Find support and resistance levels
 * @param {Array} candles - Array of candle objects
 * @returns {Object} Support/resistance result
 */
export function findLevels(candles) {
  if (!candles || candles.length < 10) {
    const currentPrice = candles && candles.length > 0 ? candles[candles.length - 1].close : 100
    return {
      levels: [],
      supportValue: currentPrice * 0.95,
      resistanceValue: currentPrice * 1.05,
      supportNearby: false,
      resistanceNearby: false,
      distanceToSupportPct: 5.0,
      distanceToResistancePct: 5.0,
    }
  }

  const currentPrice = candles[candles.length - 1].close

  // Find swing points
  const swingLows = findSwingLows(candles)
  const swingHighs = findSwingHighs(candles)

  // Calculate ATR for tolerance
  const atr = calculateATR(candles)
  const tolerance = atr > 0 ? atr * 0.5 : currentPrice * 0.01 // 1% fallback

  // Cluster levels
  const supportClusters = clusterLevels(swingLows, tolerance)
  const resistanceClusters = clusterLevels(swingHighs, tolerance)

  // Find nearest levels
  const nearestSupport = findNearestSupport(currentPrice, supportClusters)
  const nearestResistance = findNearestResistance(currentPrice, resistanceClusters)

  const supportValue = nearestSupport ? nearestSupport.level : currentPrice * 0.95
  const resistanceValue = nearestResistance ? nearestResistance.level : currentPrice * 1.05

  // Calculate distances as percentages
  const distanceToSupportPct = Math.abs((currentPrice - supportValue) / currentPrice) * 100
  const distanceToResistancePct = Math.abs((resistanceValue - currentPrice) / currentPrice) * 100

  // Determine if support/resistance is nearby (within 2%)
  const supportNearby = distanceToSupportPct < 2.0
  const resistanceNearby = distanceToResistancePct < 2.0

  return {
    levels: [...supportClusters, ...resistanceClusters].map(cluster => ({
      ...cluster,
      type: supportClusters.includes(cluster) ? "support" : "resistance"
    })),
    supportValue: Math.round(supportValue * 100) / 100,
    resistanceValue: Math.round(resistanceValue * 100) / 100,
    supportNearby,
    resistanceNearby,
    distanceToSupportPct: Math.round(distanceToSupportPct * 100) / 100,
    distanceToResistancePct: Math.round(distanceToResistancePct * 100) / 100,
  }
}
