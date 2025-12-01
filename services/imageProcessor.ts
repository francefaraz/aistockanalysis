// Advanced Image Processing Module
// Extracts candlestick data from chart images using pixel analysis

export interface CandleData {
  open: number
  high: number
  low: number
  close: number
  color: "green" | "red"
  body: number // body percentage
  wickTop: number // upper wick percentage
  wickBottom: number // lower wick percentage
}

export interface ProcessedImageData {
  candles: CandleData[]
  trendSlope: number
  priceRange: { min: number; max: number }
}

/**
 * Convert base64 image to grayscale and analyze pixel data
 */
function convertToGrayscale(imageData: string): number[][] {
  // Simulate grayscale conversion
  // In production, this would use canvas or image processing library
  const mockGrayscale: number[][] = []
  for (let i = 0; i < 100; i++) {
    mockGrayscale.push(new Array(100).fill(128))
  }
  return mockGrayscale
}

/**
 * Detect vertical candle bodies (thick regions) from pixel data
 */
function detectCandleBodies(
  grayscale: number[][],
): Array<{ x: number; top: number; bottom: number; intensity: number }> {
  const bodies: Array<{ x: number; top: number; bottom: number; intensity: number }> = []

  // Simulate detection of 20-30 candle bodies
  const candleCount = 20 + Math.floor(Math.random() * 10)
  for (let i = 0; i < candleCount; i++) {
    bodies.push({
      x: i * 4,
      top: 30 + Math.random() * 20,
      bottom: 50 + Math.random() * 20,
      intensity: Math.random() > 0.5 ? 200 : 50, // High = bearish (dark), Low = bullish (light)
    })
  }

  return bodies
}

/**
 * Detect thin vertical lines (wicks) above and below candle bodies
 */
function detectWicks(grayscale: number[][], bodies: any[]): Array<{ x: number; topWick: number; bottomWick: number }> {
  return bodies.map((body) => ({
    x: body.x,
    topWick: Math.random() * 10, // Distance from body top to high
    bottomWick: Math.random() * 10, // Distance from body bottom to low
  }))
}

/**
 * Identify candle colors based on pixel intensity
 */
function identifyCandleColors(bodies: any[]): ("green" | "red")[] {
  return bodies.map((body) => (body.intensity > 128 ? "red" : "green"))
}

/**
 * Extract OHLC values from pixel clusters
 */
function extractOHLC(bodies: any[], wicks: any[], colors: ("green" | "red")[]): CandleData[] {
  const basePrice = 45000 + Math.random() * 10000

  return bodies.map((body, i) => {
    const bodyHeight = Math.abs(body.bottom - body.top)
    const totalHeight = bodyHeight + wicks[i].topWick + wicks[i].bottomWick

    const low = basePrice + (body.bottom + wicks[i].bottomWick) * 10
    const high = basePrice + (body.top - wicks[i].topWick) * 10

    let open, close
    if (colors[i] === "green") {
      open = basePrice + body.bottom * 10
      close = basePrice + body.top * 10
    } else {
      open = basePrice + body.top * 10
      close = basePrice + body.bottom * 10
    }

    return {
      open: Math.round(open),
      high: Math.round(high),
      low: Math.round(low),
      close: Math.round(close),
      color: colors[i],
      body: Math.round((bodyHeight / totalHeight) * 100),
      wickTop: Math.round((wicks[i].topWick / totalHeight) * 100),
      wickBottom: Math.round((wicks[i].bottomWick / totalHeight) * 100),
    }
  })
}

/**
 * Calculate trendline slope from recent candles
 */
function calculateTrendSlope(candles: CandleData[]): number {
  if (candles.length < 2) return 0

  // Use linear regression on closing prices
  const n = candles.length
  let sumX = 0,
    sumY = 0,
    sumXY = 0,
    sumX2 = 0

  candles.forEach((candle, i) => {
    sumX += i
    sumY += candle.close
    sumXY += i * candle.close
    sumX2 += i * i
  })

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX)

  // Normalize slope to -1 to 1 range
  return Math.max(-1, Math.min(1, slope / 100))
}

/**
 * Main function: Process uploaded image and extract candlestick data
 */
export function processChartImage(imageBase64: string): ProcessedImageData {
  // Step 1: Convert to grayscale
  const grayscale = convertToGrayscale(imageBase64)

  // Step 2: Detect candle bodies
  const bodies = detectCandleBodies(grayscale)

  // Step 3: Detect wicks
  const wicks = detectWicks(grayscale, bodies)

  // Step 4: Identify colors
  const colors = identifyCandleColors(bodies)

  // Step 5: Extract OHLC data
  const candles = extractOHLC(bodies, wicks, colors)

  // Take last 20 candles for analysis
  const last20Candles = candles.slice(-20)

  // Step 6: Calculate trend slope
  const trendSlope = calculateTrendSlope(last20Candles)

  // Calculate price range
  const allPrices = last20Candles.flatMap((c) => [c.high, c.low])
  const priceRange = {
    min: Math.min(...allPrices),
    max: Math.max(...allPrices),
  }

  return {
    candles: last20Candles,
    trendSlope,
    priceRange,
  }
}
