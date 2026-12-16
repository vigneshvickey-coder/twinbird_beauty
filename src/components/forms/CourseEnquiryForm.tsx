import { zodResolver } from "@hookform/resolvers/zod";
import { Check, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FormField } from "@/components/forms/FormField";
import { WhatsAppAction } from "@/components/forms/WhatsAppAction";
import { courseWhatsAppMessage } from "@/config/site";
import { createCourseEnquiry } from "@/lib/demo-store";
import { courseEnquirySchema, localDateString, normalizeIndianMobile, type CourseEnquiryFormValues } from "@/schemas/forms";
import type { Course, CourseEnquiry } from "@/types/demo";

export function CourseEnquiryForm({ courses, initialCourse }: { courses: Course[]; initialCourse?: string }) {
  const validInitial = courses.some((course) => course.id === initialCourse) ? initialCourse : "";
  const [submitted, setSubmitted] = useState<CourseEnquiry | null>(null);
  const { register, handleSubmit, watch, reset, setError, formState: { errors, isSubmitting } } = useForm<CourseEnquiryFormValues>({
    resolver: zodResolver(courseEnquirySchema),
    defaultValues: { studentName: "", mobile: "", courseId: validInitial ?? "", learningMode: "Need guidance", joiningDate: "" },
  });
  const values = watch();
  const selectedCourse = courses.find((course) => course.id === values.courseId);

  const onSubmit = (data: CourseEnquiryFormValues) => {
    if (!selectedCourse) {
      setError("courseId", { message: "Select an available course." });
      return;
    }
    const enquiry = createCourseEnquiry({
      studentName: data.studentName.trim(),
      mobile: normalizeIndianMobile(data.mobile),
      ...(data.email ? { email: data.email } : {}),
      courseId: data.courseId,
      learningMode: data.learningMode,
      joiningDate: data.joiningDate,
      ...(data.message ? { message: data.message } : {}),
    });
    setSubmitted(enquiry);
  };

  if (submitted) {
    const course = courses.find((item) => item.id === submitted.courseId) ?? selectedCourse;
    return (
      <section aria-live="polite" className="mx-auto max-w-3xl border border-border bg-card p-7 md:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success text-success-foreground"><Check className="h-5 w-5" /></div>
        <p className="eyebrow mt-7 text-accent">Demo enquiry saved</p>
        <h2 className="mt-3 font-display text-4xl text-primary">Your course interest is noted as New.</h2>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">Saved only in this browser. Nothing has been sent to Twin Bird, and no admission or batch place has been reserved.</p>
        <div className="mt-7 border-y border-border py-6 text-sm">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Selected course</p><p className="mt-1 font-medium">{course?.name}</p>
          <p className="mt-5 text-xs uppercase tracking-wider text-muted-foreground">Learning preference</p><p className="mt-1 font-medium">{submitted.learningMode} · Demo option</p>
        </div>
        <div className="mt-7 flex flex-wrap items-start gap-4">
          <WhatsAppAction message={courseWhatsAppMessage({ name: submitted.studentName, course: course?.name ?? "a course", mobile: submitted.mobile })} />
          <button type="button" onClick={() => { setSubmitted(null); reset(); }} className="inline-flex min-h-12 items-center gap-2 px-3 text-xs font-semibold uppercase tracking-wider text-primary hover:underline"><RotateCcw className="h-4 w-4" />New enquiry</button>
        </div>
      </section>
    );
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="border border-border bg-card p-6 md:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Student full name" error={errors.studentName?.message}><input autoComplete="name" className="form-control" placeholder="Your full name" {...register("studentName")} /></FormField>
          <FormField label="Mobile number" error={errors.mobile?.message}><input inputMode="tel" autoComplete="tel" className="form-control" placeholder="10-digit mobile number" {...register("mobile")} /></FormField>
          <div className="sm:col-span-2"><FormField label="Email" optional error={errors.email?.message}><input type="email" autoComplete="email" className="form-control" placeholder="you@example.com" {...register("email")} /></FormField></div>
          <div className="sm:col-span-2"><FormField label="Interested course" error={errors.courseId?.message}><select className="form-control" {...register("courseId")}><option value="">Choose a sample course</option>{courses.map((course) => <option key={course.id} value={course.id}>{course.name}</option>)}</select></FormField></div>
          <FormField label="Preferred learning mode" error={errors.learningMode?.message}><select className="form-control" {...register("learningMode")}><option>Classroom</option><option>Weekend batch</option><option>Need guidance</option></select></FormField>
          <FormField label="Preferred joining date" error={errors.joiningDate?.message}><input type="date" min={localDateString()} className="form-control" {...register("joiningDate")} /></FormField>
          <div className="sm:col-span-2"><FormField label="Additional message" optional error={errors.message?.message}><textarea rows={4} className="form-control resize-y" placeholder="Tell us about your experience or learning goals" {...register("message")} /></FormField></div>
        </div>
        <button disabled={isSubmitting} type="submit" className="mt-7 inline-flex min-h-13 w-full items-center justify-center rounded-sm bg-primary px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60 sm:w-auto">{isSubmitting ? "Saving enquiry…" : "Save course enquiry"}</button>
        <p className="mt-3 text-xs leading-5 text-muted-foreground">Demo only: saves a New enquiry on this device. It is not sent to the academy.</p>
      </form>
      <aside className="border border-border bg-primary p-6 text-primary-foreground lg:sticky lg:top-32">
        <p className="eyebrow text-champagne">Your selection</p>
        <h2 className="mt-3 font-display text-3xl">{selectedCourse?.name ?? "Explore your learning path"}</h2>
        <p className="mt-4 text-sm leading-7 text-primary-foreground/70">{selectedCourse?.shortDescription ?? "Choose a course to see its sample outline here. Select Need guidance if you are unsure where to begin."}</p>
        {selectedCourse && <dl className="mt-6 space-y-4 border-t border-primary-foreground/20 pt-5 text-sm"><div className="flex justify-between gap-4"><dt className="text-primary-foreground/60">Duration</dt><dd>{selectedCourse.duration}</dd></div><div className="flex justify-between gap-4"><dt className="text-primary-foreground/60">Demo fee</dt><dd>₹{selectedCourse.fee.toLocaleString("en-IN")}</dd></div><div className="flex justify-between gap-4"><dt className="text-primary-foreground/60">Preference</dt><dd>{values.learningMode}</dd></div></dl>}
        <p className="mt-6 text-xs leading-5 text-primary-foreground/55">Classroom and weekend batches are demo preferences only. Availability, fees and durations await client confirmation.</p>
      </aside>
    </div>
  );
}
