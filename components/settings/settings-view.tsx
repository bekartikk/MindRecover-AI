import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";

export function SettingsView() {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card className="rounded-[30px] p-6">
        <h2 className="font-display text-2xl font-semibold text-white">Privacy dashboard</h2>
        <div className="mt-6 space-y-5">
          {[
            "Anonymous mode",
            "Encrypt sensitive journal fields",
            "Crisis-safe notification previews",
            "Auto-delete exported file after 24 hours"
          ].map((item, index) => (
            <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
              <div>
                <p className="font-medium text-white">{item}</p>
                <p className="text-sm text-slate-400">Privacy-focused product control</p>
              </div>
              <Switch defaultChecked={index !== 3} />
            </div>
          ))}
        </div>
      </Card>
      <Card className="rounded-[30px] p-6">
        <h2 className="font-display text-2xl font-semibold text-white">Account security</h2>
        <div className="mt-6 space-y-4 text-sm text-slate-300">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Firebase Authentication with email, Google, and anonymous sign-in</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Protected routes and token/session synchronization</div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Logout, account deletion, and privacy-first audit messaging</div>
        </div>
      </Card>
    </div>
  );
}
