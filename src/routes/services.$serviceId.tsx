import { createFileRoute, useParams } from "@tanstack/react-router";
import { Check, Clock3 } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { DemoNotice } from "@/components/common/DemoNotice";
import { Reveal } from "@/components/common/Reveal";
import { SmartImage } from "@/components/common/SmartImage";
import { ServiceCard } from "@/components/services/ServiceCard";
import { services as defaultServices } from "@/data/services";
import { useDemoState } from "@/lib/demo-store";

export const Route = createFileRoute("/services/$serviceId")({
  head: ({ params }) => {
    const service = defaultServices.find((item) => item.id === params.serviceId);
    const title = service ? `${service.name} | Twin Bird Beauty Studio Demo` : "Service Unavailable | Twin Bird Demo";
    const description = service?.shortDescription ?? "This sample beauty service is unavailable.";
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, ...(service ? [{ property: "og:image", content: service.image.src }, { name: "twitter:image", content: service.image.src }] : [])] };
  },
  component: ServiceDetailsPage,
});

function ServiceDetailsPage() {
  const { serviceId } = useParams({ from: "/services/$serviceId" });
  const { services } = useDemoState();
  const service = services.find((item) => item.id === serviceId);
  if (!service) return <section className="site-container py-24 text-center"><h1 className="font-display text-5xl text-primary">This sample service is unavailable.</h1><p className="mt-4 text-sm text-muted-foreground">It may have been removed in the admin demo.</p><ButtonLink to="/services" className="mt-7">View all services</ButtonLink></section>;
  const related = services.filter((item) => item.category === service.category && item.id !== service.id).slice(0, 3);
  return (
    <>
      <section className="py-10 md:py-16"><div className="site-container grid items-start gap-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
        <Reveal><SmartImage image={service.image} eager className="aspect-[4/4.4] max-h-[48rem]" /></Reveal>
        <Reveal delay={100} className="lg:sticky lg:top-32 lg:pt-8">
          <p className="eyebrow text-accent">{service.category} · Sample service</p><h1 className="mt-4 font-display text-6xl leading-none text-primary md:text-7xl">{service.name}</h1><p className="mt-6 text-base leading-8 text-muted-foreground">{service.description}</p>
          <div className="mt-7 grid grid-cols-2 gap-5 border-y border-border py-6"><div><p className="text-xs uppercase tracking-wider text-muted-foreground">Demo price</p><p className="mt-2 font-display text-4xl text-primary">₹{service.price.toLocaleString("en-IN")}</p></div><div><p className="text-xs uppercase tracking-wider text-muted-foreground">Estimated duration</p><p className="mt-3 flex items-center gap-2 font-medium"><Clock3 className="h-4 w-4 text-accent" />{service.duration}</p></div></div>
          <h2 className="eyebrow mt-7 text-primary">Sample experience includes</h2><ul className="mt-4 space-y-3">{service.includes.map((item) => <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground"><Check className="h-4 w-4 text-accent" />{item}</li>)}</ul>
          <ButtonLink to="/booking" search={{ service: service.id }} className="mt-8 w-full sm:w-auto">Request this appointment</ButtonLink><DemoNotice className="mt-5">Demo price – subject to client confirmation. This is not a live availability or price list.</DemoNotice>
        </Reveal>
      </div></section>
      {related.length > 0 && <section className="border-t border-border bg-card py-16 md:py-20"><div className="site-container"><p className="eyebrow text-accent">Continue exploring</p><h2 className="mt-3 font-display text-4xl text-primary">More in {service.category}</h2><div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((item) => <ServiceCard key={item.id} service={item} />)}</div></div></section>}
    </>
  );
}
