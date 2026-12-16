import { createFileRoute } from "@tanstack/react-router";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { DemoNotice } from "@/components/common/DemoNotice";
import { useDemoState } from "@/lib/demo-store";

const title = "Request a Beauty Appointment | Twin Bird Demo";
const description = "Choose a sample Twin Bird beauty service, preferred date and time, and save a Pending appointment request in this browser demo.";
export const Route = createFileRoute("/booking")({
  validateSearch: (search: Record<string, unknown>) => ({ service: typeof search.service === "string" ? search.service : undefined }),
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: BookingPage,
});
function BookingPage() {
  const { service } = Route.useSearch();
  const { services } = useDemoState();
  return <><section className="border-b border-border bg-secondary/45 py-14 md:py-20"><div className="site-container"><p className="eyebrow text-accent">Beauty appointments</p><h1 className="mt-4 max-w-4xl font-display text-6xl leading-none text-primary md:text-7xl">Your next beauty ritual starts here.</h1><p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">Choose a sample service and share your preferred date and time. Your request begins as Pending—never automatically confirmed.</p></div></section><section className="py-12 md:py-16"><div className="site-container"><AppointmentForm services={services} initialService={service} /><DemoNotice className="mt-7">Frontend demo only: requests are stored in this browser. No live calendar, staff schedule, backend or business contact is connected.</DemoNotice></div></section></>;
}
