import { cn } from "@/lib/utils";

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-2xl border border-white/[.09] bg-white/[.028] shadow-[0_18px_60px_rgba(0,0,0,.16)] backdrop-blur-xl", className)}>{children}</div>;
}
