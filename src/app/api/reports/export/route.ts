import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user || session.user.role !== "TEACHER") {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const roomId = searchParams.get("roomId")
    const type = searchParams.get("type") // 'scores' or 'logs'

    if (!roomId || !type) {
      return new NextResponse("Missing roomId or type", { status: 400 })
    }

    const room = await prisma.examRoom.findUnique({
      where: { id: roomId },
      include: {
        exam: {
          include: { questions: true }
        }
      }
    })

    if (!room || room.exam.teacherId !== session.user.id) {
      return new NextResponse("Forbidden", { status: 403 })
    }

    if (type === "scores") {
      const attempts = await prisma.examAttempt.findMany({
        where: { roomId },
        include: {
          student: true,
          events: true
        },
        orderBy: { score: "desc" }
      })

      const maxScore = room.exam.questions.reduce((acc, q) => acc + q.points, 0)

      const calculateRisk = (events: any[]) => {
        let score = 0
        const hidden = events.filter((e: any) => e.type === "TAB_HIDDEN").length
        const exits = events.filter((e: any) => e.type === "FULLSCREEN_EXIT").length
        const copy = events.filter((e: any) => e.type === "COPY_ATTEMPT").length
        const paste = events.filter((e: any) => e.type === "PASTE_ATTEMPT").length

        score = (hidden * 15) + (exits * 20) + (copy * 25) + (paste * 25)
        score = Math.min(score, 100)

        let level = "LOW"
        if (score >= 60) level = "HIGH"
        else if (score >= 30) level = "MEDIUM"

        return { score, level }
      }

      const headers = ["Student Name", "Email", "Status", "Score", "Max Score", "Risk Level", "Risk Score %", "Started At", "Submitted At"]
      const rows = attempts.map(att => {
        const risk = calculateRisk(att.events)
        return [
          att.student.name,
          att.student.email,
          att.status,
          att.score ?? 0,
          maxScore,
          risk.level,
          risk.score,
          att.startedAt.toISOString(),
          att.submittedAt?.toISOString() ?? ""
        ]
      })

      const csvContent = [headers, ...rows].map(row => row.join(",")).join("\n")
      
      return new NextResponse(csvContent, {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="scores_${room.code}.csv"`
        }
      })
    } 
    
    if (type === "logs") {
      const events = await prisma.proctorEvent.findMany({
        where: {
          attempt: { roomId }
        },
        include: {
          attempt: {
            include: { student: true }
          }
        },
        orderBy: { timestamp: "asc" }
      })

      const headers = ["Student Name", "Email", "Event Type", "Timestamp", "Metadata"]
      const rows = events.map(evt => [
        evt.attempt.student.name,
        evt.attempt.student.email,
        evt.type,
        evt.timestamp.toISOString(),
        JSON.stringify(evt.metadata).replace(/"/g, '""') // Escape quotes for CSV
      ])

      const csvContent = [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(",")).join("\n")

      return new NextResponse(csvContent, {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="logs_${room.code}.csv"`
        }
      })
    }

    return new NextResponse("Invalid type", { status: 400 })
  } catch (error) {
    console.error("Export error:", error)
    return new NextResponse("Internal Server Error", { status: 500 })
  }
}
