"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, History, TrendingUp } from "lucide-react"
import type { Screen, AnalysisResult } from "@/app/page"

interface HistoryScreenProps {
  history: AnalysisResult[]
  onNavigate: (screen: Screen) => void
  onViewItem: (result: AnalysisResult) => void
}

export function HistoryScreen({ history, onNavigate, onViewItem }: HistoryScreenProps) {
  const getSignalColor = (signal: string) => {
    switch (signal) {
      case "BUY":
        return "text-green-400 bg-green-500/10 border-green-500/30"
      case "SELL":
        return "text-red-400 bg-red-500/10 border-red-500/30"
      case "WAIT":
        return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30"
      default:
        return "text-cyan-400 bg-cyan-500/10 border-cyan-500/30"
    }
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-background via-background to-accent/5">
      {/* Header */}
      <div className="max-w-md mx-auto mb-6">
        <Button variant="ghost" size="sm" onClick={() => onNavigate("home")} className="mb-4 hover:bg-accent/50">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
            <History className="w-5 h-5 text-cyan-400" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            History
          </h1>
        </div>
        <p className="text-muted-foreground">View your past analysis results</p>
      </div>

      <div className="max-w-md mx-auto space-y-4">
        {history.length === 0 ? (
          <Card className="p-12 bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="text-center">
              <History className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
              <h3 className="font-semibold mb-2 text-lg">No History Yet</h3>
              <p className="text-sm text-muted-foreground mb-6">Start analyzing charts to build your history</p>
              <Button
                onClick={() => onNavigate("upload")}
                className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-cyan-500/30"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Analyze Chart
              </Button>
            </div>
          </Card>
        ) : (
          history.map((item, index) => (
            <Card
              key={item.id}
              className="p-4 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-cyan-500/50 transition-all cursor-pointer hover:scale-[1.02] animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => onViewItem(item)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-muted-foreground">{item.date}</span>
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-md border ${getSignalColor(item.signal)}`}
                    >
                      {item.signal}
                    </span>
                  </div>
                  <p className="font-medium mb-1">{item.trend}</p>
                  <p className="text-sm text-muted-foreground">Pattern: {item.pattern}</p>
                </div>
                <div className="text-right ml-4">
                  <div className="text-2xl font-bold text-cyan-400">{item.confidence}%</div>
                  <p className="text-xs text-muted-foreground">Confidence</p>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
