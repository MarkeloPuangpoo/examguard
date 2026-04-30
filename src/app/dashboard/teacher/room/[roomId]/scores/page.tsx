import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Download, ShieldAlert, CheckCircle2, AlertTriangle, Database } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function ScoresPage({
  params,
}: {
  params: Promise<{ roomId: string }>
}) {
  const user = await requireRole("TEACHER")
  const { roomId } = await params

  const room = await prisma.examRoom.findUnique({
    where: { id: roomId },
    include: {
      exam: {
        include: { questions: true }
      },
      attempts: {
        include: {
          student: true,
          events: true
        },
        orderBy: { score: "desc" }
      }
    }
  })

  if (!room || room.exam.teacherId !== user.id) {
    notFound()
  }

  const maxScore = room.exam.questions.reduce((acc: number, q: any) => acc + q.points, 0)

  const calculateRisk = (events: any[]) => {
    let score = 0
    let reasons: string[] = []
    
    const countType = (type: string) => events.filter((e: any) => e.type === type).length

    const hidden = countType("TAB_HIDDEN")
    const exits = countType("FULLSCREEN_EXIT")
    const copy = countType("COPY_ATTEMPT")
    const paste = countType("PASTE_ATTEMPT")

    if (hidden > 0) { score += hidden * 15; reasons.push(`${hidden} TAB_SW`) }
    if (exits > 0) { score += exits * 20; reasons.push(`${exits} FS_EXIT`) }
    if (copy > 0) { score += copy * 25; reasons.push(`${copy} COPY_EVT`) }
    if (paste > 0) { score += paste * 25; reasons.push(`${paste} PASTE_EVT`) }

    score = Math.min(score, 100)

    let level: "LOW" | "MEDIUM" | "HIGH" = "LOW"
    if (score >= 60) level = "HIGH"
    else if (score >= 30) level = "MEDIUM"

    return { score, level, reasons }
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* ── Header ── */}
      <div className="flex items-center gap-4 mb-6 border-b border-border pb-6">
        <Link href={`/dashboard/teacher/room/${roomId}`}>
          <Button variant="outline" size="icon" className="rounded h-9 w-9 bg-muted/30 border-border hover:bg-muted">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-mono font-bold tracking-widest text-foreground flex items-center gap-2">
            <Database className="h-5 w-5 text-primary" /> SCORES & RISK ANALYSIS
          </h1>
          <p className="text-xs font-mono text-muted-foreground mt-1">NODE: {room.code} &middot; PROTOCOL: {room.exam.title}</p>
        </div>
        <a href={`/api/reports/export?roomId=${roomId}&type=scores`} download>
          <Button variant="outline" className="rounded text-xs font-mono border-border bg-muted/30 hover:bg-muted">
            <Download className="mr-2 h-3.5 w-3.5" /> EXTRACT_CSV
          </Button>
        </a>
      </div>

      <Card className="premium-card overflow-hidden">
        <CardHeader className="bg-muted/10 border-b border-border/50 pb-3">
          <CardTitle className="text-sm font-mono text-primary">RESULTS MATRIX</CardTitle>
          <CardDescription className="text-xs font-mono">
            MAX_SCORE: <span className="text-foreground font-bold">{maxScore}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0 bg-background/50">
          {room.attempts.length === 0 ? (
            <div className="text-center py-16 font-mono text-xs text-muted-foreground">
              No data records found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead className="text-[10px] text-muted-foreground uppercase bg-muted/30 border-b border-border">
                  <tr>
                    <th className="px-5 py-3 font-normal">Entity</th>
                    <th className="px-5 py-3 font-normal">State</th>
                    <th className="px-5 py-3 font-normal">Score</th>
                    <th className="px-5 py-3 font-normal">Risk Profile</th>
                    <th className="px-5 py-3 text-right font-normal">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {room.attempts.map((attempt: any) => {
                    const risk = calculateRisk(attempt.events)
                    
                    return (
                      <tr key={attempt.id} className="hover:bg-muted/20 transition-colors">
                        <td className="px-5 py-3">
                          <div className="text-foreground">{attempt.student.name}</div>
                          <div className="text-[9px] text-muted-foreground opacity-70">{attempt.student.email}</div>
                        </td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider border ${
                            attempt.status === 'SUBMITTED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                            attempt.status === 'TIME_EXPIRED' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                            'bg-blue-500/10 text-blue-400 border-blue-500/30'
                          }`}>
                            {attempt.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          {attempt.status === "IN_PROGRESS" ? (
                            <span className="text-muted-foreground opacity-50">PENDING</span>
                          ) : (
                            <div className="flex items-baseline gap-1">
                              <span className="text-sm font-bold text-primary">{attempt.score ?? 0}</span>
                              <span className="text-[9px] text-muted-foreground">/{maxScore}</span>
                            </div>
                          )}
                        </td>
                        <td className="px-5 py-3">
                          {attempt.events.length === 0 ? (
                            <div className="flex items-center gap-1.5">
                              <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                              <span className="text-[10px] text-emerald-400">NOMINAL</span>
                            </div>
                          ) : (
                            <div>
                              <div className={`flex items-center gap-1.5 text-[10px] font-bold tracking-wider mb-1 ${
                                risk.level === "HIGH" ? "text-destructive" :
                                risk.level === "MEDIUM" ? "text-orange-400" : "text-amber-400"
                              }`}>
                                {risk.level === "HIGH" ? <AlertTriangle className="h-3 w-3" /> : <ShieldAlert className="h-3 w-3" />}
                                {risk.level} ({risk.score}%)
                              </div>
                              <div className="text-[9px] text-muted-foreground max-w-[160px] truncate opacity-70" title={risk.reasons.join(' | ')}>
                                {risk.reasons.join(' | ')}
                              </div>
                            </div>
                          )}
                        </td>
                        <td className="px-5 py-3 text-right">
                          <Link href={`/dashboard/teacher/room/${roomId}/logs?attemptId=${attempt.id}`}>
                            <Button variant="outline" size="sm" className="h-6 text-[9px] uppercase rounded border-border/60 hover:bg-muted">Inspect</Button>
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
