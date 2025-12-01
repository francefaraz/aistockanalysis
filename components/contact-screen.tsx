"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Mail, MessageCircle, Send } from "lucide-react"
import type { Screen } from "@/app/page"

interface ContactScreenProps {
  onNavigate: (screen: Screen) => void
}

export function ContactScreen({ onNavigate }: ContactScreenProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Contact form submitted:", { name, email, message })
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setName("")
      setEmail("")
      setMessage("")
    }, 3000)
  }

  const handleWhatsApp = () => {
    window.open("https://wa.me/1234567890", "_blank")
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
            <Mail className="w-5 h-5 text-cyan-400" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Contact Us
          </h1>
        </div>
        <p className="text-muted-foreground">Get in touch with our support team</p>
      </div>

      <div className="max-w-md mx-auto space-y-4">
        {/* WhatsApp Card */}
        <Card className="p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm border-green-500/20 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-green-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg">Chat on WhatsApp</h3>
              <p className="text-sm text-muted-foreground">Get instant support</p>
            </div>
          </div>
          <Button
            onClick={handleWhatsApp}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold shadow-lg shadow-green-500/30"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Open WhatsApp
          </Button>
        </Card>

        {/* Email Form */}
        <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 animate-in fade-in slide-in-from-bottom-4 delay-150">
          <h3 className="font-semibold text-lg mb-4">Send us a message</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
                className="bg-background/50 border-primary/20 focus:border-cyan-500/50"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="bg-background/50 border-primary/20 focus:border-cyan-500/50"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help you?"
                rows={5}
                required
                className="bg-background/50 border-primary/20 focus:border-cyan-500/50 resize-none"
              />
            </div>

            <Button
              type="submit"
              disabled={sent}
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold shadow-lg shadow-cyan-500/30 disabled:opacity-50"
            >
              {sent ? (
                <>
                  <span>Message Sent! ✓</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </>
              )}
            </Button>
          </form>
        </Card>

        {/* Response Time */}
        <Card className="p-4 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border-cyan-500/20">
          <p className="text-sm text-center text-muted-foreground">We typically respond within 24 hours</p>
        </Card>
      </div>
    </div>
  )
}
