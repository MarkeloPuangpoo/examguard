"use server"

import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { redirect } from "next/navigation"

export async function submitExam(attemptId: string, isTimeExpired: boolean = false) {
  const user = await requireRole("STUDENT")

  const attempt = await prisma.examAttempt.findUnique({
    where: { id: attemptId },
    include: { 
      room: {
        include: { exam: true }
      }
    }
  })

  if (!attempt || attempt.studentId !== user.id) {
    return { error: "Unauthorized" }
  }

  if (attempt.status !== "IN_PROGRESS") {
    return { error: "Exam already submitted" }
  }

  // Server-side time validation
  const now = new Date()
  const durationMs = attempt.room.exam.duration * 60 * 1000
  const gracePeriodMs = 60 * 1000 // 1 minute grace period for network/processing
  const deadline = new Date(attempt.startedAt.getTime() + durationMs + gracePeriodMs)

  let finalIsTimeExpired = isTimeExpired
  if (now > deadline) {
    finalIsTimeExpired = true
  }

  // Calculate score for auto-graded questions (CHOICE)
  let score = 0
  const answers = await prisma.answer.findMany({
    where: { attemptId },
    include: { question: true }
  })

  for (const ans of answers) {
    if (ans.question.type === "CHOICE") {
      const isCorrect = ans.answer === ans.question.correctAnswer
      
      // Update answer with correctness
      await prisma.answer.update({
        where: { id: ans.id },
        data: { isCorrect }
      })

      if (isCorrect) {
        score += ans.question.points
      }
    }
  }

  // Mark attempt as submitted
  await prisma.examAttempt.update({
    where: { id: attemptId },
    data: {
      status: finalIsTimeExpired ? "TIME_EXPIRED" : "SUBMITTED",
      submittedAt: now,
      score
    }
  })

  // If time expired, log it as an event too
  if (finalIsTimeExpired) {
    await prisma.proctorEvent.create({
      data: {
        attemptId,
        type: "TIME_EXPIRED"
      }
    })
  }

  redirect("/dashboard/student")
}
