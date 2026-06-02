import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline font-bold tracking-[-0.08em] text-white", className)}>
      <span className="text-cyan">V</span>v<span className="text-cyan">AI</span>
    </span>
  );
}
