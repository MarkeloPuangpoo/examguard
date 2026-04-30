import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { attemptId, questionId, answer } = body

    if (!attemptId || !questionId || answer === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Verify the attempt belongs to this user and is IN_PROGRESS
    const attempt = await prisma.examAttempt.findUnique({
      where: { id: attemptId },
      include: { room: { include: { exam: true } } }
    })

    if (!attempt || attempt.studentId !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized attempt" }, { status: 403 })
    }

    if (attempt.status !== "IN_PROGRESS") {
      return NextResponse.json({ error: "Exam is no longer in progress" }, { status: 403 })
    }

    // Time validation for autosave
    const now = new Date()
    const durationMs = attempt.room.exam.duration * 60 * 1000
    const gracePeriodMs = 60 * 1000 // 1 minute grace period
    const deadline = new Date(attempt.startedAt.getTime() + durationMs + gracePeriodMs)

    if (now > deadline) {
      return NextResponse.json({ error: "Exam time has expired" }, { status: 403 })
    }

    // Upsert the answer
    const existingAnswer = await prisma.answer.findFirst({
      where: { attemptId, questionId }
    })

    if (existingAnswer) {
      await prisma.answer.update({
        where: { id: existingAnswer.id },
        data: { answer }
      })
    } else {
      await prisma.answer.create({
        data: {
          attemptId,
          questionId,
          answer
        }
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Autosave error:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}
