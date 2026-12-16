import { createFileRoute, useParams } from "@tanstack/react-router";
import { Check, Clock3, GraduationCap } from "lucide-react";
import { ButtonLink } from "@/components/common/ButtonLink";
import { DemoNotice } from "@/components/common/DemoNotice";
import { Reveal } from "@/components/common/Reveal";
import { SmartImage } from "@/components/common/SmartImage";
import { CourseCard } from "@/components/courses/CourseCard";
import { courses as defaultCourses } from "@/data/courses";
import { useDemoState } from "@/lib/demo-store";

export const Route = createFileRoute("/courses/$courseId")({
  head: ({ params }) => {
    const course = defaultCourses.find((item) => item.id === params.courseId);
    const title = course ? `${course.name} | Twin Bird Academy Demo` : "Course Unavailable | Twin Bird Demo";
    const description = course?.shortDescription ?? "This sample course is unavailable.";
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, ...(course ? [{ property: "og:image", content: course.image.src }, { name: "twitter:image", content: course.image.src }] : [])] };
  },
  component: CourseDetailsPage,
});

function CourseDetailsPage() {
  const { courseId } = useParams({ from: "/courses/$courseId" });
  const { courses } = useDemoState();
  const course = courses.find((item) => item.id === courseId);
  if (!course) return <section className="site-container py-24 text-center"><h1 className="font-display text-5xl text-primary">This sample course is unavailable.</h1><p className="mt-4 text-sm text-muted-foreground">It may have been removed in the admin demo.</p><ButtonLink to="/academy" className="mt-7">Explore all courses</ButtonLink></section>;
  const related = courses.filter((item) => item.id !== course.id).slice(0, 3);
  return (
    <>
      <section className="bg-primary py-12 text-primary-foreground md:py-16"><div className="site-container grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16"><Reveal><SmartImage image={course.image} eager className="aspect-[4/3] max-h-[36rem]" /></Reveal><Reveal delay={100}><p className="eyebrow text-champagne">Sample professional course</p><h1 className="mt-4 font-display text-5xl leading-none md:text-7xl">{course.name}</h1><p className="mt-6 text-base leading-8 text-primary-foreground/70">{course.introduction}</p><div className="mt-7 flex flex-wrap gap-x-8 gap-y-4 border-t border-primary-foreground/20 pt-6 text-sm"><span className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-champagne" />{course.duration}</span><span className="flex items-center gap-2"><GraduationCap className="h-4 w-4 text-champagne" />Demo fee ₹{course.fee.toLocaleString("en-IN")}</span></div><ButtonLink to="/enquiry" search={{ course: course.id }} variant="light" className="mt-8">Enquire about this course</ButtonLink></Reveal></div></section>
      <section className="py-16 md:py-24"><div className="site-container grid gap-14 lg:grid-cols-[1.25fr_.75fr] lg:gap-20"><div>
        <Reveal><p className="eyebrow text-accent">What students will learn</p><h2 className="mt-3 font-display text-5xl text-primary">A sample learning outline.</h2><div className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">{course.learn.map((item, index) => <div key={item} className="border-t border-border pt-4"><span className="eyebrow text-accent">0{index + 1}</span><p className="mt-2 text-sm leading-7 text-foreground">{item}</p></div>)}</div></Reveal>
        <Reveal className="mt-14"><p className="eyebrow text-accent">Skills covered</p><div className="mt-5 flex flex-wrap gap-2">{course.skills.map((skill) => <span key={skill} className="rounded-full border border-border bg-card px-4 py-2 text-xs text-foreground">{skill}</span>)}</div></Reveal>
        <Reveal className="mt-14"><p className="eyebrow text-accent">Practical training overview</p><p className="mt-4 text-sm leading-8 text-muted-foreground">{course.practical}</p></Reveal>
        <Reveal className="mt-14"><p className="eyebrow text-accent">Sample learning outcomes</p><ul className="mt-5 space-y-4">{course.outcomes.map((outcome) => <li key={outcome} className="flex items-start gap-3 text-sm leading-7 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-accent" />{outcome}</li>)}</ul></Reveal>
      </div><aside><Reveal delay={100} className="border border-border bg-secondary/50 p-6 lg:sticky lg:top-32"><p className="eyebrow text-primary">Course information</p><dl className="mt-6 space-y-5 text-sm"><div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Duration</dt><dd className="mt-1 font-medium">{course.duration}</dd></div><div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Sample fee</dt><dd className="mt-1 font-display text-4xl text-primary">₹{course.fee.toLocaleString("en-IN")}</dd></div><div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Eligibility</dt><dd className="mt-1 leading-7 text-muted-foreground">{course.eligibility}</dd></div></dl><ButtonLink to="/enquiry" search={{ course: course.id }} className="mt-7 w-full">Admission enquiry</ButtonLink><DemoNotice className="mt-5">Fees, duration, eligibility and curriculum are demo information. No certification, accreditation, job guarantee or placement assistance is claimed.</DemoNotice></Reveal></aside></div></section>
      <section className="border-t border-border bg-card py-16"><div className="site-container"><p className="eyebrow text-accent">Other sample paths</p><h2 className="mt-3 font-display text-4xl text-primary">Continue exploring the academy</h2><div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((item) => <CourseCard key={item.id} course={item} />)}</div></div></section>
    </>
  );
}
