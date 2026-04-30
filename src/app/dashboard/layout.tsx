import Link from "next/link"
import { ShieldCheck, LogOut, User } from "lucide-react"
import { getCurrentUser } from "@/lib/auth-helpers"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col">
      {/* Navigation */}
      <header className="glass-header sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link href={`/dashboard/${user.role?.toLowerCase()}`} className="flex items-center gap-2 group">
            <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center transition-transform group-hover:scale-110">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">ExamGuard</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 px-4 py-1.5 rounded-full bg-white border border-border shadow-sm">
              <User className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">{user.name}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold uppercase tracking-wider">
                {user.role === 'TEACHER' ? 'อาจารย์' : 'นักเรียน'}
              </span>
            </div>
            
            <form action="/api/auth/signout" method="POST">
              <Button 
                variant="ghost" 
                size="sm" 
                type="submit" 
                className="rounded-full hover:bg-destructive/5 hover:text-destructive text-muted-foreground font-semibold"
              >
                <LogOut className="h-4 w-4 mr-2" />
                ออกจากระบบ
              </Button>
            </form>
          </div>
        </div>
      </header>
      
      <main className="flex-1 container mx-auto px-6 py-10">
        {children}
      </main>
    </div>
  )
}

