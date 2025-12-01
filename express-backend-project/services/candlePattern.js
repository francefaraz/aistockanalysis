/**
 * Candlestick Pattern Detection Service
 * Detects bullish and bearish patterns using rule-based recognition
 */

/**
 * Check if candle is a doji (small body)
 */
function isDoji(candle) {
  const bodySize = Math.abs(candle.close - candle.open)
  const totalRange = candle.high - candle.low
  return totalRange > 0 && bodySize < totalRange * 0.1
}

/**
 * Check if candle has long upper shadow
 */
function hasLongUpperShadow(candle) {
  const totalRange = candle.high - candle.low
  if (totalRange === 0) return false
  const upperShadow = candle.high - Math.max(candle.open, candle.close)
  return upperShadow > totalRange * 0.5
}

/**
 * Check if candle has long lower shadow
 */
function hasLongLowerShadow(candle) {
  const totalRange = candle.high - candle.low
  if (totalRange === 0) return false
  const lowerShadow = Math.min(candle.open, candle.close) - candle.low
  return lowerShadow > totalRange * 0.5
}

/**
 * Detect Bullish Engulfing Pattern
 */
function detectBullishEngulfing(candles) {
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
 */
function detectHammer(candles) {
  if (candles.length < 1) return null
  const curr = candles[candles.length - 1]

  const bodySize = Math.abs(curr.close - curr.open)
  const totalRange = curr.high - curr.low
  if (totalRange === 0) return null

  const lowerShadow = Math.min(curr.open, curr.close) - curr.low
  const upperShadow = curr.high - Math.max(curr.open, curr.close)

  if (lowerShadow > bodySize * 2 && upperShadow < totalRange * 0.15) {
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
 */
function detectMorningStar(candles) {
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
 */
function detectTweezerBottom(candles) {
  if (candles.length < 2) return null

  const prev = candles[candles.length - 2]
  const curr = candles[candles.length - 1]

  const lowDiff = Math.abs(prev.low - curr.low)
  const avgLow = (prev.low + curr.low) / 2

  if (avgLow > 0 && lowDiff < avgLow * 0.005) {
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
 */
function detectDragonflyDoji(candles) {
  if (candles.length < 1) return null
  const curr = candles[candles.length - 1]

  if (isDoji(curr) && hasLongLowerShadow(curr)) {
    const upperShadow = curr.high - Math.max(curr.open, curr.close)
    const totalRange = curr.high - curr.low
    if (totalRange > 0 && upperShadow < totalRange * 0.1) {
      return {
        name: "Dragonfly Doji",
        type: "bullish",
        score: 0.78,
        description: "Bullish reversal doji - rejection of lower prices",
      }
    }
  }

  return null
}

/**
 * Detect Bearish Engulfing Pattern
 */
function detectBearishEngulfing(candles) {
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
 */
function detectShootingStar(candles) {
  if (candles.length < 1) return null
  const curr = candles[candles.length - 1]

  const bodySize = Math.abs(curr.close - curr.open)
  const totalRange = curr.high - curr.low
  if (totalRange === 0) return null

  const upperShadow = curr.high - Math.max(curr.open, curr.close)
  const lowerShadow = Math.min(curr.open, curr.close) - curr.low

  if (upperShadow > bodySize * 2 && lowerShadow < totalRange * 0.15) {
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
 */
function detectEveningStar(candles) {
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
 */
function detectTweezerTop(candles) {
  if (candles.length < 2) return null

  const prev = candles[candles.length - 2]
  const curr = candles[candles.length - 1]

  const highDiff = Math.abs(prev.high - curr.high)
  const avgHigh = (prev.high + curr.high) / 2

  if (avgHigh > 0 && highDiff < avgHigh * 0.005) {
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
 */
function detectGravestoneDoji(candles) {
  if (candles.length < 1) return null
  const curr = candles[candles.length - 1]

  if (isDoji(curr) && hasLongUpperShadow(curr)) {
    const lowerShadow = Math.min(curr.open, curr.close) - curr.low
    const totalRange = curr.high - curr.low
    if (totalRange > 0 && lowerShadow < totalRange * 0.1) {
      return {
        name: "Gravestone Doji",
        type: "bearish",
        score: 0.78,
        description: "Bearish reversal doji - rejection of higher prices",
      }
    }
  }

  return null
}

/**
 * Main function: Detect all candlestick patterns
 * @param {Array} candles - Array of candle objects
 * @returns {Array} Array of detected patterns sorted by score
 */
export function detectCandlePatterns(candles) {
  if (!candles || candles.length === 0) return []

  const patterns = []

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

// Legacy function for backward compatibility
export const detectPatterns = (processedImage) => {
  if (processedImage?.candles) {
    return detectCandlePatterns(processedImage.candles)
  }
  return []
}
