"use client"

import { useState, useEffect, useRef } from "react"
import { useProctor } from "@/hooks/useProctor"
import { submitExam } from "@/app/actions/submit-exam"
import { Clock, Save, ShieldCheck, CheckCircle2, AlertTriangle, ChevronRight, ChevronLeft, LayoutList } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"

type Question = {
  id: string
  type: string
  text: string
  options: any
  points: number
}

type ExamClientProps = {
  attemptId: string
  examId: string
  examTitle: string
  durationMinutes: number
  startTime: Date
  questions: Question[]
  initialAnswers: Record<string, string>
}

export function ExamClient({
  attemptId,
  examId,
  examTitle,
  durationMinutes,
  startTime,
  questions,
  initialAnswers
}: ExamClientProps) {
  useProctor(attemptId)

  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers)
  const [currentIdx, setCurrentIdx] = useState(0)
  const [timeLeft, setTimeLeft] = useState<number>(0)
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "error">("saved")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isTimeUp, setIsTimeUp] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(true)
  
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const autoSubmitTriggeredRef = useRef(false)

  // Fullscreen monitor
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    document.addEventListener("fullscreenchange", handleFsChange)
    return () => document.removeEventListener("fullscreenchange", handleFsChange)
  }, [])

  const enterFullscreen = () => {
    document.documentElement.requestFullscreen().catch(() => {
      toast.error("ไม่สามารถเข้าสู่โหมดเต็มหน้าจอได้ กรุณาลองใหม่อีกครั้ง")
    })
  }

  // Timer
  useEffect(() => {
    const durationMs = durationMinutes * 60 * 1000
    const end = new Date(startTime).getTime() + durationMs

    const updateTimer = () => {
      const now = Date.now()
      const remaining = Math.max(0, Math.floor((end - now) / 1000))
      setTimeLeft(remaining)

      if (remaining === 0 && !autoSubmitTriggeredRef.current) {
        autoSubmitTriggeredRef.current = true
        setIsTimeUp(true)
        toast.error("หมดเวลาทำข้อสอบแล้ว ระบบกำลังส่งข้อสอบให้อัตโนมัติ", {
          duration: 10000,
        })
        handleAutoSubmit()
      }
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)
    return () => clearInterval(interval)
  }, [durationMinutes, startTime])

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  const handleAnswerChange = (questionId: string, value: string) => {
    if (isTimeUp || isSubmitting) return

    setAnswers(prev => ({ ...prev, [questionId]: value }))
    setSaveStatus("saving")

    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current)

    saveTimeoutRef.current = setTimeout(async () => {
      try {
        const res = await fetch("/api/autosave", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ attemptId, questionId, answer: value })
        })
        if (!res.ok) throw new Error("Sync failed")
        setSaveStatus("saved")
      } catch (err) {
        setSaveStatus("error")
        toast.error("บันทึกข้อมูลขัดข้อง กรุณาตรวจสอบการเชื่อมต่อ")
      }
    }, 1000)
  }

  const handleAutoSubmit = async () => {
    setIsSubmitting(true)
    try { 
      await submitExam(attemptId, true) 
    } catch (err) { 
      console.error("Auto-submit failed:", err)
      // If redirect fails (e.g. NEXT_REDIRECT error in client components sometimes behaves weirdly)
      // but usually it works fine.
    }
  }

  const handleManualSubmit = async () => {
    if (isTimeUp || isSubmitting) return
    if (!confirm("ยืนยันการส่งข้อสอบ? เมื่อส่งแล้วจะไม่สามารถกลับมาแก้ไขได้อีก")) return
    setIsSubmitting(true)
    try { 
      await submitExam(attemptId, false) 
    } catch (err) { 
      toast.error("เกิดข้อผิดพลาดในการส่งข้อสอบ")
      setIsSubmitting(false) 
    }
  }

  const currentQ = questions[currentIdx]
  const answeredCount = questions.filter(q => !!answers[q.id]).length

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col font-sans">
      {/* Time's Up Overlay */}
      {isTimeUp && (
        <div className="fixed inset-0 z-[110] bg-white/80 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <Card className="max-w-md w-full border-none shadow-2xl rounded-3xl p-10 space-y-6 bg-white">
            <div className="mx-auto h-20 w-20 rounded-full bg-destructive/10 flex items-center justify-center">
              <Clock className="h-10 w-10 text-destructive animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">หมดเวลาทำข้อสอบแล้ว</h2>
            <p className="text-muted-foreground">
              ระบบกำลังรวบรวมและส่งคำตอบของคุณโดยอัตโนมัติ กรุณารอสักครู่...
            </p>
          </Card>
        </div>
      )}

      {/* Fullscreen Overlay */}
      {!isFullscreen && (
        <div className="fixed inset-0 z-[100] bg-white/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="max-w-md space-y-6">
            <div className="mx-auto h-20 w-20 rounded-full bg-destructive/10 flex items-center justify-center">
              <ShieldCheck className="h-10 w-10 text-destructive" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">ออกจากโหมดเต็มหน้าจอ</h2>
            <p className="text-muted-foreground">
              เพื่อความโปร่งใสและปลอดภัยในการสอบ ระบบบังคับให้คุณต้องทำข้อสอบในโหมดเต็มหน้าจอเท่านั้น
            </p>
            <Button 
              onClick={enterFullscreen}
              className="rounded-full bg-primary text-primary-foreground font-bold h-12 px-10 shadow-lg shadow-primary/20"
            >
              กลับเข้าสู่โหมดเต็มหน้าจอ
            </Button>
          </div>
        </div>
      )}

      {/* ── Exam Header ── */}
      <header className="glass-header sticky top-0 z-50 h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-bold text-xs">
            <ShieldCheck className="h-4 w-4" />
            <span>กำลังคุมสอบ</span>
          </div>
          <h1 className="text-base font-bold text-foreground line-clamp-1 max-w-[200px] sm:max-w-md">{examTitle}</h1>
        </div>

        <div className="flex items-center gap-4 sm:gap-8">
          {/* Save status */}
          <div className="hidden md:flex items-center gap-2 text-xs font-semibold">
            {saveStatus === "saving" && <><Save className="h-4 w-4 animate-pulse text-amber-500" /> <span className="text-amber-500">กำลังบันทึก...</span></>}
            {saveStatus === "saved" && <><CheckCircle2 className="h-4 w-4 text-emerald-500" /> <span className="text-emerald-500">บันทึกแล้ว</span></>}
            {saveStatus === "error" && <><AlertTriangle className="h-4 w-4 text-destructive" /> <span className="text-destructive">บันทึกล้มเหลว</span></>}
          </div>
          
          {/* Timer */}
          <div className={`flex items-center gap-3 font-bold text-lg px-5 py-1.5 rounded-2xl border ${
            timeLeft < 300 ? 'bg-destructive/5 border-destructive/20 text-destructive animate-pulse' : 'bg-white border-border text-foreground shadow-sm'
          }`}>
            <Clock className="h-5 w-5" />
            {formatTime(timeLeft)}
          </div>

          <Button 
            onClick={handleManualSubmit}
            disabled={isSubmitting}
            className="rounded-full bg-primary text-primary-foreground font-bold h-10 px-6 shadow-lg shadow-primary/20 hover:shadow-xl transition-all"
          >
            ส่งข้อสอบ
          </Button>
        </div>
      </header>

      <div className="flex-1 container mx-auto px-6 py-10 flex flex-col lg:flex-row gap-8 items-start max-w-6xl">
        {/* ── Question Area ── */}
        <div className="flex-1 w-full space-y-6">
          <Card className="modern-card border-none bg-white shadow-xl rounded-3xl overflow-hidden">
            <CardContent className="p-8 sm:p-12">
              <div className="flex justify-between items-start mb-8 border-b border-border pb-6">
                <div className="flex items-center gap-4">
                  <span className="h-10 w-10 rounded-2xl bg-primary text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/20">
                    {currentIdx + 1}
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">ข้อที่ {currentIdx + 1} จาก {questions.length}</h2>
                    <p className="text-xs font-semibold text-primary/60 mt-0.5">{currentQ.type === "CHOICE" ? "เลือกคำตอบที่ถูกต้องที่สุด" : "จงเขียนอธิบายคำตอบ"}</p>
                  </div>
                </div>
                <div className="px-4 py-1.5 bg-muted/50 text-muted-foreground rounded-full text-xs font-bold border border-border">
                  {currentQ.points} คะแนน
                </div>
              </div>

              <div className="text-xl font-medium mb-10 leading-relaxed text-foreground">
                {currentQ.text}
              </div>

              {currentQ.type === "CHOICE" ? (
                <RadioGroup 
                  value={answers[currentQ.id] || ""} 
                  onValueChange={(val) => handleAnswerChange(currentQ.id, val)}
                  className="space-y-4"
                >
                  {(currentQ.options as string[] || []).map((opt: string, i: number) => (
                    <div key={i} className={`flex items-center space-x-4 p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                      answers[currentQ.id] === opt 
                        ? 'bg-primary/5 border-primary shadow-md' 
                        : 'bg-white border-muted hover:border-muted-foreground/30'
                    }`}>
                      <RadioGroupItem value={opt} id={`opt-${i}`} className="h-5 w-5 border-2" />
                      <Label htmlFor={`opt-${i}`} className="flex-1 cursor-pointer text-base font-medium text-foreground leading-relaxed">
                        {opt}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              ) : (
                <Textarea 
                  placeholder="พิมพ์คำตอบของคุณที่นี่..."
                  className="min-h-[250px] text-base p-6 rounded-2xl bg-muted/20 border-border focus:bg-white focus:ring-4 focus:ring-primary/10 transition-all border-none"
                  value={answers[currentQ.id] || ""}
                  onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
                />
              )}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center gap-4">
            <Button 
              variant="outline" 
              onClick={() => {
                setCurrentIdx(prev => Math.max(0, prev - 1))
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              disabled={currentIdx === 0}
              className="rounded-2xl border-border bg-white text-sm font-bold h-12 px-6 hover:bg-muted"
            >
              <ChevronLeft className="mr-2 h-5 w-5" /> ย้อนกลับ
            </Button>
            
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-sm font-bold text-muted-foreground">
                ทำแล้ว {answeredCount} จาก {questions.length} ข้อ
              </span>
            </div>

            <Button 
              onClick={() => {
                setCurrentIdx(prev => Math.min(questions.length - 1, prev + 1))
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              disabled={currentIdx === questions.length - 1}
              className="rounded-2xl bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white text-sm font-bold h-12 px-8 transition-all"
            >
              ข้อถัดไป <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* ── Navigator Sidebar ── */}
        <div className="w-full lg:w-64 shrink-0 sticky top-24">
          <Card className="modern-card border-none bg-white shadow-xl rounded-3xl overflow-hidden">
            <CardHeader className="p-5 border-b border-border bg-muted/20">
              <h3 className="font-bold text-sm text-foreground flex items-center gap-3">
                <LayoutList className="h-5 w-5 text-primary" /> รายการข้อสอบ
              </h3>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-4 lg:grid-cols-4 gap-2">
                {questions.map((q, i) => {
                  const isAnswered = !!answers[q.id]
                  const isCurrent = currentIdx === i
                  return (
                    <button
                      key={q.id}
                      onClick={() => {
                        setCurrentIdx(i)
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                      }}
                      className={`
                        h-10 w-full rounded-xl text-xs font-bold transition-all border-2
                        ${isCurrent ? 'border-primary shadow-lg shadow-primary/20 z-10' : 'border-transparent'}
                        ${isAnswered 
                          ? 'bg-primary text-white' 
                          : 'bg-muted/50 text-muted-foreground hover:bg-muted'}
                      `}
                    >
                      {i + 1}
                    </button>
                  )
                })}
              </div>
              
              <div className="mt-8 pt-6 border-t border-border space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-md bg-primary" />
                  <span className="text-xs font-bold text-muted-foreground uppercase">ทำแล้ว</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-md bg-muted" />
                  <span className="text-xs font-bold text-muted-foreground uppercase">ยังไม่ได้ทำ</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

