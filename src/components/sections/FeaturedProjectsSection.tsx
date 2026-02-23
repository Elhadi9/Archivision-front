"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Project } from "@/types";
import AnimateIn from "@/components/animations/AnimateIn";
import { getProjectPortfolioUrl, translateProject, translateCategory } from "@/lib/translateData";

interface FeaturedProjectsSectionProps {
  projects: Project[];
}

export default function FeaturedProjectsSection({
  projects,
}: FeaturedProjectsSectionProps) {
  const { t } = useLanguage();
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

  return (
    <section className="section-padding bg-white dark:bg-neutral-950">
      <div className="container-wide">
        <AnimateIn variant="fade-up">
          <div className="flex items-end justify-between">
            <div>
              <p className="section-label text-sm font-medium uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
                {t("featuredProjects.portfolio")}
              </p>
              <h2 className="heading-lg mt-2 text-neutral-900 dark:text-white">
                {t("featuredProjects.title")}
              </h2>
            </div>
            <Link
              href="/projects"
              className="hidden items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary-700 transition-colors hover:text-primary-800 dark:text-primary-400 dark:hover:text-primary-300 md:flex"
            >
              {t("featuredProjects.viewAll")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </AnimateIn>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const tp = translateProject(project, t);
            const colors = getProjectColors(project.category);
            return (
              <AnimateIn key={project.id} variant="fade-up" delay={index * 150}>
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
                        <p className="mt-4 text-lg font-semibold text-white">{tp.title}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-medium uppercase tracking-widest text-primary-600 dark:text-primary-400">
                      {translateCategory(project.category, t)}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-neutral-900 group-hover:text-primary-700 dark:text-white dark:group-hover:text-primary-400">
                      {tp.title}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
                      {tp.location} &middot; {project.projectYear}
                    </p>
                  </div>
                </Link>
              </AnimateIn>
            );
          })}
        </div>

        <AnimateIn variant="fade-up" className="mt-8 md:hidden">
          <Link
            href="/projects"
            className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-primary-700 dark:text-primary-400"
          >
            {t("featuredProjects.viewAll")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </AnimateIn>
      </div>
    </section>
  );
}
