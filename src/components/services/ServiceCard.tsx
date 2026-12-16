import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock3 } from "lucide-react";
import { SmartImage } from "@/components/common/SmartImage";
import type { BeautyService } from "@/types/demo";
import { cn } from "@/lib/utils";

export function ServiceCard({ service, className, priority = false }: { service: BeautyService; className?: string; priority?: boolean }) {
  return (
    <article className={cn("group", className)}>
      <Link to="/services/$serviceId" params={{ serviceId: service.id }} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
        <SmartImage image={service.image} eager={priority} className="aspect-[4/5]" imageClassName="transition-transform duration-700 group-hover:scale-[1.025]" />
        <div className="border-b border-border py-5">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow text-muted-foreground">{service.category}</p>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><Clock3 className="h-3.5 w-3.5" />{service.duration}</p>
          </div>
          <h3 className="mt-3 font-display text-3xl leading-none text-primary">{service.name}</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{service.shortDescription}</p>
          <div className="mt-5 flex items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground">Demo from <span className="font-semibold text-foreground">₹{service.price.toLocaleString("en-IN")}</span></span>
            <span className="inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-primary">Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
          </div>
        </div>
      </Link>
    </article>
  );
}
