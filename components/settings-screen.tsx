"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, Moon, Sun, Bell, BellOff, Trash2, Info, FileText, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { Screen } from "@/app/page"
import type { AppSettings } from "@/app/page"

interface SettingsScreenProps {
  onNavigate: (screen: Screen) => void
  settings: AppSettings
  onUpdateSettings: (settings: Partial<AppSettings>) => void
  onClearHistory: () => void
}

export function SettingsScreen({ onNavigate, settings, onUpdateSettings, onClearHistory }: SettingsScreenProps) {
  const { toast } = useToast()

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-background via-background to-accent/5">
      {/* Header */}
      <div className="max-w-md mx-auto mb-6">
        <Button variant="ghost" size="sm" onClick={() => onNavigate("home")} className="mb-4 hover:bg-accent/50">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Settings
        </h1>
        <p className="text-muted-foreground">Customize your app experience</p>
      </div>

      <div className="max-w-md mx-auto space-y-4">
        {/* Theme Toggle */}
        <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {settings.theme === "dark" ? (
                <Moon className="w-5 h-5 text-cyan-400" />
              ) : (
                <Sun className="w-5 h-5 text-yellow-400" />
              )}
              <div>
                <h3 className="font-semibold">Theme</h3>
                <p className="text-sm text-muted-foreground">
                  {settings.theme === "dark" ? "Dark Mode" : "Light Mode"}
                </p>
              </div>
            </div>
            <Switch
              checked={settings.theme === "dark"}
              onCheckedChange={(checked) => onUpdateSettings({ theme: checked ? "dark" : "light" })}
            />
          </div>
        </Card>

        {/* Notifications Toggle */}
        <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {settings.notifications ? (
                <Bell className="w-5 h-5 text-cyan-400" />
              ) : (
                <BellOff className="w-5 h-5 text-muted-foreground" />
              )}
              <div>
                <h3 className="font-semibold">Notifications</h3>
                <p className="text-sm text-muted-foreground">{settings.notifications ? "Enabled" : "Disabled"}</p>
              </div>
            </div>
            <Switch
              checked={settings.notifications}
              onCheckedChange={(checked) => {
                onUpdateSettings({ notifications: checked })
                toast({
                  title: checked ? "Notifications Enabled" : "Notifications Disabled",
                  description: checked
                    ? "You'll receive updates about your analyses"
                    : "You won't receive any notifications",
                  duration: 2000,
                })
              }}
            />
          </div>
        </Card>

        {/* Pro Mode Toggle (Mock) */}
        <Card className="p-4 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border-purple-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <div>
                <h3 className="font-semibold">Use Pro Mode (Mock)</h3>
                <p className="text-sm text-muted-foreground">
                  {settings.proMode ? "Unlimited analyses" : "3 analyses/day"}
                </p>
              </div>
            </div>
            <Switch checked={settings.proMode} onCheckedChange={(checked) => onUpdateSettings({ proMode: checked })} />
          </div>
        </Card>

        {/* Clear History Button */}
        <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/20">
          <Button
            onClick={onClearHistory}
            variant="outline"
            className="w-full border-red-500/30 hover:bg-red-500/10 hover:border-red-500/50 text-red-500 bg-transparent"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear History
          </Button>
        </Card>

        {/* Navigation Buttons */}
        <div className="space-y-3">
          <Button
            onClick={() => onNavigate("about")}
            variant="outline"
            className="w-full border-cyan-500/30 hover:bg-cyan-500/10 hover:border-cyan-500/50"
          >
            <Info className="w-4 h-4 mr-2" />
            About
          </Button>

          <Button
            onClick={() => onNavigate("termsPrivacy")}
            variant="outline"
            className="w-full border-purple-500/30 hover:bg-purple-500/10 hover:border-purple-500/50"
          >
            <FileText className="w-4 h-4 mr-2" />
            Terms & Privacy
          </Button>
        </div>

        {/* Return to Home */}
        <Button
          onClick={() => onNavigate("home")}
          className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-cyan-500/30"
        >
          Return to Home
        </Button>
      </div>
    </div>
  )
}
