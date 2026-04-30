import Link from "next/link"
import { ShieldCheck, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "เงื่อนไขการใช้งาน | ExamGuard",
  description: "เงื่อนไขการใช้งานระบบ ExamGuard",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="glass-header sticky top-0 z-50">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">ExamGuard</span>
          </Link>
          <Link href="/">
            <Button variant="ghost" className="rounded-full text-sm font-semibold text-muted-foreground hover:text-primary">
              <ArrowLeft className="mr-2 h-4 w-4" /> กลับหน้าหลัก
            </Button>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 container mx-auto px-6 py-16 max-w-3xl animate-fade-in">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-foreground tracking-tight mb-3">เงื่อนไขการใช้งาน</h1>
          <p className="text-sm text-muted-foreground">ปรับปรุงล่าสุด: 30 เมษายน 2569</p>
        </div>

        <div className="prose-custom space-y-10">
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">1. การยอมรับเงื่อนไข</h2>
            <p className="text-base leading-relaxed text-foreground/80">
              การเข้าใช้งานระบบ ExamGuard ถือว่าท่านได้อ่าน เข้าใจ และยอมรับเงื่อนไขการใช้งานทั้งหมดนี้แล้ว
              หากท่านไม่เห็นด้วยกับเงื่อนไขข้อใด กรุณาหยุดใช้งานระบบทันที
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">2. คำอธิบายบริการ</h2>
            <p className="text-base leading-relaxed text-foreground/80">
              ExamGuard เป็นระบบจัดสอบออนไลน์ที่ออกแบบมาเพื่อช่วยให้อาจารย์สามารถสร้างข้อสอบ เปิดห้องสอบ
              และตรวจสอบพฤติกรรมของนักเรียนระหว่างทำข้อสอบได้อย่างมีประสิทธิภาพ โดยมีฟีเจอร์หลัก ได้แก่:
            </p>
            <ul className="space-y-3 ml-1">
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>สร้างและจัดการข้อสอบออนไลน์ (แบบเลือกตอบและแบบเขียนตอบ)</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>เปิดห้องสอบด้วยรหัส 6 หลัก</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>ระบบบันทึกคำตอบอัตโนมัติ (Auto-Save)</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>ระบบตรวจจับพฤติกรรมเสี่ยงระหว่างการสอบ</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>การจับเวลาและส่งข้อสอบอัตโนมัติเมื่อหมดเวลา</span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">3. บัญชีผู้ใช้</h2>
            <ul className="space-y-3 ml-1">
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>ท่านต้องลงทะเบียนบัญชีเพื่อใช้งานระบบ โดยต้องให้ข้อมูลที่ถูกต้องและเป็นปัจจุบัน</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>ท่านมีหน้าที่รักษาความลับของรหัสผ่าน และรับผิดชอบต่อกิจกรรมทั้งหมดที่เกิดขึ้นภายใต้บัญชีของท่าน</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>หากพบว่ามีการใช้งานบัญชีโดยไม่ได้รับอนุญาต กรุณาแจ้งเราทันที</span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">4. ข้อปฏิบัติสำหรับอาจารย์</h2>
            <p className="text-base leading-relaxed text-foreground/80">ในฐานะอาจารย์ ท่านตกลงที่จะ:</p>
            <ul className="space-y-3 ml-1">
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>สร้างเนื้อหาข้อสอบที่เป็นต้นฉบับของท่านเอง หรือได้รับอนุญาตให้ใช้</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>กำหนดระยะเวลาสอบที่เหมาะสมกับจำนวนข้อสอบ</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>ใช้ข้อมูลพฤติกรรมการสอบเพื่อประโยชน์ทางการศึกษาเท่านั้น</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>รักษาความลับของรหัสห้องสอบและไม่เปิดเผยต่อสาธารณะ</span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">5. ข้อปฏิบัติสำหรับนักเรียน</h2>
            <p className="text-base leading-relaxed text-foreground/80">ในฐานะนักเรียน ท่านตกลงที่จะ:</p>
            <ul className="space-y-3 ml-1">
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>ทำข้อสอบด้วยตนเอง ไม่ใช้บุคคลอื่นหรือเครื่องมือใดช่วยเหลือ เว้นแต่ได้รับอนุญาต</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>ไม่สลับแท็บ ออกจากโหมดเต็มหน้าจอ หรือทำพฤติกรรมที่เสี่ยงต่อการทุจริตในระหว่างการสอบ</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>ยอมรับว่าระบบจะบันทึกพฤติกรรมระหว่างทำข้อสอบเพื่อรายงานต่ออาจารย์</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>ไม่แชร์รหัสห้องสอบหรือเนื้อหาข้อสอบให้ผู้อื่น</span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">6. การตรวจจับพฤติกรรม</h2>
            <p className="text-base leading-relaxed text-foreground/80">
              ระบบ ExamGuard มีการตรวจจับและบันทึกพฤติกรรมระหว่างการทำข้อสอบ ได้แก่:
            </p>
            <ul className="space-y-3 ml-1">
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>การสลับแท็บหรือหน้าต่าง</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>การออกจากโหมดเต็มหน้าจอ</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>ความพยายามในการคัดลอกหรือวางข้อความ</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>การคลิกขวา</span>
              </li>
            </ul>
            <p className="text-base leading-relaxed text-foreground/80">
              ข้อมูลเหล่านี้จะถูกรายงานต่ออาจารย์ผู้ดูแลเพื่อใช้ในการประเมินความน่าเชื่อถือของการสอบเท่านั้น
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">7. การบันทึกและส่งข้อสอบ</h2>
            <ul className="space-y-3 ml-1">
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>ระบบจะบันทึกคำตอบอัตโนมัติขณะทำข้อสอบ</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>เมื่อหมดเวลา ระบบจะส่งข้อสอบให้อัตโนมัติโดยไม่ต้องรอการยืนยัน</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>เมื่อส่งข้อสอบแล้ว ไม่สามารถกลับมาแก้ไขคำตอบได้อีก</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>เราไม่รับผิดชอบต่อปัญหาที่เกิดจากการเชื่อมต่ออินเทอร์เน็ตของผู้ใช้</span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">8. ทรัพย์สินทางปัญญา</h2>
            <p className="text-base leading-relaxed text-foreground/80">
              เนื้อหาข้อสอบที่สร้างขึ้นในระบบเป็นทรัพย์สินของอาจารย์ผู้สร้าง ExamGuard ไม่อ้างสิทธิ์ใดๆ ต่อเนื้อหาข้อสอบ
              แต่ขอสงวนสิทธิ์ในซอฟต์แวร์ ส่วนประกอบ และการออกแบบของระบบทั้งหมด
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">9. ข้อจำกัดความรับผิดชอบ</h2>
            <p className="text-base leading-relaxed text-foreground/80">
              ExamGuard ให้บริการ &quot;ตามสภาพ&quot; (as-is) เราไม่รับประกันว่าระบบจะทำงานได้อย่างต่อเนื่องหรือปราศจากข้อผิดพลาด
              เราจะไม่รับผิดชอบต่อความเสียหายใดๆ ที่เกิดจากการใช้งานระบบ รวมถึงแต่ไม่จำกัดเพียง:
            </p>
            <ul className="space-y-3 ml-1">
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>การสูญหายของข้อมูลคำตอบอันเนื่องจากปัญหาทางเทคนิค</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>การหยุดทำงานของระบบ</span>
              </li>
              <li className="flex items-start gap-3 text-foreground/80">
                <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                <span>ผลกระทบที่เกิดจากรายงานพฤติกรรมการสอบ</span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">10. การเปลี่ยนแปลงเงื่อนไข</h2>
            <p className="text-base leading-relaxed text-foreground/80">
              เราขอสงวนสิทธิ์ในการเปลี่ยนแปลงเงื่อนไขการใช้งานได้ตลอดเวลา โดยจะแจ้งให้ทราบผ่านทางเว็บไซต์
              การใช้บริการต่อหลังจากมีการเปลี่ยนแปลง ถือว่าท่านยอมรับเงื่อนไขที่ปรับปรุงแล้ว
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">11. กฎหมายที่ใช้บังคับ</h2>
            <p className="text-base leading-relaxed text-foreground/80">
              เงื่อนไขการใช้งานฉบับนี้อยู่ภายใต้กฎหมายแห่งราชอาณาจักรไทย
              ข้อพิพาทใดๆ ที่เกิดขึ้นจะถูกพิจารณาโดยศาลที่มีเขตอำนาจในประเทศไทย
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-foreground">12. ติดต่อเรา</h2>
            <p className="text-base leading-relaxed text-foreground/80">
              หากท่านมีข้อสงสัยเกี่ยวกับเงื่อนไขการใช้งานฉบับนี้ สามารถติดต่อเราได้ผ่านทางอีเมลที่ระบุในระบบ
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-white py-10">
        <div className="container mx-auto flex flex-col items-center justify-between px-6 md:flex-row">
          <div className="mb-4 flex items-center gap-2 md:mb-0">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">ExamGuard</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-primary transition-colors">นโยบายความเป็นส่วนตัว</Link>
            <Link href="/terms" className="text-primary font-semibold">เงื่อนไขการใช้งาน</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
