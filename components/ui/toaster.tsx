"use client";

import { useEffect, useState } from "react";

type Toast = {
  id: number;
  title: string;
  description?: string;
};

let listeners: Array<(toasts: Toast[]) => void> = [];
let queue: Toast[] = [];

export function pushToast(toast: Omit<Toast, "id">) {
  const next = { ...toast, id: Date.now() };
  queue = [...queue, next];
  listeners.forEach((listener) => listener(queue));
  window.setTimeout(() => {
    queue = queue.filter((item) => item.id !== next.id);
    listeners.forEach((listener) => listener(queue));
  }, 4000);
}

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    listeners.push(setToasts);
    return () => {
      listeners = listeners.filter((listener) => listener !== setToasts);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="rounded-3xl border border-white/10 bg-slate-950/85 p-4 shadow-glass backdrop-blur-xl"
        >
          <p className="font-semibold text-white">{toast.title}</p>
          {toast.description ? (
            <p className="mt-1 text-sm text-slate-300">{toast.description}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
