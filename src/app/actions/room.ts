"use server"

import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

function generateRoomCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let code = ""
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

export async function createRoom(input: FormData | string) {
  const user = await requireRole("TEACHER")
  const examId =
    typeof input === "string" ? input : (input.get("examId") as string)

  if (!examId) {
    return { error: "Exam ID is required." }
  }

  // Verify the exam belongs to the teacher
  const exam = await prisma.exam.findFirst({
    where: { id: examId, teacherId: user.id }
  })

  if (!exam) {
    return { error: "Exam not found or unauthorized." }
  }

  try {
    // Generate unique code
    let code = generateRoomCode()
    let isUnique = false
    while (!isUnique) {
      const existing = await prisma.examRoom.findUnique({ where: { code } })
      if (!existing) isUnique = true
      else code = generateRoomCode()
    }

    const room = await prisma.examRoom.create({
      data: {
        examId,
        code,
        isOpen: false // Rooms start closed by default
      }
    })

    revalidatePath(`/dashboard/teacher/exam/${examId}`)
    redirect(`/dashboard/teacher/room/${room.id}`)
  } catch (error) {
    if (error instanceof Error && error.message.includes('NEXT_REDIRECT')) {
      throw error
    }
    return { error: "Failed to create exam room." }
  }
}
