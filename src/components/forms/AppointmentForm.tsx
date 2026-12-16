import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Clock3, RotateCcw } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { appointmentWhatsAppMessage } from "@/config/site";
import { createAppointment } from "@/lib/demo-store";
import { appointmentSchema, localDateString, normalizeIndianMobile, type AppointmentFormValues } from "@/schemas/forms";
import type { AppointmentRequest, BeautyService } from "@/types/demo";
import { FormField } from "@/components/forms/FormField";
import { WhatsAppAction } from "@/components/forms/WhatsAppAction";
import { ButtonLink } from "@/components/common/ButtonLink";

const times = ["09:30", "10:00", "11:30", "13:00", "15:00", "15:30", "17:00", "18:30"];
const formatDate = (value: string) => new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(new Date(`${value}T12:00:00`));

export function AppointmentForm({ services, initialService }: { services: BeautyService[]; initialService?: string }) {
  const validInitial = services.some((service) => service.id === initialService) ? initialService : "";
  const [submitted, setSubmitted] = useState<{ request: AppointmentRequest; duplicate: boolean } | null>(null);
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      serviceId: validInitial ?? "",
      preferredDate: "",
      preferredTime: "",
    },
  });
  const values = watch();
  const selectedService = services.find((service) => service.id === values.serviceId);

  const onSubmit = (data: AppointmentFormValues) => {
    if (!selectedService) {
      setError("serviceId", { message: "Select an available service." });
      return;
    }
    const result = createAppointment({
      fullName: data.fullName.trim(),
      mobile: normalizeIndianMobile(data.mobile),
      ...(data.email ? { email: data.email } : {}),
      serviceId: data.serviceId,
      preferredDate: data.preferredDate,
      preferredTime: data.preferredTime,
      ...(data.message ? { message: data.message } : {}),
    });
    setSubmitted(result);
  };

  if (submitted) {
    const { request, duplicate } = submitted;
    const service = services.find((item) => item.id === request.serviceId) ?? selectedService;
    return (
      <section aria-live="polite" className="border border-border bg-card p-7 md:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success text-success-foreground"><Check className="h-5 w-5" /></div>
        <p className="eyebrow mt-7 text-accent">{duplicate ? "Existing request found" : "Demo request saved"}</p>
        <h2 className="mt-3 font-display text-4xl text-primary">{duplicate ? "This appointment is already on your list." : "Your request is pending."}</h2>
        <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">This request is saved only in this browser for the demo. It has not been sent to Twin Bird and is not a confirmed appointment.</p>
        <dl className="mt-7 grid gap-5 border-y border-border py-6 text-sm sm:grid-cols-2">
          <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Service</dt><dd className="mt-1 font-medium">{service?.name ?? "Selected service"}</dd></div>
          <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Status</dt><dd className="mt-1 inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">{request.status}</dd></div>
          <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Preferred date</dt><dd className="mt-1 font-medium">{formatDate(request.preferredDate)}</dd></div>
          <div><dt className="text-xs uppercase tracking-wider text-muted-foreground">Preferred time</dt><dd className="mt-1 font-medium">{request.preferredTime}</dd></div>
        </dl>
        <div className="mt-7 flex flex-wrap items-start gap-4">
          <WhatsAppAction message={appointmentWhatsAppMessage({ name: request.fullName, service: service?.name ?? "a service", date: formatDate(request.preferredDate), time: request.preferredTime })} />
          <button type="button" onClick={() => { setSubmitted(null); reset(); }} className="inline-flex min-h-12 items-center gap-2 px-3 text-xs font-semibold uppercase tracking-wider text-primary hover:underline"><RotateCcw className="h-4 w-4" />New request</button>
        </div>
      </section>
    );
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="border border-border bg-card p-6 md:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Full name" error={errors.fullName?.message}><input autoComplete="name" className="form-control" placeholder="Your full name" {...register("fullName")} /></FormField>
          <FormField label="Mobile number" error={errors.mobile?.message}><input inputMode="tel" autoComplete="tel" className="form-control" placeholder="10-digit mobile number" {...register("mobile")} /></FormField>
          <div className="sm:col-span-2"><FormField label="Email" optional error={errors.email?.message}><input type="email" autoComplete="email" className="form-control" placeholder="you@example.com" {...register("email")} /></FormField></div>
          <div className="sm:col-span-2"><FormField label="Select service" error={errors.serviceId?.message}>
            <select className="form-control" {...register("serviceId")}><option value="">Choose a beauty service</option>{services.map((service) => <option key={service.id} value={service.id}>{service.name} — {service.category}</option>)}</select>
          </FormField></div>
          <FormField label="Preferred date" error={errors.preferredDate?.message}><input type="date" min={localDateString()} className="form-control" {...register("preferredDate")} /></FormField>
          <FormField label="Preferred time" error={errors.preferredTime?.message}><select className="form-control" {...register("preferredTime")}><option value="">Choose a sample time</option>{times.map((time) => <option key={time}>{time}</option>)}</select></FormField>
          <div className="sm:col-span-2"><FormField label="Additional message" optional error={errors.message?.message}><textarea rows={4} className="form-control resize-y" placeholder="Tell us about the occasion or anything we should know" {...register("message")} /></FormField></div>
        </div>
        <button disabled={isSubmitting} type="submit" className="mt-7 inline-flex min-h-13 w-full items-center justify-center rounded-sm bg-primary px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-wait disabled:opacity-60 sm:w-auto">
          {isSubmitting ? "Saving request…" : "Request appointment"}
        </button>
        <p className="mt-3 text-xs leading-5 text-muted-foreground">Submitting creates a Pending demo request on this device only. It does not confirm a real appointment.</p>
      </form>
      <aside className="border border-border bg-secondary/55 p-6 lg:sticky lg:top-32">
        <p className="eyebrow text-primary">Booking summary</p>
        <h2 className="mt-3 font-display text-3xl text-primary">{selectedService?.name ?? "Choose your service"}</h2>
        <dl className="mt-6 space-y-4 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Date</dt><dd className="text-right font-medium">{values.preferredDate ? formatDate(values.preferredDate) : "Not selected"}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Time</dt><dd className="font-medium">{values.preferredTime || "Not selected"}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Estimated duration</dt><dd className="flex items-center gap-1.5 text-right font-medium"><Clock3 className="h-3.5 w-3.5" />{selectedService?.duration ?? "—"}</dd></div>
          <div className="flex justify-between gap-4 border-t border-border pt-4"><dt className="text-muted-foreground">Sample price</dt><dd className="font-medium">{selectedService ? `₹${selectedService.price.toLocaleString("en-IN")}` : "—"}</dd></div>
        </dl>
        <p className="mt-5 text-[0.68rem] leading-5 text-muted-foreground">Demo price and duration — subject to client confirmation. Preferred times are illustrative, not live availability.</p>
        <div className="mt-6 border-t border-border pt-5"><p className="text-xs leading-6 text-muted-foreground">Need course details instead?</p><ButtonLink to="/enquiry" search={{ course: undefined }} variant="ghost" className="mt-3 w-full">Course enquiry</ButtonLink></div>
      </aside>
    </div>
  );
}
