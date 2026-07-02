"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Something went wrong</p>
      <h1 className="font-display text-4xl font-semibold text-white">The recovery flow hit an error.</h1>
      <p className="max-w-xl text-sm leading-7 text-slate-300">
        Please retry. In production, this should also log to monitoring and preserve privacy-safe diagnostics.
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
