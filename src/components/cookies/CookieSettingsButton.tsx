"use client";

import { useTranslations } from "next-intl";
import { useCookieConsent } from "./CookieProvider";

interface CookieSettingsButtonProps {
  className?: string;
}

export default function CookieSettingsButton({
  className = "",
}: CookieSettingsButtonProps) {
  const t = useTranslations("cookie_comp");
  const { openPreferences } = useCookieConsent();

  return (
    <button
      type="button"
      onClick={openPreferences}
      className={`transition-colors hover:text-primary ${className}`}
    >
      {t("settings")}
    </button>
  );
}