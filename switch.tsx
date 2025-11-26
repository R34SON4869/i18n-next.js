"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const languages = [
    { code: "en", label: "🇬🇧" },
    { code: "fr", label: "🇫🇷" }
  ];

  const switchTo = (target: string) => {
    const newPath = pathname.replace(`/${locale}`, `/${target}`);
    router.push(newPath);
  };

  return (
    <div className="flex gap-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => switchTo(lang.code)}
          className={`px-3 py-1 rounded-md border transition 
            ${locale === lang.code
              ? "bg-gray-900 text-white border-gray-900"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
