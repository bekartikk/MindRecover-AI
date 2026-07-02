import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function DataControlsView() {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card className="rounded-[30px] p-6">
        <h2 className="font-display text-2xl font-semibold text-white">Export your data</h2>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          Users can export structured data including plans, chat history, behavior logs, progress summaries, and settings preferences.
        </p>
        <Button className="mt-6">Request export package</Button>
      </Card>
      <Card className="rounded-[30px] p-6">
        <h2 className="font-display text-2xl font-semibold text-white">Delete history or account</h2>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          Offer a delete history action for sensitive logs and a permanent account deletion flow with confirmation, re-authentication, and storage cleanup.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="secondary">Delete history</Button>
          <Button className="bg-gradient-to-r from-rose-400 to-red-400 text-white">Delete account</Button>
        </div>
      </Card>
    </div>
  );
}
