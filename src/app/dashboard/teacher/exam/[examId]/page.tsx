import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Plus, ArrowLeft, Trash2, Clock, Play, Users, LayoutList, Settings, FileText, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { createRoom } from "@/app/actions/room"
import { deleteQuestion } from "@/app/actions/question"

export default async function ExamDetailPage({
  params,
}: {
  params: Promise<{ examId: string }>
}) {
  const user = await requireRole("TEACHER")
  const { examId } = await params

  const exam = await prisma.exam.findFirst({
    where: { id: examId, teacherId: user.id },
    include: {
      questions: { orderBy: { order: "asc" } },
      rooms: { orderBy: { createdAt: "desc" } }
    }
  })

  if (!exam) {
    notFound()
  }

  const totalPoints = exam.questions.reduce((acc: number, q: any) => acc + q.points, 0)

  return (
    <div className="space-y-8 animate-fade-in">
      {/* ── Header ── */}
      <div className="flex items-center gap-4 border-b border-border pb-6">
        <Link href="/dashboard/teacher">
          <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 hover:bg-muted">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <div className="flex items-center gap-2 text-primary/60 mb-1">
            <Settings className="h-3.5 w-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">การตั้งค่าข้อสอบ</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">{exam.title}</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ── Left Sidebar (Exam Info & Rooms) ── */}
        <div className="space-y-8">
          <Card className="modern-card border-none bg-white shadow-lg rounded-3xl overflow-hidden">
            <CardHeader className="bg-muted/30 border-b border-border/50 pb-4 pt-6 px-6">
              <CardTitle className="text-sm font-bold text-foreground flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" /> ข้อมูลทั่วไป
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 p-3 rounded-2xl bg-blue-50/50 border border-blue-100">
                  <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">เวลาทั้งหมด</p>
                  <p className="text-sm font-bold text-blue-700 flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5" /> {exam.duration} นาที
                  </p>
                </div>
                <div className="space-y-1 p-3 rounded-2xl bg-emerald-50/50 border border-emerald-100">
                  <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">คะแนนเต็ม</p>
                  <p className="text-sm font-bold text-emerald-700">{totalPoints} คะแนน</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">คำอธิบาย</p>
                <p className="text-sm mt-1 text-foreground leading-relaxed">
                  {exam.description || "ไม่มีคำอธิบาย"}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="modern-card border-none bg-white shadow-lg rounded-3xl overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between bg-muted/30 border-b border-border/50 pb-4 pt-6 px-6">
              <CardTitle className="text-sm font-bold text-foreground flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" /> ห้องสอบที่เปิดอยู่
              </CardTitle>
              <form action={async () => {
                "use server"
                await createRoom(exam.id)
              }}>
                <Button type="submit" size="sm" className="h-8 rounded-full bg-primary hover:shadow-md text-[10px] font-bold transition-all px-4">
                  <Plus className="mr-1 h-3 w-3" /> เปิดห้องสอบ
                </Button>
              </form>
            </CardHeader>
            <CardContent className="p-0">
              {exam.rooms.length === 0 ? (
                <div className="p-10 text-center text-xs font-medium text-muted-foreground">
                  ยังไม่มีการเปิดห้องสอบในขณะนี้
                </div>
              ) : (
                <div className="divide-y divide-border/50">
                  {exam.rooms.map((room: any) => (
                    <div key={room.id} className="p-4 flex items-center justify-between hover:bg-muted/20 transition-colors">
                      <div>
                        <Link href={`/dashboard/teacher/room/${room.id}`} className="text-base font-bold text-primary hover:underline">
                          รหัส: {room.code}
                        </Link>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`w-2 h-2 rounded-full ${room.isOpen ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse' : 'bg-muted-foreground'}`}></span>
                          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                            {room.isOpen ? 'เปิดให้เข้าสอบ' : 'ปิดอยู่'}
                          </span>
                        </div>
                      </div>
                      <Link href={`/dashboard/teacher/room/${room.id}`}>
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-primary/10 hover:text-primary text-muted-foreground">
                          <ChevronRight className="h-5 w-5" />
                        </Button>
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* ── Main Content (Questions) ── */}
        <div className="lg:col-span-2">
          <Card className="modern-card border-none bg-white shadow-xl rounded-3xl overflow-hidden h-full">
            <CardHeader className="flex flex-row items-center justify-between bg-muted/30 border-b border-border/50 pb-6 pt-8 px-8">
              <div>
                <CardTitle className="text-lg font-bold text-foreground">รายการคำถาม</CardTitle>
                <CardDescription className="text-sm font-medium">ทั้งหมด {exam.questions.length} ข้อ</CardDescription>
              </div>
              <Link href={`/dashboard/teacher/exam/${exam.id}/question/new`}>
                <Button size="sm" className="h-10 rounded-full bg-primary hover:shadow-lg hover:shadow-primary/20 transition-all px-6 text-sm font-bold">
                  <Plus className="mr-2 h-4 w-4" /> เพิ่มคำถาม
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              {exam.questions.length === 0 ? (
                <div className="text-center py-24">
                  <div className="h-20 w-20 rounded-full bg-muted/30 flex items-center justify-center mx-auto mb-4">
                    <LayoutList className="h-10 w-10 text-muted-foreground/30" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">ยังไม่มีคำถามในข้อสอบ</h3>
                  <p className="text-sm text-muted-foreground px-8 mt-1">กดปุ่ม "เพิ่มคำถาม" เพื่อเริ่มสร้างเนื้อหาข้อสอบของคุณ</p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {exam.questions.map((q: any, idx: number) => (
                    <div key={q.id} className="p-6 sm:p-8 hover:bg-muted/10 transition-colors group">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex gap-4">
                          <span className="h-8 w-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                            {idx + 1}
                          </span>
                          <div className="flex flex-wrap gap-2">
                            <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border ${
                              q.type === 'CHOICE' 
                                ? 'bg-blue-50 text-blue-600 border-blue-100' 
                                : 'bg-amber-50 text-amber-600 border-amber-100'
                            }`}>
                              {q.type === 'CHOICE' ? 'ปรนัย' : 'อัตนัย'}
                            </span>
                            <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-muted text-muted-foreground uppercase border border-border">
                              {q.points} คะแนน
                            </span>
                          </div>
                        </div>
                        
                        <form action={async () => {
                          "use server"
                          await deleteQuestion(q.id, exam.id)
                        }}>
                          <Button variant="ghost" size="icon" type="submit" className="h-8 w-8 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </form>
                      </div>
                      
                      <div className="pl-12">
                        <p className="text-base font-semibold text-foreground mb-4 leading-relaxed">{q.text}</p>
                        
                        {q.type === "CHOICE" && q.options && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                            {(q.options as string[]).map((opt, i) => (
                              <div key={i} className={`text-sm px-4 py-3 rounded-2xl border flex items-center gap-3 ${
                                opt === q.correctAnswer 
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700 font-bold' 
                                  : 'bg-white border-border text-muted-foreground'
                              }`}>
                                <span className="h-6 w-6 rounded-lg bg-white/50 border border-current/20 flex items-center justify-center text-[10px] font-bold shrink-0">
                                  {String.fromCharCode(65 + i)}
                                </span>
                                <span className="flex-1">{opt}</span>
                                {opt === q.correctAnswer && <CheckCircle2 className="h-4 w-4" />}
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {q.type === "SHORT_ANSWER" && q.correctAnswer && (
                          <div className="mt-4 p-4 bg-amber-50/50 border border-amber-100 rounded-2xl">
                            <p className="text-[10px] font-bold text-amber-600 uppercase mb-1.5 tracking-wider">แนวคำตอบ:</p>
                            <p className="text-sm text-amber-900 font-medium">{q.correctAnswer}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function CheckCircle2({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
    </svg>
  )
}

