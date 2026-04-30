"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Loader2, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createExam } from "@/app/actions/exam"
import { toast } from "sonner"

export default function CreateExamPage() {
  const [isPending, setIsPending] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsPending(true)
    const result = await createExam(formData)
    if (result?.error) {
      toast.error(result.error)
      setIsPending(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
      <div className="flex items-center gap-4 border-b border-border pb-6">
        <Link href="/dashboard/teacher">
          <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 hover:bg-muted">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" /> สร้างข้อสอบใหม่
          </h1>
          <p className="text-sm text-muted-foreground mt-1">กำหนดรายละเอียดเบื้องต้นสำหรับข้อสอบชุดใหม่</p>
        </div>
      </div>

      <Card className="modern-card border-none bg-white shadow-xl rounded-3xl overflow-hidden">
        <CardHeader className="bg-primary/5 border-b border-border/50 pb-6 pt-8 px-8">
          <CardTitle className="text-lg font-bold text-primary">ข้อมูลข้อสอบ</CardTitle>
          <CardDescription className="text-sm">กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน</CardDescription>
        </CardHeader>
        <CardContent className="p-8 sm:p-10">
          <form action={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <Label htmlFor="title" className="text-sm font-bold text-foreground">ชื่อข้อสอบ</Label>
              <Input 
                id="title" 
                name="title" 
                placeholder="เช่น วิทยาศาสตร์พื้นฐาน ป.6 เทอม 1" 
                required 
                className="h-12 rounded-xl bg-muted/20 border-border focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-base px-4 border-none"
              />
            </div>
            
            <div className="space-y-3">
              <Label htmlFor="description" className="text-sm font-bold text-foreground">คำอธิบายรายวิชา (ถ้ามี)</Label>
              <Input 
                id="description" 
                name="description" 
                placeholder="รายละเอียดเพิ่มเติมเกี่ยวกับข้อสอบชุดนี้..." 
                className="h-12 rounded-xl bg-muted/20 border-border focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-base px-4 border-none"
              />
            </div>
            
            <div className="space-y-3">
              <Label htmlFor="duration" className="text-sm font-bold text-foreground">เวลาในการทำข้อสอบ (นาที)</Label>
              <div className="flex items-center gap-4">
                <Input 
                  id="duration" 
                  name="duration" 
                  type="number" 
                  min="1" 
                  defaultValue="60" 
                  required 
                  className="h-12 w-28 rounded-xl bg-muted/20 border-border focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all text-base text-center border-none"
                />
                <span className="text-sm font-bold text-muted-foreground">นาที</span>
              </div>
              <p className="text-xs text-amber-600 font-medium flex items-center gap-1.5 mt-2">
                <Loader2 className="h-3 w-3 animate-spin" /> ระบบจะปิดการรับคำตอบทันทีเมื่อหมดเวลา
              </p>
            </div>

            <div className="pt-8 mt-4 border-t border-border flex justify-end gap-4">
              <Link href="/dashboard/teacher">
                <Button type="button" variant="ghost" className="rounded-full text-sm font-bold h-11 px-8">ยกเลิก</Button>
              </Link>
              <Button type="submit" disabled={isPending} className="rounded-full bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/20 h-11 px-10 text-sm font-bold transition-all">
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                สร้างข้อสอบ
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

