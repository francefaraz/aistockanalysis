"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, TrendingUp, Save, Sparkles, Crown } from "lucide-react"
import type { Screen, AnalysisResult } from "@/app/page"
import { useState } from "react"
import { AdsBanner } from "./ads-banner"

interface ResultScreenProps {
  result: AnalysisResult
  onNavigate: (screen: Screen) => void
  onSaveToHistory: () => void
  isPro: boolean
}

export function ResultScreen({ result, onNavigate, onSaveToHistory, isPro }: ResultScreenProps) {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    onSaveToHistory()
    setSaved(true)
  }

  const getSignalColor = (signal: string) => {
    switch (signal) {
      case "BUY":
        return "from-green-500 to-emerald-500"
      case "SELL":
        return "from-red-500 to-rose-500"
      case "WAIT":
        return "from-yellow-500 to-orange-500"
      default:
        return "from-cyan-500 to-purple-500"
    }
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-background via-background to-accent/5">
      {/* Header */}
      <div className="max-w-md mx-auto mb-6">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" size="sm" onClick={() => onNavigate("home")} className="hover:bg-accent/50">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          {isPro && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30">
              <Crown className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-semibold text-purple-400">Pro</span>
            </div>
          )}
        </div>
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Analysis Results
        </h1>
        <p className="text-muted-foreground">AI-powered trading insights</p>
      </div>

      <div className="max-w-md mx-auto space-y-4">
        {/* Signal Card */}
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 animate-in fade-in slide-in-from-bottom-4">
          <div className="text-center mb-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 mb-4">
              <Sparkles className="w-10 h-10 text-cyan-400" />
            </div>
            <h2 className="text-lg font-semibold text-muted-foreground mb-2">Trading Signal</h2>
            <div
              className={`text-5xl font-bold bg-gradient-to-r ${getSignalColor(result.signal)} bg-clip-text text-transparent`}
            >
              {result.signal}
            </div>
          </div>
          {/* Confidence Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Confidence</span>
              <span className="font-semibold">{result.confidence}%</span>
            </div>
            <div className="h-2 bg-accent rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${getSignalColor(result.signal)} transition-all duration-1000`}
                style={{ width: `${result.confidence}%` }}
              />
            </div>
          </div>
        </Card>

        {/* Details Grid */}
        <div className="grid grid-cols-1 gap-4 animate-in fade-in slide-in-from-bottom-4 delay-150">
          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <h3 className="text-sm font-semibold text-cyan-400 mb-1">Trend</h3>
            <p className="text-lg font-medium">{result.trend}</p>
          </Card>

          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <h3 className="text-sm font-semibold text-purple-400 mb-1">Pattern</h3>
            <p className="text-lg font-medium">{result.pattern}</p>
          </Card>

          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <h3 className="text-sm font-semibold text-cyan-400 mb-1">Support / Resistance</h3>
            <p className="text-lg font-medium">{result.supportResistance}</p>
          </Card>

          <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
            <h3 className="text-sm font-semibold text-purple-400 mb-1">Suggested Timeframe</h3>
            <p className="text-lg font-medium">{result.suggestedTimeframe}</p>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4 pt-4 animate-in fade-in slide-in-from-bottom-4 delay-300">
          <Button
            onClick={() => onNavigate("upload")}
            variant="outline"
            className="border-primary/30 hover:bg-accent/20 hover:border-cyan-500/50"
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            Analyze New
          </Button>
          <Button
            onClick={handleSave}
            disabled={saved}
            className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-cyan-500/30 disabled:opacity-50"
          >
            <Save className="w-4 h-4 mr-2" />
            {saved ? "Saved!" : "Save to History"}
          </Button>
        </div>

        {/* Disclaimer */}
        <Card className="p-4 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20">
          <p className="text-xs text-muted-foreground text-center">
            ⚠️ This is AI-generated analysis. Always do your own research before trading.
          </p>
        </Card>

        {/* Ads Banner */}
        <div className="mt-6">
          <AdsBanner isPro={isPro} />
        </div>
      </div>
    </div>
  )
}
