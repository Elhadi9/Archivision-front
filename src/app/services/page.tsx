"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { servicesApi } from "@/lib/api";
import { translateService } from "@/lib/translateData";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimateIn from "@/components/animations/AnimateIn";
import {
  Building2,
  Palette,
  Map,
  Compass,
  ClipboardCheck,
  Leaf,
  Layers,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  building: <Building2 className="h-10 w-10" />,
  palette: <Palette className="h-10 w-10" />,
  map: <Map className="h-10 w-10" />,
  compass: <Compass className="h-10 w-10" />,
  "clipboard-check": <ClipboardCheck className="h-10 w-10" />,
  leaf: <Leaf className="h-10 w-10" />,
};

const fallbackServices = [
  { id: 1, title: "Architectural Design", slug: "architectural-design", description: "Comprehensive architectural design from concept to construction documentation.", fullDescription: "Our architectural design service covers the full spectrum from initial concept sketches through detailed construction documents. We work closely with clients to understand their vision, site constraints, and budget to deliver designs that exceed expectations.", icon: "building", coverImage: "", active: true, displayOrder: 1, createdAt: "", updatedAt: "" },
  { id: 2, title: "Urban Planning", slug: "urban-planning", description: "Strategic urban planning that builds sustainable, livable communities.", fullDescription: "Our urban planning team develops master plans, zoning strategies, and mixed-use developments that create vibrant, walkable neighborhoods and cities.", icon: "map", coverImage: "", active: true, displayOrder: 2, createdAt: "", updatedAt: "" },
  { id: 3, title: "Interior Design", slug: "interior-design", description: "Thoughtful interior spaces that balance aesthetics with functionality.", fullDescription: "We create interior environments that tell a story. From material selection and custom furniture design to lighting and acoustics, every detail is considered to craft spaces that inspire and function beautifully.", icon: "palette", coverImage: "", active: true, displayOrder: 3, createdAt: "", updatedAt: "" },
  { id: 4, title: "Architectural Consultancy", slug: "architectural-consultancy", description: "Expert architectural consulting to guide your project from vision to reality.", fullDescription: "Our consultancy service provides professional architectural advice, feasibility studies, design reviews, and regulatory guidance. We help clients make informed decisions at every stage of their project.", icon: "compass", coverImage: "", active: true, displayOrder: 4, createdAt: "", updatedAt: "" },
  { id: 5, title: "Project Management", slug: "project-management", description: "Expert oversight ensuring projects are delivered on time and within budget.", fullDescription: "Our project management team provides end-to-end oversight of construction projects. We coordinate between all stakeholders, manage schedules and budgets, and ensure the highest quality standards.", icon: "clipboard-check", coverImage: "", active: true, displayOrder: 5, createdAt: "", updatedAt: "" },
  { id: 6, title: "Sustainable Design", slug: "sustainable-design", description: "Eco-friendly design solutions that minimize environmental impact.", fullDescription: "We integrate sustainable principles into every project — from energy-efficient building systems and green materials to passive design strategies and renewable energy integration, creating buildings that are better for people and the planet.", icon: "leaf", coverImage: "", active: true, displayOrder: 6, createdAt: "", updatedAt: "" },
];

export default function ServicesPage() {
  const { t } = useLanguage();
  const [services, setServices] = useState(fallbackServices);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await servicesApi.getAll();
        setServices(data);
      } catch {
        // Backend not running — use fallback data
      }
    };
    fetchServices();
  }, []);

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding bg-neutral-50 dark:bg-neutral-900">
        <div className="container-wide">
          <AnimateIn variant="fade-up">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
              {t("services.whatWeDo")}
            </p>
            <h1 className="heading-xl mt-2 text-neutral-900 dark:text-white">{t("services.title")}</h1>
            <p className="text-body mt-4 max-w-2xl">
              {t("services.pageSubtitle")}
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-white dark:bg-neutral-950">
        <div className="container-wide space-y-12">
          {services.map((service, index) => {
            const ts = translateService(service, t);
            return (
            <AnimateIn key={service.id} variant={index % 2 === 0 ? "fade-right" : "fade-left"} delay={100}>
              <div
                className="grid items-center gap-12 border-b border-neutral-100 pb-12 last:border-0 lg:grid-cols-2 dark:border-neutral-800"
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="text-primary-600 dark:text-primary-400">
                    {iconMap[service.icon] || <Layers className="h-10 w-10" />}
                  </div>
                  <h2 className="heading-md mt-4 text-neutral-900 dark:text-white">
                    {ts.title}
                  </h2>
                  <p className="text-body mt-4">
                    {ts.fullDescription || ts.description}
                  </p>
                  <Link
                    href="/contact"
                    className="btn-primary mt-6"
                  >
                    {t("services.discussProject")}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>

                <div
                  className={`aspect-[4/3] bg-neutral-100 dark:bg-neutral-800 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="flex h-full items-center justify-center text-neutral-400 dark:text-neutral-500">
                    <span className="text-sm">{ts.title}</span>
                  </div>
                </div>
              </div>
            </AnimateIn>
            );
          })}
        </div>
      </section>
    </div>
  );
}
