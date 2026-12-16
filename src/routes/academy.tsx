import { createFileRoute } from "@tanstack/react-router";
import { ButtonLink } from "@/components/common/ButtonLink";
import { DemoNotice } from "@/components/common/DemoNotice";
import { PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { CourseCard } from "@/components/courses/CourseCard";
import { images } from "@/data/images";
import { useDemoState } from "@/lib/demo-store";

const title = "Professional Beauty Academy | Twin Bird Demo";
const description = "Explore sample professional makeup, bridal, beautician, hair, nail, mehendi, saree draping and skincare courses at Twin Bird Academy.";
export const Route = createFileRoute("/academy")({ head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, { property: "og:image", content: images.academyMakeup.src }, { name: "twitter:image", content: images.academyMakeup.src }] }), component: AcademyPage });

function AcademyPage() {
  const { courses } = useDemoState();
  return (
    <>
      <PageHero eyebrow="Twin Bird Professional Academy" title="Learn the art. Master the skill. Build your future." description="Explore a sample professional learning experience built around demonstrations, guided practice and clear creative outcomes." image={images.academyMakeup} />
      <section className="bg-primary py-16 text-primary-foreground md:py-20"><div className="site-container grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-24"><Reveal><p className="eyebrow text-champagne">A proposed learning philosophy</p><h2 className="mt-4 font-display text-5xl">Technique grows through thoughtful practice.</h2></Reveal><Reveal delay={100}><p className="text-base leading-8 text-primary-foreground/70">The academy concept is designed for aspiring artists and beauty learners who want a clear place to begin. Each sample course outline explains what could be learned, which skills may be practised and what a student might work towards.</p><p className="mt-5 text-sm leading-7 text-primary-foreground/55">No government certification, accreditation, guaranteed job, placement assistance or confirmed batch schedule is claimed in this demo.</p></Reveal></div></section>
      <section className="py-16 md:py-24"><div className="site-container"><Reveal><p className="eyebrow text-accent">Sample course catalogue</p><h2 className="mt-4 font-display text-5xl text-primary md:text-6xl">Choose your creative direction.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">Every course, fee, duration and learning mode below is demonstration content awaiting client confirmation.</p></Reveal><div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{courses.map((course, index) => <Reveal key={course.id} delay={(index % 4) * 70}><CourseCard course={course} /></Reveal>)}</div>{courses.length === 0 && <p className="py-20 text-center font-display text-3xl text-primary">No sample courses are currently listed.</p>}</div></section>
      <section className="bg-secondary/55 py-16 md:py-24"><div className="site-container grid gap-12 lg:grid-cols-[.65fr_1.35fr] lg:gap-24"><Reveal><p className="eyebrow text-accent">Admission enquiry</p><h2 className="mt-4 font-display text-5xl text-primary">From interest to a clearer next step.</h2><ButtonLink to="/enquiry" search={{ course: undefined }} className="mt-7">Start a course enquiry</ButtonLink></Reveal><div>{[["01", "Choose a direction", "Explore the sample course outlines or select Need guidance if you are unsure."], ["02", "Share your preference", "Save your preferred course, joining date and demo learning mode."], ["03", "Wait for real contact", "This demo does not send your enquiry. Once connected, the academy would respond directly."]].map(([number, heading, copy], index) => <Reveal key={number} delay={index * 80}><div className="grid gap-3 border-t border-border py-6 sm:grid-cols-[3rem_1fr]"><span className="eyebrow text-accent">{number}</span><div><h3 className="font-display text-3xl text-primary">{heading}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{copy}</p></div></div></Reveal>)}</div></div></section>
      <div className="site-container py-8"><DemoNotice>Classroom and weekend-batch preferences are demo options only. No training schedule or admission availability is currently confirmed.</DemoNotice></div>
    </>
  );
}
