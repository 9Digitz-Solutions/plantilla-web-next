
export const site = {
  name: "POSAREMPRESA",
  legalName: "RAO SOCIAL EMPRESA",
  taxId: "NIF_EMPRESA",
  url: "https://posardomini.com",
  logo: "/logos/logo.png",
  image: "/images/og-caca.jpg",

  businessType: "Organization",

  ids: {
    organization: "#organization",
    website: "#website",
    webpage: "#webpage",
  },

  contact: {
    telephone: "",
    factoryTelephone: "",
    storeTelephone: "",
    email: "",
  },

  address: {
    streetAddress: "",
    postalCode: "",
    addressLocality: "",
    addressRegion: "",
    addressCountry: "",
  },

  location: {
    latitude: undefined as number | undefined,
    longitude: undefined as number | undefined,
  },

  areaServed: "",

  social: [] as string[],

  legal: {
    representative: "",
    dataProtectionEmail: "",
    privacyAuthority: "Agencia Española de Protección de Datos",
    jurisdiction: "Espanya",
    versionDate: "Data de edicio",

    commercialName: "",

    registration: {
      registry: "",
      volume: "",
      folio: "",
      section: "",
      sheet: "",
    },
  },
};
