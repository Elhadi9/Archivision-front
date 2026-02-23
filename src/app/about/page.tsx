"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { teamApi } from "@/lib/api";
import { TeamMember } from "@/types";
import { Mail, Phone } from "lucide-react";
import AnimateIn from "@/components/animations/AnimateIn";

const fallbackTeam: TeamMember[] = [
  { id: 1, firstName: "Ahmed", lastName: "Zaki", fullName: "Engineer Ahmed Zaki", position: "Principal Architect & Founder", bio: "Engineer Ahmed Zaki is the visionary founder of Archivision, bringing decades of expertise in architectural design and urban planning. His passion for excellence and innovative design philosophy drives every project at Archivision.", email: "zaki@archivision.com", phone: "+20 1032690657", photoUrl: "", linkedinUrl: "", active: true, displayOrder: 1, createdAt: "", updatedAt: "" },
];

export default function AboutPage() {
  const { t } = useLanguage();
  const [team, setTeam] = useState<TeamMember[]>(fallbackTeam);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const data = await teamApi.getAll();
        setTeam(data);
      } catch {
        // Backend not running — use fallback data
      }
    };
    fetchTeam();
  }, []);

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding bg-neutral-50 dark:bg-neutral-900">
        <div className="container-wide">
          <AnimateIn variant="fade-up">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
              {t("about.whoWeAre")}
            </p>
            <h1 className="heading-xl mt-2 text-neutral-900 dark:text-white">{t("about.title")}</h1>
            <p className="text-body mt-4 max-w-3xl">
              {t("about.headerDescription")}
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white dark:bg-neutral-950">
        <div className="container-wide">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <AnimateIn variant="fade-right">
                <h2 className="heading-lg text-neutral-900 dark:text-white">{t("about.companyStory")}</h2>
              </AnimateIn>
              <AnimateIn variant="fade-right" delay={150}>
                <p className="text-body mt-6">
                  {t("about.storyP1")}
                </p>
              </AnimateIn>
              <AnimateIn variant="fade-right" delay={300}>
                <p className="text-body mt-4">
                  {t("about.storyP2")}
                </p>
              </AnimateIn>
              <AnimateIn variant="fade-right" delay={450}>
                <p className="text-body mt-4">
                  {t("about.storyP3")}
                </p>
              </AnimateIn>
            </div>

            <AnimateIn variant="fade-left" delay={200}>
              <div className="space-y-4">
                <div className="aspect-[4/3] bg-neutral-200 dark:bg-neutral-800">
                  <div className="flex h-full items-center justify-center text-neutral-400">
                    <span className="text-sm">{t("about.studioPhoto")}</span>
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 gap-8 border-t border-neutral-200 pt-12 md:grid-cols-4 dark:border-neutral-700">
            {[
              { number: "100+", label: t("aboutPreview.stats.projects") },
              { number: "5+", label: t("aboutPreview.stats.years") },
              { number: "10+", label: t("aboutPreview.stats.awards") },
            ].map((stat, index) => (
              <AnimateIn key={stat.label} variant="fade-up" delay={index * 150}>
                <div className="text-center">
                  <p className="font-display text-4xl font-bold text-primary-700">
                    {stat.number}
                  </p>
                  <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">{stat.label}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-padding bg-neutral-50 dark:bg-neutral-900">
        <div className="container-wide">
          <AnimateIn variant="fade-up">
            <div className="text-center">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
                {t("about.leadership")}
              </p>
              <h2 className="heading-lg mt-2 text-neutral-900 dark:text-white">{t("about.meetFounder")}</h2>
            </div>
          </AnimateIn>

          <AnimateIn variant="zoom-in" delay={200}>
            <div className="mt-16 mx-auto max-w-md">
            {team.length > 0 && (
              <div className="group text-center">
                <div className="aspect-[3/4] bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg overflow-hidden mb-6 shadow-lg">
                  <div className="flex h-full items-center justify-center text-white">
                    <div>
                      <div className="text-6xl mb-4">👨‍💼</div>
                      <p className="text-lg font-semibold">
                        {team[0].fullName || `${team[0].firstName} ${team[0].lastName}`}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-semibold text-neutral-900 dark:text-white">
                    {team[0].fullName || `${team[0].firstName} ${team[0].lastName}`}
                  </h3>
                  <p className="text-lg text-primary-600 dark:text-primary-400 font-medium mt-1">{team[0].position}</p>
                  <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-md">
                    {team[0].bio}
                  </p>
                  <div className="mt-6 flex flex-col gap-3 items-center">
                    {team[0].email && (
                      <a
                        href={`mailto:${team[0].email}`}
                        className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
                      >
                        <Mail className="h-4 w-4" />
                        {team[0].email}
                      </a>
                    )}
                    {team[0].phone && (
                      <a
                        href={`tel:${team[0].phone}`}
                        className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
                      >
                        <Phone className="h-4 w-4" />
                        {team[0].phone}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
          </AnimateIn>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white dark:bg-neutral-950">
        <div className="container-wide">
          <AnimateIn variant="fade-up">
            <h2 className="heading-lg text-center text-neutral-900 dark:text-white">
              {t("about.values")}
            </h2>
          </AnimateIn>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                title: t("about.designExcellence"),
                description: t("about.designExcellenceDesc"),
              },
              {
                title: t("about.sustainability"),
                description: t("about.sustainabilityDesc"),
              },
              {
                title: t("about.collaboration"),
                description: t("about.collaborationDesc"),
              },
            ].map((value, index) => (
              <AnimateIn key={value.title} variant="fade-up" delay={index * 150}>
                <div className="border border-neutral-200 p-8 dark:border-neutral-700 dark:bg-neutral-900">
                  <h3 className="font-display text-xl font-semibold text-neutral-900 dark:text-white">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                    {value.description}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
