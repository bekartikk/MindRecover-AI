import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

export function NotificationsView() {
  return (
    <div className="space-y-6">
      <Card className="rounded-[30px] p-6">
        <h2 className="font-display text-2xl font-semibold text-white">Smart reminders and support nudges</h2>
        <div className="mt-6 grid gap-4">
          {[
            "Morning check-in reminder",
            "Craving window alert",
            "Sleep routine nudge",
            "Weekly report delivery",
            "Emergency support escalation banner",
            "AI insight digest"
          ].map((item, index) => (
            <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
              <p className="text-sm text-slate-200">{item}</p>
              <Switch defaultChecked={index < 5} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
