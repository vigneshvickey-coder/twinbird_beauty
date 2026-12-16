export type ServiceCategory = "Makeup" | "Hair" | "Skincare" | "Nail & other";

export interface DemoImage {
  src: string;
  alt: string;
  source: string;
}

export interface BeautyService {
  id: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  description: string;
  price: number;
  duration: string;
  image: DemoImage;
  includes: string[];
}

export interface Course {
  id: string;
  name: string;
  shortDescription: string;
  introduction: string;
  duration: string;
  fee: number;
  image: DemoImage;
  learn: string[];
  skills: string[];
  practical: string;
  eligibility: string;
  outcomes: string[];
}

export type GalleryCategory =
  | "Bridal Makeup"
  | "Engagement Makeup"
  | "Party Makeup"
  | "Hair Styling"
  | "Skincare"
  | "Nail Art"
  | "Academy Training";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image: DemoImage;
  orientation: "portrait" | "landscape";
}

export type AppointmentStatus = "Pending" | "Confirmed" | "Cancelled" | "Completed";
export type EnquiryStatus = "New" | "Contacted" | "Follow-up" | "Enrolled" | "Closed";

export interface AppointmentRequest {
  id: string;
  fullName: string;
  mobile: string;
  email?: string;
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface CourseEnquiry {
  id: string;
  studentName: string;
  mobile: string;
  email?: string;
  courseId: string;
  learningMode: "Classroom" | "Weekend batch" | "Need guidance";
  joiningDate: string;
  message?: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface CustomerEnquiry {
  id: string;
  name: string;
  mobile: string;
  email?: string;
  message: string;
  createdAt: string;
}

export interface BusinessSettings {
  businessName: string;
  contactNumber: string;
  whatsappNumber: string;
  address: string;
  instagram: string;
  openingHours: string;
}

export interface DemoState {
  appointments: AppointmentRequest[];
  courseEnquiries: CourseEnquiry[];
  customerEnquiries: CustomerEnquiry[];
  services: BeautyService[];
  courses: Course[];
  gallery: GalleryItem[];
  settings: BusinessSettings;
}
