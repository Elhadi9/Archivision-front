"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Facebook, Instagram, MessageSquare, Wallet } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-neutral-950 text-neutral-300">
      <div className="container-wide section-padding">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
              {/* <div className="relative h-16 w-16 text-primary-500">
                <Image
                  src="/images/logo.svg"
                  alt="Archivision Logo"
                  width={44}
                  height={44}
                  className="object-contain"
                />
              </div> */}
              <h3 className="font-display text-3xl font-bold text-white">
                Archivision
              </h3>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">
              {t("footer.tagline")}
            </p>

            {/* Social Media Links */}
            <div className="mt-6 flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61554559236346&locale=ar_AR"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-neutral-300 transition-all hover:bg-primary-600 hover:text-white"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/archivision_1?igsh=MjJwZG1memtjNWpm&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-neutral-300 transition-all hover:bg-primary-600 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/201032690657"
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-neutral-300 transition-all hover:bg-primary-600 hover:text-white"
              >
                <MessageSquare className="h-5 w-5" />
              </a>
              <a
                href="https://ipn.eg/S/ahmedzaki136/instapay/6ti0SR"
                target="_blank"
                rel="noopener noreferrer"
                title="InstaPay"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 text-neutral-300 transition-all hover:bg-primary-600 hover:text-white"
              >
                <Wallet className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white">
              {t("footer.quickLinks")}
            </h4>
            <ul className="mt-4 space-y-2">
              {[
                { href: "/projects", label: t("nav.projects") },
                { href: "/services", label: t("nav.services") },
                { href: "/academic", label: t("nav.academic") },
                { href: "/about", label: t("nav.about") },
                { href: "/contact", label: t("nav.contact") },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white">
              {t("footer.services")}
            </h4>
            <ul className="mt-4 space-y-2">
              {[
                t("serviceData.architectural-design.title"),
                t("serviceData.urban-planning.title"),
                t("serviceData.interior-design.title"),
                t("serviceData.architectural-consultancy.title"),
                t("serviceData.project-management.title"),
                t("serviceData.sustainable-design.title"),
              ].map((item) => (
                <li key={item}>
                  <span className="text-sm text-neutral-400">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white">
              {t("footer.contact")}
            </h4>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-500" />
                <span className="text-sm text-neutral-400">
                  1 Mostafa Khalil Pasha St, Faqous, Sharqia
                  <br />
                  Egypt, 44611
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-primary-500" />
                <span className="text-sm text-neutral-400">
                  (+20) 1032690657
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-primary-500" />
                <span className="text-sm text-neutral-400">
                  archivision89@gmail.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-neutral-800 pt-8">
          <p className="text-center text-sm text-neutral-500">
            &copy; {new Date().getFullYear()} Archivision. {t("footer.copyright")}.
          </p>
        </div>
      </div>
    </footer>
  );
}
