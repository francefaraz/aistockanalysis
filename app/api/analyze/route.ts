import { NextResponse } from "next/server"
import { API_ENDPOINTS } from "@/lib/api-config"

export async function POST(request: Request) {
  try {
    console.log("📥 Frontend API: Analyze request received")
    const body = await request.json()
    const { image, ticker, timeframe } = body

    if (!image) {
      console.error("❌ Frontend API: No image provided")
      return NextResponse.json({ error: "No image provided" }, { status: 400 })
    }

    console.log("🔄 Frontend API: Calling backend at", API_ENDPOINTS.analyze)
    // Call Express backend
    const response = await fetch(API_ENDPOINTS.analyze, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ image, ticker, timeframe }),
    })

    console.log("📡 Frontend API: Backend response status:", response.status)

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error("❌ Frontend API: Backend error:", errorData)
      return NextResponse.json(
        { error: errorData.error || "Analysis failed", message: errorData.message },
        { status: response.status }
      )
    }

    const data = await response.json()
    console.log("✅ Frontend API: Backend response received:", {
      trend: data.trend,
      pattern: data.pattern,
      signal: data.signal,
      confidence: data.confidence,
    })

    // Return data in format expected by frontend
    const frontendResponse = {
      trend: data.trend,
      pattern: data.pattern,
      supportResistance: data.supportResistance,
      signal: data.signal,
      suggestedTimeframe: data.suggestedTimeframe,
      confidence: data.confidence,
    }

    console.log("✅ Frontend API: Sending response to frontend")
    return NextResponse.json(frontendResponse)
  } catch (error) {
    console.error("❌ Frontend API: Error:", error)
    // If backend is not available, return error
    if (error instanceof TypeError && error.message.includes("fetch")) {
      console.error("❌ Frontend API: Backend connection failed - is the server running?")
      return NextResponse.json(
        { 
          error: "Backend server is not available. Please make sure the Express backend is running on port 5000.",
          details: error.message 
        },
        { status: 503 }
      )
    }
    return NextResponse.json({ 
      error: "Analysis failed. Please try again.",
      details: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 })
  }
}
