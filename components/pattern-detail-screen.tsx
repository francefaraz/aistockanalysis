"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { Screen, ChartPattern } from "@/app/page"

interface PatternDetailScreenProps {
  pattern: ChartPattern
  onNavigate: (screen: Screen) => void
}

export function PatternDetailScreen({ pattern, onNavigate }: PatternDetailScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-accent/5 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => onNavigate("pictures")} className="hover:bg-accent/50">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            {pattern.name}
          </h1>
        </div>

        {/* Pattern Image */}
        <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 mb-6">
          <div className="aspect-video bg-accent/10 relative">
            <img
              src={pattern.imageUrl || "/placeholder.svg"}
              alt={pattern.name}
              className="w-full h-full object-contain p-8"
            />
          </div>
        </Card>

        {/* Pattern Type Badge */}
        <div className="mb-6">
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${
              pattern.bullishBearish === "bullish"
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : pattern.bullishBearish === "bearish"
                  ? "bg-red-500/20 text-red-400 border border-red-500/30"
                  : "bg-gray-500/20 text-gray-400 border border-gray-500/30"
            }`}
          >
            {pattern.bullishBearish === "bullish" ? (
              <TrendingUp className="w-4 h-4" />
            ) : pattern.bullishBearish === "bearish" ? (
              <TrendingDown className="w-4 h-4" />
            ) : (
              <Minus className="w-4 h-4" />
            )}
            {pattern.bullishBearish === "bullish"
              ? "Bullish Pattern"
              : pattern.bullishBearish === "bearish"
                ? "Bearish Pattern"
                : "Neutral Pattern"}
          </div>
        </div>

        {/* Description Card */}
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 mb-4">
          <h2 className="text-xl font-bold mb-3 text-cyan-400">Description</h2>
          <p className="text-muted-foreground leading-relaxed">{pattern.description}</p>
        </Card>

        {/* Meaning Card */}
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 mb-4">
          <h2 className="text-xl font-bold mb-3 text-purple-400">Trading Meaning</h2>
          <p className="text-muted-foreground leading-relaxed">{pattern.meaning}</p>
        </Card>

        {/* Example Section */}
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 mb-6">
          <h2 className="text-xl font-bold mb-3 text-cyan-400">How to Trade</h2>
          <div className="space-y-3 text-muted-foreground">
            {pattern.bullishBearish === "bullish" && (
              <>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-green-400 text-xs font-bold">1</span>
                  </div>
                  <p>Look for this pattern at the end of a downtrend or consolidation phase</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-green-400 text-xs font-bold">2</span>
                  </div>
                  <p>Consider entering a long position when price breaks above the pattern</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-green-400 text-xs font-bold">3</span>
                  </div>
                  <p>Place stop loss below the pattern's lowest point</p>
                </div>
              </>
            )}
            {pattern.bullishBearish === "bearish" && (
              <>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-400 text-xs font-bold">1</span>
                  </div>
                  <p>Look for this pattern at the end of an uptrend or near resistance levels</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-400 text-xs font-bold">2</span>
                  </div>
                  <p>Consider entering a short position when price breaks below the pattern</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-red-400 text-xs font-bold">3</span>
                  </div>
                  <p>Place stop loss above the pattern's highest point</p>
                </div>
              </>
            )}
            {pattern.bullishBearish === "neutral" && (
              <>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-gray-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-gray-400 text-xs font-bold">1</span>
                  </div>
                  <p>This pattern indicates indecision or consolidation in the market</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-gray-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-gray-400 text-xs font-bold">2</span>
                  </div>
                  <p>Wait for a confirmed breakout direction before entering a position</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-gray-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-gray-400 text-xs font-bold">3</span>
                  </div>
                  <p>Use additional indicators to confirm the breakout direction</p>
                </div>
              </>
            )}
          </div>
        </Card>

        {/* Back Button */}
        <Button
          onClick={() => onNavigate("pictures")}
          className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600"
        >
          Back to Patterns
        </Button>
      </div>
    </div>
  )
}
