"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Check, Sparkles, Zap } from "lucide-react"
import type { Screen } from "@/app/page"

interface PricingScreenProps {
  onNavigate: (screen: Screen) => void
}

export function PricingScreen({ onNavigate }: PricingScreenProps) {
  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-background via-background to-accent/5">
      {/* Header */}
      <div className="max-w-md mx-auto mb-6">
        <Button variant="ghost" size="sm" onClick={() => onNavigate("home")} className="mb-4 hover:bg-accent/50">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Pricing Plans
        </h1>
        <p className="text-muted-foreground">Choose the plan that fits your trading needs</p>
      </div>

      <div className="max-w-md mx-auto space-y-4">
        {/* Free Plan */}
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Free</h3>
                <p className="text-sm text-muted-foreground">Get started</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">₹0</div>
              <p className="text-xs text-muted-foreground">forever</p>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-cyan-400" />
              <span>3 analyses per day</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-cyan-400" />
              <span>Basic pattern recognition</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-cyan-400" />
              <span>Standard accuracy</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-cyan-400" />
              <span>Analysis history</span>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full border-primary/30 hover:bg-accent/20 hover:border-cyan-500/50 bg-transparent"
          >
            Current Plan
          </Button>
        </Card>

        {/* Pro Plan */}
        <Card className="p-6 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-cyan-500/10 backdrop-blur-sm border-cyan-500/30 relative overflow-hidden animate-in fade-in slide-in-from-bottom-4 delay-150">
          {/* Popular Badge */}
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 text-xs font-semibold bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-full shadow-lg shadow-cyan-500/30">
              Popular
            </span>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Pro</h3>
                <p className="text-sm text-muted-foreground">Unlimited power</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                ₹199
              </div>
              <p className="text-xs text-muted-foreground">/month</p>
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-cyan-400" />
              <span className="font-medium">Unlimited analyses</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-cyan-400" />
              <span className="font-medium">Advanced AI models</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-cyan-400" />
              <span className="font-medium">Higher accuracy (up to 95%)</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-cyan-400" />
              <span className="font-medium">Real-time alerts</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-cyan-400" />
              <span className="font-medium">Priority support</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Check className="w-4 h-4 text-cyan-400" />
              <span className="font-medium">Export analysis reports</span>
            </div>
          </div>

          <Button className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold text-lg shadow-lg shadow-cyan-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/40 hover:scale-105">
            <Zap className="w-4 h-4 mr-2" />
            Upgrade Now
          </Button>
        </Card>

        {/* Money Back Guarantee */}
        <Card className="p-4 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
          <p className="text-sm text-center">30-day money-back guarantee • Cancel anytime</p>
        </Card>
      </div>
    </div>
  )
}
