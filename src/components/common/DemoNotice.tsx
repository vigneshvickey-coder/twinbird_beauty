import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

export function DemoNotice({ children = "Concept demo — all services, prices, courses and photographs are sample content awaiting client confirmation.", className }: { children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-start gap-2 text-xs leading-relaxed text-muted-foreground", className)}>
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}
