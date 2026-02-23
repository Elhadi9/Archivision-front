"use client";

import { useState, useRef } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import emailjs from "@emailjs/browser";
import { ContactFormData } from "@/types";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageSquare, Wallet } from "lucide-react";
import AnimateIn from "@/components/animations/AnimateIn";

export default function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current!,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );
      setSubmitted(true);
      setFormData({ fullName: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setError(t("contact.contactForm.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding bg-neutral-50 dark:bg-neutral-900">
        <div className="container-wide">
          <AnimateIn variant="fade-up">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
              {t("contact.getInTouch")}
            </p>
            <h1 className="heading-xl mt-2 text-neutral-900 dark:text-white">{t("contact.title")}</h1>
            <p className="text-body mt-4 max-w-2xl">
              {t("contact.subtitle")}
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="section-padding bg-white dark:bg-neutral-950">
        <div className="container-wide">
          <div className="grid gap-16 lg:grid-cols-3">
            {/* Form */}
            <AnimateIn variant="fade-right" className="lg:col-span-2">
              {submitted ? (
                <div className="border border-primary-200 bg-primary-50 p-8 text-center">
                  <h2 className="heading-md text-primary-800">
                    {t("contact.contactForm.thankYou")}
                  </h2>
                  <p className="text-body mt-4">
                    {t("contact.contactForm.successMessage")}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-primary mt-6"
                  >
                    {t("contact.contactForm.sendAnother")}
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                      >
                        {t("contact.contactForm.fullName")} *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full border border-neutral-300 px-4 py-3 text-sm text-neutral-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white dark:placeholder-neutral-500"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                      >
                        {t("contact.contactForm.email")} *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full border border-neutral-300 px-4 py-3 text-sm text-neutral-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white dark:placeholder-neutral-500"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                      >
                        {t("contact.contactForm.phone")}
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full border border-neutral-300 px-4 py-3 text-sm text-neutral-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white dark:placeholder-neutral-500"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="subject"
                        className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                      >
                        {t("contact.contactForm.subject")}
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white"
                      >
                        <option value="">{t("contact.contactForm.selectSubject")}</option>
                        <option value="New Project">{t("contact.contactForm.newProject")}</option>
                        <option value="Consultation">{t("contact.contactForm.consultation")}</option>
                        <option value="Collaboration">{t("contact.contactForm.collaboration")}</option>
                        <option value="General Inquiry">{t("contact.contactForm.generalInquiry")}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                    >
                      {t("contact.contactForm.message")} *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full border border-neutral-300 px-4 py-3 text-sm text-neutral-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white dark:placeholder-neutral-500"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-red-600">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary disabled:opacity-50"
                  >
                    {isSubmitting ? t("contact.contactForm.sending") : t("contact.contactForm.send")}
                  </button>
                </form>
              )}
            </AnimateIn>

            {/* Contact Info Sidebar */}
            <AnimateIn variant="fade-left" delay={200} className="lg:col-span-1">
              <div className="space-y-8 border border-neutral-200 p-8 dark:border-neutral-700 dark:bg-neutral-900">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-neutral-900 dark:text-white">
                  {t("contact.contactInfo.information")}
                </h3>

                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary-600" />
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-white">{t("contact.contactInfo.address")}</p>
                    <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                      1 Mostafa Khalil Pasha St, Faqous, Sharqia
                      <br />
                      Egypt, 44611
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary-600" />
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-white">{t("contact.contactInfo.phone")}</p>
                    <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                      (+20) 1032690657
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary-600" />
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-white">{t("contact.contactInfo.email")}</p>
                    <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                      archivision89@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary-600" />
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-white">{t("contact.contactInfo.officeHours")}</p>
                    <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                      {t("contact.contactInfo.hours")}
                      <br />
                      {t("contact.contactInfo.time")}
                    </p>
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-neutral-50 dark:bg-neutral-900">
        <div className="container-wide">
          <AnimateIn variant="fade-up">
            <h2 className="heading-md text-neutral-900 dark:text-white">{t("contact.map.visitUs")}</h2>
          </AnimateIn>

          <AnimateIn variant="fade-up" delay={200}>
            <div className="overflow-hidden rounded-lg shadow-lg">
              <div className="relative aspect-[2/1] bg-neutral-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3390.6857618087046!2d31.291429!3d30.299728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145869cae2c3a701%3A0x63c78a17e3e26e89!2s1%20Mostafa%20Khalil%20Pasha%20St%2C%20Faqous%2C%20Sharqia!5e0!3m2!1sen!2seg!4v1629720000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, position: "absolute", top: 0, left: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </AnimateIn>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-800">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
                {t("contact.contactInfo.address")}
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-300">
                1 Mostafa Khalil Pasha St<br />
                Faqous, Sharqia<br />
                Egypt, 44611
              </p>
            </div>

            <div className="rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-800">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
                {t("contact.contactInfo.phone")}
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-300">
                (+20) 1032690657<br />
                <a href="tel:+201032690657" className="text-primary-600 hover:text-primary-700">
                  {t("contact.contactInfo.callUs")}
                </a>
              </p>
            </div>

            <div className="rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-800">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-2">
                {t("contact.contactInfo.email")}
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-300">
                archivision89@gmail.com<br />
                <a href="mailto:archivision89@gmail.com" className="text-primary-600 hover:text-primary-700">
                  {t("contact.contactInfo.sendEmail")}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-12 bg-white dark:bg-neutral-950">
        <div className="container-wide">
          <AnimateIn variant="fade-up">
            <div className="text-center">
              <h2 className="heading-md text-neutral-900 dark:text-white">{t("contact.social.connect")}</h2>
              <p className="text-body mt-2 max-w-xl mx-auto">
                {t("contact.social.follow")}
              </p>
            </div>
          </AnimateIn>

          <AnimateIn variant="fade-up" delay={200}>
            <div className="mt-8 flex justify-center gap-6">
            <a
              href="https://www.facebook.com/profile.php?id=61554559236346&locale=ar_AR"
              target="_blank"
              rel="noopener noreferrer"
              title={t("contact.social.facebook")}
              className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition-all hover:bg-primary-600 hover:text-white hover:scale-110 dark:bg-neutral-800 dark:text-neutral-300"
            >
              <Facebook className="h-6 w-6" />
            </a>
            <a
              href="https://www.instagram.com/archivision_1?igsh=MjJwZG1memtjNWpm&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              title={t("contact.social.instagram")}
              className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition-all hover:bg-primary-600 hover:text-white hover:scale-110 dark:bg-neutral-800 dark:text-neutral-300"
            >
              <Instagram className="h-6 w-6" />
            </a>
            <a
              href="https://wa.me/201032690657"
              target="_blank"
              rel="noopener noreferrer"
              title={t("contact.social.whatsapp")}
              className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition-all hover:bg-primary-600 hover:text-white hover:scale-110 dark:bg-neutral-800 dark:text-neutral-300"
            >
              <MessageSquare className="h-6 w-6" />
            </a>
            <a
              href="https://ipn.eg/S/ahmedzaki136/instapay/6ti0SR"
              target="_blank"
              rel="noopener noreferrer"
              title="InstaPay"
              className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition-all hover:bg-primary-600 hover:text-white hover:scale-110 dark:bg-neutral-800 dark:text-neutral-300"
            >
              <Wallet className="h-6 w-6" />
            </a>
          </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
