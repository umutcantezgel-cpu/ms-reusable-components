// ============================================================
// SINGLE SOURCE OF TRUTH — Zentrale Konfiguration
// ============================================================
// Passe DIESES Objekt an, um das gesamte Paket für ein neues
// Projekt zu konfigurieren. Alle Komponenten lesen hieraus.
// ============================================================

export interface SiteConfig {
  company: {
    name: string;
    tagline: string;
    street: string;
    postalCode: string;
    city: string;
    state: string;
    country: string;
    foundedYear: number;
  };
  parentCompany?: {
    name: string;
    street: string;
    postalCode: string;
    city: string;
    state: string;
    country: string;
  };
  taxId?: string;
  vatId?: string;
  contact: {
    phone: {
      main: string;
      formatted: string;
      link: string;
    };
    email: string;
    whatsapp?: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  mapCenter: {
    lat: number;
    lng: number;
  };
  pricing: {
    startingPrice: number;
    startingPriceFormatted: string;
    travelCostLocal: number;
    travelCostLocalFormatted: string;
  };
  openingHours: {
    store: string;
    emergency: string;
  };
  financial: {
    acceptedPayments: string[];
    pricingTexts: {
      headline: string;
      baseNote: string;
      consistencyNote: string;
      transparencyNote: string;
      legalNote: string;
    };
  };
  partnership: {
    isAdacPartner: boolean;
    certifications: string[];
  };
  socialMedia: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    whatsapp?: string;
  };
  seo: {
    siteUrl: string;
    defaultKeywords: string[];
    ogImage: string;
    locale: string;
    authors: Array<{ name: string; url?: string }>;
    creator?: string;
    publisher?: string;
  };
  formspree: {
    formId: string;
  };
  calendly: {
    defaultUrl: string;
  };
}

// ============================================================
// DEFAULT-KONFIGURATION (MS Schlüsseldienst Wetzlar)
// ============================================================
// Ersetze diese Werte für dein eigenes Projekt.
// ============================================================

export const siteConfig: SiteConfig = {
  company: {
    name: "Schlüssel Schmiede Wetzlar",
    tagline: "24 Stunden Notdienst",
    street: "Langgasse 70",
    postalCode: "35576",
    city: "Wetzlar",
    state: "Hessen",
    country: "Deutschland",
    foundedYear: 2025,
  },
  parentCompany: {
    name: "MS Schlüsseldienst Wetzlar",
    street: "Gloelstraße 11",
    postalCode: "35576",
    city: "Wetzlar",
    state: "Hessen",
    country: "Deutschland",
  },
  taxId: "03986300160",
  vatId: "DE 282140471",
  contact: {
    phone: {
      main: "064418056279",
      formatted: "06441 80 56 279",
      link: "+4964418056279",
    },
    email: "schluesselschmiede@gmail.com",
    whatsapp: "+4917616310315",
  },
  geo: {
    latitude: 50.5567,
    longitude: 8.5022,
  },
  mapCenter: {
    lat: 50.5607,
    lng: 8.5046,
  },
  pricing: {
    startingPrice: 129,
    startingPriceFormatted: "129 €",
    travelCostLocal: 0,
    travelCostLocalFormatted: "0 Euro",
  },
  openingHours: {
    store: "06:00 - 19:59 Uhr",
    emergency: "24 Stunden am Tag, 7 Tage die Woche, 365 Tage im Jahr",
  },
  financial: {
    acceptedPayments: ["Barzahlung", "EC-Karte", "Kreditkarte", "Überweisung"],
    pricingTexts: {
      headline: "Türöffnung tagsüber ab 129 € (Endpreis)",
      baseNote: "Basispreis für eine zugefallene, nicht verschlossene Standardtür an Werktagen (Mo–Fr, 06:00–19:59 Uhr). Zzgl. Anfahrt außerhalb der Wetzlarer Kernstadt.",
      consistencyNote: "In den weitaus meisten Fällen bleibt es bei diesem Preis.",
      transparencyNote: "Mehraufwand? Wird vor Ort abgesprochen, nie ohne Ihr OK.",
      legalNote: "Alle Preise verstehen sich als Endpreise inklusive 19% der gesetzlichen Mehrwertsteuer.",
    },
  },
  partnership: {
    isAdacPartner: false,
    certifications: [
      "Fachbetrieb Sicherheitstechnik",
      "IHK-Geprüft",
      "Handwerkskammer eingetragen",
      "VdS-Anerkannt",
    ],
  },
  socialMedia: {
    facebook: "https://www.facebook.com/61575618662298",
    linkedin: "https://www.linkedin.com/in/mina-saad-a218413a9/",
    instagram: "https://instagram.com/schluessel_schmiede_wetzlar",
    whatsapp: "+4917616310315",
  },
  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.xn--wetzlar-schlsseldienst-3lc.de",
    defaultKeywords: [
      "Schlüsseldienst Wetzlar",
      "Schlüsselnotdienst Wetzlar",
      "Türöffnung Wetzlar",
      "Schlüsseldienst 24h Wetzlar",
    ],
    ogImage: "/og-image.jpg",
    locale: "de_DE",
    authors: [
      { name: "Mina Saad" },
      { name: "Coday Webdesign", url: "https://codayweb.de" },
    ],
    creator: "Coday Webdesign",
    publisher: "Schlüssel Schmiede Wetzlar - Mina Saad",
  },
  formspree: {
    formId: process.env.NEXT_PUBLIC_FORMSPREE_ID || "mgopyayb",
  },
  calendly: {
    defaultUrl: "https://calendly.com/schluesseldienst-wz/sicherheitsberatung?timezone=Europe/Berlin",
  },
};
