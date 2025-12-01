import { NextResponse } from "next/server"
import { API_ENDPOINTS } from "@/lib/api-config"

export async function GET() {
  try {
    // Call Express backend
    const response = await fetch(API_ENDPOINTS.pricing, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      // Fallback to default pricing if backend fails
      console.warn("Backend pricing endpoint failed, using fallback")
      const pricingData = {
        plans: [
          {
            id: "free",
            name: "Free Plan",
            price: "₹0",
            duration: "forever",
            features: [
              "3 analyses per day",
              "Basic pattern detection",
              "Standard accuracy",
              "Limited support/resistance",
              "No priority support",
            ],
            limits: {
              dailyAnalyses: 3,
              accuracyLevel: "standard",
            },
          },
          {
            id: "pro",
            name: "Pro Plan",
            price: "₹199",
            duration: "per month",
            features: [
              "Unlimited analyses",
              "Advanced pattern detection",
              "Higher accuracy algorithms",
              "Detailed support/resistance levels",
              "Priority support",
              "Export analysis reports",
              "Historical data access",
            ],
            limits: {
              dailyAnalyses: -1, // unlimited
              accuracyLevel: "premium",
            },
            recommended: true,
          },
        ],
      }
      return NextResponse.json(pricingData)
    }

    const data = await response.json()
    // Transform backend response to frontend format if needed
    return NextResponse.json({ plans: data.plans || [] })
  } catch (error) {
    console.error("Error fetching pricing:", error)
    // Return fallback pricing on error
    const pricingData = {
      plans: [
        {
          id: "free",
          name: "Free Plan",
          price: "₹0",
          duration: "forever",
          features: [
            "3 analyses per day",
            "Basic pattern detection",
            "Standard accuracy",
            "Limited support/resistance",
            "No priority support",
          ],
          limits: {
            dailyAnalyses: 3,
            accuracyLevel: "standard",
          },
        },
        {
          id: "pro",
          name: "Pro Plan",
          price: "₹199",
          duration: "per month",
          features: [
            "Unlimited analyses",
            "Advanced pattern detection",
            "Higher accuracy algorithms",
            "Detailed support/resistance levels",
            "Priority support",
            "Export analysis reports",
            "Historical data access",
          ],
          limits: {
            dailyAnalyses: -1,
            accuracyLevel: "premium",
          },
          recommended: true,
        },
      ],
    }
    return NextResponse.json(pricingData)
  }
}
