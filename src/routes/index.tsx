import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { DemoNotice } from "@/components/common/DemoNotice";
import { Reveal } from "@/components/common/Reveal";
import { SmartImage } from "@/components/common/SmartImage";
import { CourseCard } from "@/components/courses/CourseCard";
import { images } from "@/data/images";
import { useDemoState } from "@/lib/demo-store";

const title = "Twin Bird | Beauty Studio & Professional Academy in Dharmapuri";
const description = "Discover a premium beauty studio and professional academy concept in Dharmapuri. Explore sample beauty services, training courses, appointments and enquiries.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.bridalHero.src },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: images.bridalHero.src },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { services, courses, gallery } = useDemoState();
  const previewIds = ["bridal-makeup", "reception-makeup", "party-makeup", "hair-styling", "hair-spa", "facial"];
  const preview = previewIds.map((id) => services.find((service) => service.id === id)).filter((service) => service !== undefined);
  const featuredCourses = courses.slice(0, 4);
  const galleryPreview = [
    { image: images.mehendi, title: "Mehendi artistry", category: "Bridal details" },
    { image: images.salonInterior, title: "The studio mood", category: "Beauty studio" },
    { image: images.nailGold, title: "Delicate nail details", category: "Nail art" },
    { image: images.bridalMehendi, title: "Celebration traditions", category: "Bridal beauty" },
  ];
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="site-container grid min-h-[calc(100svh-7.1rem)] items-center gap-10 py-10 lg:grid-cols-[1.02fr_.98fr] lg:gap-16 lg:py-12">
          <div className="relative z-10 flex flex-col justify-center">
            <div className="overflow-hidden"><p className="hero-line eyebrow text-accent" style={{ animationDelay: "100ms" }}>Beauty studio · Professional academy · Dharmapuri</p></div>
            <h1 className="display-title mt-6 text-[clamp(3.6rem,7.2vw,7.3rem)] text-primary">
              <span className="block overflow-hidden pb-2"><span className="hero-line block" style={{ animationDelay: "180ms" }}>Beauty is an art.</span></span>
              <span className="block overflow-hidden pb-3"><span className="hero-line block italic text-accent" style={{ animationDelay: "290ms" }}>Confidence is</span></span>
              <span className="block overflow-hidden pb-2"><span className="hero-line block" style={{ animationDelay: "400ms" }}>your signature.</span></span>
            </h1>
            <div className="overflow-hidden"><p className="hero-line mt-5 max-w-lg text-base leading-8 text-muted-foreground" style={{ animationDelay: "520ms" }}>Explore professional beauty experiences and discover the art of beauty through expert-led training.</p></div>
            <div className="overflow-hidden"><div className="hero-line mt-8 flex flex-wrap gap-3" style={{ animationDelay: "630ms" }}><ButtonLink to="/services">Explore our services</ButtonLink><ButtonLink to="/academy" variant="secondary">Discover our academy</ButtonLink></div></div>
            <DemoNotice className="mt-8 max-w-lg" />
          </div>
          <div className="hero-media relative min-h-[55vh] lg:h-[calc(100svh-10rem)] lg:min-h-[35rem]">
            <SmartImage image={images.bridalHero} eager className="absolute inset-0" imageClassName="object-[50%_28%]" sizes="(min-width: 1024px) 48vw, 100vw" />
            <div className="absolute bottom-0 left-0 max-w-[16rem] bg-background p-5 md:p-6">
              <p className="eyebrow text-primary">The Twin Bird concept</p>
              <p className="mt-2 font-display text-2xl leading-tight text-primary">Two paths. One beautiful journey.</p>
            </div>
            <span className="absolute right-4 top-4 bg-primary px-3 py-2 text-[0.58rem] uppercase tracking-[0.15em] text-primary-foreground">Demo reference photograph</span>
          </div>
        </div>
        <a href="#introduction" aria-label="Scroll to discover Twin Bird" className="absolute bottom-5 left-1/2 hidden h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-primary/30 text-primary lg:flex"><ArrowDown className="h-4 w-4" /></a>
      </section>

      <section id="introduction" className="py-20 md:py-28">
        <div className="site-container grid gap-10 md:grid-cols-[.7fr_1.3fr] md:gap-20">
          <Reveal><p className="eyebrow text-accent">A studio. A classroom. A beginning.</p></Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-5xl leading-[1.03] text-primary md:text-7xl">More than beauty.<br /><span className="italic text-accent">A place to grow.</span></h2>
            <div className="mt-8 grid gap-6 text-sm leading-8 text-muted-foreground sm:grid-cols-2">
              <p>Twin Bird is envisioned as a beauty studio and professional learning destination in Dharmapuri—bringing personal beauty experiences and practical creative learning into one thoughtful brand.</p>
              <p>Whether you are preparing for a celebration or exploring a new professional skill, the experience begins with listening, understanding your goals and choosing the right path for you.</p>
            </div>
            <ButtonLink to="/about" variant="ghost" className="mt-8">Our story & approach</ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="bg-card py-20 md:py-28">
        <div className="site-container">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div><p className="eyebrow text-accent">The beauty studio</p><h2 className="mt-4 font-display text-5xl text-primary md:text-6xl">For every version<br />of your beautiful.</h2></div>
            <ButtonLink to="/services" variant="secondary">View all services</ButtonLink>
          </Reveal>
          <div className="mt-12 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
            {preview.map((service, index) => (
              <Reveal key={service.id} delay={(index % 3) * 100} className={index % 3 === 0 ? "lg:col-span-5" : index % 3 === 1 ? "lg:col-span-3 lg:mt-20" : "lg:col-span-4 lg:mt-8"}>
                <Link to="/services/$serviceId" params={{ serviceId: service.id }} className="group block">
                  <SmartImage image={service.image} className={index % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3] lg:aspect-[4/4.4]"} imageClassName="transition-transform duration-700 group-hover:scale-[1.025]" />
                  <div className="mt-5 flex items-start justify-between gap-5 border-t border-border pt-4">
                    <div><p className="eyebrow text-muted-foreground">{service.category}</p><h3 className="mt-2 font-display text-3xl text-primary">{service.name}</h3><p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{service.shortDescription}</p></div>
                    <ArrowRight className="mt-2 h-5 w-5 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <DemoNotice className="mt-10">Services and prices shown throughout the website are sample suggestions, not confirmed Twin Bird offerings.</DemoNotice>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="grid lg:grid-cols-2">
          <Reveal className="min-h-[28rem] lg:min-h-[42rem]"><SmartImage image={images.bridalRed} className="h-full min-h-[28rem] lg:min-h-[42rem]" imageClassName="object-[50%_30%]" /></Reveal>
          <div className="flex items-center px-6 py-16 md:px-14 lg:px-20 lg:py-24">
            <Reveal delay={120}>
              <p className="eyebrow text-champagne">The bridal experience · Concept</p>
              <h2 className="mt-5 font-display text-5xl leading-[1.02] md:text-6xl">Every celebration deserves a <span className="italic text-champagne">beautiful beginning.</span></h2>
              <p className="mt-6 max-w-lg text-sm leading-8 text-primary-foreground/70">Begin with a conversation about your celebration, personal style and comfort. The proposed bridal experience brings makeup, hair and draping together with a calm, considered approach.</p>
              <ul className="mt-7 space-y-3 text-sm text-primary-foreground/80">{["A look shaped around you", "Thoughtful celebration preparation", "Sample consultation workflow"].map((item) => <li key={item} className="flex items-center gap-3"><Check className="h-4 w-4 text-champagne" />{item}</li>)}</ul>
              <ButtonLink to="/booking" search={{ service: "bridal-makeup" }} variant="light" className="mt-9">Request a bridal consultation</ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="overflow-hidden py-20 md:py-28">
        <div className="site-container grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
          <Reveal className="relative">
            <SmartImage image={images.academyMakeup} className="aspect-[4/3]" />
            <div className="absolute -bottom-7 right-4 max-w-[14rem] bg-beige p-5 text-primary shadow-editorial md:-right-7"><p className="eyebrow">Learn by looking.<br />Grow by doing.</p></div>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow text-accent">Twin Bird Professional Academy</p>
            <h2 className="mt-5 font-display text-5xl leading-[1.02] text-primary md:text-6xl">Turn your passion for beauty into a <span className="italic text-accent">profession.</span></h2>
            <p className="mt-6 text-sm leading-8 text-muted-foreground">Explore sample learning paths designed around demonstrations, guided practice and the creative discipline behind professional beauty work.</p>
            <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-3 text-sm text-foreground">{["Makeup training", "Beautician training", "Hair styling", "Nail art", "Bridal makeup", "Skincare & facial"].map((item) => <span key={item} className="border-b border-border py-2">{item}</span>)}</div>
            <ButtonLink to="/academy" className="mt-9">Explore all courses</ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary/55 py-20 md:py-28">
        <div className="site-container">
          <Reveal><p className="eyebrow text-accent">Featured learning paths</p><h2 className="mt-4 font-display text-5xl text-primary md:text-6xl">Begin where your interest leads.</h2><p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">Sample courses, fees and durations for demonstrating the academy experience.</p></Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{featuredCourses.map((course, index) => <Reveal key={course.id} delay={index * 80}><CourseCard course={course} /></Reveal>)}</div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="site-container grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <Reveal><p className="eyebrow text-accent">The proposed experience</p><h2 className="mt-4 font-display text-5xl text-primary md:text-6xl">Care in the details.<br />Clarity at every step.</h2><DemoNotice className="mt-6">These are proposed experience principles, not verified claims about qualifications, awards or business history.</DemoNotice></Reveal>
          <div>{[
            ["01", "Personal before prescriptive", "Start with the occasion, your preferences and your comfort—not a one-size-fits-all look."],
            ["02", "Practice with purpose", "Sample academy outlines connect demonstrations with guided, practical learning."],
            ["03", "Transparent by design", "Clear sample pricing, course expectations and enquiry statuses keep the demo honest."],
          ].map(([number, heading, copy], index) => <Reveal key={number} delay={index * 90}><div className="grid gap-3 border-t border-border py-7 sm:grid-cols-[3rem_1fr]"><span className="eyebrow text-accent">{number}</span><div><h3 className="font-display text-3xl text-primary">{heading}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{copy}</p></div></div></Reveal>)}</div>
        </div>
      </section>

      <section className="bg-card py-20 md:py-28">
        <div className="site-container">
          <Reveal className="flex items-end justify-between gap-5"><div><p className="eyebrow text-accent">Visual references</p><h2 className="mt-4 font-display text-5xl text-primary md:text-6xl">Beauty, in every detail.</h2></div><ButtonLink to="/gallery" variant="secondary" className="hidden sm:inline-flex">Open gallery</ButtonLink></Reveal>
          <div className="mt-12 grid auto-rows-[15rem] grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[18rem]">
            {galleryPreview.map((item, index) => <Reveal key={item.title} delay={index * 70} className={index === 0 || index === 3 ? "row-span-2" : ""}><Link to="/gallery" className="group relative block h-full overflow-hidden"><SmartImage image={item.image} className="h-full" imageClassName="transition-transform duration-700 group-hover:scale-105" /><div className="image-shade absolute inset-0 flex flex-col justify-end p-4 text-primary-foreground"><p className="text-[0.6rem] uppercase tracking-widest text-primary-foreground/70">{item.category}</p><p className="mt-1 font-display text-2xl">{item.title}</p></div></Link></Reveal>)}
          </div>
          <ButtonLink to="/gallery" variant="secondary" className="mt-7 w-full sm:hidden">Open gallery</ButtonLink>
          <DemoNotice className="mt-6">All photographs are stock reference images, not Twin Bird customer work.</DemoNotice>
        </div>
      </section>

      <section className="grid border-y border-border lg:grid-cols-2">
        <div className="bg-beige px-6 py-16 md:px-14 lg:px-20 lg:py-20"><Reveal><p className="eyebrow text-primary">For your next occasion</p><h2 className="mt-4 font-display text-4xl text-primary md:text-5xl">Ready for your beauty appointment?</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">Choose a sample service and save a pending appointment request.</p><ButtonLink to="/booking" search={{ service: undefined }} className="mt-7">Book appointment</ButtonLink></Reveal></div>
        <div className="bg-primary px-6 py-16 text-primary-foreground md:px-14 lg:px-20 lg:py-20"><Reveal delay={100}><p className="eyebrow text-champagne">For your next chapter</p><h2 className="mt-4 font-display text-4xl md:text-5xl">Interested in learning professional beauty skills?</h2><p className="mt-4 text-sm leading-7 text-primary-foreground/65">Explore sample courses and save your learning preferences.</p><ButtonLink to="/enquiry" search={{ course: undefined }} variant="light" className="mt-7">Enquire about courses</ButtonLink></Reveal></div>
      </section>
    </>
  );
}
