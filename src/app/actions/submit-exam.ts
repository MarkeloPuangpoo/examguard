"use server"

import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { redirect } from "next/navigation"

export async function submitExam(attemptId: string, isTimeExpired: boolean = false) {
  const user = await requireRole("STUDENT")

  const attempt = await prisma.examAttempt.findUnique({
    where: { id: attemptId }
  })

  if (!attempt || attempt.studentId !== user.id) {
    return { error: "Unauthorized" }
  }

  if (attempt.status !== "IN_PROGRESS") {
    return { error: "Exam already submitted" }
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
      status: isTimeExpired ? "TIME_EXPIRED" : "SUBMITTED",
      submittedAt: new Date(),
      score
    }
  })

  // If time expired, log it as an event too
  if (isTimeExpired) {
    await prisma.proctorEvent.create({
      data: {
        attemptId,
        type: "TIME_EXPIRED"
      }
    })
  }

  redirect("/dashboard/student")
}
