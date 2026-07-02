"use client";

import * as SwitchPrimitive from "@radix-ui/react-switch";

export function Switch({ defaultChecked = false }: { defaultChecked?: boolean }) {
  return (
    <SwitchPrimitive.Root
      defaultChecked={defaultChecked}
      className="relative h-7 w-12 rounded-full border border-white/10 bg-white/10 transition data-[state=checked]:bg-cyan-300/60"
    >
      <SwitchPrimitive.Thumb className="block h-5 w-5 translate-x-1 rounded-full bg-white transition data-[state=checked]:translate-x-6" />
    </SwitchPrimitive.Root>
  );
}
