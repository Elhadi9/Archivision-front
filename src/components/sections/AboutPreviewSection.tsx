"use client";

import Link from "next/link";
import { ArrowRight, Compass, Ruler, Lightbulb } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import AnimateIn from "@/components/animations/AnimateIn";

export default function AboutPreviewSection() {
  const { t } = useLanguage();

  const stats = [
    { number: "100+", label: t("aboutPreview.stats.projects") },
    { number: "5+", label: t("aboutPreview.stats.years") },
    { number: "10+", label: t("aboutPreview.stats.awards") },
  ];

  const pillars = [
    {
      icon: <Compass className="h-6 w-6" />,
      title: t("aboutPreview.pillars.vision"),
      desc: t("aboutPreview.pillars.visionDesc"),
    },
    {
      icon: <Ruler className="h-6 w-6" />,
      title: t("aboutPreview.pillars.precision"),
      desc: t("aboutPreview.pillars.precisionDesc"),
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: t("aboutPreview.pillars.innovation"),
      desc: t("aboutPreview.pillars.innovationDesc"),
    },
  ];

  return (
    <section className="relative overflow-hidden bg-neutral-50 dark:bg-neutral-900">
      {/* Decorative background elements */}
      <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary-100/40 blur-3xl dark:bg-primary-900/20" />
      <div className="absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-primary-50/60 blur-3xl dark:bg-primary-900/10" />

      <div className="relative section-padding">
        <div className="container-wide">
          {/* Top: Label + Heading centered */}
          <div className="text-center">
            <AnimateIn variant="fade-up">
              <p className="section-label text-sm font-medium uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
                {t("aboutPreview.label")}
              </p>
            </AnimateIn>
            <AnimateIn variant="fade-up" delay={100}>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-bold tracking-tight text-neutral-900 dark:text-white md:text-4xl lg:text-5xl">
                {t("aboutPreview.heading")}{" "}
                <span className="text-primary-700 dark:text-primary-400">{t("aboutPreview.headingHighlight")}</span>
              </h2>
            </AnimateIn>
            <AnimateIn variant="fade-up" delay={200}>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 md:text-lg">
                {t("aboutPreview.description")}
              </p>
            </AnimateIn>
          </div>

          {/* Main content: 2-col layout */}
          <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Left: Visual composition */}
            <AnimateIn variant="fade-right" delay={150}>
              <div className="relative">
                {/* Main large card */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-primary-700 via-primary-800 to-neutral-900 shadow-2xl">
                  <div className="absolute inset-0 opacity-20">
                    <div
                      className="h-full w-full"
                      style={{
                        backgroundImage: `radial-gradient(circle at 30% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(255,255,255,0.1) 0%, transparent 40%)`,
                      }}
                    />
                  </div>
                  <div className="relative flex h-full flex-col items-center justify-center p-8 text-center">
                    <div className="text-6xl font-bold text-white/20 md:text-8xl">A</div>
                    <p className="mt-2 text-lg font-semibold text-white">{t("aboutPreview.studioName")}</p>
                    <p className="mt-1 text-sm text-primary-200">{t("aboutPreview.studioTagline")}</p>
                  </div>
                </div>

                {/* Floating stat card */}
                <div className="absolute -bottom-6 -right-4 rounded-xl border border-neutral-200/80 bg-white p-5 shadow-xl dark:border-neutral-700 dark:bg-neutral-800 md:-right-8">
                  <p className="font-display text-3xl font-bold text-primary-700 dark:text-primary-400">5+</p>
                  <p className="mt-0.5 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {t("aboutPreview.yearsLabel")}
                  </p>
                </div>

                {/* Decorative accent line */}
                <div className="absolute -left-3 top-8 h-24 w-1 rounded-full bg-primary-600 dark:bg-primary-500" />
              </div>
            </AnimateIn>

            {/* Right: Text + pillars */}
            <div>
              <AnimateIn variant="fade-left" delay={250}>
                <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300 md:text-lg">
                  {t("aboutPreview.bodyText")}
                </p>
              </AnimateIn>

              {/* Pillars */}
              <div className="mt-8 space-y-4">
                {pillars.map((pillar, i) => (
                  <AnimateIn key={pillar.title} variant="fade-left" delay={350 + i * 120}>
                    <div className="group flex items-start gap-4 rounded-xl border border-transparent p-4 transition-all hover:border-primary-100 hover:bg-white hover:shadow-md dark:hover:border-primary-900/50 dark:hover:bg-neutral-800/60">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-700 transition-colors group-hover:bg-primary-700 group-hover:text-white dark:bg-primary-900/40 dark:text-primary-400 dark:group-hover:bg-primary-600 dark:group-hover:text-white">
                        {pillar.icon}
                      </div>
                      <div>
                        <h4 className="font-display text-sm font-bold uppercase tracking-wide text-neutral-900 dark:text-white">
                          {pillar.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  </AnimateIn>
                ))}
              </div>

              {/* CTA */}
              <AnimateIn variant="fade-up" delay={700}>
                <Link
                  href="/about"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary-700 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-primary-700/25 transition-all hover:bg-primary-800 hover:shadow-xl hover:shadow-primary-700/30"
                >
                  {t("aboutPreview.discoverStory")}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </AnimateIn>
            </div>
          </div>

          {/* Bottom: Stats bar */}
          <AnimateIn variant="fade-up" delay={500}>
            <div className="mx-auto mt-20 max-w-3xl">
              <div className="grid grid-cols-3 divide-x divide-neutral-200 rounded-2xl border border-neutral-200 bg-white py-8 shadow-sm dark:divide-neutral-700 dark:border-neutral-700 dark:bg-neutral-800">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col items-center px-4">
                    <p className="font-display text-3xl font-bold text-primary-700 dark:text-primary-400 md:text-4xl">
                      {stat.number}
                    </p>
                    <p className="mt-1 text-center text-xs font-medium text-neutral-500 dark:text-neutral-400 md:text-sm">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
