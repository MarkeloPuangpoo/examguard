import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { EventType } from "@prisma/client"

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { attemptId, type, metadata } = body

    if (!attemptId || !type) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Verify the attempt belongs to this user
    const attempt = await prisma.examAttempt.findUnique({
      where: { id: attemptId }
    })

    if (!attempt || attempt.studentId !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized attempt" }, { status: 403 })
    }

    await prisma.proctorEvent.create({
      data: {
        attemptId,
        type: type as EventType,
        metadata
      }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Proctor logging error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
