# MS Reusable Components

Ein vollständiges, wiederverwendbares UI-Komponentenpaket, extrahiert aus dem MS-Schlüsseldienst-Projekt. Enthält interaktive Maps, Kontaktformulare, Trust-Elemente, Preisrechner, DSGVO-Consent-System und ein komplettes Design-System.

## Quick Start

### 1. Paket kopieren

```bash
cp -r ms-reusable-components/ dein-neues-projekt/
```

### 2. Dependencies installieren

```bash
cd dein-neues-projekt
npm install
```

### 3. Umgebungsvariablen konfigurieren

```bash
cp .env.example .env.local
```

Pflichtfelder:
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` — Google Maps JavaScript API Key
- `NEXT_PUBLIC_FORMSPREE_ID` — Formspree Formular-ID
- `NEXT_PUBLIC_SITE_URL` — Kanonische URL deiner Website

### 4. Firmendaten anpassen

Öffne `lib/config.ts` und passe das `siteConfig`-Objekt an:

```typescript
export const siteConfig: SiteConfig = {
  company: {
    name: "Dein Unternehmen",
    street: "Musterstraße 1",
    city: "Musterstadt",
    // ...
  },
  contact: {
    phone: { main: "0123456789", formatted: "0123 456 789", link: "+49123456789" },
    email: "info@example.de",
  },
  // ...
};
```

### 5. CSS importieren

In deinem `app/layout.tsx`:

```tsx
import "../styles/globals.css";
// oder wenn du das Paket als Unterordner nutzt:
import "./path-to/ms-reusable-components/styles/globals.css";
```

---

## Modulübersicht

### 🗺️ Maps

| Komponente | Beschreibung | Import |
|---|---|---|
| `ContactPremiumMap` | Premium Google Maps mit Sidebar, Suche, Markern, InfoWindows | `@/components/maps/ContactPremiumMap` |
| `InteractiveServiceMap` | Einfachere Map mit Serviceradius-Kreis | `@/components/maps/InteractiveServiceMap` |
| `ContactMapWrapper` | Lazy-Loading Wrapper für ContactPremiumMap | `@/components/maps/ContactMapWrapper` |
| `ServiceMapWrapper` | Lazy-Loading Wrapper für InteractiveServiceMap | `@/components/maps/ServiceMapWrapper` |
| `MapConsentGate` | DSGVO Zwei-Klick-Lösung für Map-iframes | `@/components/legal/MapConsentGate` |

**Benötigt:** `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` in `.env.local`

```tsx
import ContactMapWrapper from "@/components/maps/ContactMapWrapper";

export default function Page() {
  return <ContactMapWrapper />;
}
```

### 📧 Contact

| Komponente | Beschreibung | Import |
|---|---|---|
| `ContactForm` (contact/) | Production-Form mit React 19 useActionState | `@/components/contact/ContactForm` |
| `ContactForm` (forms/) | Alternative mit Formspree-Fallback | `@/components/forms/ContactForm` |
| `FormField` | Accessible Formularfeld-Wrapper | `@/components/forms/FormField` |
| `ContactSection` | Fertige Homepage-Sektion | `@/components/sections/home/ContactSection` |

**Benötigt:** `NEXT_PUBLIC_FORMSPREE_ID` in `.env.local`

### 📅 Booking

| Komponente | Beschreibung | Import |
|---|---|---|
| `CalendlyWidget` | Calendly iframe-Einbettung | `@/components/booking/CalendlyWidget` |
| `CalendlyConsentGate` | DSGVO-Gate für Calendly | `@/components/booking/CalendlyConsentGate` |

### ✅ Trust & Social Proof

| Komponente | Beschreibung | Import |
|---|---|---|
| `TrustBadges` | Zertifizierungs-Badges | `@/components/trust/TrustBadges` |
| `TrustSignals` | Inline-Vertrauenssignale | `@/components/trust/TrustSignals` |
| `TrustStrip` | Animierter Marquee-Streifen | `@/components/trust/TrustStrip` |

### ⭐ Reviews

| Komponente | Beschreibung | Import |
|---|---|---|
| `ReviewCard` | Einzelne Bewertungskarte | `@/components/reviews/ReviewCard` |
| `ReviewCarousel` | Horizontales Bewertungs-Karussell | `@/components/reviews/ReviewCarousel` |
| `GoogleReviewsBadge` | Google-Bewertungs-Zusammenfassung | `@/components/reviews/GoogleReviewsBadge` |

### 💰 Pricing

| Komponente | Beschreibung | Import |
|---|---|---|
| `PriceCard` | Preiskarte mit Highlight-Variante | `@/components/pricing/PriceCard` |
| `PricingCalculator` | Interaktiver Live-Preisrechner | `@/components/pricing/PricingCalculator` |

### 🎨 UI-Primitives

| Komponente | Varianten | Import |
|---|---|---|
| `Button` | primary, secondary, ghost, destructive × sm, md, lg, xl, icon | `@/components/ui/button` |
| `Input` | md, lg + error/hint | `@/components/ui/input` |
| `Textarea` | error/hint | `@/components/ui/textarea` |
| `Select` | mit Options-Array | `@/components/ui/select` |
| `Checkbox` | mit Label/Description | `@/components/ui/checkbox` |
| `Badge` | 9 Varianten × 2 Sizes | `@/components/ui/badge` |
| `Card` | 7 Varianten + href-Link | `@/components/ui/card` |
| `Typography` | display, h1-h4, body, lead, small, tiny | `@/components/ui/typography/Typography` |
| `SectionHeader` | mit Pill, Kicker, Divider | `@/components/ui/typography/SectionHeader` |

### 📐 Layout

| Komponente | Props | Import |
|---|---|---|
| `Container` | narrow, default, wide, full | `@/components/layout/Container` |
| `Section` | paddingY: 0-13, gap, section | `@/components/layout/Section` |
| `Grid` | columns, gap, minItemWidth | `@/components/layout/Grid` |
| `Stack` | gap, align | `@/components/layout/Stack` |
| `Cluster` | gap, align, justify, wrap | `@/components/layout/Cluster` |

### 🎬 Motion & Animation

| Komponente | Beschreibung | Import |
|---|---|---|
| `RevealSection` | Scroll-basierte Reveal-Animation | `@/components/motion/RevealSection` |
| `StaggerReveal` | Stagger-Container mit StaggerItem | `@/components/motion/StaggerReveal` |
| `AnimateIn` | Generischer Animate-In Wrapper | `@/components/ui/animation/AnimateIn` |
| `entryAnimations` | 10 Entry-Varianten | `@/lib/animations` |
| `springStandard` | Spring-Profile | `@/lib/motion.config` |

### 🔒 DSGVO & Consent

| Modul | Beschreibung | Import |
|---|---|---|
| `useConsent` | Cookie-Consent-Management Hook | `@/hooks/useConsent` |
| `CookieConsent` | DSGVO-konformes Banner | `@/components/ui/CookieConsent` |
| `MapConsentGate` | Zwei-Klick-Lösung für Maps | `@/components/legal/MapConsentGate` |
| `CalendlyConsentGate` | Zwei-Klick-Lösung für Calendly | `@/components/booking/CalendlyConsentGate` |
| `loadScriptAfterConsent` | Script-Injection nach Consent | `@/lib/consent-guard` |
| `COOKIE_INVENTORY` | Cookie-Kategorien-Inventar | `@/lib/cookie-inventory` |

---

## Design-System

### Farbpalette

Das Design-System basiert auf CSS Custom Properties in `styles/globals.css`:

| Token | Wert | Verwendung |
|---|---|---|
| `--color-red-500` | `#DC2626` | Primäre Aktionsfarbe (CTAs, Buttons) |
| `--value-primary` | `#B8432A` | Vertrauens-/Wertfarbe (Ember) |
| `--color-charcoal-900` | `#18181B` | Dunkle Sektionen |
| `--surface-primary` | `#FFFFFF` | Haupthintergrund |
| `--surface-secondary` | `#FAFAFA` | Sekundärer Hintergrund |

### Typografie

Fluid Typography Scale mit `clamp()`:

```css
--text-display: clamp(2rem, 5vw + 0.75rem, 4rem);
--text-h1: clamp(1.5rem, 3vw + 0.75rem, 3rem);
--text-h2: clamp(1.25rem, 2.5vw + 0.625rem, 2.25rem);
```

### Spacing

4px-basiertes Spacing-System (`--space-0` bis `--space-13`) + Fluid Spacings.

### Elevations

5-Tier Charcoal-tinted Shadows + Brand-tinted Ember Shadows.

---

## Anpassungsleitfaden

### Farben ändern

In `styles/globals.css` die `:root` Custom Properties anpassen:

```css
:root {
  --color-red-500: #your-brand-color;
  --color-red-600: #your-brand-hover;
  /* ... */
}
```

### Telefonnummer ändern

In `lib/config.ts`:

```typescript
contact: {
  phone: {
    main: "0123456789",
    formatted: "0123 456 789",
    link: "+49123456789",
  },
},
```

### Google Maps Zentrum ändern

In `lib/config.ts`:

```typescript
mapCenter: {
  lat: 52.5200,  // Berlin
  lng: 13.4050,
},
```

### Standortdaten anpassen

Die Dateien in `lib/data/locations*.ts` enthalten alle Standortdaten. Passe die `LocationData`-Arrays an deine Einsatzgebiete an.

---

## Technische Details

| Aspekt | Details |
|---|---|
| **Framework** | Next.js 15+ (App Router) |
| **React** | 19.x (useActionState, Server Actions) |
| **Styling** | Tailwind CSS v4 (`@theme` in globals.css) |
| **Animation** | Framer Motion 11+ |
| **Icons** | Lucide React |
| **Formulare** | Formspree + Zod Validation |
| **Maps** | Google Maps JS API via `@googlemaps/js-api-loader` |
| **Booking** | Calendly iframe-Embed |
| **DSGVO** | Eigenes Cookie-Consent-System mit Kategorien |
| **Barrierefreiheit** | AAA Touch-Targets (44px+), Focus-Visible, Reduced Motion, High Contrast |

---

## Lizenz

Dieses Paket ist für den internen Gebrauch bestimmt.
