import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-12 text-sm text-slate-400">
      <div className="section-shell grid gap-6 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold text-white">MindRecover AI</p>
          <p className="mt-3 max-w-md">
            Privacy-first AI recovery and emotional wellness support for people rebuilding habits, calm, and self-trust.
          </p>
        </div>
        <div className="grid gap-2">
          <Link href="/privacy">Privacy dashboard</Link>
          <Link href="/emergency">Emergency support</Link>
          <Link href="/settings/data">Data export and deletion</Link>
        </div>
        <div className="grid gap-2">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <p>AI guidance is not a substitute for medical or crisis care.</p>
        </div>
      </div>
    </footer>
  );
}
