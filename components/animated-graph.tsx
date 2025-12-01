"use client"

import { useEffect, useRef } from "react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
  x: number
  progress: number
}

export function AnimatedGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    const candles: Candle[] = []
    const emaValues: number[] = []
    const emaPeriod = 9 // EMA period
    const emaSmoothing = 2 / (emaPeriod + 1)
    let currentEma: number | null = null
    let tickCounter = 0
    const candleWidth = 8
    const candleGap = 4
    const maxCandles = 30

    // Generate random candle
    const generateCandle = (x: number, lastClose?: number): Candle => {
      const basePrice = lastClose || 100
      const volatility = 3
      const open = basePrice + (Math.random() - 0.5) * volatility
      const close = open + (Math.random() - 0.5) * volatility * 2
      const high = Math.max(open, close) + Math.random() * volatility
      const low = Math.min(open, close) - Math.random() * volatility

      return { open, high, low, close, x, progress: 0 }
    }

    // Calculate EMA
    const updateEma = (closePrice: number) => {
      if (currentEma === null) {
        currentEma = closePrice
      } else {
        currentEma = closePrice * emaSmoothing + currentEma * (1 - emaSmoothing)
      }
      return currentEma
    }

    // Initialize candles
    for (let i = 0; i < maxCandles; i++) {
      const x = i * (candleWidth + candleGap)
      const lastClose = candles.length > 0 ? candles[candles.length - 1].close : undefined
      const candle = generateCandle(x, lastClose)
      candle.progress = 1 // Start with all candles visible
      candles.push(candle)
      emaValues.push(updateEma(candle.close))
    }

    const draw = () => {
      const width = canvas.width
      const height = canvas.height
      const padding = 20

      // Clear canvas
      ctx.clearRect(0, 0, width, height)

      // Update tick counter
      tickCounter++

      // Add new candle every 60 frames
      if (tickCounter >= 60) {
        tickCounter = 0
        // Shift candles left
        candles.shift()
        emaValues.shift()

        // Add new candle
        const lastCandle = candles[candles.length - 1]
        const newX = lastCandle.x + candleWidth + candleGap
        const newCandle = generateCandle(newX, lastCandle.close)
        candles.push(newCandle)
        emaValues.push(updateEma(newCandle.close))

        // Update x positions
        candles.forEach((candle, i) => {
          candle.x = i * (candleWidth + candleGap)
        })
      }

      // Animate candle progress
      candles.forEach((candle) => {
        if (candle.progress < 1) {
          candle.progress = Math.min(1, candle.progress + 0.03)
        }
      })

      // Find price range
      let minPrice = Number.POSITIVE_INFINITY
      let maxPrice = Number.NEGATIVE_INFINITY
      candles.forEach((candle) => {
        minPrice = Math.min(minPrice, candle.low)
        maxPrice = Math.max(maxPrice, candle.high)
      })
      emaValues.forEach((ema) => {
        minPrice = Math.min(minPrice, ema)
        maxPrice = Math.max(maxPrice, ema)
      })

      const priceRange = maxPrice - minPrice
      const chartHeight = height - padding * 2

      // Price to Y coordinate
      const priceToY = (price: number) => {
        return height - padding - ((price - minPrice) / priceRange) * chartHeight
      }

      candles.forEach((candle) => {
        const x = candle.x
        const openY = priceToY(candle.open)
        const closeY = priceToY(candle.close)
        const highY = priceToY(candle.high)
        const lowY = priceToY(candle.low)

        const isBullish = candle.close > candle.open
        const bodyHeight = Math.abs(closeY - openY) * candle.progress
        const bodyTop = isBullish ? closeY : openY

        // Draw wick
        ctx.strokeStyle = isBullish ? "rgba(34, 211, 238, 0.6)" : "rgba(239, 68, 68, 0.6)"
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(x + candleWidth / 2, highY)
        ctx.lineTo(x + candleWidth / 2, lowY)
        ctx.stroke()

        // Draw body
        ctx.fillStyle = isBullish ? "rgba(34, 211, 238, 0.8)" : "rgba(239, 68, 68, 0.8)"
        ctx.fillRect(x, bodyTop, candleWidth, bodyHeight)

        // Add glow for bullish candles
        if (isBullish) {
          ctx.shadowBlur = 10
          ctx.shadowColor = "rgba(34, 211, 238, 0.5)"
          ctx.fillRect(x, bodyTop, candleWidth, bodyHeight)
          ctx.shadowBlur = 0
        }
      })

      if (emaValues.length > 1) {
        // Create gradient for EMA
        const gradient = ctx.createLinearGradient(0, 0, width, 0)
        gradient.addColorStop(0, "rgba(168, 85, 247, 0.9)") // purple-500
        gradient.addColorStop(0.5, "rgba(236, 72, 153, 0.9)") // pink-500
        gradient.addColorStop(1, "rgba(168, 85, 247, 0.9)") // purple-500

        ctx.strokeStyle = gradient
        ctx.lineWidth = 2.5
        ctx.lineJoin = "round"
        ctx.lineCap = "round"

        // Draw EMA line with smooth curves
        ctx.beginPath()
        emaValues.forEach((ema, i) => {
          const candle = candles[i]
          const x = candle.x + candleWidth / 2
          const y = priceToY(ema)

          if (i === 0) {
            ctx.moveTo(x, y)
          } else {
            // Use quadratic curve for smoothness
            const prevCandle = candles[i - 1]
            const prevX = prevCandle.x + candleWidth / 2
            const prevY = priceToY(emaValues[i - 1])
            const cpX = (prevX + x) / 2
            const cpY = (prevY + y) / 2
            ctx.quadraticCurveTo(prevX, prevY, cpX, cpY)
          }
        })

        // Final point
        const lastCandle = candles[candles.length - 1]
        const lastX = lastCandle.x + candleWidth / 2
        const lastY = priceToY(emaValues[emaValues.length - 1])
        ctx.lineTo(lastX, lastY)

        ctx.stroke()

        // Add glow effect to EMA
        ctx.shadowBlur = 15
        ctx.shadowColor = "rgba(168, 85, 247, 0.6)"
        ctx.stroke()
        ctx.shadowBlur = 0
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    // Set canvas size
    const updateCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
    }

    updateCanvasSize()
    draw()

    window.addEventListener("resize", updateCanvasSize)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", updateCanvasSize)
    }
  }, [])

  return (
    <div className="w-full h-32 sm:h-36 md:h-40 relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-950/90 via-slate-900/90 to-slate-950/90 border border-cyan-500/20 shadow-lg shadow-cyan-500/10">
      <canvas ref={canvasRef} className="w-full h-full" style={{ display: "block" }} />
      {/* Overlay gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent pointer-events-none" />
      {/* EMA Label */}
      <div className="absolute top-2 left-3 text-xs font-mono text-purple-400/80 bg-black/30 px-2 py-1 rounded backdrop-blur-sm">
        EMA(9)
      </div>
    </div>
  )
}
