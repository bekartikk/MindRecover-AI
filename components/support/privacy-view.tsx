import { Card } from "@/components/ui/card";

export function PrivacyView() {
  return (
    <section className="py-20">
      <div className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-100">Privacy-first architecture</p>
          <h1 className="mt-3 font-display text-5xl font-semibold text-white">Trust is part of the product.</h1>
        </div>
        <div className="grid gap-4">
          {[
            "Anonymous mode for privacy-sensitive recovery journeys",
            "JWT and session handling with route protection and re-authentication for destructive actions",
            "Export, delete history, and account deletion controls",
            "Encrypted handling for sensitive notes and recovery context",
            "Storage, Firestore, and Firebase rule-based access control"
          ].map((item) => (
            <Card key={item}>
              <p className="text-sm leading-7 text-slate-300">{item}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
