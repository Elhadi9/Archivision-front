export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  fullDescription: string;
  category: ProjectCategory;
  location: string;
  projectYear: number;
  client: string;
  area: number;
  coverImage: string;
  images: string[];
  featured: boolean;
  published: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export type ProjectCategory =
  | "RESIDENTIAL"
  | "COMMERCIAL"
  | "INTERIOR"
  | "URBAN"
  | "LANDSCAPE";

export interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
  fullDescription: string;
  icon: string;
  coverImage: string;
  active: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface TeamMember {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  position: string;
  bio: string;
  email: string;
  phone: string;
  photoUrl: string;
  linkedinUrl: string;
  active: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ContactInquiry {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: "NEW" | "READ" | "REPLIED" | "ARCHIVED";
  createdAt: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}
