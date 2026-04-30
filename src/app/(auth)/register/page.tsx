import { AuthForm } from "../login/auth-form"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative bg-background">
      {/* Soft Decorative Background */}
      <div className="hero-gradient absolute inset-0 pointer-events-none opacity-50" />
      
      <div className="w-full max-w-md relative z-10 animate-fade-in">
        <AuthForm mode="register" />
      </div>
    </div>
  )
}
