import Link from "next/link";

import { AuthCard } from "@/components/auth/auth-card";

export default function SignupPage() {
  return (
    <AuthCard
      mode="signup"
      title="Start your private recovery space"
      description="Create a secure account, continue anonymously, or sign in with Google."
      footer={
        <>
          <Link href="/login" className="text-cyan-200">
            Already have an account?
          </Link>
          <span className="text-slate-500">•</span>
          <Link href="/privacy" className="text-cyan-200">
            Privacy-first details
          </Link>
        </>
      }
    />
  );
}
