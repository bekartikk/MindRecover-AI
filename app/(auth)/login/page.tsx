import Link from "next/link";

import { AuthCard } from "@/components/auth/auth-card";

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome back"
      description="Log in to your secure MindRecover AI workspace."
      footer={
        <>
          <Link href="/forgot-password" className="text-cyan-200">
            Forgot password?
          </Link>
          <span className="text-slate-500">•</span>
          <Link href="/signup" className="text-cyan-200">
            Create account
          </Link>
        </>
      }
    />
  );
}
