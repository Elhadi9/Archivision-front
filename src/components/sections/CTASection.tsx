"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import AnimateIn from "@/components/animations/AnimateIn";

export default function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-primary-800 py-24">
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container-wide relative z-10 px-6 text-center md:px-12">
        <AnimateIn variant="fade-up">
          <h2 className="font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            {t("cta.title")}
          </h2>
        </AnimateIn>
        <AnimateIn variant="fade-up" delay={200}>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-100">
            {t("cta.description")}
          </p>
        </AnimateIn>
        <AnimateIn variant="fade-up" delay={400}>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white px-8 py-3 text-sm font-medium uppercase tracking-widest text-primary-800 transition-colors hover:bg-neutral-100"
            >
              {t("cta.startProject")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="https://heyzine.com/flip-book/709d507afd.html"
              target="_blank"
              className="inline-flex items-center justify-center border-2 border-white px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-primary-800"
            >
              {t("cta.explorePortfolio")}
            </Link>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
