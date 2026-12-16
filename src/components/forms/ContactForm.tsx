import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FormField } from "@/components/forms/FormField";
import { createCustomerEnquiry } from "@/lib/demo-store";
import { contactSchema, normalizeIndianMobile, type ContactFormValues } from "@/schemas/forms";

export function ContactForm() {
  const [saved, setSaved] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema), defaultValues: { name: "", mobile: "", message: "" } });
  const onSubmit = (data: ContactFormValues) => {
    createCustomerEnquiry({ name: data.name.trim(), mobile: normalizeIndianMobile(data.mobile), ...(data.email ? { email: data.email } : {}), message: data.message.trim() });
    setSaved(true);
    reset();
  };
  if (saved) return (
    <div aria-live="polite" className="flex min-h-96 flex-col items-start justify-center border border-border bg-card p-8">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success text-success-foreground"><Check className="h-5 w-5" /></div>
      <h2 className="mt-6 font-display text-4xl text-primary">Your note is saved in this demo.</h2>
      <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">It is stored only in this browser and has not been sent to Twin Bird. No contact details are connected yet.</p>
      <button type="button" onClick={() => setSaved(false)} className="mt-6 min-h-11 border-b border-primary text-xs font-semibold uppercase tracking-wider text-primary">Write another note</button>
    </div>
  );
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="border border-border bg-card p-6 md:p-8">
      <h2 className="font-display text-4xl text-primary">Send a general enquiry</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">For the demo, your note is saved on this device only.</p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <FormField label="Full name" error={errors.name?.message}><input autoComplete="name" className="form-control" placeholder="Your full name" {...register("name")} /></FormField>
        <FormField label="Mobile number" error={errors.mobile?.message}><input inputMode="tel" autoComplete="tel" className="form-control" placeholder="10-digit mobile number" {...register("mobile")} /></FormField>
        <div className="sm:col-span-2"><FormField label="Email" optional error={errors.email?.message}><input type="email" autoComplete="email" className="form-control" placeholder="you@example.com" {...register("email")} /></FormField></div>
        <div className="sm:col-span-2"><FormField label="Your message" error={errors.message?.message}><textarea rows={5} className="form-control resize-y" placeholder="How can we help?" {...register("message")} /></FormField></div>
      </div>
      <button disabled={isSubmitting} type="submit" className="mt-7 min-h-12 rounded-sm bg-primary px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60">{isSubmitting ? "Saving…" : "Save demo enquiry"}</button>
    </form>
  );
}
