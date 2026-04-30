"use server"

import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function addQuestion(formData: FormData) {
  const user = await requireRole("TEACHER")

  const examId = formData.get("examId") as string
  const type = formData.get("type") as "CHOICE" | "SHORT_ANSWER"
  const text = formData.get("text") as string
  const pointsStr = formData.get("points") as string
  
  if (!examId || !text || !type) {
    return { error: "Missing required fields." }
  }

  // Verify the exam belongs to the teacher
  const exam = await prisma.exam.findFirst({
    where: { id: examId, teacherId: user.id },
    include: { _count: { select: { questions: true } } }
  })

  if (!exam) {
    return { error: "Exam not found or unauthorized." }
  }

  const points = parseInt(pointsStr, 10) || 1
  let options = null
  const correctAnswer = formData.get("correctAnswer") as string

  if (type === "CHOICE") {
    // Parse options from the form
    const opt1 = formData.get("opt1") as string
    const opt2 = formData.get("opt2") as string
    const opt3 = formData.get("opt3") as string
    const opt4 = formData.get("opt4") as string
    
    const opts = [opt1, opt2, opt3, opt4].filter(Boolean)
    if (opts.length < 2) {
      return { error: "Multiple choice questions require at least 2 options." }
    }
    
    options = opts
    
    // Ensure correctAnswer is one of the options
    if (!opts.includes(correctAnswer)) {
      return { error: "Correct answer must exactly match one of the options." }
    }
  }

  try {
    await prisma.question.create({
      data: {
        examId,
        type,
        text,
        options,
        correctAnswer,
        points,
        order: exam._count.questions + 1
      }
    })

    revalidatePath(`/dashboard/teacher/exam/${examId}`)
    redirect(`/dashboard/teacher/exam/${examId}`)
  } catch (error) {
    if (error instanceof Error && error.message.includes('NEXT_REDIRECT')) {
      throw error
    }
    return { error: "Failed to add question." }
  }
}

export async function deleteQuestion(questionId: string, examId: string) {
  const user = await requireRole("TEACHER")

  const exam = await prisma.exam.findFirst({
    where: { id: examId, teacherId: user.id }
  })

  if (!exam) {
    throw new Error("Unauthorized")
  }

  await prisma.question.delete({
    where: { id: questionId }
  })

  revalidatePath(`/dashboard/teacher/exam/${examId}`)
}
