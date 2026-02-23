"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setLanguage("en")}
        className={`rounded-md px-4 py-2 text-sm font-semibold transition-all ${
          language === "en"
            ? "bg-primary-600 text-white shadow-md"
            : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
        }`}
        title="Switch to English"
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("ar")}
        className={`rounded-md px-4 py-2 text-sm font-semibold transition-all ${
          language === "ar"
            ? "bg-primary-600 text-white shadow-md"
            : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
        }`}
        title="التبديل إلى العربية"
      >
        AR
      </button>
    </div>
  );
}
