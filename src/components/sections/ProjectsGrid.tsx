"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import { Project, ProjectCategory } from "@/types";
import AnimateIn from "@/components/animations/AnimateIn";
import { getProjectPortfolioUrl } from "@/lib/translateData";

interface ProjectsGridProps {
  projects: Project[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<
    ProjectCategory | "ALL"
  >("ALL");

  const categories: { value: ProjectCategory | "ALL"; label: string }[] = [
    { value: "ALL", label: t("projects.categories.all") },
    { value: "RESIDENTIAL", label: t("projects.categories.residential") },
    { value: "COMMERCIAL", label: t("projects.categories.commercial") },
    { value: "INTERIOR", label: t("projects.categories.interior") },
    { value: "URBAN", label: t("projects.categories.urban") },
    { value: "LANDSCAPE", label: t("projects.categories.landscape") },
  ];

  // Category color mapping - matched to site's primary color scheme
  const categoryColors: Record<string, { from: string; to: string; icon: string }> = {
    RESIDENTIAL: { from: "from-primary-600", to: "to-primary-800", icon: "🏡" },
    COMMERCIAL: { from: "from-primary-700", to: "to-neutral-800", icon: "🏢" },
    INTERIOR: { from: "from-primary-500", to: "to-primary-700", icon: "🎨" },
    URBAN: { from: "from-neutral-700", to: "to-primary-800", icon: "🌆" },
    LANDSCAPE: { from: "from-primary-600", to: "to-neutral-700", icon: "🌿" },
  };

  const getProjectColors = (category: string) => {
    return categoryColors[category] || { from: "from-neutral-600", to: "to-neutral-800", icon: "📐" };
  };

  const filtered =
    activeCategory === "ALL"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`px-4 py-2 text-xs font-medium uppercase tracking-widest transition-colors ${
              activeCategory === cat.value
                ? "bg-primary-700 text-white"
                : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, index) => {
          const colors = getProjectColors(project.category);
          return (
            <AnimateIn key={project.id} variant="fade-up" delay={index * 120}>
              <Link
                href={getProjectPortfolioUrl(project.slug)}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
              <div className={`relative aspect-[4/3] overflow-hidden rounded-lg bg-gradient-to-br ${colors.from} ${colors.to} shadow-lg transition-transform group-hover:scale-105`}>
                <div className="absolute inset-0 bg-black/0 transition-all group-hover:bg-black/20" />
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl">{colors.icon}</div>
                    <p className="mt-4 text-lg font-semibold text-white">{project.title}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-xs font-medium uppercase tracking-widest text-primary-600 dark:text-primary-400">
                  {project.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-neutral-900 group-hover:text-primary-700 dark:text-white dark:group-hover:text-primary-400">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                  {project.location} &middot; {project.projectYear}
                </p>
              </div>
            </Link>
            </AnimateIn>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-neutral-500 dark:text-neutral-400">
          {t("projects.noResults")}
        </p>
      )}
    </>
  );
}
