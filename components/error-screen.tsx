"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, RefreshCcw } from "lucide-react"
import type { Screen } from "@/app/page"

interface ErrorScreenProps {
  onNavigate: (screen: Screen) => void
}

export function ErrorScreen({ onNavigate }: ErrorScreenProps) {
  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-background via-background to-accent/5 flex items-center justify-center">
      <div className="max-w-md mx-auto w-full">
        <Card className="p-8 bg-card/50 backdrop-blur-sm border-red-500/30 animate-in fade-in slide-in-from-bottom-4">
          <div className="text-center">
            {/* Error Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-500/20 mb-6">
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold mb-3 text-red-500">Something Went Wrong</h1>

            {/* Message */}
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Unable to analyze the chart. This could be due to a network issue or server error. Please try again.
            </p>

            {/* Retry Button */}
            <Button
              onClick={() => onNavigate("upload")}
              className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold shadow-lg shadow-red-500/30"
            >
              <RefreshCcw className="w-4 h-4 mr-2" />
              Retry
            </Button>

            {/* Back to Home */}
            <Button
              onClick={() => onNavigate("home")}
              variant="outline"
              className="w-full mt-3 border-red-500/30 hover:bg-red-500/10 hover:border-red-500/50"
            >
              Back to Home
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
