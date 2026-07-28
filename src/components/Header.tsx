"use client";

import { useState } from "react";
import "flag-icons/css/flag-icons.min.css";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiChevronDown } from "react-icons/fi";
import { Language, SupportedLanguage } from "@/src/types/language";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const [openLang, setOpenLang] = useState(false);

  const currentLocale =
    (pathname.split("/")[1] as SupportedLanguage) || Language.CA;

  const languages = [
  {
    code: Language.CA,
    label: "CATALÀ",
    flag: "es-ct",
  },
  {
    code: Language.ES,
    label: "CASTELLANO",
    flag: "es",
  },
  {
    code: Language.EN,
    label: "ENGLISH",
    flag: "gb",
  },
  {
    code: Language.FR,
    label: "FRANÇAIS",
    flag: "fr",
  },
];

  const currentLanguage =
    languages.find((lang) => lang.code === currentLocale) || languages[0];

  const changeLanguage = (lang: Language) => {
    const segments = pathname.split("/");
    segments[1] = lang;
    router.push(segments.join("/"));
    setOpenLang(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-secondary text-white">
      <div className="container mx-auto flex h-20 items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logos/bytcat_blanc.svg"
            alt="Logo"
            width={160}
            height={45}
            priority
          />
        </Link>

        {/* Navegació + idioma */}
        <div className="flex items-center gap-10">
          <nav>
            <ul className="flex items-center gap-8 text-sm font-medium">
              <li>
                <a
                  href="/serveis"
                  className="transition-colors hover:text-primary"
                >
                  Serveis
                </a>
              </li>

              <li>
                <a
                  href="/qui-som"
                  className="transition-colors hover:text-primary"
                >
                  Qui som
                </a>
              </li>

              <li>
                <a
                  href="/contacte"
                  className="transition-colors hover:text-primary"
                >
                  Contacte
                </a>
              </li>
            </ul>
          </nav>

          {/* Selector idioma */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenLang(!openLang)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <span className={`fi fi-${currentLanguage.flag} text-xl`} />

              <FiChevronDown
                className={`transition-transform duration-200 ${
                  openLang ? "rotate-180" : ""
                }`}
              />
            </button>

            {openLang && (
              <div className="absolute right-0 mt-3 w-48 rounded-md bg-white py-2 shadow-xl">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className="flex w-full items-center gap-3 px-4 py-2 text-left text-secondary hover:bg-gray-100 transition"
                  >
                    <span className={`fi fi-${lang.flag} text-xl`} />

                    <span className="text-sm font-medium">
                      {lang.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}