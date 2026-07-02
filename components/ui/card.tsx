import { cn } from "@/lib/utils";

export function Card({
  className,
  children
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "glass-panel premium-ring !rounded-lg p-6 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.1] dark:hover:bg-white/[0.14]",
        className
      )}
    >
      {children}
    </div>
  );
}
