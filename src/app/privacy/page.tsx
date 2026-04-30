import Link from "next/link"
import { ShieldCheck, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "นโยบายความเป็นส่วนตัว | ExamGuard",
  description: "นโยบายความเป็นส่วนตัวของระบบ ExamGuard",
}

const B = ({ children }: { children: React.ReactNode }) => (
  <strong className="text-foreground">{children}</strong>
)
const Dot = () => <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
const Li = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-3 text-foreground/80"><Dot /><span>{children}</span></li>
)
const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-4">
    <h2 className="text-xl font-bold text-foreground">{title}</h2>
    {children}
  </section>
)
const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-base leading-relaxed text-foreground/80">{children}</p>
)
const UL = ({ children }: { children: React.ReactNode }) => (
  <ul className="space-y-3 ml-1">{children}</ul>
)

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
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

      <main className="flex-1 container mx-auto px-6 py-16 max-w-3xl animate-fade-in">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-foreground tracking-tight mb-3">นโยบายความเป็นส่วนตัว</h1>
          <p className="text-sm text-muted-foreground">ปรับปรุงล่าสุด: 30 เมษายน 2569</p>
        </div>

        <div className="prose-custom space-y-10">
          <Section title="1. บทนำ">
            <P>
              ExamGuard (&quot;เรา&quot;, &quot;ของเรา&quot;) ให้ความสำคัญกับการคุ้มครองข้อมูลส่วนบุคคลของผู้ใช้งานทุกท่าน
              นโยบายความเป็นส่วนตัวฉบับนี้อธิบายถึงวิธีการที่เราเก็บรวบรวม ใช้ เปิดเผย และปกป้องข้อมูลส่วนบุคคลของท่าน
              เมื่อท่านใช้งานระบบจัดสอบออนไลน์ ExamGuard
            </P>
          </Section>

          <Section title="2. ข้อมูลที่เราเก็บรวบรวม">
            <P>เราเก็บรวบรวมข้อมูลดังต่อไปนี้เพื่อให้บริการระบบจัดสอบออนไลน์:</P>
            <UL>
              <Li><B>ข้อมูลบัญชีผู้ใช้:</B> ชื่อ-นามสกุล, อีเมล, รหัสผ่าน (เข้ารหัสแบบ hash), บทบาท (อาจารย์/นักเรียน)</Li>
              <Li><B>ข้อมูลการสอบ:</B> คำตอบ, คะแนน, เวลาเริ่มต้นและเวลาส่ง, สถานะการทำข้อสอบ (กำลังทำ / ส่งแล้ว / หมดเวลา)</Li>
              <Li>
                <B>ข้อมูลพฤติกรรมระหว่างสอบ (ProctorEvent):</B> ระบบบันทึกเหตุการณ์ต่อไปนี้พร้อมวันเวลา (timestamp) ที่แม่นยำ:
                การซ่อนแท็บ (TAB_HIDDEN), การกลับมายังแท็บ (TAB_VISIBLE), การออกจากโหมดเต็มหน้าจอ (FULLSCREEN_EXIT),
                ความพยายามในการคัดลอก (COPY_ATTEMPT), ความพยายามในการวาง (PASTE_ATTEMPT),
                การคลิกขวา (RIGHT_CLICK), และการหมดเวลาสอบ (TIME_EXPIRED)
              </Li>
              <Li>
                <B>ข้อมูลทางเทคนิคและ Metadata:</B> ข้อมูลเบราว์เซอร์ (User Agent), ข้อมูลอุปกรณ์, IP Address,
                และข้อมูลเมตาอื่น ๆ ที่ส่งมาพร้อมกับเหตุการณ์ตรวจจับพฤติกรรม ซึ่งจัดเก็บในรูปแบบ JSON
              </Li>
            </UL>
          </Section>

          <Section title="3. คุกกี้และการจัดการเซสชัน">
            <P>
              ระบบใช้ <B>คุกกี้ (Cookie)</B> เพื่อจัดการการเข้าสู่ระบบและรักษาสถานะเซสชันของผู้ใช้งาน โดยมีรายละเอียดดังนี้:
            </P>
            <UL>
              <Li><B>Session Cookie (JWT):</B> ระบบใช้ JSON Web Token (JWT) ที่จัดเก็บในคุกกี้เพื่อยืนยันตัวตนของผู้ใช้ คุกกี้นี้จำเป็นต่อการใช้งานระบบและจะถูกลบเมื่อออกจากระบบ</Li>
              <Li><B>คุกกี้ที่จำเป็น:</B> เราใช้เฉพาะคุกกี้ที่จำเป็นต่อการทำงานของระบบเท่านั้น ไม่มีการใช้คุกกี้เพื่อการโฆษณาหรือติดตามพฤติกรรมข้ามเว็บไซต์</Li>
            </UL>
          </Section>

          <Section title="4. วัตถุประสงค์ในการใช้ข้อมูล">
            <P>เราใช้ข้อมูลที่เก็บรวบรวมเพื่อวัตถุประสงค์ดังนี้:</P>
            <UL>
              <Li>การยืนยันตัวตนและจัดการบัญชีผู้ใช้</Li>
              <Li>การจัดสอบออนไลน์ รวมถึงการบันทึกคำตอบอัตโนมัติ (Auto-Save)</Li>
              <Li>การตรวจสอบและป้องกันการทุจริตในการสอบผ่านระบบตรวจจับพฤติกรรม</Li>
              <Li>การรายงานผลสอบและสรุปพฤติกรรมให้อาจารย์ผู้ดูแล</Li>
              <Li>การปรับปรุงและพัฒนาระบบให้ดียิ่งขึ้น</Li>
            </UL>
          </Section>

          <Section title="5. การเปิดเผยและแบ่งปันข้อมูล">
            <P>เราจะไม่ขาย แลกเปลี่ยน หรือเปิดเผยข้อมูลส่วนบุคคลของท่านให้แก่บุคคลภายนอก ยกเว้นในกรณีดังต่อไปนี้:</P>
            <UL>
              <Li><B>อาจารย์ผู้ดูแลห้องสอบ:</B> อาจารย์สามารถเข้าถึงข้อมูลคะแนน คำตอบ และพฤติกรรมระหว่างสอบของนักเรียนในห้องสอบที่ตนเป็นผู้ดูแล รวมถึงสามารถส่งออก (Export) ข้อมูลดังกล่าวในรูปแบบ CSV ได้</Li>
              <Li>ได้รับความยินยอมจากท่าน</Li>
              <Li>เป็นไปตามกฎหมายหรือคำสั่งของหน่วยงานที่มีอำนาจ</Li>
              <Li>จำเป็นเพื่อปกป้องสิทธิ์ ทรัพย์สิน หรือความปลอดภัยของเราหรือผู้ใช้งาน</Li>
            </UL>
          </Section>

          <Section title="6. ระยะเวลาในการเก็บรักษาข้อมูล">
            <P>เราเก็บรักษาข้อมูลตามระยะเวลาดังนี้:</P>
            <UL>
              <Li><B>ข้อมูลบัญชีผู้ใช้:</B> จัดเก็บตลอดระยะเวลาที่บัญชียังคงมีสถานะใช้งาน และจะลบภายใน 90 วันหลังจากท่านร้องขอให้ลบบัญชี</Li>
              <Li><B>ข้อมูลการสอบและคำตอบ:</B> จัดเก็บเป็นระยะเวลา 1 ปีการศึกษา นับจากวันที่ทำข้อสอบ เพื่อให้อาจารย์สามารถตรวจสอบย้อนหลังได้</Li>
              <Li><B>ข้อมูลพฤติกรรม (ProctorEvent):</B> จัดเก็บเป็นระยะเวลา 1 ปีการศึกษา นับจากวันที่สอบ</Li>
              <Li><B>ข้อมูลทางเทคนิคและ Metadata:</B> จัดเก็บเป็นระยะเวลา 6 เดือน นับจากวันที่บันทึก</Li>
            </UL>
            <P>เมื่อพ้นระยะเวลาดังกล่าว ข้อมูลจะถูกลบหรือทำให้ไม่สามารถระบุตัวตนได้ (Anonymize)</P>
          </Section>

          <Section title="7. การปกป้องข้อมูล">
            <P>เราใช้มาตรการรักษาความปลอดภัยที่เหมาะสมเพื่อป้องกันข้อมูลส่วนบุคคลของท่าน ได้แก่:</P>
            <UL>
              <Li>รหัสผ่านถูกเข้ารหัส (hashed) ด้วยอัลกอริทึมที่ปลอดภัยก่อนจัดเก็บในฐานข้อมูล</Li>
              <Li>การเชื่อมต่อข้อมูลผ่านโปรโตคอลที่เข้ารหัส (HTTPS)</Li>
              <Li>ใช้ JWT Token ที่มีอายุจำกัดสำหรับการยืนยันตัวตน</Li>
              <Li>ระบบจัดการสิทธิ์การเข้าถึงข้อมูลตามบทบาท (Role-based Access Control) — อาจารย์เข้าถึงได้เฉพาะข้อมูลห้องสอบของตนเอง นักเรียนเข้าถึงได้เฉพาะข้อมูลของตนเอง</Li>
            </UL>
          </Section>

          <Section title="8. สิทธิ์ของผู้ใช้งาน">
            <P>ท่านมีสิทธิ์ดังต่อไปนี้เกี่ยวกับข้อมูลส่วนบุคคลของท่าน:</P>
            <UL>
              <Li><B>สิทธิ์ในการเข้าถึง:</B> ท่านสามารถขอดูข้อมูลส่วนบุคคลที่เราจัดเก็บเกี่ยวกับท่านได้</Li>
              <Li><B>สิทธิ์ในการแก้ไข:</B> ท่านสามารถขอแก้ไขข้อมูลที่ไม่ถูกต้องหรือไม่เป็นปัจจุบัน</Li>
              <Li><B>สิทธิ์ในการลบ:</B> ท่านสามารถขอให้ลบข้อมูลส่วนบุคคลของท่านออกจากระบบ</Li>
              <Li><B>สิทธิ์ในการโอนย้ายข้อมูล (Data Portability):</B> ท่านสามารถขอรับสำเนาข้อมูลส่วนบุคคลของท่านในรูปแบบที่เครื่องอ่านได้ (เช่น CSV) เพื่อนำไปใช้กับบริการอื่น</Li>
              <Li><B>สิทธิ์ในการคัดค้าน:</B> ท่านสามารถคัดค้านการประมวลผลข้อมูลส่วนบุคคลของท่านในบางกรณี</Li>
            </UL>
            <P>หากท่านต้องการใช้สิทธิ์ใดๆ ข้างต้น สามารถติดต่อเราได้ผ่านช่องทางที่ระบุในหัวข้อ &quot;ติดต่อเรา&quot;</P>
          </Section>

          <Section title="9. การเปลี่ยนแปลงนโยบาย">
            <P>
              เราอาจปรับปรุงนโยบายความเป็นส่วนตัวฉบับนี้เป็นครั้งคราว โดยจะแจ้งให้ท่านทราบผ่านทางเว็บไซต์
              การใช้บริการต่อหลังจากมีการเปลี่ยนแปลง ถือว่าท่านยอมรับนโยบายที่ปรับปรุงแล้ว
            </P>
          </Section>

          <Section title="10. ติดต่อเรา">
            <P>
              หากท่านมีข้อสงสัยเกี่ยวกับนโยบายความเป็นส่วนตัวฉบับนี้ หรือต้องการใช้สิทธิ์เกี่ยวกับข้อมูลส่วนบุคคลของท่าน
              สามารถติดต่อเราได้ผ่านทางอีเมลที่ระบุในระบบ
            </P>
          </Section>
        </div>
      </main>

      <footer className="border-t border-border bg-white py-10">
        <div className="container mx-auto flex flex-col items-center justify-between px-6 md:flex-row">
          <div className="mb-4 flex items-center gap-2 md:mb-0">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">ExamGuard</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link href="/privacy" className="text-primary font-semibold">นโยบายความเป็นส่วนตัว</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">เงื่อนไขการใช้งาน</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
