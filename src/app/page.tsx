import HeroSection from "@/components/sections/HeroSection";
import FeaturedProjectsSection from "@/components/sections/FeaturedProjectsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import AboutPreviewSection from "@/components/sections/AboutPreviewSection";
import CTASection from "@/components/sections/CTASection";
import { projectsApi, servicesApi } from "@/lib/api";
import type { Project, Service } from "@/types";

// Fallback data for when the backend is not running
const fallbackProjects: Project[] = [
  {
    id: 1, title: "Zezeniz Residential Building", slug: "zezeniz-residential-building",
    description: "A modern residential building featuring elegant facades and thoughtful spatial planning.",
    fullDescription: "", category: "RESIDENTIAL" as const, location: "Maadi, Cairo",
    projectYear: 2024, client: "Private Client", area: 0, coverImage: "", images: [],
    featured: true, published: true, displayOrder: 1, createdAt: "", updatedAt: "",
  },
  {
    id: 4, title: "UP TOWN Malqa", slug: "up-town-malqa",
    description: "A mixed-use mall combining retail, dining, and entertainment in a modern architectural landmark.",
    fullDescription: "", category: "COMMERCIAL" as const, location: "New Damietta",
    projectYear: 2024, client: "Private Client", area: 0, coverImage: "", images: [],
    featured: true, published: true, displayOrder: 4, createdAt: "", updatedAt: "",
  },
  {
    id: 6, title: "Techiya Tea House", slug: "techiya-tea-house",
    description: "A cozy café interior blending warm materials with contemporary design for a unique tea experience.",
    fullDescription: "", category: "INTERIOR" as const, location: "Egypt",
    projectYear: 2024, client: "Private Client", area: 0, coverImage: "", images: [],
    featured: true, published: true, displayOrder: 6, createdAt: "", updatedAt: "",
  },
];

const fallbackServices: Service[] = [
  { id: 1, title: "Architectural Design", slug: "architectural-design", description: "Comprehensive architectural design from concept to construction documentation.", fullDescription: "", icon: "building", coverImage: "", active: true, displayOrder: 1, createdAt: "", updatedAt: "" },
  { id: 2, title: "Urban Planning", slug: "urban-planning", description: "Strategic urban planning that builds sustainable, livable communities.", fullDescription: "", icon: "map", coverImage: "", active: true, displayOrder: 2, createdAt: "", updatedAt: "" },
  { id: 3, title: "Interior Design", slug: "interior-design", description: "Thoughtful interior spaces that balance aesthetics with functionality.", fullDescription: "", icon: "palette", coverImage: "", active: true, displayOrder: 3, createdAt: "", updatedAt: "" },
  { id: 4, title: "Architectural Consultancy", slug: "architectural-consultancy", description: "Expert architectural consulting to guide your project from vision to reality.", fullDescription: "", icon: "compass", coverImage: "", active: true, displayOrder: 4, createdAt: "", updatedAt: "" },
  { id: 5, title: "Project Management", slug: "project-management", description: "Expert oversight ensuring projects are delivered on time and within budget.", fullDescription: "", icon: "clipboard-check", coverImage: "", active: true, displayOrder: 5, createdAt: "", updatedAt: "" },
  { id: 6, title: "Sustainable Design", slug: "sustainable-design", description: "Eco-friendly design solutions that minimize environmental impact.", fullDescription: "", icon: "leaf", coverImage: "", active: true, displayOrder: 6, createdAt: "", updatedAt: "" },
];

export default async function HomePage() {
  let projects = fallbackProjects;
  let services = fallbackServices;

  try {
    const [fetchedProjects, fetchedServices] = await Promise.all([
      projectsApi.getFeatured(),
      servicesApi.getAll(),
    ]);
    projects = fetchedProjects;
    services = fetchedServices;
  } catch {
    // Backend not running — use fallback data
  }

  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection projects={projects} />
      <ServicesSection services={services} />
      <AboutPreviewSection />
      <CTASection />
    </>
  );
}
