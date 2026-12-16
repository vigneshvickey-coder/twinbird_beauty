import { Link } from "@tanstack/react-router";
import { Instagram, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { createWhatsAppUrl } from "@/config/site";

export function Footer() {
  const whatsapp = createWhatsAppUrl("Hello Twin Bird, I would like to know more about your beauty services and courses.");
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="site-container grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.7fr_1fr] lg:gap-10 lg:py-20">
        <div>
          <BrandLogo light />
          <p className="mt-6 max-w-xs font-display text-3xl leading-tight text-primary-foreground/90">Discover your beauty.<br />Build your confidence.</p>
          <p className="mt-5 text-xs leading-6 text-primary-foreground/60">A provisional brand concept for a beauty studio and professional academy in Dharmapuri, Tamil Nadu.</p>
        </div>
        <div>
          <h2 className="eyebrow mb-5 text-champagne">Explore</h2>
          <ul className="space-y-3 text-sm text-primary-foreground/75">
            <li><Link className="transition-colors hover:text-primary-foreground" to="/about">About</Link></li>
            <li><Link className="transition-colors hover:text-primary-foreground" to="/services">Beauty services</Link></li>
            <li><Link className="transition-colors hover:text-primary-foreground" to="/academy">Professional academy</Link></li>
            <li><Link className="transition-colors hover:text-primary-foreground" to="/gallery">Gallery</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-5 text-champagne">Visit</h2>
          <ul className="space-y-3 text-sm text-primary-foreground/75">
            <li><Link className="transition-colors hover:text-primary-foreground" to="/booking" search={{ service: undefined }}>Appointments</Link></li>
            <li><Link className="transition-colors hover:text-primary-foreground" to="/enquiry" search={{ course: undefined }}>Course enquiries</Link></li>
            <li><Link className="transition-colors hover:text-primary-foreground" to="/contact">Contact</Link></li>
            <li><Link className="transition-colors hover:text-primary-foreground" to="/admin">Admin demo</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-5 text-champagne">Connect</h2>
          <p className="text-sm text-primary-foreground/75">Dharmapuri, Tamil Nadu<br />General location only</p>
          <div className="mt-5 space-y-3">
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
            ) : (
              <span className="flex items-center gap-2 text-sm text-primary-foreground/45" title="Add VITE_WHATSAPP_NUMBER to enable"><MessageCircle className="h-4 w-4" /> WhatsApp not connected</span>
            )}
            <span className="flex items-center gap-2 text-sm text-primary-foreground/45"><Instagram className="h-4 w-4" /> Instagram to be confirmed</span>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="site-container flex flex-col gap-4 py-5 text-[0.66rem] uppercase tracking-[0.1em] text-primary-foreground/50 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Twin Bird · Concept demonstration</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/privacy" className="hover:text-primary-foreground">Privacy policy</Link>
            <Link to="/terms" className="hover:text-primary-foreground">Terms & conditions</Link>
            <a href="https://www.pexels.com/" target="_blank" rel="noreferrer" className="hover:text-primary-foreground">Photography: Pexels</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
