import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const styles = {
  primary: "bg-primary text-primary-foreground border-primary hover:bg-primary/90",
  secondary: "bg-transparent text-primary border-primary/45 hover:bg-primary hover:text-primary-foreground",
  light: "bg-ivory text-primary border-ivory hover:bg-beige",
  ghost: "bg-transparent text-current border-current/25 hover:bg-secondary",
};

export function ButtonLink({
  to,
  params,
  search,
  children,
  variant = "primary",
  className,
  arrow = true,
}: {
  to: string;
  params?: Record<string, string>;
  search?: Record<string, string | undefined>;
  children: ReactNode;
  variant?: keyof typeof styles;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link
      to={to}
      params={params}
      search={search}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-5 rounded-sm border px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        styles[variant],
        className,
      )}
    >
      {children}
      {arrow && <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />}
    </Link>
  );
}
