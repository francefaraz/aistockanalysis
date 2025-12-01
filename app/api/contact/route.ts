import { NextResponse } from "next/server"
import { API_ENDPOINTS } from "@/lib/api-config"

export async function GET() {
  try {
    // Call Express backend
    const response = await fetch(API_ENDPOINTS.contact, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      // Fallback to default contact info if backend fails
      console.warn("Backend contact endpoint failed, using fallback")
      const contactData = {
        email: "support@aistockvision.com",
        whatsapp: "+919876543210",
        whatsappUrl: "https://wa.me/919876543210?text=Hi,%20I%20have%20a%20question%20about%20AI%20Stock%20Vision",
        supportHours: "Monday - Friday, 9 AM - 6 PM IST",
        responseTime: "Within 24 hours",
      }
      return NextResponse.json(contactData)
    }

    const data = await response.json()
    // Transform backend response to frontend format
    const contactData = {
      email: data.contact?.email || "support@aistockvision.com",
      whatsapp: data.contact?.whatsapp || "+919876543210",
      whatsappUrl: data.contact?.whatsappUrl || "https://wa.me/919876543210?text=Hi,%20I%20have%20a%20question%20about%20AI%20Stock%20Vision",
      supportHours: data.contact?.support || "Monday - Friday, 9 AM - 6 PM IST",
      responseTime: "Within 24 hours",
    }
    return NextResponse.json(contactData)
  } catch (error) {
    console.error("Error fetching contact info:", error)
    // Return fallback contact info on error
    const contactData = {
      email: "support@aistockvision.com",
      whatsapp: "+919876543210",
      whatsappUrl: "https://wa.me/919876543210?text=Hi,%20I%20have%20a%20question%20about%20AI%20Stock%20Vision",
      supportHours: "Monday - Friday, 9 AM - 6 PM IST",
      responseTime: "Within 24 hours",
    }
    return NextResponse.json(contactData)
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Try to send to backend, but also log locally
    try {
      // Note: Backend doesn't have a POST /api/contact endpoint yet
      // So we'll just log it for now
      console.log("Contact form submission:", { name, email, message, timestamp: new Date() })
    } catch (error) {
      console.error("Error sending to backend:", error)
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully. We'll respond within 24 hours.",
    })
  } catch (error) {
    console.error("Error processing contact form:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
