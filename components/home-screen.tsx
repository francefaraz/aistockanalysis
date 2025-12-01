"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { TrendingUp, History, CreditCard, Mail, Sparkles, ImageIcon, LogIn, UserPlus, Settings } from "lucide-react"
import type { Screen } from "@/app/page"
import { AdsBanner } from "./ads-banner"
import { AnimatedGraph } from "./animated-graph"

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void
  isPro: boolean
}

export function HomeScreen({ onNavigate, isPro }: HomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col p-6 bg-gradient-to-b from-background via-background to-accent/5">
      <div className="max-w-md mx-auto w-full mb-4">
        <div className="flex justify-end">
          <Button variant="ghost" size="icon" onClick={() => onNavigate("settings")} className="hover:bg-accent/50">
            <Settings className="w-5 h-5 text-cyan-400" />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full">
        {/* Logo and Title */}
        <div className="text-center mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="relative mb-4 inline-block">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
            <div className="relative bg-gradient-to-br from-cyan-500 via-purple-500 to-cyan-500 p-4 rounded-3xl shadow-2xl shadow-cyan-500/20">
              <Sparkles className="w-16 h-16 text-white" strokeWidth={2} />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            AI Stock Vision
          </h1>
          <p className="text-muted-foreground text-lg">Powered by Advanced AI Analysis</p>
        </div>

        {/* Animated Graph */}
        <div className="w-full mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          <AnimatedGraph />
        </div>

        {/* Main Action Card */}
        <Card className="w-full p-6 sm:p-8 mb-8 bg-card/50 backdrop-blur-sm border-primary/20 shadow-xl shadow-primary/10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          <div className="text-center mb-6">
            <TrendingUp className="w-12 h-12 mx-auto mb-3 text-cyan-400" strokeWidth={2} />
            <h2 className="text-2xl font-bold mb-2">Analyze Your Charts</h2>
            <p className="text-muted-foreground text-balance">
              Upload stock chart screenshots and get instant AI-powered trading insights
            </p>
          </div>
          <div className="w-full px-2 sm:px-0">
            <Button
              onClick={() => onNavigate("upload")}
              size="lg"
              className="w-full min-h-[56px] bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold text-base sm:text-lg shadow-lg shadow-cyan-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/40 hover:scale-105 px-4 py-3"
            >
              <TrendingUp className="w-5 h-5 mr-2 flex-shrink-0" />
              <span className="truncate">Upload Chart Screenshot</span>
            </Button>
          </div>
        </Card>

        {/* Navigation Grid */}
        <div className="grid grid-cols-2 gap-4 w-full mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <button
            onClick={() => onNavigate("pictures")}
            className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-cyan-500/50 hover:bg-accent/10 transition-all duration-300 hover:scale-105"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
              <ImageIcon className="w-6 h-6 text-cyan-400" />
            </div>
            <span className="text-sm font-medium">Pictures</span>
          </button>

          <button
            onClick={() => onNavigate("history")}
            className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-cyan-500/50 hover:bg-accent/10 transition-all duration-300 hover:scale-105"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
              <History className="w-6 h-6 text-cyan-400" />
            </div>
            <span className="text-sm font-medium">History</span>
          </button>

          <button
            onClick={() => onNavigate("pricing")}
            className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-purple-500/50 hover:bg-accent/10 transition-all duration-300 hover:scale-105"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-purple-400" />
            </div>
            <span className="text-sm font-medium">Pricing</span>
          </button>

          <button
            onClick={() => onNavigate("contact")}
            className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-cyan-500/50 hover:bg-accent/10 transition-all duration-300 hover:scale-105"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
              <Mail className="w-6 h-6 text-cyan-400" />
            </div>
            <span className="text-sm font-medium">Contact</span>
          </button>
        </div>

        <div className="w-full space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
          <Button
            onClick={() => onNavigate("login")}
            variant="outline"
            className="w-full border-cyan-500/30 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all duration-300"
          >
            <LogIn className="w-4 h-4 mr-2" />
            Login
          </Button>
          <Button
            onClick={() => onNavigate("signup")}
            variant="outline"
            className="w-full border-purple-500/30 hover:border-purple-500 hover:bg-purple-500/10 transition-all duration-300"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Sign Up
          </Button>
        </div>

        {/* Footer */}
      </div>

      <div className="mt-auto pt-6">
        <AdsBanner isPro={isPro} />
      </div>
    </div>
  )
}
