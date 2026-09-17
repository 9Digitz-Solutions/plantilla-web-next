// app/[locale]/not-found.tsx

import Link from "next/link";
import { useTranslations } from "next-intl";

export default function unauthorized() {
  const t = useTranslations("unauthorized");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-7xl font-bold text-primary">404</h1>

      <h2 className="mt-4 text-3xl font-semibold">
        {t("title")}
      </h2>

      <p className="mt-3 max-w-xl text-gray-600">
        {t("description")}
      </p>

      <Link
        href="/"
        className="mt-8 rounded bg-primary px-6 py-3 text-white transition hover:opacity-90"
      >
        {t("button")}
      </Link>
    </main>
  );
}