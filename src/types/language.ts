export enum Language {
    ES = 'es',
    CA = 'ca',
    EN = 'en',
    FR = 'fr',
    RU = 'ru',
    ZH = 'zh',
    DE = 'de',
    JP = 'jp',
    HU = 'hu',
    IT = 'it',
    PT = 'pt',
    AR = 'ar',
    VI = 'vi',
    KO = 'ko',
}

export type SupportedLanguage =
    Language.ES |
    Language.CA |
    Language.EN |
    Language.FR |
    Language.RU |
    Language.ZH;

export const AVAILABLE_LANGUAGES: SupportedLanguage[] = [
    Language.CA,
    Language.ES,
    Language.EN,
    Language.FR,
];

export const DEFAULT_LANGUAGE = Language.CA;

export interface CountryCodeOption {
    code: string;
    flag: string;
    name: string;
    language: Language;
}

export const LANGUAGE_COUNTRY_CODES: Record<Language, CountryCodeOption> = {
    [Language.ES]: { code: '+34', flag: 'fi-es', name: 'Spain', language: Language.ES },
    [Language.CA]: { code: '+376', flag: 'fi-ad', name: 'Andorra', language: Language.CA },
    [Language.EN]: { code: '+44', flag: 'fi-gb', name: 'United Kingdom', language: Language.EN },
    [Language.FR]: { code: '+33', flag: 'fi-fr', name: 'France', language: Language.FR },
    [Language.RU]: { code: '+7', flag: 'fi-ru', name: 'Russia', language: Language.RU },
    [Language.ZH]: { code: '+86', flag: 'fi-cn', name: 'China', language: Language.ZH },
    [Language.DE]: { code: '+49', flag: 'fi-de', name: 'Germany', language: Language.DE },
    [Language.JP]: { code: '+81', flag: 'fi-jp', name: 'Japan', language: Language.JP },
    [Language.HU]: { code: '+36', flag: 'fi-hu', name: 'Hungary', language: Language.HU },
    [Language.IT]: { code: '+39', flag: 'fi-it', name: 'Italy', language: Language.IT },
    [Language.PT]: { code: '+351', flag: 'fi-pt', name: 'Portugal', language: Language.PT },
    [Language.AR]: { code: '+966', flag: 'fi-sa', name: 'Saudi Arabia', language: Language.AR },
    [Language.VI]: { code: '+84', flag: 'fi-vn', name: 'Vietnam', language: Language.VI },
    [Language.KO]: { code: '+82', flag: 'fi-kr', name: 'South Korea', language: Language.KO },
};

export const PROJECT_COUNTRY_CODES: CountryCodeOption[] = AVAILABLE_LANGUAGES.map(
    (language) => LANGUAGE_COUNTRY_CODES[language],
);

export function getLocalePhoneCode(locale: string): string {
    const country = LANGUAGE_COUNTRY_CODES[locale as Language];
    return country?.code ?? PROJECT_COUNTRY_CODES[0].code;
}