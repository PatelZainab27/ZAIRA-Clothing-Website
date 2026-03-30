import { Metadata } from "next"
import { SignupForm } from "@/components/auth/signup-form"

export const metadata: Metadata = {
  title: "Create Account | ZAIRA",
  description: "Create your ZAIRA account"
}

export default function SignupPage() {
  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4">
      <SignupForm />
    </div>
  )
}
