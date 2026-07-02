"use client";

import { useState } from "react";
import Link from "next/link";
import { Chrome, LockKeyhole, UserRound } from "lucide-react";

import { pushToast } from "@/components/ui/toaster";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";
import { hasPublicFirebaseConfig } from "@/lib/firebase/client";

export function AuthCard({
  title,
  description,
  footer,
  mode = "login"
}: {
  title: string;
  description: string;
  footer: React.ReactNode;
  mode?: "login" | "signup";
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { signIn, signInAnon, signInWithGoogle, signUp } = useAuth();

  async function handlePrimary() {
    if (!hasPublicFirebaseConfig()) {
      pushToast({
        title: "Firebase not configured",
        description: "Add public Firebase env vars in .env.local to enable real authentication."
      });
      return;
    }

    try {
      if (mode === "signup") {
        if (password !== confirmPassword) {
          pushToast({ title: "Passwords do not match" });
          return;
        }
        await signUp(email, password);
        pushToast({
          title: "Account created",
          description: `Welcome${name ? `, ${name}` : ""}. Your private recovery workspace is ready.`
        });
      } else {
        await signIn(email, password);
        pushToast({
          title: "Logged in",
          description: "You are now inside your protected recovery workspace."
        });
      }
    } catch (error) {
      pushToast({
        title: "Authentication error",
        description: error instanceof Error ? error.message : "Could not authenticate."
      });
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <Card className="w-full max-w-xl p-8 sm:p-10">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.22em] text-cyan-100">Secure access</p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-white">{title}</h1>
          <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
        </div>

        <div className="grid gap-4">
          {mode === "signup" ? (
            <Input placeholder="Full name" aria-label="Full name" value={name} onChange={(event) => setName(event.target.value)} />
          ) : null}
          <Input placeholder="Email address" type="email" aria-label="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
          <Input placeholder="Password" type="password" aria-label="Password" value={password} onChange={(event) => setPassword(event.target.value)} />
          {mode === "signup" ? (
            <Input
              placeholder="Confirm password"
              type="password"
              aria-label="Confirm password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
            />
          ) : null}
        </div>

        <div className="mt-6 grid gap-3">
          <Button size="lg" onClick={handlePrimary}>
            {mode === "signup" ? "Create secure account" : "Log in"}
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={async () => {
              if (!hasPublicFirebaseConfig()) {
                pushToast({
                  title: "Firebase not configured",
                  description: "Add public Firebase env vars to enable Google authentication."
                });
                return;
              }
              await signInWithGoogle();
              pushToast({ title: "Signed in with Google" });
            }}
          >
            <Chrome className="h-4 w-4" />
            Continue with Google
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="justify-center rounded-lg border border-dashed border-white/10"
            onClick={async () => {
              if (!hasPublicFirebaseConfig()) {
                pushToast({
                  title: "Anonymous mode preview",
                  description: "Firebase anonymous auth will work after env setup."
                });
                return;
              }
              await signInAnon();
              pushToast({ title: "Anonymous mode enabled" });
            }}
          >
            <UserRound className="h-4 w-4" />
            Continue anonymously
          </Button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
          <LockKeyhole className="h-3.5 w-3.5" />
          Sensitive data should be encrypted and handled with privacy-first controls.
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">{footer}</div>

        <div className="mt-8 rounded-[28px] border border-cyan-300/10 bg-cyan-300/10 p-5 text-sm leading-7 text-cyan-50">
          Demo UI note: wire buttons to Firebase email/password, Google Auth, and anonymous sign-in using the helpers in the repo.
          <div className="mt-2">
            <Link href="/dashboard" className="underline underline-offset-4">
              Open demo dashboard
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}
