import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function BirdMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 40" fill="none" aria-hidden="true" className={className}>
      <path d="M4 27C12 27 18 21 22 9C24 19 28 25 35 28C25 30 16 31 4 27Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M52 13C44 13 38 19 34 31C32 21 28 15 21 12C31 10 40 9 52 13Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function BrandLogo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label="Twin Bird home" className={cn("group inline-flex items-center gap-3", className)}>
      <BirdMark className={cn("h-9 w-12 shrink-0 transition-transform duration-500 group-hover:-rotate-3", light ? "text-champagne" : "text-primary")} />
      <span className="block">
        <span className={cn("block font-display text-[1.55rem] font-semibold leading-none tracking-[0.13em]", light ? "text-plum-foreground" : "text-primary")}>TWIN BIRD</span>
        <span className={cn("mt-1 block text-[0.48rem] font-medium uppercase tracking-[0.19em]", light ? "text-plum-foreground/65" : "text-muted-foreground")}>Beauty Studio & Academy</span>
      </span>
    </Link>
  );
}
