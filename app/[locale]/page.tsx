"use client";

import { useTranslations } from "next-intl";
import LanguageSwitcher from "@/switch";
import Image from "next/image";
import panda from "../../public/panda.png";

export default function HomePage() {
  const t = useTranslations();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-white to-gray-100 px-4">
      <div className="flex flex-col items-center gap-6 text-center max-w-md animate-fade-in">
        <LanguageSwitcher />
        <h1 className="text-4xl font-semibold text-gray-900 tracking-tight drop-shadow-sm">
          {t("title")}
        </h1>

        <Image
          src={panda}
          width={220}
          height={220}
          alt="Cute panda"
          className="hover:scale-105 transition-transform duration-300"
        />

        <p className="text-gray-600 text-lg">
          {t("subtitle")}
        </p>

        <div className="mt-4">
        </div>
      </div>
    </main>
  );
}
