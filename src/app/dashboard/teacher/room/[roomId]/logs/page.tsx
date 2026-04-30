import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ShieldAlert, MonitorOff, Copy, FileCode2, Clock, CheckCircle2, Eye, EyeOff, Activity, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function ProctorLogsPage({
  params,
  searchParams
}: {
  params: Promise<{ roomId: string }>,
  searchParams: Promise<{ attemptId?: string }>
}) {
  const user = await requireRole("TEACHER")
  const { roomId } = await params
  const { attemptId } = await searchParams

  const room = await prisma.examRoom.findUnique({
    where: { id: roomId },
    include: { exam: true }
  })

  if (!room || room.exam.teacherId !== user.id) {
    notFound()
  }

  const attempts = await prisma.examAttempt.findMany({
    where: { roomId },
    include: { student: true, _count: { select: { events: true } } },
    orderBy: { startedAt: "desc" }
  })

  const selectedAttemptId = attemptId || attempts[0]?.id
  let selectedAttempt: any = null
  let events: any[] = []

  if (selectedAttemptId) {
    selectedAttempt = await prisma.examAttempt.findUnique({
      where: { id: selectedAttemptId },
      include: { student: true }
    })
    
    if (selectedAttempt) {
      events = await prisma.proctorEvent.findMany({
        where: { attemptId: selectedAttemptId },
        orderBy: { timestamp: "asc" }
      })
    }
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case "TAB_HIDDEN": return <EyeOff className="w-3.5 h-3.5" />
      case "TAB_VISIBLE": return <Eye className="w-3.5 h-3.5" />
      case "FULLSCREEN_EXIT": return <MonitorOff className="w-3.5 h-3.5" />
      case "COPY_ATTEMPT": return <Copy className="w-3.5 h-3.5" />
      case "PASTE_ATTEMPT": return <FileCode2 className="w-3.5 h-3.5" />
      case "RIGHT_CLICK": return <FileCode2 className="w-3.5 h-3.5" />
      case "TIME_EXPIRED": return <Clock className="w-3.5 h-3.5" />
      default: return <ShieldAlert className="w-3.5 h-3.5" />
    }
  }

  const getEventStyle = (type: string) => {
    if (type === "TAB_VISIBLE") return { bg: "bg-emerald-500/10", border: "border-emerald-500/30", text: "text-emerald-400" }
    if (["FULLSCREEN_EXIT", "COPY_ATTEMPT", "PASTE_ATTEMPT"].includes(type)) return { bg: "bg-destructive/10", border: "border-destructive/30", text: "text-destructive" }
    if (type === "TIME_EXPIRED") return { bg: "bg-blue-500/10", border: "border-blue-500/30", text: "text-blue-400" }
    return { bg: "bg-amber-500/10", border: "border-amber-500/30", text: "text-amber-400" }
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
            <Activity className="h-5 w-5 text-primary" /> TELEMETRY LOGS
          </h1>
          <p className="text-xs font-mono text-muted-foreground mt-1">NODE: {room.code} &middot; PROTOCOL: {room.exam.title}</p>
        </div>
        <a href={`/api/reports/export?roomId=${roomId}&type=logs`} download>
          <Button variant="outline" className="rounded text-xs font-mono border-border bg-muted/30 hover:bg-muted">
            <Download className="mr-2 h-3.5 w-3.5" /> EXTRACT_CSV
          </Button>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* ── Student Sidebar ── */}
        <div className="md:col-span-1">
          <Card className="premium-card overflow-hidden">
            <CardHeader className="p-3 border-b border-border/50 bg-muted/10">
              <CardTitle className="text-xs font-mono uppercase">Entities ({attempts.length})</CardTitle>
            </CardHeader>
            <div className="max-h-[600px] overflow-y-auto p-2 space-y-1">
              {attempts.length === 0 ? (
                <div className="text-xs font-mono text-center text-muted-foreground py-6">No entities found.</div>
              ) : (
                attempts.map((att: any) => (
                  <Link key={att.id} href={`/dashboard/teacher/room/${roomId}/logs?attemptId=${att.id}`}>
                    <div className={`p-2 rounded text-xs font-mono flex justify-between items-center transition-all border ${
                      att.id === selectedAttemptId 
                        ? 'bg-primary/10 border-primary/30 text-primary' 
                        : 'hover:bg-muted/30 border-transparent text-muted-foreground hover:text-foreground'
                    }`}>
                      <span className="truncate pr-2">{att.student.name}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[9px] ${
                        att._count.events > 0 ? 'bg-destructive/10 text-destructive border border-destructive/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {att._count.events} ERR
                      </span>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </Card>
        </div>

        {/* ── Timeline ── */}
        <div className="md:col-span-3">
          {!selectedAttempt ? (
            <Card className="flex flex-col items-center justify-center min-h-[400px] text-muted-foreground premium-card border-dashed">
              <ShieldAlert className="h-8 w-8 mb-4 opacity-20" />
              <p className="font-mono text-xs uppercase tracking-widest">Awaiting entity selection...</p>
            </Card>
          ) : (
            <Card className="premium-card min-h-[600px] flex flex-col overflow-hidden">
              <CardHeader className="border-b border-border/50 bg-muted/10 pb-3">
                <CardTitle className="text-sm font-mono text-primary flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  {selectedAttempt.student.name}
                </CardTitle>
                <CardDescription className="text-[10px] font-mono mt-1">
                  STATE: <span className="text-foreground">{selectedAttempt.status}</span> &middot; INIT: {new Date(selectedAttempt.startedAt).toISOString()}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 p-0 overflow-y-auto bg-background/30">
                {events.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full py-24 text-muted-foreground">
                    <div className="h-12 w-12 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                      <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                    </div>
                    <p className="font-mono text-sm text-emerald-400">NO ANOMALIES DETECTED</p>
                    <p className="text-[10px] font-mono mt-2 uppercase">Execution completed nominally.</p>
                  </div>
                ) : (
                  <div className="p-6 relative">
                    {/* Timeline line */}
                    <div className="absolute left-[39px] top-6 bottom-6 w-px bg-border/50" />
                    <div className="space-y-4 relative">
                      {events.map((evt: any) => {
                        const style = getEventStyle(evt.type)
                        return (
                          <div key={evt.id} className="flex gap-4 group">
                            <div className="w-16 shrink-0 text-[10px] font-mono text-muted-foreground text-right pt-2 flex flex-col">
                              <span className="text-foreground">{new Date(evt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                            </div>
                            <div className={`h-8 w-8 rounded border ${style.border} ${style.bg} ${style.text} flex items-center justify-center shrink-0 z-10 shadow-[0_0_10px_rgba(0,0,0,0.5)]`}>
                              {getEventIcon(evt.type)}
                            </div>
                            <div className={`flex-1 border ${style.border} rounded p-3 bg-background/50 backdrop-blur-sm group-hover:bg-muted/20 transition-colors`}>
                              <h4 className={`font-mono text-[10px] font-bold tracking-wider uppercase ${style.text}`}>{evt.type.replace(/_/g, ' ')}</h4>
                              {evt.metadata && Object.keys(evt.metadata as any).length > 0 && (
                                <pre className="text-[10px] font-mono bg-black/50 p-2 rounded mt-2 overflow-x-auto border border-border text-muted-foreground">
                                  {JSON.stringify(evt.metadata, null, 2)}
                                </pre>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
