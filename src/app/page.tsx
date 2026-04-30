import Link from "next/link";
import {
  ShieldCheck,
  Clock,
  ArrowRight,
  Activity,
  Save,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      {/* Soft background decoration */}
      <div className="hero-gradient absolute inset-0 pointer-events-none" />

      {/* Navigation */}
      <header className="glass-header sticky top-0 z-50">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">ExamGuard</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              เข้าสู่ระบบ
            </Link>
            <Link href="/register">
              <Button className="h-9 px-5 rounded-full bg-primary font-medium transition-transform hover:scale-105 active:scale-95">
                เริ่มต้นใช้งาน
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-20 pb-24 text-center">
        <div className="animate-fade-in mb-6 inline-flex items-center gap-2 rounded-full bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
          <Lock className="h-3.5 w-3.5" />
          <span>ระบบคุมสอบออนไลน์มาตรฐานสากล</span>
        </div>

        <h1 className="animate-fade-in delay-100 mb-6 max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl text-foreground">
          จัดสอบออนไลน์อย่างมั่นใจ <br />
          <span className="text-primary">โปร่งใส และปลอดภัย</span>
        </h1>

        <p className="animate-fade-in delay-200 mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl font-normal">
          ระบบช่วยคุมสอบอัจฉริยะที่ช่วยป้องกันการทุจริต 
          พร้อมระบบบันทึกคำตอบอัตโนมัติ ให้การสอบเป็นเรื่องง่ายสำหรับทุกคน
        </p>

        <div className="animate-fade-in delay-300 flex flex-col items-center gap-4 sm:flex-row">
          <Link href="/register">
            <Button
              size="lg"
              className="h-12 px-8 rounded-full bg-primary text-base font-semibold shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              สำหรับอาจารย์
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/login">
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 rounded-full border-border bg-white text-base font-semibold transition-all hover:bg-muted"
            >
              สำหรับนักเรียน
            </Button>
          </Link>
        </div>

        {/* Simplified Status Preview */}
        <div className="animate-fade-in delay-300 mt-16 w-full max-w-2xl">
          <div className="modern-card overflow-hidden rounded-2xl bg-white p-1">
            <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-4 py-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">ระบบกำลังทำงานอย่างปลอดภัย</span>
            </div>
            <div className="p-6 text-left space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-primary/5 border border-primary/10">
                <div className="flex items-center gap-3">
                  <Activity className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-semibold">ตรวจสอบพฤติกรรม</p>
                    <p className="text-xs text-muted-foreground">ปกติ - ไม่พบความเสี่ยง</p>
                  </div>
                </div>
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border">
                <div className="flex items-center gap-3">
                  <Save className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-semibold">บันทึกข้อมูลล่าสุด</p>
                    <p className="text-xs text-muted-foreground">เมื่อสักครู่นี้</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold bg-muted px-2 py-0.5 rounded text-muted-foreground">บันทึกอัตโนมัติ</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features */}
      <section className="relative z-10 container mx-auto px-6 pb-24">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">จุดเด่นของระบบ</h2>
          <p className="mt-2 text-muted-foreground">เน้นความเรียบง่าย แต่ประสิทธิภาพสูง</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            icon={<Activity className="h-6 w-6" />}
            title="ตรวจจับพฤติกรรม"
            desc="แจ้งเตือนทันทีเมื่อมีการสลับหน้าจอ หรือออกจากโหมดเต็มหน้าจอ"
          />
          <FeatureCard
            icon={<Save className="h-6 w-6" />}
            title="บันทึกอัตโนมัติ"
            desc="ไม่ต้องกลัวเน็ตหลุด ระบบบันทึกคำตอบให้คุณตลอดเวลาที่ทำข้อสอบ"
          />
          <FeatureCard
            icon={<Clock className="h-6 w-6" />}
            title="เวลาที่แม่นยำ"
            desc="ระบบนับเวลาถอยหลังแบบเรียลไทม์ ป้องกันการโกงเวลาทุกรูปแบบ"
          />
          <FeatureCard
            icon={<ShieldCheck className="h-6 w-6" />}
            title="รายงานผลทันที"
            desc="สรุปคะแนนและพฤติกรรมการสอบของนักเรียนให้ครูดูได้ทันที"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border bg-white py-10">
        <div className="container mx-auto flex flex-col items-center justify-between px-6 md:flex-row">
          <div className="mb-4 flex items-center gap-2 md:mb-0">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">ExamGuard</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-primary transition-colors">นโยบายความเป็นส่วนตัว</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">เงื่อนไขการใช้งาน</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="modern-card flex flex-col items-start p-8 rounded-2xl bg-white">
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
        {icon}
      </div>
      <h3 className="mb-3 text-lg font-bold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
}

