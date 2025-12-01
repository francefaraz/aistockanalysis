"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Upload, Sparkles, Loader2 } from "lucide-react"
import type { Screen, AnalysisResult } from "@/app/page"

interface UploadScreenProps {
  onNavigate: (screen: Screen) => void
  onAnalysisComplete: (result: AnalysisResult) => void
  onError: () => void
  onInvalidImage: () => void
  canAnalyze: boolean
  analysisCount: number
  isPro: boolean
  onLimitReached: () => void // Added onLimitReached prop
}

export function UploadScreen({
  onNavigate,
  onAnalysisComplete,
  onError,
  onInvalidImage,
  canAnalyze,
  analysisCount,
  isPro,
  onLimitReached, // Added onLimitReached
}: UploadScreenProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setSelectedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAnalyze = async () => {
    if (!selectedImage) return

    if (!canAnalyze) {
      onLimitReached()
      return
    }

    setIsAnalyzing(true)
    console.log("🚀 Starting analysis...")

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ image: selectedImage }),
      })

      console.log("📡 Response status:", response.status)

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        console.error("❌ Analysis failed:", errorData)
        setIsAnalyzing(false)
        // Show more specific error
        alert(`Analysis failed: ${errorData.error || "Unknown error"}\n${errorData.details || errorData.message || ""}`)
        onError()
        return
      }

      const data = await response.json()
      console.log("✅ Analysis complete:", data)

      if (data.error === "invalid_image") {
        setIsAnalyzing(false)
        onInvalidImage()
        return
      }

      // Validate required fields
      if (!data.trend || !data.pattern || !data.signal) {
        console.error("❌ Invalid response data:", data)
        setIsAnalyzing(false)
        alert("Received incomplete analysis data. Please try again.")
        onError()
        return
      }

      const result: AnalysisResult = {
        id: Date.now().toString(),
        date: new Date().toLocaleDateString(),
        trend: data.trend || "Neutral",
        pattern: data.pattern || "No Pattern Detected",
        supportResistance: data.supportResistance || "No key levels detected",
        signal: data.signal || "WAIT",
        suggestedTimeframe: data.suggestedTimeframe || "1D",
        confidence: data.confidence || 50,
      }

      console.log("✅ Result prepared:", result)
      setTimeout(() => {
        setIsAnalyzing(false)
        onAnalysisComplete(result)
      }, 1500)
    } catch (error) {
      console.error("❌ Error analyzing chart:", error)
      setIsAnalyzing(false)
      alert(`Error: ${error instanceof Error ? error.message : "Failed to analyze chart. Please check if the backend server is running."}`)
      onError()
    }
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-background via-background to-accent/5">
      {/* Fixed Top Bar for Mobile */}
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-primary/10">
        <div className="flex items-center justify-between px-4 py-3 max-w-md mx-auto">
          <Button variant="ghost" size="sm" onClick={() => onNavigate("home")} className="hover:bg-accent/50 -ml-2">
            <ArrowLeft className="w-5 h-5 mr-1" />
            Back
          </Button>
          <h2 className="text-sm font-semibold text-muted-foreground">Upload Chart</h2>
          <div className="w-16" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Header */}
      <div className="max-w-md mx-auto px-6 pt-6 pb-4">
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Upload Chart
        </h1>
        <p className="text-muted-foreground">Select a stock chart screenshot to analyze</p>
        {!isPro && (
          <p className="text-sm text-muted-foreground mt-2">
            Daily analyses: {analysisCount} / 3 used
            {!canAnalyze && (
              <span className="text-yellow-500 ml-2">
                (Limit reached.{" "}
                <button onClick={() => onNavigate("pricing")} className="underline">
                  Upgrade to Pro
                </button>
                )
              </span>
            )}
          </p>
        )}
      </div>

      <div className="max-w-md mx-auto space-y-6">
        {/* Image Upload Card */}
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="space-y-4">
            {/* Image Preview */}
            <div className="relative aspect-video rounded-xl border-2 border-dashed border-primary/30 overflow-hidden bg-accent/5">
              {selectedImage ? (
                <img
                  src={selectedImage || "/placeholder.svg"}
                  alt="Selected chart"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                  <Upload className="w-12 h-12 mb-2 text-cyan-400/50" />
                  <p className="text-sm">No image selected</p>
                </div>
              )}
            </div>

            {/* Select Button */}
            <label htmlFor="file-upload">
              <Button
                variant="outline"
                className="w-full border-primary/30 hover:bg-accent/20 hover:border-cyan-500/50 bg-transparent"
                asChild
              >
                <span>
                  <Upload className="w-4 h-4 mr-2" />
                  Select Screenshot
                </span>
              </Button>
              <input id="file-upload" type="file" accept="image/*" onChange={handleImageSelect} className="hidden" />
            </label>

            {/* Analyze Button */}
            <Button
              onClick={handleAnalyze}
              disabled={!selectedImage || isAnalyzing}
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-cyan-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Analyze Chart
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Loading Animation */}
        {isAnalyzing && (
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 animate-in fade-in">
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-cyan-400" />
                </div>
              </div>
              <div className="text-center">
                <h3 className="font-semibold mb-1">AI Analysis in Progress</h3>
                <p className="text-sm text-muted-foreground">Processing chart patterns and generating insights...</p>
              </div>
            </div>
          </Card>
        )}

        {/* Info Card */}
        <Card className="p-4 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border-cyan-500/20">
          <p className="text-sm text-muted-foreground text-center">
            For best results, upload clear chart screenshots with visible price action
          </p>
        </Card>
      </div>
    </div>
  )
}
