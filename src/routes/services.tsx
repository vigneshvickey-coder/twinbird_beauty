import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DemoNotice } from "@/components/common/DemoNotice";
import { PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";
import { images } from "@/data/images";
import { serviceCategories } from "@/data/services";
import { useDemoState } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

const title = "Beauty Services | Twin Bird Dharmapuri Demo";
const description = "Explore sample bridal, party, hair, skincare and nail services with demo prices, durations and appointment requests.";
export const Route = createFileRoute("/services")({ head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { property: "og:image", content: images.bridalVeil.src }, { name: "twitter:image", content: images.bridalVeil.src }] }), component: ServicesPage });

function ServicesPage() {
  const [category, setCategory] = useState<(typeof serviceCategories)[number]>("All");
  const { services } = useDemoState();
  const filtered = category === "All" ? services : services.filter((service) => service.category === category);
  return (
    <>
      <PageHero eyebrow="The Beauty Studio" title="Beauty, thoughtfully tailored to you." description="Explore sample makeup, hair, skincare and nail experiences. Every listing, price and duration is illustrative until confirmed by Twin Bird." image={images.bridalVeil} />
      <section className="py-14 md:py-20"><div className="site-container">
        <div className="flex flex-col gap-6 border-b border-border pb-7 lg:flex-row lg:items-end lg:justify-between"><div><p className="eyebrow text-accent">Service menu</p><h2 className="mt-3 font-display text-4xl text-primary">Find your beauty ritual.</h2></div><div className="flex flex-wrap gap-2" role="group" aria-label="Filter services by category">{serviceCategories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={cn("min-h-11 rounded-full border px-4 py-2 text-xs font-semibold transition-colors", category === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-transparent text-muted-foreground hover:border-primary hover:text-primary")}>{item}</button>)}</div></div>
        <p aria-live="polite" className="mt-6 text-xs text-muted-foreground">Showing {filtered.length} sample {filtered.length === 1 ? "service" : "services"}</p>
        <div className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((service, index) => <Reveal key={service.id} delay={(index % 3) * 70}><ServiceCard service={service} priority={index < 3} /></Reveal>)}</div>
        {filtered.length === 0 && <div className="py-20 text-center"><p className="font-display text-3xl text-primary">No sample services in this category.</p></div>}
        <DemoNotice className="mt-12">Demo price – subject to client confirmation. Durations and service inclusions are also sample information.</DemoNotice>
      </div></section>
    </>
  );
}
