"use client"

import { Card } from "@/components/ui/card"
import { Megaphone } from "lucide-react"

interface AdsBannerProps {
  isPro: boolean
}

export function AdsBanner({ isPro }: AdsBannerProps) {
  if (isPro) {
    return null
  }

  return (
    <Card className="w-full max-w-md mx-auto bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border-gray-700/50 overflow-hidden">
      <div className="flex items-center justify-center h-[50px] gap-2 px-4">
        <Megaphone className="w-4 h-4 text-gray-400" />
        <div className="flex-1 text-center">
          <p className="text-xs text-gray-400 font-medium">Advertisement Space</p>
          <p className="text-[10px] text-gray-500">320x50 Banner Placeholder</p>
        </div>
        <div className="text-[10px] text-gray-500 px-2 py-1 rounded bg-gray-800/50 border border-gray-700/50">AD</div>
      </div>
    </Card>
  )
}
