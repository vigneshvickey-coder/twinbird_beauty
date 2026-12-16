import { createFileRoute } from "@tanstack/react-router";
import { Clock3, Instagram, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { WhatsAppAction } from "@/components/forms/WhatsAppAction";
import { images } from "@/data/images";
import { useDemoState } from "@/lib/demo-store";

const title = "Contact Twin Bird | Dharmapuri Beauty Studio Demo";
const description = "View the general Twin Bird location in Dharmapuri and save a general enquiry in this demo. Official contact details await confirmation.";
export const Route = createFileRoute("/contact")({ head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { property: "og:image", content: images.salonInterior.src }, { name: "twitter:image", content: images.salonInterior.src }] }), component: ContactPage });

function ContactPage() {
  const { settings } = useDemoState();
  return (
    <>
      <PageHero eyebrow="Contact Twin Bird" title="A conversation is a beautiful place to start." description="The confirmed business contact details are not available yet. This page shows the intended contact experience without inventing a phone number, address or social account." image={images.salonInterior} />
      <section className="py-16 md:py-24"><div className="site-container grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16"><Reveal><p className="eyebrow text-accent">General information</p><h2 className="mt-4 font-display text-5xl text-primary">Find us in Dharmapuri.</h2><div className="mt-8 space-y-6">{[{ icon: MapPin, label: "Location", value: settings.address || "Dharmapuri, Tamil Nadu", note: "General location only · Street address to be confirmed" }, { icon: Phone, label: "Phone & WhatsApp", value: settings.contactNumber || "To be confirmed", note: "No business phone number has been provided" }, { icon: Instagram, label: "Instagram", value: settings.instagram || "Profile to be confirmed", note: "No social account is linked in this demo" }, { icon: Clock3, label: "Business hours", value: settings.openingHours || "Hours to be confirmed", note: "Please do not rely on sample opening times" }].map((item) => <div key={item.label} className="flex gap-4 border-t border-border pt-5"><item.icon className="mt-1 h-5 w-5 shrink-0 text-accent" /><div><p className="eyebrow text-primary">{item.label}</p><p className="mt-2 text-sm font-medium">{item.value}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">{item.note}</p></div></div>)}</div><WhatsAppAction className="mt-8" message="Hello Twin Bird, I would like to know more about your beauty services and courses." /></Reveal><Reveal delay={100}><ContactForm /></Reveal></div></section>
      <section className="border-t border-border bg-card py-16"><div className="site-container"><div className="mb-6"><p className="eyebrow text-accent">Area map</p><h2 className="mt-3 font-display text-4xl text-primary">Dharmapuri, Tamil Nadu</h2><p className="mt-2 text-xs text-muted-foreground">General area only—not a confirmed Twin Bird location or directions to the studio.</p></div><iframe title="Map showing the general Dharmapuri area in Tamil Nadu" src="https://www.google.com/maps?q=Dharmapuri,+Tamil+Nadu&output=embed" className="h-[24rem] w-full border border-border grayscale" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></section>
    </>
  );
}
