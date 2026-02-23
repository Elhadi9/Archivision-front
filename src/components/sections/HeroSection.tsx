"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import AnimateIn from "@/components/animations/AnimateIn";

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-screen items-center bg-neutral-950">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/70 to-neutral-950/50" />

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="container-wide relative z-10 px-6 py-32 md:px-12">
        <div className="max-w-3xl">
          {/* Logo */}
          <AnimateIn variant="fade" duration={800}>
            <div className="mb-12 flex items-end gap-6">
              <div className="relative h-24 w-24 text-primary-400">
                <Image
                  src="/images/logo.svg"
                  alt="Archivision Logo"
                  width={96}
                  height={96}
                  className="object-contain"
                />
              </div>
              <div>
                <h2 className="font-display text-5xl font-bold text-white md:text-6xl">
                  Archivision
                </h2>
                <div className="mt-2 h-1 w-32 bg-gradient-to-r from-primary-400 to-transparent" />
              </div>
            </div>
          </AnimateIn>

          <AnimateIn variant="fade-up" delay={200}>
            <p className="section-label text-sm font-medium uppercase tracking-[0.3em] text-primary-400">
              {t("hero.tagline")}
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up" delay={400}>
            <h1 className="mt-6 font-display text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
              {t("hero.title")}
              <br />
              <span className="text-primary-400">{t("hero.titleHighlight")}</span>
            </h1>
          </AnimateIn>

          <AnimateIn variant="fade-up" delay={600}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-300">
              {t("hero.description")}
            </p>
          </AnimateIn>

          <AnimateIn variant="fade-up" delay={800}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/projects" className="btn-primary">
                {t("hero.viewWork")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-neutral-900">
                {t("hero.getInTouch")}
              </Link>
            </div>
          </AnimateIn>
        </div>
      </div>

      {/* Scroll indicator */}
      <AnimateIn variant="fade" delay={1200} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-widest text-neutral-500">
            {t("hero.scroll")}
          </span>
          <div className="h-12 w-px animate-pulse bg-gradient-to-b from-neutral-500 to-transparent" />
        </div>
      </AnimateIn>
    </section>
  );
}
