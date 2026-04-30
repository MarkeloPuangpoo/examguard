"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Loader2, PlusCircle, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { addQuestion } from "@/app/actions/question"
import { toast } from "sonner"

export default function AddQuestionPage() {
  const params = useParams()
  const examId = params.examId as string
  
  const [isPending, setIsPending] = useState(false)
  const [qType, setQType] = useState<"CHOICE" | "SHORT_ANSWER">("CHOICE")

  async function handleSubmit(formData: FormData) {
    setIsPending(true)
    formData.append("examId", examId)
    formData.append("type", qType)
    
    const result = await addQuestion(formData)
    if (result?.error) {
      toast.error(result.error)
      setIsPending(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4 border-b border-border pb-6">
        <Link href={`/dashboard/teacher/exam/${examId}`}>
          <Button variant="outline" size="icon" className="rounded h-9 w-9 bg-muted/30 border-border hover:bg-muted">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Terminal className="h-5 w-5 text-primary" /> เพิ่มข้อสอบ
          </h1>
          <p className="text-sm text-muted-foreground mt-1">เพิ่มข้อสอบใหม่ลงในชุดข้อสอบ</p>
        </div>
      </div>

      <Card className="premium-card overflow-hidden">
        <CardHeader className="bg-muted/10 border-b border-border/50 pb-3">
          <CardTitle className="text-lg font-bold text-primary">การตั้งค่าคำถาม</CardTitle>
          <CardDescription className="text-sm mt-1">กำหนดรายละเอียดของคำถาม</CardDescription>
        </CardHeader>
        <CardContent className="pt-6 bg-background/30">
          <form action={handleSubmit} className="space-y-6">
            
            <div className="space-y-3">
              <Label className="text-sm font-bold text-foreground">ประเภทคำถาม</Label>
              <RadioGroup 
                value={qType} 
                onValueChange={(v: "CHOICE" | "SHORT_ANSWER") => setQType(v)}
                className="flex gap-4"
              >
                <div className={`flex items-center space-x-2 p-3 rounded border flex-1 cursor-pointer transition-all ${
                  qType === "CHOICE" ? "bg-primary/10 border-primary/40 shadow-[0_0_10px_rgba(var(--primary),0.1)]" : "bg-muted/20 border-border hover:bg-muted/40"
                }`}>
                  <RadioGroupItem value="CHOICE" id="r-choice" className="border-border text-primary" />
                  <Label htmlFor="r-choice" className="cursor-pointer font-bold text-sm flex-1 text-foreground/90">แบบเลือกตอบ</Label>
                </div>
                <div className={`flex items-center space-x-2 p-3 rounded border flex-1 cursor-pointer transition-all ${
                  qType === "SHORT_ANSWER" ? "bg-amber-500/10 border-amber-500/40 shadow-[0_0_10px_rgba(var(--amber-500),0.1)]" : "bg-muted/20 border-border hover:bg-muted/40"
                }`}>
                  <RadioGroupItem value="SHORT_ANSWER" id="r-short" className="border-border text-amber-500" />
                  <Label htmlFor="r-short" className="cursor-pointer font-bold text-sm flex-1 text-foreground/90">แบบเขียนตอบ</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="text" className="text-sm font-bold text-foreground">คำถาม</Label>
              <Textarea 
                id="text" 
                name="text" 
                placeholder="พิมพ์คำถามของคุณที่นี่..." 
                required 
                className="min-h-[100px] rounded-xl bg-muted/20 border-border focus:bg-background focus:ring-2 focus:ring-primary text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="points" className="text-sm font-bold text-foreground">คะแนน</Label>
              <Input 
                id="points" 
                name="points" 
                type="number" 
                min="1" 
                defaultValue="1" 
                required 
                className="w-24 h-10 rounded-xl bg-muted/20 border-border focus:bg-background focus:ring-2 focus:ring-primary text-base text-center"
              />
            </div>

            {qType === "CHOICE" && (
              <div className="space-y-4 p-5 border border-border rounded-xl bg-muted/5">
                <Label className="text-primary font-bold text-sm">ตัวเลือกที่มี</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label htmlFor="opt1" className="text-xs font-semibold text-muted-foreground">ตัวเลือก 1 (จำเป็น)</Label>
                    <Input id="opt1" name="opt1" required placeholder="ตัวเลือกที่ 1" className="h-10 rounded-xl bg-background border-border text-sm" />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="opt2" className="text-xs font-semibold text-muted-foreground">ตัวเลือก 2 (จำเป็น)</Label>
                    <Input id="opt2" name="opt2" required placeholder="ตัวเลือกที่ 2" className="h-10 rounded-xl bg-background border-border text-sm" />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="opt3" className="text-xs font-semibold text-muted-foreground">ตัวเลือก 3 (ไม่บังคับ)</Label>
                    <Input id="opt3" name="opt3" placeholder="ตัวเลือกที่ 3" className="h-10 rounded-xl bg-background border-border text-sm" />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="opt4" className="text-xs font-semibold text-muted-foreground">ตัวเลือก 4 (ไม่บังคับ)</Label>
                    <Input id="opt4" name="opt4" placeholder="ตัวเลือกที่ 4" className="h-10 rounded-xl bg-background border-border text-sm" />
                  </div>
                </div>
                <div className="space-y-2 pt-4 border-t border-border mt-4">
                  <Label htmlFor="correctAnswer" className="text-emerald-600 font-bold text-sm">คำตอบที่ถูกต้อง</Label>
                  <Input 
                    id="correctAnswer" 
                    name="correctAnswer" 
                    required 
                    placeholder="ต้องตรงกับหนึ่งในตัวเลือกด้านบน" 
                    className="h-10 rounded-xl border-emerald-500/30 bg-emerald-50 focus:ring-emerald-500/50 text-sm"
                  />
                  <p className="text-xs text-muted-foreground">ระบบจะตรวจสอบความถูกต้องจากข้อความที่ตรงกันทุกตัวอักษร</p>
                </div>
              </div>
            )}

            {qType === "SHORT_ANSWER" && (
              <div className="space-y-2 p-5 border border-amber-500/20 rounded-xl bg-amber-50">
                <Label htmlFor="correctAnswer" className="text-amber-600 font-bold text-sm">เกณฑ์การให้คะแนน (อ้างอิง)</Label>
                <Textarea 
                  id="correctAnswer" 
                  name="correctAnswer" 
                  placeholder="พิมพ์คำสำคัญหรือแนวคำตอบสำหรับการตรวจด้วยมือ..." 
                  className="rounded-xl bg-background border-border text-sm min-h-[80px]"
                />
                <p className="text-xs text-amber-700/70">ข้อสอบประเภทนี้ระบบจะไม่ตรวจอัตโนมัติ ต้องตรวจด้วยมือ</p>
              </div>
            )}

            <div className="pt-6 mt-4 border-t border-border/50 flex justify-end gap-3">
              <Link href={`/dashboard/teacher/exam/${examId}`}>
                <Button type="button" variant="ghost" className="rounded-full text-sm font-bold h-10 px-6">ยกเลิก</Button>
              </Link>
              <Button type="submit" disabled={isPending} className="rounded-full bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/20 text-sm font-bold h-10 px-8 transition-all">
                {isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <PlusCircle className="mr-2 h-4 w-4" />
                )}
                บันทึกคำถาม
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
