import {
  Project,
  Service,
  TeamMember,
  ContactInquiry,
  ContactFormData,
} from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || `HTTP ${res.status}`);
  }

  return res.json();
}

// --- Projects ---
export const projectsApi = {
  getAll: () => fetchApi<Project[]>("/projects"),
  getFeatured: () => fetchApi<Project[]>("/projects/featured"),
  getByCategory: (category: string) =>
    fetchApi<Project[]>(`/projects/category/${category}`),
  getBySlug: (slug: string) => fetchApi<Project>(`/projects/slug/${slug}`),
  getById: (id: number) => fetchApi<Project>(`/projects/${id}`),
};

// --- Services ---
export const servicesApi = {
  getAll: () => fetchApi<Service[]>("/services"),
  getBySlug: (slug: string) => fetchApi<Service>(`/services/slug/${slug}`),
  getById: (id: number) => fetchApi<Service>(`/services/${id}`),
};

// --- Team ---
export const teamApi = {
  getAll: () => fetchApi<TeamMember[]>("/team"),
  getById: (id: number) => fetchApi<TeamMember>(`/team/${id}`),
};

// --- Contact ---
export const contactApi = {
  submit: (data: ContactFormData) =>
    fetchApi<ContactInquiry>("/contact", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
