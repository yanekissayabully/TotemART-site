import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, artworkType, preferences, feeling } = body

    // Validate required fields
    if (!name || !email || !feeling) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Integrate with CRM
    // For now, we'll just log it
    console.log("[v0] Order received:", {
      name,
      email,
      phone,
      artworkType,
      preferences,
      feeling,
      timestamp: new Date().toISOString(),
    })

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json(
      {
        success: true,
        message: "Order received successfully",
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Error processing order:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
