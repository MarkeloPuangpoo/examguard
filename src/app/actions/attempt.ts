"use server"

import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { redirect } from "next/navigation"

export async function startExam(roomId: string) {
  const user = await requireRole("STUDENT")

  const room = await prisma.examRoom.findUnique({
    where: { id: roomId },
    include: { exam: true }
  })

  if (!room || !room.isOpen) {
    return { error: "Room is not open or does not exist." }
  }

  // Check if attempt already exists
  const existingAttempt = await prisma.examAttempt.findFirst({
    where: { studentId: user.id, roomId: room.id }
  })

  if (existingAttempt) {
    if (existingAttempt.status === "IN_PROGRESS") {
      redirect(`/exam/${room.id}/take`)
    } else {
      return { error: "You have already completed this exam." }
    }
  }

  try {
    const attempt = await prisma.examAttempt.create({
      data: {
        studentId: user.id,
        roomId: room.id,
        status: "IN_PROGRESS"
      }
    })

    redirect(`/exam/${room.id}/take`)
  } catch (error) {
    if (error instanceof Error && error.message.includes('NEXT_REDIRECT')) {
      throw error
    }
    return { error: "Failed to start exam." }
  }
}
