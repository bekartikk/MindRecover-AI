"use client";

import { ThemeProvider } from "next-themes";

import { Toaster } from "@/components/ui/toaster";
import { usePwa } from "@/hooks/use-pwa";

export function AppProviders({ children }: { children: React.ReactNode }) {
  usePwa();

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      {children}
      <Toaster />
    </ThemeProvider>
  );
}
