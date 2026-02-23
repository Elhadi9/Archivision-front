"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Service } from "@/types";
import AnimateIn from "@/components/animations/AnimateIn";
import { translateService } from "@/lib/translateData";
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
  building: <Building2 className="h-8 w-8" />,
  palette: <Palette className="h-8 w-8" />,
  map: <Map className="h-8 w-8" />,
  compass: <Compass className="h-8 w-8" />,
  "clipboard-check": <ClipboardCheck className="h-8 w-8" />,
  leaf: <Leaf className="h-8 w-8" />,
};

interface ServicesSectionProps {
  services: Service[];
}

export default function ServicesSection({ services }: ServicesSectionProps) {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-neutral-50 dark:bg-neutral-900">
      <div className="container-wide">
        <AnimateIn variant="fade-up">
          <div className="text-center">
            <p className="section-label text-sm font-medium uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
              {t("services.whatWeDo")}
            </p>
            <h2 className="heading-lg mt-2 text-neutral-900 dark:text-white">{t("services.title")}</h2>
            <p className="text-body mx-auto mt-4 max-w-2xl">
              {t("services.subtitle")}
            </p>
          </div>
        </AnimateIn>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const ts = translateService(service, t);
            const colors = [
              { bg: "bg-primary-600", icon: "text-white" },
              { bg: "bg-primary-700", icon: "text-white" },
              { bg: "bg-neutral-700", icon: "text-white" },
              { bg: "bg-primary-500", icon: "text-white" },
              { bg: "bg-primary-800", icon: "text-white" },
              { bg: "bg-neutral-800", icon: "text-white" },
            ];
            const colorScheme = colors[index % colors.length];
            
            return (
              <AnimateIn key={service.id} variant="fade-up" delay={index * 120}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group block"
                >
                  <div className={`${colorScheme.bg} rounded-lg p-8 text-white shadow-lg transition-all group-hover:shadow-xl group-hover:scale-105`}>
                    <div className="text-4xl">
                      {iconMap[service.icon] || <Layers className="h-8 w-8" />}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-semibold">
                      {ts.title}
                    </h3>
                  </div>
                  <div className="mt-4 border border-neutral-200 rounded-lg p-6 bg-white transition-all group-hover:border-primary-300 dark:border-neutral-700 dark:bg-neutral-800 dark:group-hover:border-primary-600">
                    <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {ts.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-700 opacity-100 group-hover:gap-2 dark:text-primary-400">
                      {t("common.learnMore")} <ArrowRight className="h-3 w-3 transition-transform" />
                    </span>
                  </div>
                </Link>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
