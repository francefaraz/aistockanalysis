"use client"

import { Sparkles } from "lucide-react"

export function SplashScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-background via-background to-accent/10">
      <div className="text-center animate-in fade-in duration-1000">
        {/* Logo */}
        <div className="relative mb-6 inline-block">
          <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full animate-pulse" />
          <div className="relative bg-gradient-to-br from-cyan-500 via-purple-500 to-cyan-500 p-6 rounded-3xl shadow-2xl shadow-cyan-500/30">
            <Sparkles className="w-20 h-20 text-white animate-pulse" strokeWidth={2} />
          </div>
        </div>

        {/* App Name */}
        <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-in slide-in-from-bottom-4 duration-700">
          AI Stock Vision
        </h1>

        {/* Subtext */}
        <p className="text-xl text-muted-foreground animate-in slide-in-from-bottom-4 duration-700 delay-200">
          Smart Chart Analysis
        </p>

        {/* Loading Indicator */}
        <div className="mt-8 flex justify-center">
          <div className="w-8 h-8 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
        </div>
      </div>
    </div>
  )
}
