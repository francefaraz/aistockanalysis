"use client"

import { useState, useEffect } from "react"
import { SplashScreen } from "@/components/splash-screen"
import { HomeScreen } from "@/components/home-screen"
import { UploadScreen } from "@/components/upload-screen"
import { ResultScreen } from "@/components/result-screen"
import { HistoryScreen } from "@/components/history-screen"
import { PricingScreen } from "@/components/pricing-screen"
import { ContactScreen } from "@/components/contact-screen"
import { PicturesScreen } from "@/components/pictures-screen"
import { PatternDetailScreen } from "@/components/pattern-detail-screen"
import { LoginScreen } from "@/components/login-screen"
import { SignupScreen } from "@/components/signup-screen"
import { SettingsScreen } from "@/components/settings-screen"
import { AboutScreen } from "@/components/about-screen"
import { TermsPrivacyScreen } from "@/components/terms-privacy-screen"
import { ErrorScreen } from "@/components/error-screen"
import { InvalidImageScreen } from "@/components/invalid-image-screen"
import { UsageLimitModal } from "@/components/usage-limit-modal"
import { useTheme } from "@/components/theme-provider"

export type AnalysisResult = {
  id: string
  date: string
  trend: string
  pattern: string
  supportResistance: string
  signal: "BUY" | "SELL" | "WAIT"
  suggestedTimeframe: string
  confidence: number
}

export type ChartPattern = {
  id: string
  name: string
  imageUrl: string
  description: string
  meaning: string
  bullishBearish: "bullish" | "bearish" | "neutral"
}

export type Screen =
  | "splash"
  | "home"
  | "upload"
  | "result"
  | "history"
  | "pricing"
  | "contact"
  | "pictures"
  | "patternDetail"
  | "login"
  | "signup"
  | "settings"
  | "about"
  | "termsPrivacy"
  | "error"
  | "invalidImage"

export type AppSettings = {
  theme: "dark" | "light"
  notifications: boolean
  proMode: boolean
  dailyAnalysisCount: number
}

export default function Page() {
  const [showSplash, setShowSplash] = useState(true)
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash")
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(null)
  const [history, setHistory] = useState<AnalysisResult[]>([])
  const [selectedPattern, setSelectedPattern] = useState<ChartPattern | null>(null)
  const [showLimitModal, setShowLimitModal] = useState(false)

  const [settings, setSettings] = useState<AppSettings>({
    theme: "dark",
    notifications: true,
    proMode: false,
    dailyAnalysisCount: 0,
  })

  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setSettings((prev) => ({ ...prev, theme }))
  }, [theme])

  useEffect(() => {
    if (showSplash) {
      const timer = setTimeout(() => {
        setShowSplash(false)
        setCurrentScreen("home")
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [showSplash])

  useEffect(() => {
    const checkAndResetCounter = () => {
      const lastResetDate = localStorage.getItem("lastResetDate")
      const today = new Date().toDateString()

      if (lastResetDate !== today) {
        console.log("[v0] Resetting daily analysis counter")
        setSettings((prev) => ({ ...prev, dailyAnalysisCount: 0 }))
        localStorage.setItem("lastResetDate", today)
      }
    }

    checkAndResetCounter()

    const now = new Date()
    const midnight = new Date(now)
    midnight.setHours(24, 0, 0, 0)
    const timeUntilMidnight = midnight.getTime() - now.getTime()

    const midnightTimeout = setTimeout(() => {
      checkAndResetCounter()
      const dailyInterval = setInterval(checkAndResetCounter, 24 * 60 * 60 * 1000)
      return () => clearInterval(dailyInterval)
    }, timeUntilMidnight)

    return () => clearTimeout(midnightTimeout)
  }, [])

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen)
  }

  const addToHistory = (result: AnalysisResult) => {
    setHistory([result, ...history])
  }

  const viewHistoryItem = (result: AnalysisResult) => {
    setCurrentResult(result)
    setCurrentScreen("result")
  }

  const viewPatternDetail = (pattern: ChartPattern) => {
    setSelectedPattern(pattern)
    setCurrentScreen("patternDetail")
  }

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    const updatedSettings = { ...settings, ...newSettings }
    setSettings(updatedSettings)

    if (newSettings.theme) {
      setTheme(newSettings.theme)
    }
  }

  const clearHistory = () => {
    setHistory([])
  }

  const canAnalyze = settings.proMode || settings.dailyAnalysisCount < 3

  const incrementAnalysisCount = () => {
    if (!settings.proMode) {
      setSettings((prev) => ({ ...prev, dailyAnalysisCount: prev.dailyAnalysisCount + 1 }))
    }
  }

  const handleLimitReached = () => {
    setShowLimitModal(true)
  }

  return (
    <div className="min-h-screen bg-background">
      {currentScreen === "splash" && <SplashScreen />}
      {currentScreen === "home" && <HomeScreen onNavigate={navigateTo} isPro={settings.proMode} />}
      {currentScreen === "upload" && (
        <UploadScreen
          onNavigate={navigateTo}
          onAnalysisComplete={(result) => {
            setCurrentResult(result)
            incrementAnalysisCount()
            setCurrentScreen("result")
          }}
          onError={() => setCurrentScreen("error")}
          onInvalidImage={() => setCurrentScreen("invalidImage")}
          canAnalyze={canAnalyze}
          analysisCount={settings.dailyAnalysisCount}
          isPro={settings.proMode}
          onLimitReached={handleLimitReached}
        />
      )}
      {currentScreen === "result" && currentResult && (
        <ResultScreen
          result={currentResult}
          onNavigate={navigateTo}
          onSaveToHistory={() => {
            addToHistory(currentResult)
          }}
          isPro={settings.proMode}
        />
      )}
      {currentScreen === "history" && (
        <HistoryScreen history={history} onNavigate={navigateTo} onViewItem={viewHistoryItem} />
      )}
      {currentScreen === "pricing" && <PricingScreen onNavigate={navigateTo} />}
      {currentScreen === "contact" && <ContactScreen onNavigate={navigateTo} />}
      {currentScreen === "pictures" && (
        <PicturesScreen onNavigate={navigateTo} onViewPattern={viewPatternDetail} isPro={settings.proMode} />
      )}
      {currentScreen === "patternDetail" && selectedPattern && (
        <PatternDetailScreen pattern={selectedPattern} onNavigate={navigateTo} />
      )}
      {currentScreen === "login" && <LoginScreen onNavigate={navigateTo} />}
      {currentScreen === "signup" && <SignupScreen onNavigate={navigateTo} />}
      {currentScreen === "settings" && (
        <SettingsScreen
          onNavigate={navigateTo}
          settings={settings}
          onUpdateSettings={updateSettings}
          onClearHistory={clearHistory}
        />
      )}
      {currentScreen === "about" && <AboutScreen onNavigate={navigateTo} />}
      {currentScreen === "termsPrivacy" && <TermsPrivacyScreen onNavigate={navigateTo} />}
      {currentScreen === "error" && <ErrorScreen onNavigate={navigateTo} />}
      {currentScreen === "invalidImage" && <InvalidImageScreen onNavigate={navigateTo} />}
      {showLimitModal && (
        <UsageLimitModal
          onClose={() => setShowLimitModal(false)}
          onUpgrade={() => {
            setShowLimitModal(false)
            navigateTo("pricing")
          }}
        />
      )}
    </div>
  )
}
