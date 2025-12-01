import { NextResponse } from "next/server"
import { API_ENDPOINTS } from "@/lib/api-config"

export async function GET() {
  try {
    // Call Express backend
    const response = await fetch(API_ENDPOINTS.history, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      return NextResponse.json(
        { error: errorData.error || "Failed to fetch history" },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data.history || [])
  } catch (error) {
    console.error("Error fetching history:", error)
    if (error instanceof TypeError && error.message.includes("fetch")) {
      return NextResponse.json(
        { error: "Backend server is not available. Please make sure the Express backend is running." },
        { status: 503 }
      )
    }
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const analysis = {
      ...body,
      timestamp: new Date().toISOString(),
    }

    // Call Express backend
    const response = await fetch(API_ENDPOINTS.history, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ analysis }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      return NextResponse.json(
        { error: errorData.error || "Failed to save history" },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json({ success: true, id: data.id })
  } catch (error) {
    console.error("Error saving history:", error)
    if (error instanceof TypeError && error.message.includes("fetch")) {
      return NextResponse.json(
        { error: "Backend server is not available. Please make sure the Express backend is running." },
        { status: 503 }
      )
    }
    return NextResponse.json({ error: "Failed to save history" }, { status: 500 })
  }
}
