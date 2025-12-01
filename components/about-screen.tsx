"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Sparkles } from "lucide-react"
import type { Screen } from "@/app/page"

interface AboutScreenProps {
  onNavigate: (screen: Screen) => void
}

export function AboutScreen({ onNavigate }: AboutScreenProps) {
  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-background via-background to-accent/5">
      {/* Header */}
      <div className="max-w-md mx-auto mb-6">
        <Button variant="ghost" size="sm" onClick={() => onNavigate("settings")} className="mb-4 hover:bg-accent/50">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Settings
        </Button>
      </div>

      <div className="max-w-md mx-auto space-y-6">
        {/* App Logo */}
        <div className="text-center">
          <div className="relative mb-4 inline-block">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
            <div className="relative bg-gradient-to-br from-cyan-500 via-purple-500 to-cyan-500 p-4 rounded-3xl shadow-2xl shadow-cyan-500/20">
              <Sparkles className="w-16 h-16 text-white" strokeWidth={2} />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            AI Stock Vision
          </h1>
          <p className="text-muted-foreground text-lg mb-1">Version 1.0.0</p>
        </div>

        {/* Description Card */}
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <h2 className="text-xl font-semibold mb-4 text-cyan-400">About This App</h2>
          <p className="text-muted-foreground leading-relaxed">
            AI Stock Vision analyzes chart screenshots using rule-based candlestick logic and advanced pattern
            recognition algorithms.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-4">
            This app is designed for educational purposes to help traders understand technical analysis patterns and
            market trends.
          </p>
        </Card>

        {/* Disclaimer Card */}
        <Card className="p-6 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20">
          <h3 className="font-semibold mb-2 text-yellow-400">Important Disclaimer</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This app provides educational information only and is NOT financial advice. Always conduct your own research
            and consult with a qualified financial advisor before making any trading decisions.
          </p>
        </Card>

        {/* Back Button */}
        <Button
          onClick={() => onNavigate("settings")}
          className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-cyan-500/30"
        >
          Back to Settings
        </Button>
      </div>
    </div>
  )
}
