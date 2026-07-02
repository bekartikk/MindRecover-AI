"use client";

import { useState } from "react";
import Link from "next/link";

import { pushToast } from "@/components/ui/toaster";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { hasPublicFirebaseConfig } from "@/lib/firebase/client";

export function PasswordResetCard() {
  const [email, setEmail] = useState("");

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <Card className="w-full max-w-lg rounded-[36px] p-8 sm:p-10">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Password recovery</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-white">Reset your password</h1>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          Send a secure reset link to the email address tied to your MindRecover AI account.
        </p>
        <div className="mt-8 space-y-4">
          <Input type="email" placeholder="Email address" value={email} onChange={(event) => setEmail(event.target.value)} />
          <Button
            size="lg"
            onClick={() =>
              pushToast({
                title: hasPublicFirebaseConfig() ? "Reset flow ready" : "Firebase not configured",
                description: hasPublicFirebaseConfig()
                  ? `Wire Firebase sendPasswordResetEmail for ${email || "this account"}.`
                  : "Add Firebase env vars to enable password reset."
              })
            }
          >
            Send reset link
          </Button>
        </div>
        <div className="mt-6 text-sm">
          <Link href="/login" className="text-cyan-200">
            Return to login
          </Link>
        </div>
      </Card>
    </div>
  );
}
