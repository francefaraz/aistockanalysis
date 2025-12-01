"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import type { Screen, ChartPattern } from "@/app/page"
import { AdsBanner } from "./ads-banner"

interface PicturesScreenProps {
  onNavigate: (screen: Screen) => void
  onViewPattern: (pattern: ChartPattern) => void
  isPro: boolean
}

const chartPatterns: ChartPattern[] = [
  {
    id: "1",
    name: "Hammer",
    imageUrl: "/hammer-candlestick-pattern-chart.jpg",
    description: "A bullish reversal pattern that forms after a downtrend",
    meaning: "Indicates potential trend reversal from bearish to bullish",
    bullishBearish: "bullish",
  },
  {
    id: "2",
    name: "Doji",
    imageUrl: "/doji-candlestick-pattern-chart.jpg",
    description: "Indicates market indecision between buyers and sellers",
    meaning: "Suggests potential trend reversal or continuation depending on context",
    bullishBearish: "neutral",
  },
  {
    id: "3",
    name: "Engulfing",
    imageUrl: "/engulfing-candlestick-pattern-chart.jpg",
    description: "A reversal pattern where one candle engulfs the previous one",
    meaning: "Bullish engulfing suggests upward reversal, bearish engulfing suggests downward reversal",
    bullishBearish: "bullish",
  },
  {
    id: "4",
    name: "Morning Star",
    imageUrl: "/morning-star-candlestick-pattern-chart.jpg",
    description: "A bullish reversal pattern with three candles",
    meaning: "Indicates potential trend reversal from bearish to bullish after downtrend",
    bullishBearish: "bullish",
  },
  {
    id: "5",
    name: "Evening Star",
    imageUrl: "/evening-star-candlestick-pattern-chart.jpg",
    description: "A bearish reversal pattern with three candles",
    meaning: "Indicates potential trend reversal from bullish to bearish after uptrend",
    bullishBearish: "bearish",
  },
  {
    id: "6",
    name: "Shooting Star",
    imageUrl: "/shooting-star-candlestick-pattern.jpg",
    description: "A bearish reversal pattern that forms after an uptrend",
    meaning: "Indicates potential reversal from bullish to bearish trend",
    bullishBearish: "bearish",
  },
  {
    id: "7",
    name: "Triangle",
    imageUrl: "/triangle-chart-pattern-ascending-descending.jpg",
    description: "A continuation pattern where price consolidates in a triangular shape",
    meaning: "Indicates potential breakout in the direction of the prior trend",
    bullishBearish: "neutral",
  },
  {
    id: "8",
    name: "Flag",
    imageUrl: "/flag-chart-pattern-trading.jpg",
    description: "A short-term continuation pattern following a sharp price movement",
    meaning: "Suggests the trend will continue after a brief consolidation",
    bullishBearish: "neutral",
  },
  {
    id: "9",
    name: "Wedge",
    imageUrl: "/wedge-chart-pattern-rising-falling.jpg",
    description: "A reversal pattern formed by converging trendlines",
    meaning: "Rising wedge is bearish, falling wedge is bullish",
    bullishBearish: "neutral",
  },
]

export function PicturesScreen({ onNavigate, onViewPattern, isPro }: PicturesScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-accent/5 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => onNavigate("home")} className="hover:bg-accent/50">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Learn Chart Patterns
            </h1>
            <p className="text-muted-foreground mt-1">Master technical analysis patterns</p>
          </div>
        </div>

        {/* Pattern Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {chartPatterns.map((pattern) => (
            <Card
              key={pattern.id}
              className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 cursor-pointer group"
              onClick={() => onViewPattern(pattern)}
            >
              <div className="aspect-square bg-accent/10 relative overflow-hidden">
                <img
                  src={pattern.imageUrl || "/placeholder.svg"}
                  alt={pattern.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Color indicator badge */}
                <div
                  className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-semibold ${
                    pattern.bullishBearish === "bullish"
                      ? "bg-green-500/80 text-white"
                      : pattern.bullishBearish === "bearish"
                        ? "bg-red-500/80 text-white"
                        : "bg-gray-500/80 text-white"
                  }`}
                >
                  {pattern.bullishBearish === "bullish" ? "↑" : pattern.bullishBearish === "bearish" ? "↓" : "↔"}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg text-center">{pattern.name}</h3>
                <p className="text-xs text-muted-foreground text-center mt-1 line-clamp-2">{pattern.description}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Ads Banner */}
        <div className="mt-8">
          <AdsBanner isPro={isPro} />
        </div>
      </div>
    </div>
  )
}
