import type { ReactNode } from "react";

export function FormField({ label, error, optional, children }: { label: string; error?: string; optional?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-foreground">
        {label}{optional && <span className="font-normal normal-case tracking-normal text-muted-foreground">Optional</span>}
      </span>
      {children}
      {error && <span role="alert" className="mt-1.5 block text-xs leading-5 text-destructive">{error}</span>}
    </label>
  );
}
