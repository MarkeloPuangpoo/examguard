import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import Link from "next/link"
import { Plus, BookOpen, Clock, Users, FileText, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default async function TeacherDashboard() {
  const user = await requireRole("TEACHER")

  const exams = await prisma.exam.findMany({
    where: { teacherId: user.id },
    include: {
      _count: {
        select: { questions: true, rooms: true }
      }
    },
    orderBy: { createdAt: "desc" }
  })

  return (
    <div className="space-y-8 animate-fade-in">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" /> รายการข้อสอบของคุณ
          </h1>
          <p className="text-sm text-muted-foreground mt-1">สร้างและจัดการห้องสอบออนไลน์ได้ที่นี่</p>
        </div>
        <Link href="/dashboard/teacher/exam/new">
          <Button className="rounded-full bg-primary hover:shadow-lg hover:shadow-primary/20 text-primary-foreground font-bold h-11 px-6 transition-all">
            <Plus className="mr-2 h-5 w-5" />
            สร้างข้อสอบใหม่
          </Button>
        </Link>
      </div>

      {/* ── Grid ── */}
      {exams.length === 0 ? (
        <Card className="border-2 border-dashed border-border bg-white text-center py-20 rounded-3xl">
          <CardContent className="flex flex-col items-center justify-center space-y-4">
            <div className="h-16 w-16 rounded-full bg-primary/5 flex items-center justify-center">
              <FileText className="h-8 w-8 text-primary/40" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-foreground">ยังไม่มีรายการข้อสอบ</h3>
              <p className="text-sm text-muted-foreground">เริ่มต้นด้วยการสร้างข้อสอบชุดแรกของคุณ</p>
            </div>
            <Link href="/dashboard/teacher/exam/new">
              <Button className="rounded-full font-bold mt-4 bg-primary px-8 h-11">
                เริ่มสร้างข้อสอบ
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exams.map((exam: any) => (
            <Card key={exam.id} className="modern-card border-none bg-white shadow-md hover:shadow-xl rounded-2xl flex flex-col overflow-hidden group">
              <CardHeader className="pb-4 pt-6 px-6 border-b border-border/50">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">{exam.title}</CardTitle>
                </div>
                <CardDescription className="line-clamp-2 min-h-[40px] text-sm mt-1">
                  {exam.description || "ไม่มีคำอธิบายสำหรับข้อสอบชุดนี้"}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 py-6 px-6">
                <div className="grid grid-cols-3 gap-2">
                  <div className="flex flex-col items-center p-2 rounded-xl bg-muted/30">
                    <Clock className="h-4 w-4 text-blue-500 mb-1" />
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">เวลา</span>
                    <span className="text-xs font-bold text-foreground">{exam.duration} น.</span>
                  </div>
                  <div className="flex flex-col items-center p-2 rounded-xl bg-muted/30">
                    <FileText className="h-4 w-4 text-emerald-500 mb-1" />
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">ข้อสอบ</span>
                    <span className="text-xs font-bold text-foreground">{exam._count.questions} ข้อ</span>
                  </div>
                  <div className="flex flex-col items-center p-2 rounded-xl bg-muted/30">
                    <Users className="h-4 w-4 text-amber-500 mb-1" />
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">ห้องสอบ</span>
                    <span className="text-xs font-bold text-foreground">{exam._count.rooms} ห้อง</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pb-6 px-6 pt-0">
                <Link href={`/dashboard/teacher/exam/${exam.id}`} className="w-full">
                  <Button variant="secondary" className="w-full rounded-xl bg-muted hover:bg-primary hover:text-white transition-all text-sm font-bold h-11 group">
                    จัดการข้อมูล
                    <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

