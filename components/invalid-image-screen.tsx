"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ImageOff, ArrowLeft } from "lucide-react"
import type { Screen } from "@/app/page"

interface InvalidImageScreenProps {
  onNavigate: (screen: Screen) => void
}

export function InvalidImageScreen({ onNavigate }: InvalidImageScreenProps) {
  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-background via-background to-accent/5 flex items-center justify-center">
      <div className="max-w-md mx-auto w-full">
        <Card className="p-8 bg-card/50 backdrop-blur-sm border-yellow-500/30 animate-in fade-in slide-in-from-bottom-4">
          <div className="text-center">
            {/* Invalid Image Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-yellow-500/20 mb-6">
              <ImageOff className="w-10 h-10 text-yellow-500" />
            </div>

            {/* Title */}
            <h1 className="text-3xl font-bold mb-3 text-yellow-500">Invalid Chart Image</h1>

            {/* Message */}
            <p className="text-muted-foreground mb-8 leading-relaxed">
              This doesn't look like a trading chart. Please upload a clear screenshot of a stock chart with visible
              candlesticks or price action.
            </p>

            {/* Tips */}
            <Card className="p-4 mb-6 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20 text-left">
              <h3 className="font-semibold mb-2 text-sm text-yellow-400">Tips for Better Results:</h3>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                <li>Use clear, high-quality chart screenshots</li>
                <li>Ensure candlesticks or price bars are visible</li>
                <li>Include time frames and price labels</li>
                <li>Avoid blurry or cropped images</li>
              </ul>
            </Card>

            {/* Back Button */}
            <Button
              onClick={() => onNavigate("upload")}
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold shadow-lg shadow-yellow-500/30"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Upload
            </Button>

            {/* Home Button */}
            <Button
              onClick={() => onNavigate("home")}
              variant="outline"
              className="w-full mt-3 border-yellow-500/30 hover:bg-yellow-500/10 hover:border-yellow-500/50"
            >
              Go to Home
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
