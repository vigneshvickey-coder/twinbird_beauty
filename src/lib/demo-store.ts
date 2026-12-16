import { useEffect, useState } from "react";
import { courses } from "@/data/courses";
import { galleryItems } from "@/data/gallery";
import { services } from "@/data/services";
import { localDateString } from "@/schemas/forms";
import type {
  AppointmentRequest,
  AppointmentStatus,
  BusinessSettings,
  Course,
  CourseEnquiry,
  CustomerEnquiry,
  DemoState,
  EnquiryStatus,
  BeautyService,
  GalleryItem,
} from "@/types/demo";

const STORAGE_KEY = "twin-bird-demo-v1";
const EVENT_NAME = "twin-bird-demo-change";

const defaultSettings: BusinessSettings = {
  businessName: "TWIN BIRD",
  contactNumber: "",
  whatsappNumber: "",
  address: "Dharmapuri, Tamil Nadu",
  instagram: "",
  openingHours: "",
};

const initialState: DemoState = {
  appointments: [],
  courseEnquiries: [],
  customerEnquiries: [],
  services,
  courses,
  gallery: galleryItems,
  settings: defaultSettings,
};

function dateOffset(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return localDateString(date);
}

function sampleState(): DemoState {
  return {
    ...initialState,
    appointments: [
      {
        id: "demo-appointment-1",
        fullName: "Ananya (sample)",
        mobile: "9876543210",
        email: "ananya@example.test",
        serviceId: "bridal-makeup",
        preferredDate: dateOffset(4),
        preferredTime: "10:00",
        message: "Sample appointment request for interface demonstration.",
        status: "Pending",
        createdAt: new Date().toISOString(),
      },
      {
        id: "demo-appointment-2",
        fullName: "Priya (sample)",
        mobile: "9876501234",
        serviceId: "hair-styling",
        preferredDate: dateOffset(2),
        preferredTime: "15:30",
        status: "Confirmed",
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
    ],
    courseEnquiries: [
      {
        id: "demo-enquiry-1",
        studentName: "Divya (sample)",
        mobile: "9876512340",
        courseId: "professional-makeup",
        learningMode: "Need guidance",
        joiningDate: dateOffset(14),
        status: "New",
        createdAt: new Date().toISOString(),
      },
    ],
    customerEnquiries: [],
  };
}

function id(prefix: string) {
  const value = typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${prefix}-${value}`;
}

export function loadDemoState(): DemoState {
  if (typeof window === "undefined") return initialState;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) return { ...sampleState(), ...JSON.parse(stored) } as DemoState;
    const initial = sampleState();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  } catch {
    return sampleState();
  }
}

function saveDemoState(state: DemoState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // The UI remains usable in-memory if storage is unavailable or full.
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME));
}

function update(updater: (state: DemoState) => DemoState) {
  const next = updater(loadDemoState());
  saveDemoState(next);
  return next;
}

export function useDemoState() {
  const [state, setState] = useState<DemoState>(initialState);
  useEffect(() => {
    const refresh = () => setState(loadDemoState());
    refresh();
    window.addEventListener(EVENT_NAME, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(EVENT_NAME, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return state;
}

export function createAppointment(
  input: Omit<AppointmentRequest, "id" | "status" | "createdAt">,
): { request: AppointmentRequest; duplicate: boolean } {
  const state = loadDemoState();
  const existing = state.appointments.find(
    (appointment) =>
      appointment.mobile === input.mobile &&
      appointment.serviceId === input.serviceId &&
      appointment.preferredDate === input.preferredDate &&
      appointment.preferredTime === input.preferredTime &&
      ["Pending", "Confirmed"].includes(appointment.status),
  );
  if (existing) return { request: existing, duplicate: true };
  const request: AppointmentRequest = {
    ...input,
    id: id("appointment"),
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  saveDemoState({ ...state, appointments: [request, ...state.appointments] });
  return { request, duplicate: false };
}

export function createCourseEnquiry(input: Omit<CourseEnquiry, "id" | "status" | "createdAt">) {
  const enquiry: CourseEnquiry = {
    ...input,
    id: id("course-enquiry"),
    status: "New",
    createdAt: new Date().toISOString(),
  };
  update((state) => ({ ...state, courseEnquiries: [enquiry, ...state.courseEnquiries] }));
  return enquiry;
}

export function createCustomerEnquiry(input: Omit<CustomerEnquiry, "id" | "createdAt">) {
  const enquiry: CustomerEnquiry = {
    ...input,
    id: id("customer-enquiry"),
    createdAt: new Date().toISOString(),
  };
  update((state) => ({ ...state, customerEnquiries: [enquiry, ...state.customerEnquiries] }));
  return enquiry;
}

export const updateAppointmentStatus = (requestId: string, status: AppointmentStatus) =>
  update((state) => ({
    ...state,
    appointments: state.appointments.map((item) => (item.id === requestId ? { ...item, status } : item)),
  }));

export const updateCourseEnquiryStatus = (enquiryId: string, status: EnquiryStatus) =>
  update((state) => ({
    ...state,
    courseEnquiries: state.courseEnquiries.map((item) => (item.id === enquiryId ? { ...item, status } : item)),
  }));

export const upsertService = (service: BeautyService) =>
  update((state) => ({
    ...state,
    services: state.services.some((item) => item.id === service.id)
      ? state.services.map((item) => (item.id === service.id ? service : item))
      : [service, ...state.services],
  }));

export const deleteService = (serviceId: string) =>
  update((state) => ({ ...state, services: state.services.filter((item) => item.id !== serviceId) }));

export const upsertCourse = (course: Course) =>
  update((state) => ({
    ...state,
    courses: state.courses.some((item) => item.id === course.id)
      ? state.courses.map((item) => (item.id === course.id ? course : item))
      : [course, ...state.courses],
  }));

export const deleteCourse = (courseId: string) =>
  update((state) => ({ ...state, courses: state.courses.filter((item) => item.id !== courseId) }));

export const upsertGalleryItem = (item: GalleryItem) =>
  update((state) => ({
    ...state,
    gallery: state.gallery.some((image) => image.id === item.id)
      ? state.gallery.map((image) => (image.id === item.id ? item : image))
      : [item, ...state.gallery],
  }));

export const deleteGalleryItem = (itemId: string) =>
  update((state) => ({ ...state, gallery: state.gallery.filter((item) => item.id !== itemId) }));

export const updateSettings = (settings: BusinessSettings) =>
  update((state) => ({ ...state, settings }));

export function resetDemoStorage() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  }
}
