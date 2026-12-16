import { createFileRoute } from "@tanstack/react-router";
import { ButtonLink } from "@/components/common/ButtonLink";
import { DemoNotice } from "@/components/common/DemoNotice";
import { PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { SmartImage } from "@/components/common/SmartImage";
import { images } from "@/data/images";

const title = "About Twin Bird | Beauty Studio & Academy Concept";
const description = "Learn about the proposed Twin Bird beauty studio and professional academy experience in Dharmapuri, with clearly labelled demo content.";
export const Route = createFileRoute("/about")({ head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: AboutPage });

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Twin Bird" title="Two expressions of beauty. One shared philosophy." description="A provisional brand concept bringing a beauty studio and professional academy together in Dharmapuri, Tamil Nadu." image={images.salonInterior} />
      <section className="py-20 md:py-28"><div className="site-container grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-24"><Reveal><p className="eyebrow text-accent">The idea behind the brand</p></Reveal><Reveal delay={100}><h2 className="font-display text-5xl leading-tight text-primary md:text-6xl">Beauty can be an experience you enjoy—and a skill you grow into.</h2><p className="mt-7 text-base leading-8 text-muted-foreground">Twin Bird is imagined as a welcoming destination for two connected journeys: professional beauty services for life’s everyday and extraordinary moments, and practical learning for people who want to explore beauty as a craft.</p><p className="mt-5 text-base leading-8 text-muted-foreground">This demo does not assume a founding story, years of experience, qualifications or achievements. Those details will be added only after the first client conversation.</p></Reveal></div></section>
      <section className="grid lg:grid-cols-2">
        <div className="bg-secondary/65 px-6 py-16 md:px-14 lg:px-20 lg:py-24"><Reveal><p className="eyebrow text-accent">01 · Beauty Studio</p><h2 className="mt-5 font-display text-5xl text-primary">Feel like yourself,<br />beautifully considered.</h2><p className="mt-6 text-sm leading-8 text-muted-foreground">The proposed studio experience centres on listening, thoughtful look planning and clear service choices for celebrations, occasions and everyday care.</p><ButtonLink to="/services" variant="secondary" className="mt-8">Explore beauty services</ButtonLink></Reveal></div>
        <div className="bg-primary px-6 py-16 text-primary-foreground md:px-14 lg:px-20 lg:py-24"><Reveal delay={100}><p className="eyebrow text-champagne">02 · Professional Academy</p><h2 className="mt-5 font-display text-5xl">Learn the art.<br />Practise the craft.</h2><p className="mt-6 text-sm leading-8 text-primary-foreground/70">The proposed academy experience combines clear demonstrations, guided practice and realistic learning outcomes—without promising accreditation or employment.</p><ButtonLink to="/academy" variant="light" className="mt-8">Discover the academy</ButtonLink></Reveal></div>
      </section>
      <section className="py-20 md:py-28"><div className="site-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20"><Reveal><SmartImage image={images.artistPortrait} className="aspect-[4/5] max-h-[42rem]" /></Reveal><Reveal delay={100}><p className="eyebrow text-accent">What the concept stands for</p><h2 className="mt-4 font-display text-5xl text-primary">A more thoughtful beauty experience.</h2><div className="mt-8">{[["Listen first", "Begin with preferences, comfort and individual goals."], ["Keep learning human", "Make room for demonstration, questions and deliberate practice."], ["Stay honest", "Show clear sample information and never turn a request into a false confirmation."]].map(([heading, copy], index) => <div key={heading} className="grid grid-cols-[2rem_1fr] gap-3 border-t border-border py-6"><span className="eyebrow text-accent">0{index + 1}</span><div><h3 className="font-display text-3xl text-primary">{heading}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{copy}</p></div></div>)}</div><DemoNotice className="mt-5">Proposed values for client review, not verified business claims.</DemoNotice></Reveal></div></section>
      <section className="border-t border-border bg-card py-16 text-center"><div className="site-container"><h2 className="font-display text-4xl text-primary md:text-5xl">See which Twin Bird path is yours.</h2><div className="mt-7 flex flex-wrap justify-center gap-3"><ButtonLink to="/booking" search={{ service: undefined }}>Book an appointment</ButtonLink><ButtonLink to="/enquiry" search={{ course: undefined }} variant="secondary">Enquire about courses</ButtonLink></div></div></section>
    </>
  );
}
