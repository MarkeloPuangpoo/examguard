import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Users, Play, Square, Activity, Database, Server } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { revalidatePath } from "next/cache"

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ roomId: string }>
}) {
  const user = await requireRole("TEACHER")
  const { roomId } = await params

  const room = await prisma.examRoom.findUnique({
    where: { id: roomId },
    include: {
      exam: true,
      attempts: {
        include: {
          student: true,
          _count: { select: { events: true } }
        },
        orderBy: { startedAt: "desc" }
      }
    }
  })

  if (!room || room.exam.teacherId !== user.id) {
    notFound()
  }

  async function toggleRoomStatus() {
    "use server"
    const newStatus = !room?.isOpen
    await prisma.examRoom.update({
      where: { id: roomId },
      data: { 
        isOpen: newStatus,
        startTime: newStatus && !room?.startTime ? new Date() : room?.startTime,
        endTime: !newStatus && room?.isOpen ? new Date() : room?.endTime
      }
    })
    revalidatePath(`/dashboard/teacher/room/${roomId}`)
  }

  return (
    <div className="space-y-6">
      {/* ── Header ── */}
      <div className="flex items-center gap-4 border-b border-border pb-6">
        <Link href={`/dashboard/teacher/exam/${room.examId}`}>
          <Button variant="outline" size="icon" className="rounded h-9 w-9 bg-muted/30 border-border">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-mono tracking-wider font-bold text-foreground">NODE: {room.code}</h1>
            <span className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-widest uppercase border ${
              room.isOpen 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                : 'bg-muted/50 text-muted-foreground border-border'
            }`}>
              {room.isOpen ? 'ONLINE' : 'OFFLINE'}
            </span>
          </div>
          <p className="text-xs font-mono text-muted-foreground mt-1">PROTOCOL: {room.exam.title}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* ── Left Sidebar ── */}
        <div className="space-y-4">
          {/* Join Code */}
          <Card className="premium-card glow-border relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-20"><Server className="w-20 h-20" /></div>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-mono text-primary">ACCESS KEY</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-start py-4">
              <div className="text-4xl font-mono font-black tracking-[0.3em] text-glow accent-gradient-text select-all mb-2 relative z-10">
                {room.code}
              </div>
              <p className="text-[10px] font-mono text-muted-foreground opacity-80 uppercase tracking-wider">
                Distribute to authorized entities
              </p>
            </CardContent>
          </Card>

          {/* Controls */}
          <Card className="premium-card">
            <CardHeader className="bg-muted/10 border-b border-border/50 pb-3">
              <CardTitle className="text-xs font-mono">CONNECTION CONTROL</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <form action={toggleRoomStatus}>
                <Button 
                  type="submit" 
                  variant={room.isOpen ? "destructive" : "default"}
                  className="w-full rounded text-xs font-mono uppercase tracking-wider h-10 shadow-[0_0_10px_rgba(var(--primary),0.2)]"
                >
                  {room.isOpen ? (
                    <><Square className="mr-2 h-3.5 w-3.5 fill-current" /> Terminate Connection</>
                  ) : (
                    <><Play className="mr-2 h-3.5 w-3.5 fill-current" /> Initialize Connection</>
                  )}
                </Button>
              </form>
              <div className="mt-4 p-3 bg-muted/20 border border-border rounded text-[10px] font-mono text-muted-foreground leading-relaxed">
                {room.isOpen 
                  ? "SYSTEM ACTIVE: Incoming connections permitted." 
                  : "SYSTEM INACTIVE: Connections rejected."}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ── Students Table ── */}
        <div className="md:col-span-2">
          <Card className="premium-card h-full">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 bg-muted/10 pb-3">
              <div>
                <CardTitle className="text-xs font-mono flex items-center gap-2">
                  <Database className="h-4 w-4 text-primary" /> CONNECTED ENTITIES ({room.attempts.length})
                </CardTitle>
              </div>
              <Link href={`/dashboard/teacher/room/${roomId}/scores`}>
                <Button variant="outline" size="sm" className="rounded text-[10px] font-mono uppercase h-7 border-primary/40 text-primary hover:bg-primary/10">
                  <Activity className="mr-1.5 h-3 w-3" /> Telemetry
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              {room.attempts.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground bg-background/50">
                  <Users className="mx-auto h-8 w-8 mb-3 opacity-20" />
                  <p className="font-mono text-xs">No active connections detected.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs">
                    <thead className="text-[10px] text-muted-foreground uppercase bg-muted/30 border-b border-border">
                      <tr>
                        <th className="px-4 py-2 font-normal">Entity / Handle</th>
                        <th className="px-4 py-2 font-normal">State</th>
                        <th className="px-4 py-2 font-normal text-center">Anomalies</th>
                        <th className="px-4 py-2 text-right font-normal">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {room.attempts.map((attempt: any) => (
                        <tr key={attempt.id} className="hover:bg-muted/20 transition-colors">
                          <td className="px-4 py-3 text-foreground">{attempt.student.name}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider border ${
                              attempt.status === 'SUBMITTED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                              attempt.status === 'TIME_EXPIRED' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                              'bg-blue-500/10 text-blue-400 border-blue-500/30'
                            }`}>
                              {attempt.status.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`px-2 py-0.5 rounded text-[10px] border ${
                              attempt._count.events > 0 
                                ? 'bg-destructive/10 text-destructive border-destructive/30' 
                                : 'bg-muted border-border text-muted-foreground'
                            }`}>
                              {attempt._count.events}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <Link href={`/dashboard/teacher/room/${roomId}/logs?attemptId=${attempt.id}`}>
                              <Button variant="ghost" size="sm" className="h-6 text-[10px] uppercase rounded hover:bg-primary/10 hover:text-primary">Inspect</Button>
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
