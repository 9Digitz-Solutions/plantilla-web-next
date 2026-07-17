"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, Variants, Easing } from "framer-motion";
import { useCookieConsent } from "./CookieProvider";

const ease: Easing = [0.22, 1, 0.36, 1];

const bannerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease,
    },
  },
  exit: {
    opacity: 0,
    y: 20,
    transition: {
      duration: 0.25,
      ease,
    },
  },
};

export default function CookieBanner() {
  const t = useTranslations("cookies");

  const {
    hasConsent,
    acceptAll,
    rejectAll,
  } = useCookieConsent();

  const [isOpen, setIsOpen] = useState(false);

  if (hasConsent) return null;

  const handleAccept = () => {
    acceptAll();
  };

  const handleReject = () => {
    rejectAll();
  };

  const handleConfigure = () => {
    // TODO:
    // Obrirà CookiePreferencesModal
    setIsOpen(true);
  };

  return (
    <>
      <AnimatePresence>
        <motion.div
          variants={bannerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed bottom-4 left-4 right-4 z-[9999] mx-auto max-w-6xl"
        >
          <div className="rounded-2xl border border-neutral-200 bg-white/95 shadow-2xl backdrop-blur-xl">
            <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <h2 className="mb-2 text-lg font-semibold text-neutral-900">
                  {t("title")}
                </h2>

                <p className="text-sm leading-relaxed text-neutral-600">
                  {t("description")}{" "}
                  <Link
                    href="/politica-cookies"
                    className="font-medium underline underline-offset-4 hover:text-black transition-colors"
                  >
                    {t("policy")}
                  </Link>
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row shrink-0">
                <button
                  onClick={handleReject}
                  className="rounded-xl border border-neutral-300 px-5 py-3 text-sm font-medium transition hover:bg-neutral-100"
                >
                  {t("reject")}
                </button>

                <button
                  onClick={handleConfigure}
                  className="rounded-xl border border-neutral-300 px-5 py-3 text-sm font-medium transition hover:bg-neutral-100"
                >
                  {t("configure")}
                </button>

                <button
                  onClick={handleAccept}
                  className="rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
                >
                  {t("accept")}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* TODO:
          <CookiePreferencesModal
              isOpen={isOpen}
              onClose={() => setIsOpen(false)}
          />
      */}
    </>
  );
}