import { requireRole } from "@/lib/auth-helpers"
import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"
import { AlertCircle, Clock, ShieldCheck, Monitor, ArrowRight, FileText, Lock, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { startExam } from "@/app/actions/attempt"
import Link from "next/link"

export default async function PreExamPage({
  params,
}: {
  params: Promise<{ roomId: string }>
}) {
  const user = await requireRole("STUDENT")
  const { roomId } = await params

  const room = await prisma.examRoom.findUnique({
    where: { id: roomId },
    include: {
      exam: {
        include: { _count: { select: { questions: true } } }
      }
    }
  })

  if (!room) {
    notFound()
  }

  if (!room.isOpen) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center justify-center p-6 animate-fade-in">
        <Card className="max-w-md w-full border-none shadow-2xl rounded-3xl overflow-hidden bg-white">
          <CardHeader className="text-center pb-8 pt-10">
            <div className="mx-auto mb-6 h-20 w-20 rounded-full bg-amber-50 flex items-center justify-center">
              <AlertCircle className="w-10 h-10 text-amber-500" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">ห้องสอบยังไม่เปิด</CardTitle>
            <CardDescription className="text-sm mt-2 px-4">
              ห้องสอบนี้ปิดอยู่ หรืออาจารย์ยังไม่ได้เริ่มเปิดให้เข้าสอบในขณะนี้
            </CardDescription>
          </CardHeader>
          <CardFooter className="justify-center pb-10">
            <Link href="/dashboard/student" className="w-full px-6">
              <Button variant="secondary" className="w-full rounded-xl font-bold h-12 bg-muted hover:bg-muted/80">
                กลับไปยังหน้าหลัก
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6 sm:p-10 flex items-center justify-center relative bg-[#F9FAFB] animate-fade-in">
      {/* Decorative */}
      <div className="hero-gradient absolute inset-0 pointer-events-none opacity-30" />

      <Card className="max-w-2xl w-full relative z-10 modern-card border-none bg-white shadow-2xl rounded-3xl overflow-hidden">
        <CardHeader className="text-center pb-10 pt-12 border-b border-border/50">
          <div className="mx-auto mb-6 h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <FileText className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold text-foreground">{room.exam.title}</CardTitle>
          <CardDescription className="text-base mt-2 max-w-md mx-auto">{room.exam.description || "ข้อความอธิบายการสอบจะปรากฏตรงนี้"}</CardDescription>
          
          <div className="flex justify-center gap-6 mt-8">
            <div className="flex flex-col items-center px-6 py-3 bg-blue-50/50 rounded-2xl border border-blue-100">
              <Clock className="h-5 w-5 text-blue-500 mb-1" />
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">เวลาทั้งหมด</span>
              <span className="text-sm font-bold text-blue-700">{room.exam.duration} นาที</span>
            </div>
            <div className="flex flex-col items-center px-6 py-3 bg-emerald-50/50 rounded-2xl border border-emerald-100">
              <FileText className="h-5 w-5 text-emerald-500 mb-1" />
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">จำนวนข้อสอบ</span>
              <span className="text-sm font-bold text-emerald-700">{room.exam._count.questions} ข้อ</span>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="py-10 px-8 sm:px-12 space-y-8">
          <div>
            <h3 className="text-sm font-bold flex items-center gap-2 mb-6 text-foreground">
              <Info className="h-5 w-5 text-primary" /> ข้อควรปฏิบัติในการสอบ
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/30 border border-border">
                <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center text-xs font-bold shadow-sm shrink-0">1</div>
                <div>
                  <p className="text-sm font-bold text-foreground">โหมดเต็มหน้าจอ</p>
                  <p className="text-xs text-muted-foreground mt-0.5">ห้ามออกจากโหมดเต็มหน้าจอในขณะที่กำลังทำข้อสอบ</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/30 border border-border">
                <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center text-xs font-bold shadow-sm shrink-0">2</div>
                <div>
                  <p className="text-sm font-bold text-foreground">ห้ามสลับหน้าจอ</p>
                  <p className="text-xs text-muted-foreground mt-0.5">ระบบจะบันทึกพฤติกรรมหากมีการสลับไปยังโปรแกรมอื่นหรือเปิดแท็บใหม่</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/30 border border-border">
                <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center text-xs font-bold shadow-sm shrink-0">3</div>
                <div>
                  <p className="text-sm font-bold text-foreground">ระบบบันทึกคำตอบอัตโนมัติ</p>
                  <p className="text-xs text-muted-foreground mt-0.5">คำตอบของคุณจะถูกบันทึกไว้อย่างปลอดภัยตลอดการสอบ</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-primary/5 rounded-2xl flex items-center gap-4 border border-primary/10">
            <Monitor className="h-6 w-6 text-primary shrink-0" />
            <p className="text-xs font-medium text-primary-foreground/80 leading-relaxed text-foreground">
              กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ตให้เสถียร และเตรียมความพร้อมก่อนกดปุ่มเริ่มสอบ
            </p>
          </div>
        </CardContent>
        
        <CardFooter className="pb-12 px-8 sm:px-12 pt-0">
          <form action={async () => {
            "use server"
            await startExam(roomId)
          }} className="w-full">
            <Button type="submit" size="lg" className="w-full h-14 rounded-2xl bg-primary text-primary-foreground hover:shadow-xl hover:shadow-primary/30 transition-all text-lg font-bold group">
              รับทราบและเริ่มทำข้อสอบ
              <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  )
}

