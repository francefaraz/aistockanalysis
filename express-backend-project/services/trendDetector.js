/**
 * Trend Detection Service
 * Analyzes price movements using EMA, slope, and HH/HL/LH/LL patterns
 */

/**
 * Calculate Exponential Moving Average (EMA)
 */
function calculateEMA(candles, period) {
  const ema = []
  const multiplier = 2 / (period + 1)
  
  // Start with SMA
  let sum = 0
  for (let i = 0; i < period && i < candles.length; i++) {
    sum += candles[i].close
  }
  let currentEMA = sum / Math.min(period, candles.length)
  ema.push(currentEMA)
  
  // Calculate EMA for remaining candles
  for (let i = period; i < candles.length; i++) {
    currentEMA = (candles[i].close - currentEMA) * multiplier + currentEMA
    ema.push(currentEMA)
  }
  
  return ema
}

/**
 * Calculate slope using linear regression
 */
function calculateSlope(candles) {
  if (candles.length < 2) return 0
  
  const n = candles.length
  let sumX = 0
  let sumY = 0
  let sumXY = 0
  let sumX2 = 0
  
  candles.forEach((candle, i) => {
    sumX += i
    sumY += candle.close
    sumXY += i * candle.close
    sumX2 += i * i
  })
  
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX)
  return slope
}

/**
 * Check for Higher Highs (HH) and Higher Lows (HL) - uptrend pattern
 */
function checkHHHL(candles) {
  if (candles.length < 4) return { hh: 0, hl: 0 }
  
  let hh = 0
  let hl = 0
  
  for (let i = candles.length - 3; i >= 1; i--) {
    if (candles[i].high > candles[i - 1].high) hh++
    if (candles[i].low > candles[i - 1].low) hl++
  }
  
  return { hh, hl }
}

/**
 * Check for Lower Highs (LH) and Lower Lows (LL) - downtrend pattern
 */
function checkLHLL(candles) {
  if (candles.length < 4) return { lh: 0, ll: 0 }
  
  let lh = 0
  let ll = 0
  
  for (let i = candles.length - 3; i >= 1; i--) {
    if (candles[i].high < candles[i - 1].high) lh++
    if (candles[i].low < candles[i - 1].low) ll++
  }
  
  return { lh, ll }
}

/**
 * Calculate trend strength (0-1)
 */
function calculateStrength(slope, hhhl, lhll, ema9, ema21) {
  let strength = 0
  
  // Slope contribution (normalized)
  const normalizedSlope = Math.min(1, Math.abs(slope) * 100)
  strength += normalizedSlope * 0.3
  
  // HH/HL or LH/LL contribution
  const patternScore = (hhhl.hh + hhhl.hl - lhll.lh - lhll.ll) / 10
  strength += Math.max(0, Math.min(1, patternScore)) * 0.3
  
  // EMA alignment contribution
  if (ema9.length > 0 && ema21.length > 0) {
    const last9 = ema9[ema9.length - 1]
    const last21 = ema21[ema21.length - 1]
    const emaAlignment = last9 > last21 ? 0.4 : -0.4
    strength += emaAlignment * 0.4
  }
  
  return Math.max(0, Math.min(1, strength))
}

/**
 * Main function: Detect trend
 * @param {Array} candles - Array of candle objects with {open, high, low, close, color}
 * @returns {Object} Trend result
 */
export function detectTrend(candles) {
  if (!candles || candles.length < 3) {
    return {
      trend: "sideways",
      strength: 0.5,
      ema: { ema9: 0, ema21: 0, ema50: 0 },
      slope: 0,
      description: "Insufficient data for trend analysis"
    }
  }
  
  // Calculate EMAs
  const ema9 = calculateEMA(candles, 9)
  const ema21 = calculateEMA(candles, 21)
  const ema50 = candles.length >= 50 ? calculateEMA(candles, 50) : []
  
  // Calculate slope
  const slope = calculateSlope(candles)
  
  // Check HH/HL and LH/LL
  const hhhl = checkHHHL(candles)
  const lhll = checkLHLL(candles)
  
  // Determine trend direction
  let trend = "sideways"
  if (slope > 0.01 && hhhl.hh >= hhhl.hl) {
    trend = "uptrend"
  } else if (slope < -0.01 && lhll.ll >= lhll.lh) {
    trend = "downtrend"
  }
  
  // Calculate strength
  const strength = calculateStrength(slope, hhhl, lhll, ema9, ema21)
  
  return {
    trend,
    strength,
    ema: {
      ema9: ema9.length > 0 ? ema9[ema9.length - 1] : 0,
      ema21: ema21.length > 0 ? ema21[ema21.length - 1] : 0,
      ema50: ema50.length > 0 ? ema50[ema50.length - 1] : 0,
    },
    slope,
    description: `${trend} detected with ${(strength * 100).toFixed(0)}% strength`
  }
}

// Legacy function for backward compatibility
export const analyzeTrends = (processedImage) => {
  // If processedImage has candles, use them
  if (processedImage?.candles) {
    const result = detectTrend(processedImage.candles)
    return {
      overall: {
        direction: result.trend === "uptrend" ? "up" : result.trend === "downtrend" ? "down" : "neutral",
        confidence: Math.round(result.strength * 100)
      }
    }
  }
  
  // Fallback
  return {
    overall: {
      direction: "neutral",
      confidence: 50
    }
  }
}
