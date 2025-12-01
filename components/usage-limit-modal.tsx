"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, Sparkles, X } from "lucide-react"

interface UsageLimitModalProps {
  onClose: () => void
  onUpgrade: () => void
}

export function UsageLimitModal({ onClose, onUpgrade }: UsageLimitModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <Card className="max-w-md w-full p-6 bg-card border-primary/20 shadow-2xl shadow-cyan-500/20 animate-in zoom-in-95">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-yellow-500/20">
              <AlertCircle className="w-6 h-6 text-yellow-500" />
            </div>
            <h2 className="text-xl font-bold">Free Limit Reached</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-accent/50 -mt-2 -mr-2">
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="space-y-4">
          <p className="text-muted-foreground">
            You've used all 3 free analyses for today. Upgrade to Pro for unlimited analyses and higher accuracy!
          </p>

          <div className="p-4 rounded-lg bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-purple-400 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm mb-1">Pro Features</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Unlimited daily analyses</li>
                  <li>• Higher accuracy predictions</li>
                  <li>• Priority support</li>
                  <li>• Advanced pattern detection</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              onClick={onClose}
              variant="outline"
              className="flex-1 border-primary/30 hover:bg-accent/20 bg-transparent"
            >
              Cancel
            </Button>
            <Button
              onClick={onUpgrade}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-cyan-500/30"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Upgrade Now
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
