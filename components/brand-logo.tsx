import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <img
      src="/brand/vvai-logo.svg"
      alt="VvAI logo"
      className={cn("h-8 w-auto max-w-[120px] object-contain", className)}
    />
  );
}
