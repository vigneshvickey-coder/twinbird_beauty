import { createFileRoute } from "@tanstack/react-router";
import { DemoNotice } from "@/components/common/DemoNotice";
import { CourseEnquiryForm } from "@/components/forms/CourseEnquiryForm";
import { useDemoState } from "@/lib/demo-store";

const title = "Beauty Course Enquiry | Twin Bird Academy Demo";
const description = "Save a sample course enquiry with your chosen beauty course, learning preference and joining date in the Twin Bird browser demo.";
export const Route = createFileRoute("/enquiry")({
  validateSearch: (search: Record<string, unknown>) => ({ course: typeof search.course === "string" ? search.course : undefined }),
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: CourseEnquiryPage,
});
function CourseEnquiryPage() {
  const { course } = Route.useSearch();
  const { courses } = useDemoState();
  return <><section className="border-b border-border bg-primary py-14 text-primary-foreground md:py-20"><div className="site-container"><p className="eyebrow text-champagne">Professional academy</p><h1 className="mt-4 max-w-4xl font-display text-6xl leading-none md:text-7xl">Let your next chapter begin with curiosity.</h1><p className="mt-5 max-w-2xl text-sm leading-7 text-primary-foreground/65">Tell us which sample course interests you and how you would prefer to learn. No batch or admission is reserved by this demo.</p></div></section><section className="py-12 md:py-16"><div className="site-container"><CourseEnquiryForm courses={courses} initialCourse={course} /><DemoNotice className="mt-7">Frontend demo only: enquiries are stored in this browser. Learning modes, fees, durations and joining dates are not confirmed availability.</DemoNotice></div></section></>;
}
