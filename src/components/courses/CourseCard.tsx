import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock3 } from "lucide-react";
import { SmartImage } from "@/components/common/SmartImage";
import { ButtonLink } from "@/components/common/ButtonLink";
import type { Course } from "@/types/demo";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group flex h-full flex-col border border-border bg-card">
      <Link to="/courses/$courseId" params={{ courseId: course.id }} className="block overflow-hidden">
        <SmartImage image={course.image} className="aspect-[16/10]" imageClassName="transition-transform duration-700 group-hover:scale-[1.025]" />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow text-accent">Sample course</p>
        <Link to="/courses/$courseId" params={{ courseId: course.id }}><h3 className="mt-3 font-display text-3xl leading-none text-primary hover:underline">{course.name}</h3></Link>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{course.shortDescription}</p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" />{course.duration}</span>
          <span>Demo fee ₹{course.fee.toLocaleString("en-IN")}</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <ButtonLink to="/courses/$courseId" params={{ courseId: course.id }} variant="secondary" arrow={false} className="px-3 text-[0.6rem]">Details</ButtonLink>
          <ButtonLink to="/enquiry" search={{ course: course.id }} arrow={false} className="px-3 text-[0.6rem]">Enquire now</ButtonLink>
        </div>
      </div>
    </article>
  );
}
