import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { Clock, CheckCircle2, History, ArrowRight, LayoutDashboard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { redirect } from "next/navigation"

export default async function StudentDashboard() {
  const user = await requireRole("STUDENT")

  const pastAttempts = await prisma.examAttempt.findMany({
    where: { studentId: user.id },
    include: {
      room: {
        include: { exam: true }
      }
    },
    orderBy: { startedAt: "desc" }
  })

  async function joinRoom(formData: FormData) {
    "use server"
    const code = formData.get("code") as string
    if (!code) return

    const room = await prisma.examRoom.findUnique({
      where: { code: code.toUpperCase() },
      include: { exam: true }
    })

    if (!room) {
      redirect("/dashboard/student?error=invalid_code")
    }

    if (!room.isOpen) {
      redirect("/dashboard/student?error=room_closed")
    }

    redirect(`/exam/${room.id}`)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex items-center justify-between border-b border-border pb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <LayoutDashboard className="h-6 w-6 text-primary" /> ยินดีต้อนรับ, {user.name}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">พร้อมสำหรับการทดสอบในวันนี้หรือยัง?</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* ── Join Room ── */}
        <Card className="modern-card border-none bg-white shadow-lg overflow-hidden">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-bold text-primary">เข้าร่วมการสอบ</CardTitle>
            <CardDescription className="text-sm">กรอกรหัสเข้าสอบ 6 หลักที่คุณได้รับจากอาจารย์</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={joinRoom} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="code" className="sr-only">รหัสเข้าสอบ</Label>
                <Input 
                  id="code" 
                  name="code" 
                  placeholder="รหัส 6 หลัก" 
                  className="text-center text-4xl font-black uppercase tracking-[0.2em] h-20 bg-muted/30 border-none rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all"
                  maxLength={6}
                  required
                />
              </div>
              <Button type="submit" size="lg" className="w-full rounded-xl bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/20 h-12 text-base font-bold transition-all">
                เข้าห้องสอบ <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* ── Recent Exams ── */}
        <Card className="modern-card border-none bg-white shadow-lg overflow-hidden">
          <CardHeader className="pb-4 border-b border-border">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <History className="h-5 w-5 text-primary" /> ประวัติการสอบ
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {pastAttempts.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <History className="h-10 w-10 mx-auto mb-4 opacity-10" />
                <p className="text-sm">ยังไม่มีประวัติการสอบในขณะนี้</p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {pastAttempts.slice(0, 3).map((attempt) => (
                  <div key={attempt.id} className="p-5 hover:bg-muted/30 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-base font-bold text-foreground">{attempt.room.exam.title}</span>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground font-medium">
                        {new Date(attempt.startedAt).toLocaleDateString('th-TH')}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        <span>{attempt.status !== 'IN_PROGRESS' ? 'เสร็จสิ้น' : 'รอดำเนินการ'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-blue-500" />
                        <span>{attempt.room.exam.duration} นาที</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
          {pastAttempts.length > 3 && (
            <CardFooter className="p-4 border-t border-border">
              <Button variant="ghost" className="w-full text-sm font-bold text-primary hover:bg-primary/5 rounded-lg">ดูประวัติทั้งหมด</Button>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  )
}

