"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";

import {
  CookieContextType,
  CookiePreferences,
  DEFAULT_COOKIE_PREFERENCES,
} from "./cookieTypes";

import {
  getCookiePreferences,
  saveCookiePreferences,
} from "./cookieUtils";

const CookieContext = createContext<CookieContextType | undefined>(
  undefined
);

interface CookieProviderProps {
  children: ReactNode;
}

export function CookieProvider({
  children,
}: CookieProviderProps) {
  const [preferences, setPreferences] =
    useState<CookiePreferences>(DEFAULT_COOKIE_PREFERENCES);

  const [hasConsent, setHasConsent] = useState(false);

  const [isPreferencesOpen, setIsPreferencesOpen] =
    useState(false);

  useEffect(() => {
    const stored = getCookiePreferences();

    if (stored) {
      setPreferences(stored);
      setHasConsent(true);
    }
  }, []);

  const savePreferences = (prefs: CookiePreferences) => {
    setPreferences(prefs);
    saveCookiePreferences(prefs);
    setHasConsent(true);
  };

  const acceptAll = () => {
    savePreferences({
      necessary: true,
      analytics: true,
      marketing: true,
      preferences: true,
    });

    closePreferences();
  };

  const rejectAll = () => {
    savePreferences({
      necessary: true,
      analytics: false,
      marketing: false,
      preferences: false,
    });

    closePreferences();
  };

  const openPreferences = () => {
    setIsPreferencesOpen(true);
  };

  const closePreferences = () => {
    setIsPreferencesOpen(false);
  };

  const value = useMemo(
    () => ({
      preferences,
      hasConsent,
      acceptAll,
      rejectAll,
      savePreferences,
      isPreferencesOpen,
      openPreferences,
      closePreferences,
    }),
    [
      preferences,
      hasConsent,
      isPreferencesOpen,
    ]
  );

  return (
    <CookieContext.Provider value={value}>
      {children}
    </CookieContext.Provider>
  );
}

export function useCookieConsent(): CookieContextType {
  const context = useContext(CookieContext);

  if (!context) {
    throw new Error(
      "useCookieConsent must be used inside CookieProvider."
    );
  }

  return context;
}