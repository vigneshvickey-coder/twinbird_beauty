import { z } from "zod";

export function normalizeIndianMobile(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
}

export const isIndianMobile = (value: string) => /^[6-9]\d{9}$/.test(normalizeIndianMobile(value));

export function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isTodayOrFuture(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= localDateString();
}

const mobile = z
  .string()
  .min(1, "Mobile number is required.")
  .refine(isIndianMobile, "Enter a valid 10-digit Indian mobile number.");
const optionalEmail = z
  .string()
  .optional()
  .refine((value) => !value || z.email().safeParse(value).success, "Enter a valid email address.");
const requiredName = z.string().trim().min(2, "Please enter your full name.");
const futureDate = z
  .string()
  .min(1, "Choose a preferred date.")
  .refine(isTodayOrFuture, "Past dates cannot be selected.");

export const appointmentSchema = z.object({
  fullName: requiredName,
  mobile,
  email: optionalEmail,
  serviceId: z.string().min(1, "Select a service."),
  preferredDate: futureDate,
  preferredTime: z.string().min(1, "Select a preferred time."),
  message: z.string().max(600, "Keep your message under 600 characters.").optional(),
});

export const courseEnquirySchema = z.object({
  studentName: requiredName,
  mobile,
  email: optionalEmail,
  courseId: z.string().min(1, "Select a course."),
  learningMode: z.enum(["Classroom", "Weekend batch", "Need guidance"]),
  joiningDate: futureDate,
  message: z.string().max(600, "Keep your message under 600 characters.").optional(),
});

export const contactSchema = z.object({
  name: requiredName,
  mobile,
  email: optionalEmail,
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters).").max(800),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;
export type CourseEnquiryFormValues = z.infer<typeof courseEnquirySchema>;
export type ContactFormValues = z.infer<typeof contactSchema>;
