"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { CheckCircle2, Shield } from "lucide-react";
import AnimateIn from "@/components/animations/AnimateIn";
import { useLanguage } from "@/contexts/LanguageContext";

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

const PAYMENT_REQUESTS_KEY = "academy_payment_requests";
const ENROLLMENTS_KEY = "academy_enrollments";
const CURRENT_USER_KEY = "academy_current_user";

const adminPasswordFromEnv = process.env.NEXT_PUBLIC_ACADEMY_ADMIN_PASSWORD || "archivision-admin-2026";
const ownerEmailFromEnv = (process.env.NEXT_PUBLIC_ACADEMY_OWNER_EMAIL || "").toLowerCase();

export default function AcademicAdminPage() {
  const { t } = useLanguage();

  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState("");

  const currentUserEmail = useMemo(() => {
    if (typeof window === "undefined") return "";
    const storedCurrentUser = localStorage.getItem(CURRENT_USER_KEY);
    if (!storedCurrentUser) return "";
    const parsed = JSON.parse(storedCurrentUser) as { email?: string };
    return (parsed.email || "").toLowerCase();
  }, []);

  const isOwner = !!currentUserEmail && currentUserEmail === ownerEmailFromEnv;

  const [requests, setRequests] = useState<PaymentRequest[]>(() => {
    if (typeof window === "undefined") return [];
    const stored = localStorage.getItem(PAYMENT_REQUESTS_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  const [enrollments, setEnrollments] = useState<Enrollment[]>(() => {
    if (typeof window === "undefined") return [];
    const stored = localStorage.getItem(ENROLLMENTS_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  const pendingRequests = useMemo(
    () => requests.filter((request) => request.status === "pending"),
    [requests]
  );

  const loginAdmin = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!password) {
      setError(t("academy.requiredFields"));
      return;
    }

    if (password !== adminPasswordFromEnv) {
      setError(t("academy.invalidCredentials"));
      return;
    }

    setIsAdmin(true);
  };

  const approve = (requestId: string) => {
    const requestToApprove = requests.find((request) => request.id === requestId);
    if (!requestToApprove) return;

    const updatedRequests = requests.map((request) =>
      request.id === requestId ? { ...request, status: "approved" as const } : request
    );

    const enrollmentExists = enrollments.some(
      (enrollment) =>
        enrollment.userEmail.toLowerCase() === requestToApprove.userEmail.toLowerCase() &&
        enrollment.courseId === requestToApprove.courseId
    );

    const updatedEnrollments = enrollmentExists
      ? enrollments
      : [
          ...enrollments,
          {
            userEmail: requestToApprove.userEmail,
            courseId: requestToApprove.courseId,
            approvedAt: new Date().toISOString(),
          },
        ];

    setRequests(updatedRequests);
    setEnrollments(updatedEnrollments);

    localStorage.setItem(PAYMENT_REQUESTS_KEY, JSON.stringify(updatedRequests));
    localStorage.setItem(ENROLLMENTS_KEY, JSON.stringify(updatedEnrollments));
  };

  return (
    <div className="pt-20">
      <section className="section-padding bg-neutral-50 dark:bg-neutral-900">
        <div className="container-wide">
          <AnimateIn variant="fade-up">
            <p className="section-label text-sm font-medium uppercase tracking-[0.3em] text-primary-600 dark:text-primary-400">
              {t("academy.label")}
            </p>
            <h1 className="heading-xl mt-2 text-neutral-900 dark:text-white">{t("academy.adminTitle")}</h1>
            <p className="text-body mt-4 max-w-3xl">{t("academy.adminSubtitle")}</p>
          </AnimateIn>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-neutral-950">
        <div className="container-wide">
          {!isOwner ? (
            <AnimateIn variant="fade-up">
              <div className="max-w-xl rounded-xl border border-neutral-200 bg-white p-8 shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
                <p className="text-sm text-red-600">{t("academy.ownerOnly")}</p>
                <Link
                  href="/academic"
                  className="mt-5 inline-flex items-center text-sm font-medium text-primary-700 hover:text-primary-800 dark:text-primary-400"
                >
                  {t("academy.backToAcademy")}
                </Link>
              </div>
            </AnimateIn>
          ) : !isAdmin ? (
            <AnimateIn variant="fade-up">
              <form onSubmit={loginAdmin} className="max-w-xl rounded-xl border border-neutral-200 bg-white p-8 shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                  <Shield className="h-6 w-6" />
                </div>
                <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  {t("academy.adminPassword")}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-neutral-300 px-4 py-3 text-sm text-neutral-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-neutral-600 dark:bg-neutral-800 dark:text-white"
                />
                {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
                <button type="submit" className="btn-primary mt-5">
                  {t("academy.loginAsAdmin")}
                </button>
              </form>
            </AnimateIn>
          ) : (
            <AnimateIn variant="fade-up">
              <h2 className="heading-md text-neutral-900 dark:text-white">{t("academy.pendingPayments")}</h2>

              {pendingRequests.length === 0 ? (
                <p className="mt-4 text-body">{t("academy.noPendingPayments")}</p>
              ) : (
                <div className="mt-6 grid gap-6">
                  {pendingRequests.map((request) => (
                    <div key={request.id} className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-900">
                      <div className="grid gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                        <p><strong>{t("academy.fullName")}:</strong> {request.userName}</p>
                        <p><strong>{t("academy.email")}:</strong> {request.userEmail}</p>
                        <p><strong>{t("academy.course")}:</strong> {request.courseTitle}</p>
                        <p><strong>{t("academy.transactionRef")}:</strong> {request.transactionRef}</p>
                        <p><strong>{t("academy.submittedAt")}:</strong> {new Date(request.submittedAt).toLocaleString()}</p>
                        {request.screenshotUrl && (
                          <p>
                            <strong>{t("academy.screenshotUrl")}:</strong>{" "}
                            <a
                              href={request.screenshotUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary-700 hover:text-primary-800 dark:text-primary-400"
                            >
                              {request.screenshotUrl}
                            </a>
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => approve(request.id)}
                        className="mt-5 inline-flex items-center gap-2 rounded-md bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {t("academy.approveAccess")}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </AnimateIn>
          )}
        </div>
      </section>
    </div>
  );
}
