import { MessageCircle } from "lucide-react";
import { createWhatsAppUrl } from "@/config/site";
import { cn } from "@/lib/utils";

export function WhatsAppAction({ message, className }: { message: string; className?: string }) {
  const url = createWhatsAppUrl(message);
  return (
    <div className={className}>
      {url ? (
        <a href={url} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-primary px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:bg-secondary">
          <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
        </a>
      ) : (
        <button type="button" disabled className={cn("inline-flex min-h-12 cursor-not-allowed items-center gap-2 rounded-sm border border-border px-5 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground opacity-70")}>
          <MessageCircle className="h-4 w-4" /> WhatsApp unavailable
        </button>
      )}
      {!url && <p className="mt-2 text-xs leading-5 text-muted-foreground">Demo only: no business WhatsApp number is configured, so no link will open.</p>}
    </div>
  );
}
