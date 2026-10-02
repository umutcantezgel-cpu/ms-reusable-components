# Integration Guide — MS Reusable Components

Schritt-für-Schritt-Anleitung zur Integration der Komponenten in ein bestehendes oder neues Next.js-Projekt.

---

## Option A: Komplettes Paket als Projektbasis

Ideal für neue Projekte.

### 1. Paket kopieren und umbenennen

```bash
cp -r ~/Downloads/ms-reusable-components/ ~/Projects/mein-neues-projekt/
cd ~/Projects/mein-neues-projekt/
```

### 2. Dependencies installieren

```bash
npm install
```

### 3. Next.js App-Struktur hinzufügen

Erstelle `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import "../styles/globals.css";

// Fonts (optional — oder eigene wählen)
import localFont from "next/font/local";

const dmSans = localFont({
  src: "../public/fonts/DMSans-Variable.woff2",
  variable: "--font-body",
  display: "swap",
});

const plusJakarta = localFont({
  src: "../public/fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Dein Unternehmen",
    default: "Dein Unternehmen",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${dmSans.variable} ${plusJakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

### 4. Beispiel-Homepage erstellen

Erstelle `app/page.tsx`:

```tsx
import ContactMapWrapper from "@/components/maps/ContactMapWrapper";
import ContactForm from "@/components/contact/ContactForm";
import TrustBadges from "@/components/trust/TrustBadges";
import TrustStrip from "@/components/trust/TrustStrip";
import GoogleReviewsBadge from "@/components/reviews/GoogleReviewsBadge";
import ReviewCarousel from "@/components/reviews/ReviewCarousel";
import ReviewCard from "@/components/reviews/ReviewCard";
import { SectionHeader } from "@/components/ui/typography/SectionHeader";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { reviews } from "@/components/reviews/reviews.data";

export default function Home() {
  return (
    <main id="main-content">
      {/* Hero */}
      <Section paddingY="12">
        <Container>
          <h1 className="typo-hero-display text-center text-balance">
            Willkommen bei <span className="text-[var(--color-red-500)]">Deinem Unternehmen</span>
          </h1>
          <TrustBadges />
        </Container>
      </Section>

      {/* Trust Strip */}
      <Container size="wide">
        <TrustStrip />
      </Container>

      {/* Kontaktformular */}
      <Section>
        <Container>
          <SectionHeader
            pill="KONTAKT"
            title="Schreiben Sie uns"
            description="Wir melden uns innerhalb von 30 Minuten."
          />
          <div className="max-w-xl mx-auto">
            <ContactForm formContext="Homepage" />
          </div>
        </Container>
      </Section>

      {/* Bewertungen */}
      <Section>
        <Container size="wide">
          <SectionHeader
            pill="KUNDENSTIMMEN"
            title="Das sagen unsere Kunden"
          />
          <div className="flex justify-center mb-8">
            <GoogleReviewsBadge rating={5.0} count={6} />
          </div>
          <ReviewCarousel>
            {reviews.map((review) => (
              <ReviewCard key={review.authorName} review={review} />
            ))}
          </ReviewCarousel>
        </Container>
      </Section>

      {/* Karte */}
      <Section>
        <Container size="wide">
          <SectionHeader
            pill="EINSATZGEBIET"
            title={<>Wir sind in <span className="text-[var(--color-red-500)]">Ihrer Nähe</span></>}
          />
          <ContactMapWrapper />
        </Container>
      </Section>
    </main>
  );
}
```

---

## Option B: Einzelne Module in bestehendes Projekt kopieren

Ideal wenn du nur bestimmte Bausteine brauchst.

### Maps-Modul integrieren

```bash
# Kopiere die Map-Dateien
cp -r ms-reusable-components/components/maps/ dein-projekt/components/maps/
cp -r ms-reusable-components/components/legal/ dein-projekt/components/legal/

# Kopiere die Abhängigkeiten
cp ms-reusable-components/lib/utils.ts dein-projekt/lib/utils.ts
cp ms-reusable-components/hooks/useConsent.ts dein-projekt/hooks/useConsent.ts
cp ms-reusable-components/lib/cookie-inventory.ts dein-projekt/lib/cookie-inventory.ts

# Installiere das npm-Paket
npm install @googlemaps/js-api-loader
```

### Kontaktformular integrieren

```bash
cp -r ms-reusable-components/components/contact/ dein-projekt/components/contact/
cp -r ms-reusable-components/components/forms/ dein-projekt/components/forms/
cp -r ms-reusable-components/lib/forms/ dein-projekt/lib/forms/
cp ms-reusable-components/app/actions/contact.ts dein-projekt/app/actions/contact.ts

npm install zod
```

### Design-System integrieren

```bash
# CSS-Tokens kopieren
cp ms-reusable-components/styles/globals.css dein-projekt/app/globals.css

# UI-Komponenten kopieren
cp -r ms-reusable-components/components/ui/ dein-projekt/components/ui/
cp -r ms-reusable-components/components/layout/ dein-projekt/components/layout/
cp ms-reusable-components/lib/utils.ts dein-projekt/lib/utils.ts
cp ms-reusable-components/lib/tokens/spacing.ts dein-projekt/lib/tokens/spacing.ts

npm install class-variance-authority clsx tailwind-merge @radix-ui/react-slot lucide-react
```

---

## Abhängigkeitsgraph

```
Maps ──────→ @googlemaps/js-api-loader
           → useConsent (DSGVO)
           → allLocations (Standortdaten)
           → siteConfig (Firmendaten)

Contact ───→ zod (Validation)
           → Formspree (Backend)
           → Server Action (app/actions/contact.ts)
           → siteConfig

Booking ───→ Calendly (extern, iframe)
           → useConsent (DSGVO)

UI ────────→ CVA + clsx + tailwind-merge
           → @radix-ui/react-slot (Button asChild)
           → lucide-react (Icons)

Motion ────→ framer-motion
           → useReducedMotion

Pricing ───→ framer-motion (AnimatedNumber)
           → siteConfig (Preise)
```

---

## Umgebungsvariablen-Referenz

| Variable | Erforderlich | Beschreibung |
|---|---|---|
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Ja (für Maps) | Google Maps JavaScript API Key |
| `NEXT_PUBLIC_FORMSPREE_ID` | Ja (für Formulare) | Formspree Formular-ID |
| `NEXT_PUBLIC_SITE_URL` | Empfohlen | Kanonische URL für SEO/Schema |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Kontakt-Email Fallback |
