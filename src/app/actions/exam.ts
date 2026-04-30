"use server"

import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createExam(formData: FormData) {
  const user = await requireRole("TEACHER")

  const title = formData.get("title") as string
  const description = formData.get("description") as string
  const durationStr = formData.get("duration") as string
  
  if (!title || !durationStr) {
    return { error: "Title and duration are required." }
  }

  const duration = parseInt(durationStr, 10)
  if (isNaN(duration) || duration < 1) {
    return { error: "Duration must be a valid number of minutes." }
  }

  try {
    const exam = await prisma.exam.create({
      data: {
        title,
        description,
        duration,
        teacherId: user.id
      }
    })

    revalidatePath("/dashboard/teacher")
    redirect(`/dashboard/teacher/exam/${exam.id}`)
  } catch (error) {
    // If redirect throws, let it bubble up
    if (error instanceof Error && error.message.includes('NEXT_REDIRECT')) {
      throw error
    }
    return { error: "Failed to create exam." }
  }
}
