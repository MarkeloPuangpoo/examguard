"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ShieldCheck, Loader2, User, GraduationCap } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { login, signup } from "@/app/actions/auth"

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter()
  const [role, setRole] = useState<"TEACHER" | "STUDENT">("STUDENT")
  const [isPending, setIsPending] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsPending(true)
    formData.append("role", role)
    
    try {
      if (mode === "login") {
        const result = await login(formData)
        if (result?.error) {
          toast.error(result.error)
          setIsPending(false)
        } else {
          toast.success("เข้าสู่ระบบสำเร็จ")
          router.push(`/dashboard/${role.toLowerCase()}`)
          router.refresh()
        }
      } else {
        const result = await signup(formData)
        if (result?.error) {
          toast.error(result.error)
          setIsPending(false)
        } else {
          toast.success("สมัครสมาชิกสำเร็จ กรุณาเข้าสู่ระบบ")
          router.push("/login")
        }
      }
    } catch (error) {
      toast.error("เกิดข้อผิดพลาดในการเชื่อมต่อ")
      setIsPending(false)
    }
  }

  return (
    <Card className="modern-card border-none w-full max-w-md mx-auto shadow-xl">
      <CardHeader className="space-y-2 text-center pb-8 pt-10">
        <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center">
          <ShieldCheck className="w-8 h-8 text-primary" />
        </div>
        <CardTitle className="text-3xl font-bold tracking-tight text-foreground">
          {mode === "login" ? "เข้าสู่ระบบ" : "สร้างบัญชีใหม่"}
        </CardTitle>
        <CardDescription className="text-base">
          {mode === "login" 
            ? "ยินดีต้อนรับกลับมา! กรุณาเข้าสู่ระบบเพื่อดำเนินการต่อ" 
            : "เริ่มต้นใช้งานระบบคุมสอบออนไลน์ที่ง่ายที่สุด"}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="px-8 sm:px-10">
        {/* Role Selection */}
        <div className="flex bg-muted p-1.5 rounded-xl mb-8">
          <button
            type="button"
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
              role === "STUDENT" 
                ? "bg-white text-primary shadow-sm" 
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setRole("STUDENT")}
          >
            <GraduationCap className="h-4 w-4" />
            นักเรียน
          </button>
          <button
            type="button"
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
              role === "TEACHER" 
                ? "bg-white text-primary shadow-sm" 
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setRole("TEACHER")}
          >
            <User className="h-4 w-4" />
            อาจารย์
          </button>
        </div>

        <form action={handleSubmit} className="space-y-5">
          {mode === "register" && (
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-bold text-foreground">ชื่อผู้ใช้งาน</Label>
              <Input 
                id="name" 
                name="name" 
                placeholder="ชื่อ-นามสกุล" 
                required 
                className="h-11 rounded-xl border-border bg-muted/20 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-bold text-foreground">อีเมล</Label>
            <Input 
              id="email" 
              name="email" 
              type="email" 
              placeholder="อีเมลของคุณ" 
              required 
              className="h-11 rounded-xl border-border bg-muted/20 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-sm font-bold text-foreground">รหัสผ่าน</Label>
            </div>
            <Input 
              id="password" 
              name="password" 
              type="password" 
              placeholder="••••••••"
              required 
              className="h-11 rounded-xl border-border bg-muted/20 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          <Button 
            type="submit" 
            className="w-full mt-4 h-11 rounded-xl text-base font-bold bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/20 transition-all" 
            disabled={isPending}
          >
            {isPending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : mode === "login" ? (
              "เข้าสู่ระบบ"
            ) : (
              "สร้างบัญชี"
            )}
          </Button>
        </form>
      </CardContent>
      
      <CardFooter className="flex justify-center pt-8 pb-10">
        <p className="text-sm text-muted-foreground">
          {mode === "login" ? "ยังไม่มีบัญชี? " : "มีบัญชีอยู่แล้ว? "}
          <Link 
            href={mode === "login" ? "/register" : "/login"} 
            className="text-primary font-bold hover:underline"
          >
            {mode === "login" ? "สมัครสมาชิกที่นี่" : "เข้าสู่ระบบที่นี่"}
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}

