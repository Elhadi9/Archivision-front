"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { projectsApi } from "@/lib/api";
import { getProjectPortfolioUrl, translateProject } from "@/lib/translateData";
import AnimateIn from "@/components/animations/AnimateIn";
import Link from "next/link";
import { Building2, ShoppingBag, Coffee, Sofa, BedDouble, Lamp } from "lucide-react";
import type { Project } from "@/types";

const fallbackProjects: Project[] = [
  // --- Residential Buildings ---
  {
    id: 1, title: "Zezeniz Residential Building", slug: "zezeniz-residential-building",
    description: "A modern residential building featuring elegant facades and thoughtful spatial planning.",
    fullDescription: "Zezeniz Residential Building is a contemporary residential project in the heart of Maadi. The design emphasizes clean lines, generous balconies, and a harmonious blend of form and function that elevates everyday living.",
    category: "RESIDENTIAL" as const, location: "Maadi, Cairo",
    projectYear: 2024, client: "Private Client", area: 0, coverImage: "", images: [],
    featured: true, published: true, displayOrder: 1, createdAt: "", updatedAt: "",
  },
  {
    id: 2, title: "Zahraa Residence", slug: "zahraa-residence",
    description: "A mixed-use residence building offering modern living spaces with integrated commercial facilities.",
    fullDescription: "Zahraa Residence is a mixed-use development in Zahraa El-Maadi that seamlessly combines residential comfort with ground-level commercial spaces. The building features a contemporary facade, smart layouts, and premium finishes throughout.",
    category: "RESIDENTIAL" as const, location: "Zahraa El-Maadi, Cairo",
    projectYear: 2024, client: "Private Client", area: 0, coverImage: "", images: [],
    featured: true, published: true, displayOrder: 2, createdAt: "", updatedAt: "",
  },
  {
    id: 3, title: "Arcadia", slug: "arcadia",
    description: "A premium residential building with bold architectural character in New Cairo.",
    fullDescription: "Arcadia is a striking residential building in New Cairo that makes a bold architectural statement. The project features dynamic facade patterns, spacious apartments with panoramic views, and landscaped communal areas for residents.",
    category: "RESIDENTIAL" as const, location: "New Cairo",
    projectYear: 2024, client: "Private Client", area: 0, coverImage: "", images: [],
    featured: false, published: true, displayOrder: 3, createdAt: "", updatedAt: "",
  },
  // --- Commercial Malls ---
  {
    id: 4, title: "UP TOWN Malqa", slug: "up-town-malqa",
    description: "A mixed-use mall combining retail, dining, and entertainment in a modern architectural landmark.",
    fullDescription: "UP TOWN Malqa is a flagship mixed-use mall in New Damietta that redefines the commercial experience. The design features flowing interior spaces, dramatic atrium skylights, a curated retail mix, and vibrant food court areas — all wrapped in a striking contemporary exterior.",
    category: "COMMERCIAL" as const, location: "New Damietta",
    projectYear: 2024, client: "Private Client", area: 0, coverImage: "", images: [],
    featured: true, published: true, displayOrder: 4, createdAt: "", updatedAt: "",
  },
  {
    id: 5, title: "Flw Mall", slug: "flw-mall",
    description: "A dynamic mixed-use mall designed to be the premier shopping destination in Port Said.",
    fullDescription: "Flw Mall is a mixed-use commercial destination in Port Said that blends retail, leisure, and dining into a cohesive architectural experience. The design prioritizes natural light, easy wayfinding, and a vibrant atmosphere that draws visitors back.",
    category: "COMMERCIAL" as const, location: "Port Said",
    projectYear: 2024, client: "Private Client", area: 0, coverImage: "", images: [],
    featured: true, published: true, displayOrder: 5, createdAt: "", updatedAt: "",
  },
  // --- Interior Design: Cafés ---
  {
    id: 6, title: "Techiya Tea House", slug: "techiya-tea-house",
    description: "A cozy café interior blending warm materials with contemporary design for a unique tea experience.",
    fullDescription: "Techiya Tea House is an inviting café interior crafted around the ritual of tea. The design features warm wood tones, textured walls, ambient lighting, and comfortable seating nooks that create an atmosphere of calm indulgence.",
    category: "INTERIOR" as const, location: "Egypt",
    projectYear: 2024, client: "Private Client", area: 0, coverImage: "", images: [],
    featured: true, published: true, displayOrder: 6, createdAt: "", updatedAt: "",
  },
  {
    id: 7, title: "Rise & Shine", slug: "rise-and-shine",
    description: "A vibrant café interior designed to energize and inspire from the first sip.",
    fullDescription: "Rise & Shine is a lively café space that combines bright, playful design with functional comfort. The interior features bold accent colors, custom furniture, and an open layout that encourages social connection.",
    category: "INTERIOR" as const, location: "Egypt",
    projectYear: 2024, client: "Private Client", area: 0, coverImage: "", images: [],
    featured: false, published: true, displayOrder: 7, createdAt: "", updatedAt: "",
  },
  // --- Interior Design: Arab Majlis ---
  {
    id: 8, title: "Arab Majlis", slug: "arab-majlis",
    description: "A luxurious traditional Arab majlis blending heritage motifs with modern elegance.",
    fullDescription: "The Arab Majlis project reimagines the traditional gathering space with a contemporary lens. Rich fabrics, intricate geometric patterns, warm ambient lighting, and bespoke furniture come together to create a space that honors tradition while embracing modern comfort.",
    category: "INTERIOR" as const, location: "Egypt",
    projectYear: 2024, client: "Private Client", area: 0, coverImage: "", images: [],
    featured: false, published: true, displayOrder: 8, createdAt: "", updatedAt: "",
  },
  // --- Interior Design: Living Rooms ---
  {
    id: 9, title: "Living Rooms Collection", slug: "living-rooms-collection",
    description: "A curated collection of living room designs showcasing versatile styles and refined aesthetics.",
    fullDescription: "Our Living Rooms Collection demonstrates Archivision's range in residential interiors. Each design balances comfort with sophistication — featuring custom furniture arrangements, thoughtful material palettes, and lighting designs that transform everyday spaces.",
    category: "INTERIOR" as const, location: "Egypt",
    projectYear: 2024, client: "Various Clients", area: 0, coverImage: "", images: [],
    featured: false, published: true, displayOrder: 9, createdAt: "", updatedAt: "",
  },
  // --- Interior Design: Master Bedrooms ---
  {
    id: 10, title: "Master Bedrooms Collection", slug: "master-bedrooms-collection",
    description: "Elegant master bedroom designs crafted for serenity, comfort, and timeless style.",
    fullDescription: "Our Master Bedrooms Collection showcases Archivision's dedication to creating personal sanctuaries. Each bedroom is designed with premium materials, soothing color palettes, integrated storage, and atmospheric lighting for the ultimate retreat.",
    category: "INTERIOR" as const, location: "Egypt",
    projectYear: 2024, client: "Various Clients", area: 0, coverImage: "", images: [],
    featured: false, published: true, displayOrder: 10, createdAt: "", updatedAt: "",
  },
];

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await projectsApi.getAll();
        setProjects(data);
      } catch {
        // Backend not running — use fallback data
      }
    };
    fetchProjects();
  }, []);

  // Group projects by sections
  const residential = projects.filter((p) => p.category === "RESIDENTIAL");
  const commercial = projects.filter((p) => p.category === "COMMERCIAL");
  const cafes = projects.filter((p) => p.category === "INTERIOR" && ["techiya-tea-house", "rise-and-shine"].includes(p.slug));
  const majlis = projects.filter((p) => p.slug === "arab-majlis");
  const livingRooms = projects.filter((p) => p.slug === "living-rooms-collection");
  const bedrooms = projects.filter((p) => p.slug === "master-bedrooms-collection");

  const sections = [
    {
      title: t("projects.sections.residentialBuildings"),
      subtitle: t("projects.sections.residentialSubtitle"),
      icon: <Building2 className="h-6 w-6" />,
      projects: residential,
      gradient: "from-primary-700 via-primary-800 to-neutral-900",
      accent: "bg-primary-700",
    },
    {
      title: t("projects.sections.commercialMalls"),
      subtitle: t("projects.sections.commercialSubtitle"),
      icon: <ShoppingBag className="h-6 w-6" />,
      projects: commercial,
      gradient: "from-neutral-800 via-primary-900 to-neutral-900",
      accent: "bg-neutral-800",
    },
    {
      title: t("projects.sections.cafes"),
      subtitle: t("projects.sections.cafesSubtitle"),
      icon: <Coffee className="h-6 w-6" />,
      projects: cafes,
      gradient: "from-amber-700 via-amber-800 to-neutral-900",
      accent: "bg-amber-700",
    },
    {
      title: t("projects.sections.arabMajlis"),
      subtitle: t("projects.sections.arabMajlisSubtitle"),
      icon: <Lamp className="h-6 w-6" />,
      projects: majlis,
      gradient: "from-emerald-800 via-emerald-900 to-neutral-900",
      accent: "bg-emerald-800",
    },
    {
      title: t("projects.sections.livingRooms"),
      subtitle: t("projects.sections.livingRoomsSubtitle"),
      icon: <Sofa className="h-6 w-6" />,
      projects: livingRooms,
      gradient: "from-primary-600 via-primary-700 to-neutral-800",
      accent: "bg-primary-600",
    },
    {
      title: t("projects.sections.masterBedrooms"),
      subtitle: t("projects.sections.masterBedroomsSubtitle"),
      icon: <BedDouble className="h-6 w-6" />,
      projects: bedrooms,
      gradient: "from-indigo-800 via-indigo-900 to-neutral-900",
      accent: "bg-indigo-800",
    },
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding bg-neutral-50 dark:bg-neutral-900">
        <div className="container-wide">
          <AnimateIn variant="fade-up">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
              {t("projects.ourWork")}
            </p>
            <h1 className="heading-xl mt-2 text-neutral-900 dark:text-white">{t("projects.title")}</h1>
            <p className="text-body mt-4 max-w-2xl">
              {t("projects.subtitle")}
            </p>
            <a
              href="https://heyzine.com/flip-book/709d507afd.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6"
            >
              {t("projects.openPortfolio")}
            </a>
          </AnimateIn>
        </div>
      </section>

      {/* Project Sections */}
      {sections.map((section, sectionIdx) => (
        section.projects.length > 0 && (
          <section
            key={section.title}
            className={`section-padding ${sectionIdx % 2 === 0 ? "bg-white dark:bg-neutral-950" : "bg-neutral-50 dark:bg-neutral-900"}`}
          >
            <div className="container-wide">
              {/* Section Header */}
              <AnimateIn variant="fade-up">
                <div className="flex items-center gap-4 mb-2">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${section.accent} text-white shadow-lg`}>
                    {section.icon}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-neutral-900 dark:text-white md:text-3xl">
                      {section.title}
                    </h2>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {section.subtitle}
                    </p>
                  </div>
                </div>
                <div className="mt-4 h-px bg-gradient-to-r from-primary-600/40 via-neutral-200 to-transparent dark:via-neutral-700" />
              </AnimateIn>

              {/* Projects Grid */}
              <div className={`mt-10 grid gap-8 ${section.projects.length === 1 ? "max-w-lg" : "md:grid-cols-2 lg:grid-cols-3"}`}>
                {section.projects.map((project, index) => {
                  const tp = translateProject(project, t);
                  return (
                  <AnimateIn key={project.id} variant="fade-up" delay={index * 120}>
                    <Link
                      href={getProjectPortfolioUrl(project.slug)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block"
                    >
                      <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br ${section.gradient} shadow-lg transition-all duration-300 group-hover:shadow-2xl group-hover:scale-[1.02]`}>
                        <div className="absolute inset-0 bg-black/0 transition-all group-hover:bg-black/10" />
                        {/* Decorative pattern */}
                        <div className="absolute inset-0 opacity-10">
                          <div
                            className="h-full w-full"
                            style={{
                              backgroundImage: `radial-gradient(circle at 25% 40%, rgba(255,255,255,0.15) 0%, transparent 50%)`,
                            }}
                          />
                        </div>
                        <div className="relative flex h-full flex-col items-center justify-center p-6 text-center">
                          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
                            {section.icon}
                          </div>
                          <p className="text-xl font-bold text-white md:text-2xl">{tp.title}</p>
                          <p className="mt-2 text-sm text-white/70">{tp.location}</p>
                        </div>
                      </div>
                      <div className="mt-4">
                        <h3 className="font-display text-lg font-semibold text-neutral-900 group-hover:text-primary-700 dark:text-white dark:group-hover:text-primary-400">
                          {tp.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400 line-clamp-2">
                          {tp.description}
                        </p>
                      </div>
                    </Link>
                  </AnimateIn>
                  );
                })}
              </div>
            </div>
          </section>
        )
      ))}
    </div>
  );
}
