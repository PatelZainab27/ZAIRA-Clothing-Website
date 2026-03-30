import { Metadata } from "next"
import { LoginForm } from "@/components/auth/login-form"

export const metadata: Metadata = {
  title: "Login | ZAIRA",
  description: "Sign in to your ZAIRA account"
}

export default function LoginPage() {
  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4">
      <LoginForm />
    </div>
  )
}
