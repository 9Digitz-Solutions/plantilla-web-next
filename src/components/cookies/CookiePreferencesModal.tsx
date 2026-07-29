"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

import { useCookieConsent } from "./CookieProvider";
import { CookiePreferences } from "./cookieTypes";

export default function CookiePreferencesModal() {
  const t = useTranslations("cookie_comp");

  const {
    preferences,
    savePreferences,
    isPreferencesOpen,
    closePreferences,
  } = useCookieConsent();

  const [localPreferences, setLocalPreferences] =
    useState<CookiePreferences>(preferences);

  useEffect(() => {
    setLocalPreferences(preferences);
  }, [preferences]);

  const toggle = (
    key: keyof Omit<CookiePreferences, "necessary">
  ) => {
    setLocalPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    savePreferences(localPreferences);
    closePreferences();
  };

  if (!isPreferencesOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={closePreferences}
      />

      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {t("preferencesTitle")}
          </h2>

          <button
            onClick={closePreferences}
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="space-y-5">
          <CookieRow
            title={t("necessary")}
            description={t("necessaryDescription")}
            checked
            disabled
          />

          <CookieRow
            title={t("preferences")}
            description={t("preferencesDescription")}
            checked={localPreferences.preferences}
            onChange={() => toggle("preferences")}
          />

          <CookieRow
            title={t("analytics")}
            description={t("analyticsDescription")}
            checked={localPreferences.analytics}
            onChange={() => toggle("analytics")}
          />

          <CookieRow
            title={t("marketing")}
            description={t("marketingDescription")}
            checked={localPreferences.marketing}
            onChange={() => toggle("marketing")}
          />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={closePreferences}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
          >
            {t("cancel")}
          </button>

          <button
            onClick={handleSave}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90"
          >
            {t("save")}
          </button>
        </div>
      </div>
    </div>
  );
}

interface CookieRowProps {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: () => void;
}

function CookieRow({
  title,
  description,
  checked,
  disabled = false,
  onChange,
}: CookieRowProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1">
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>

      <label className="relative inline-flex shrink-0 items-center">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={onChange}
          className="peer sr-only"
        />
        <div
          className={`h-6 w-11 rounded-full transition-colors ${
            checked ? "bg-primary" : "bg-gray-300"
          } ${disabled ? "opacity-50" : "cursor-pointer"}`}
        >
          <div
            className={`h-5 w-5 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
              checked ? "translate-x-[22px]" : "translate-x-0.5"
            }`}
          />
        </div>
      </label>
    </div>
  );
}
