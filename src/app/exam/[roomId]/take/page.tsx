import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { notFound, redirect } from "next/navigation"
import { ExamClient } from "./exam-client"

export default async function TakeExamPage({
  params,
}: {
  params: Promise<{ roomId: string }>
}) {
  const user = await requireRole("STUDENT")
  const { roomId } = await params

  // 1. Fetch Room and Attempt
  const room = await prisma.examRoom.findUnique({
    where: { id: roomId },
    include: {
      exam: {
        include: {
          questions: { orderBy: { order: "asc" } }
        }
      }
    }
  })

  if (!room) notFound()

  const attempt = await prisma.examAttempt.findFirst({
    where: { studentId: user.id, roomId: room.id }
  })

  // Attempt must exist and be IN_PROGRESS
  if (!attempt) {
    redirect(`/exam/${roomId}`)
  }

  if (attempt.status !== "IN_PROGRESS") {
    redirect(`/dashboard/student`)
  }

  // 2. Fetch Initial Answers
  const answers = await prisma.answer.findMany({
    where: { attemptId: attempt.id }
  })

  const initialAnswers = answers.reduce((acc, ans) => {
    acc[ans.questionId] = ans.answer
    return acc
  }, {} as Record<string, string>)

  // 3. Render Client
  return (
    <ExamClient
      attemptId={attempt.id}
      examId={room.exam.id}
      examTitle={room.exam.title}
      durationMinutes={room.exam.duration}
      startTime={attempt.startedAt}
      questions={room.exam.questions.map(q => ({
        id: q.id,
        type: q.type,
        text: q.text,
        options: q.options,
        points: q.points
      }))}
      initialAnswers={initialAnswers}
    />
  )
}
