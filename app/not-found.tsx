import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Page not found</p>
      <h1 className="font-display text-5xl font-semibold text-white">The route wandered off.</h1>
      <p className="max-w-lg text-sm leading-7 text-slate-300">
        Try the landing page, dashboard, or onboarding flow to get back into the product.
      </p>
      <Link href="/">
        <Button>Return home</Button>
      </Link>
    </div>
  );
}
