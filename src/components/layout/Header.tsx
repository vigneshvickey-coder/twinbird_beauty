import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { ButtonLink } from "@/components/common/ButtonLink";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/academy", label: "Academy" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div className="bg-primary px-4 py-2 text-center text-[0.61rem] font-medium uppercase tracking-[0.14em] text-primary-foreground">
        Website concept demo · Sample business details and photography
      </div>
      <header className={cn("sticky top-0 z-40 bg-background transition-shadow duration-300", scrolled && "header-scrolled")}>
        <div className="site-container flex h-[5.25rem] items-center justify-between gap-5">
          <BrandLogo />
          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-primary after:scale-x-100" }}
                className="relative py-3 text-[0.69rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <ButtonLink to="/booking" search={{ service: undefined }} className="min-h-11 px-4 py-2">Book appointment</ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            className="flex h-12 w-12 items-center justify-center rounded-sm border border-border text-primary lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open && (
          <div id="mobile-navigation" className="mobile-menu fixed inset-x-0 bottom-0 top-[7.05rem] z-30 overflow-y-auto border-t border-border bg-background lg:hidden">
            <nav aria-label="Mobile navigation" className="site-container flex flex-col py-7">
              {nav.map((item, index) => (
                <Link key={item.to} to={item.to} className="flex items-center justify-between border-b border-border py-4 font-display text-3xl text-primary">
                  <span>{item.label}</span><span className="font-sans text-[0.65rem] text-muted-foreground">0{index + 1}</span>
                </Link>
              ))}
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <ButtonLink to="/booking" search={{ service: undefined }}>Book appointment</ButtonLink>
                <ButtonLink to="/enquiry" search={{ course: undefined }} variant="secondary">Enquire about courses</ButtonLink>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
