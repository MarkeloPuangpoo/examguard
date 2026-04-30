import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { notFound, redirect } from "next/navigation"
import { ExamClient } from "./exam-client"

// Seeded shuffle utility to ensure consistent but unique order for each student
function seededShuffle<T>(array: T[], seed: string): T[] {
  const result = [...array];
  let seedNum = 0;
  for (let i = 0; i < seed.length; i++) {
    seedNum = (seedNum << 5) - seedNum + seed.charCodeAt(i);
    seedNum |= 0; // Convert to 32bit integer
  }

  const random = () => {
    seedNum = (seedNum * 1664525 + 1013904223) % 4294967296;
    return Math.abs(seedNum / 4294967296);
  };

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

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
          questions: true // Fetch all, we will shuffle them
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

  // 2. Randomize Questions and Choices
  // Use attempt.id as seed so it's unique per student but stable if they refresh
  const shuffledQuestions = seededShuffle(room.exam.questions, attempt.id).map(q => {
    let options = q.options as string[] | null;
    
    // Shuffle choices if it's a multiple choice question
    if (q.type === "CHOICE" && Array.isArray(options)) {
      // Use attempt.id + question.id as seed for choices
      options = seededShuffle(options, attempt.id + q.id);
    }

    return {
      id: q.id,
      type: q.type,
      text: q.text,
      options: options,
      points: q.points
    };
  });

  // 3. Fetch Initial Answers
  const answers = await prisma.answer.findMany({
    where: { attemptId: attempt.id }
  })

  const initialAnswers = answers.reduce((acc, ans) => {
    acc[ans.questionId] = ans.answer
    return acc
  }, {} as Record<string, string>)

  // 4. Render Client
  return (
    <ExamClient
      attemptId={attempt.id}
      examId={room.exam.id}
      examTitle={room.exam.title}
      durationMinutes={room.exam.duration}
      startTime={attempt.startedAt}
      questions={shuffledQuestions}
      initialAnswers={initialAnswers}
    />
  )
}

