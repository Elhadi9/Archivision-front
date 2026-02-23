"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { CreditCard, GraduationCap, LogOut, Shield, Wallet } from "lucide-react";
import AnimateIn from "@/components/animations/AnimateIn";
import { useLanguage } from "@/contexts/LanguageContext";

type AcademyUser = {
  fullName: string;
  email: string;
  password: string;
};

type Course = {
  id: string;
  title: string;
  description: string;
  durationWeeks: number;
  level: string;
  priceEGP: number;
};

type PaymentRequest = {
  id: string;
  courseId: string;
  courseTitle: string;
  userEmail: string;
  userName: string;
  transactionRef: string;
  screenshotUrl?: string;
  submittedAt: string;
  status: "pending" | "approved";
};

type Enrollment = {
  userEmail: string;
  courseId: string;
  approvedAt: string;
};

const USERS_KEY = "academy_users";
const CURRENT_USER_KEY = "academy_current_user";
const PAYMENT_REQUESTS_KEY = "academy_payment_requests";
const ENROLLMENTS_KEY = "academy_enrollments";

const instapayUrl = process.env.NEXT_PUBLIC_ACADEMY_INSTAPAY_URL || "https://ipn.eg/S/ahmedzaki136/instapay/6ti0SR";
const visaUrl = process.env.NEXT_PUBLIC_ACADEMY_VISA_URL || "";
const whatsappBaseUrl = "https://wa.me/201032690657";
const ownerEmail = (process.env.NEXT_PUBLIC_ACADEMY_OWNER_EMAIL || "").toLowerCase();

export default function AcademicPage() {
  const { t } = useLanguage();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [users, setUsers] = useState<AcademyUser[]>([]);
  const [currentUser, setCurrentUser] = useState<AcademyUser | null>(null);
  const [paymentRequests, setPaymentRequests] = useState<PaymentRequest[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeCourseContentId, setActiveCourseContentId] = useState<string | null>(null);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [transactionRef, setTransactionRef] = useState("");
  const [screenshotUrl, setScreenshotUrl] = useState("");

  useEffect(() => {
    const storedUsers = localStorage.getItem(USERS_KEY);
    const storedCurrentUser = localStorage.getItem(CURRENT_USER_KEY);
    const storedPaymentRequests = localStorage.getItem(PAYMENT_REQUESTS_KEY);
    const storedEnrollments = localStorage.getItem(ENROLLMENTS_KEY);

    if (storedUsers) setUsers(JSON.parse(storedUsers));
    if (storedCurrentUser) setCurrentUser(JSON.parse(storedCurrentUser));
    if (storedPaymentRequests) setPaymentRequests(JSON.parse(storedPaymentRequests));
    if (storedEnrollments) setEnrollments(JSON.parse(storedEnrollments));
  }, []);

  const courses = useMemo<Course[]>(
    () => [
      {
        id: "c1",
        title: t("academy.courses.c1Title"),
        description: t("academy.courses.c1Desc"),
        durationWeeks: 6,
        level: t("academy.beginner"),
        priceEGP: 2500,
      },
      {
        id: "c2",
        title: t("academy.courses.c2Title"),
        description: t("academy.courses.c2Desc"),
        durationWeeks: 5,
        level: t("academy.beginner"),
        priceEGP: 2200,
      },
      {
        id: "c3",
        title: t("academy.courses.c3Title"),
        description: t("academy.courses.c3Desc"),
        durationWeeks: 4,
        level: t("academy.beginner"),
        priceEGP: 2000,
      },
    ],
    [t]
  );

  const saveUsers = (updatedUsers: AcademyUser[]) => {
    setUsers(updatedUsers);
    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
  };

  const submitAuth = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!email || !password || (mode === "register" && !fullName)) {
      setError(t("academy.requiredFields"));
      return;
    }

    if (mode === "register") {
      const exists = users.some((user) => user.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        setError(t("academy.accountExists"));
        return;
      }

      const newUser: AcademyUser = { fullName, email, password };
      const updatedUsers = [...users, newUser];
      saveUsers(updatedUsers);
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
      setCurrentUser(newUser);
      setFullName("");
      setEmail("");
      setPassword("");
      return;
    }

    const matched = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password
    );

    if (!matched) {
      setError(t("academy.invalidCredentials"));
      return;
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(matched));
    setCurrentUser(matched);
    setEmail("");
    setPassword("");
  };

  const logout = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    setCurrentUser(null);
    setSelectedCourse(null);
    setActiveCourseContentId(null);
    setError("");
    setNotice("");
  };

  const onVisaClick = () => {
    setError("");
    setNotice("");

    if (!visaUrl) {
      setError(t("academy.visaNotConfigured"));
      return;
    }
    window.open(visaUrl, "_blank", "noopener,noreferrer");
  };

  const submitPaymentProof = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!currentUser || !selectedCourse || !transactionRef.trim()) {
      setError(t("academy.requiredFields"));
      return;
    }

    const alreadyPending = paymentRequests.some(
      (request) =>
        request.userEmail.toLowerCase() === currentUser.email.toLowerCase() &&
        request.courseId === selectedCourse.id &&
        request.status === "pending"
    );

    if (alreadyPending) {
      setNotice(t("academy.submittedForReview"));
      return;
    }

    const newRequest: PaymentRequest = {
      id: `${Date.now()}`,
      courseId: selectedCourse.id,
      courseTitle: selectedCourse.title,
      userEmail: currentUser.email,
      userName: currentUser.fullName,
      transactionRef: transactionRef.trim(),
      screenshotUrl: screenshotUrl.trim() || undefined,
      submittedAt: new Date().toISOString(),
      status: "pending",
    };

    const updated = [...paymentRequests, newRequest];
    setPaymentRequests(updated);
    localStorage.setItem(PAYMENT_REQUESTS_KEY, JSON.stringify(updated));

    setTransactionRef("");
    setScreenshotUrl("");
    setNotice(t("academy.submittedForReview"));
  };

  const whatsappMessage = useMemo(() => {
    if (!currentUser || !selectedCourse) return "";
    return `Payment Screenshot | Name: ${currentUser.fullName} | Email: ${currentUser.email} | Course: ${selectedCourse.title}`;
  }, [currentUser, selectedCourse]);

  const whatsappLink = whatsappMessage
    ? `${whatsappBaseUrl}?text=${encodeURIComponent(whatsappMessage)}`
    : whatsappBaseUrl;

  const hasAccess = (courseId: string) => {
    if (!currentUser) return false;
    return enrollments.some(
      (enrollment) =>
        enrollment.userEmail.toLowerCase() === currentUser.email.toLowerCase() &&
        enrollment.courseId === courseId
    );
  };

  const hasPendingRequest = (courseId: string) => {
    if (!currentUser) return false;
    return paymentRequests.some(
      (request) =>
        request.userEmail.toLowerCase() === currentUser.email.toLowerCase() &&
        request.courseId === courseId &&
        request.status === "pending"
    );
  };

  const isOwner = !!currentUser && currentUser.email.toLowerCase() === ownerEmail;

  return (
    <div className="pt-20">
      <section className="section-padding bg-neutral-50 dark:bg-neutral-900">
        <div className="container-wide">
          <AnimateIn variant="fade-up">
            <p className="section-label text-sm font-medium uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
              {t("academy.label")}
            </p>
            <h1 className="heading-xl mt-2 text-neutral-900 dark:text-white">{t("academy.title")}</h1>
            <p className="text-body mt-4 max-w-3xl">{t("academy.subtitle")}</p>
            {isOwner && (
              <Link
                href="/academic/admin"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary-700 hover:text-primary-800 dark:text-primary-400"
              >
                <Shield className="h-4 w-4" />
                {t("academy.adminTitle")}
              </Link>
            )}
          </AnimateIn>
        </div>
      </section>

      {!currentUser ? (
        <section className="section-padding bg-white dark:bg-neutral-950">
          <div className="container-wide max-w-2xl">
            <AnimateIn variant="fade-up">
              <div className="rounded-xl border border-neutral-200 bg-white p-8 shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
                <h2 className="heading-md text-neutral-900 dark:text-white">{t("academy.authTitle")}</h2>
                <p className="mt-2 text-body">{t("academy.authSubtitle")}</p>

                <div className="mt-6 inline-flex rounded-md border border-neutral-300 p-1 dark:border-neutral-700">
                  <button
                    type="button"
                    onClick={() => {
                      setMode("login");
                      setError("");
                      setNotice("");
                    }}
                    className={`px-4 py-2 text-sm font-medium ${
                      mode === "login" ? "bg-primary-700 text-white" : "text-neutral-700 dark:text-neutral-300"
                    }`}
                  >
                    {t("academy.login")}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("register");
                      setError("");
                      setNotice("");
                    }}
                    className={`px-4 py-2 text-sm font-medium ${
                      mode === "register" ? "bg-primary-700 text-white" : "text-neutral-700 dark:text-neutral-300"
                    }`}
                  >
                    {t("academy.register")}
                  </button>
                </div>

                <form onSubmit={submitAuth} className="mt-6 space-y-4">
                  {mode === "register" && (
                    <div>
                      <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                        {t("academy.fullName")}
                      </label>
                      <input
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full border border-neutral-300 px-4 py-3 text-sm text-neutral-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white"
                      />
                    </div>
                  )}

                  <div>
                    <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      {t("academy.email")}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-neutral-300 px-4 py-3 text-sm text-neutral-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      {t("academy.password")}
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full border border-neutral-300 px-4 py-3 text-sm text-neutral-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white"
                    />
                  </div>

                  {error && <p className="text-sm text-red-600">{error}</p>}
                  {notice && <p className="text-sm text-emerald-600">{notice}</p>}

                  <button type="submit" className="btn-primary w-full justify-center">
                    {mode === "login" ? t("academy.loginButton") : t("academy.registerButton")}
                  </button>
                </form>

                <button
                  type="button"
                  className="mt-4 text-sm text-primary-700 hover:text-primary-800 dark:text-primary-400"
                  onClick={() => {
                    setMode(mode === "login" ? "register" : "login");
                    setError("");
                    setNotice("");
                  }}
                >
                  {mode === "login" ? t("academy.noAccount") : t("academy.alreadyHaveAccount")}
                </button>
              </div>
            </AnimateIn>
          </div>
        </section>
      ) : (
        <section className="section-padding bg-white dark:bg-neutral-950">
          <div className="container-wide">
            <AnimateIn variant="fade-up">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {t("academy.welcome")}: <span className="font-semibold text-neutral-900 dark:text-white">{currentUser.fullName}</span>
                  </p>
                  <h2 className="heading-md mt-1 text-neutral-900 dark:text-white">{t("academy.browseCourses")}</h2>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-2 rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  <LogOut className="h-4 w-4" />
                  {t("academy.logout")}
                </button>
              </div>
            </AnimateIn>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course, index) => {
                const enrolled = hasAccess(course.id);
                const pending = hasPendingRequest(course.id);

                return (
                  <AnimateIn key={course.id} variant="fade-up" delay={index * 120}>
                    <div className="h-full rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                        <GraduationCap className="h-6 w-6" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-neutral-900 dark:text-white">{course.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">{course.description}</p>

                      <div className="mt-5 space-y-1 text-sm text-neutral-600 dark:text-neutral-300">
                        <p>
                          <span className="font-medium text-neutral-800 dark:text-neutral-100">{t("academy.duration")}:</span> {course.durationWeeks} {t("academy.weeks")}
                        </p>
                        <p>
                          <span className="font-medium text-neutral-800 dark:text-neutral-100">{t("academy.level")}:</span> {course.level}
                        </p>
                        <p>
                          <span className="font-medium text-neutral-800 dark:text-neutral-100">{t("academy.price")}:</span> EGP {course.priceEGP}
                        </p>
                      </div>

                      {enrolled ? (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveCourseContentId(course.id);
                            setError("");
                            setNotice("");
                          }}
                          className="btn-primary mt-6 w-full justify-center"
                        >
                          {t("academy.accessCourse")}
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCourse(course);
                              setActiveCourseContentId(null);
                              setError("");
                              setNotice("");
                            }}
                            className="btn-primary mt-6 w-full justify-center"
                          >
                            {t("academy.buyNow")}
                          </button>
                          {pending && (
                            <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">{t("academy.submittedForReview")}</p>
                          )}
                          {!pending && (
                            <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">{t("academy.contentLocked")}</p>
                          )}
                        </>
                      )}
                    </div>
                  </AnimateIn>
                );
              })}
            </div>

            {selectedCourse && (
              <AnimateIn variant="fade-up" className="mt-10 rounded-xl border border-primary-200 bg-primary-50 p-6 dark:border-primary-800 dark:bg-primary-950/30">
                <h3 className="font-display text-2xl font-semibold text-neutral-900 dark:text-white">
                  {t("academy.choosePayment")}: {selectedCourse.title}
                </h3>

                <div className="mt-5 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={onVisaClick}
                    className="inline-flex items-center gap-2 rounded-md bg-neutral-900 px-6 py-3 text-sm font-medium text-white hover:bg-neutral-800 dark:bg-neutral-200 dark:text-neutral-900 dark:hover:bg-white"
                  >
                    <CreditCard className="h-4 w-4" />
                    {t("academy.visa")}
                  </button>

                  <a
                    href={instapayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-primary-700 px-6 py-3 text-sm font-medium text-white hover:bg-primary-800"
                  >
                    <Wallet className="h-4 w-4" />
                    {t("academy.instapay")}
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCourse(null);
                      setError("");
                      setNotice("");
                      setTransactionRef("");
                      setScreenshotUrl("");
                    }}
                    className="inline-flex items-center rounded-md border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                  >
                    {t("academy.close")}
                  </button>
                </div>

                <form onSubmit={submitPaymentProof} className="mt-6 grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      {t("academy.transactionRef")}
                    </label>
                    <input
                      value={transactionRef}
                      onChange={(e) => setTransactionRef(e.target.value)}
                      className="w-full border border-neutral-300 px-4 py-3 text-sm text-neutral-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      {t("academy.screenshotUrl")}
                    </label>
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-medium text-white hover:bg-emerald-700"
                    >
                      {t("academy.sendWhatsapp")}
                    </a>
                  </div>

                  <div className="md:col-span-2">
                    <button type="submit" className="btn-primary">
                      {t("submit For Approval")}
                    </button>
                  </div>
                </form>

                <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-300">{t("academy.paymentNote")}</p>
                {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
                {notice && <p className="mt-2 text-sm text-emerald-600">{notice}</p>}
              </AnimateIn>
            )}

            {activeCourseContentId && (
              <AnimateIn variant="fade-up" className="mt-10 rounded-xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-800 dark:bg-emerald-950/30">
                <h3 className="font-display text-2xl font-semibold text-neutral-900 dark:text-white">{t("academy.courseContent")}</h3>
                <ul className="mt-4 space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                  <li>{t("academy.lessonOne")}</li>
                  <li>{t("academy.lessonTwo")}</li>
                  <li>{t("academy.lessonThree")}</li>
                </ul>
              </AnimateIn>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
