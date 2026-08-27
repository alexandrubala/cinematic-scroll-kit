export type BookingType = "whatsapp" | "tel" | "url" | "form";

export type SequenceBeat = {
  id: string;
  show: number;
  hide: number;
  quote: string;
  attribution: string;
  kicker?: string;
};

export type SequenceConfig = {
  id: string;
  /** Public URL directory, e.g. `/frames/hero` */
  frameDir: string;
  frameCount: number;
  framePrefix?: string;
  eyebrow: string;
  title: string;
  accentTitle?: string;
  subtitle?: string;
  loadingLabel?: string;
  seqLabel?: string;
  introFadeEnd?: number;
  beats?: SequenceBeat[];
};

export type MenuItem = {
  name: string;
  note?: string;
  price: string;
  group: string;
};

export type SiteConfig = {
  brand: {
    name: string;
    shortName?: string;
    tagline: string;
    locale: "ro" | "en";
    url?: string;
  };
  theme: {
    background: string;
    foreground: string;
    muted: string;
    accent: string;
  };
  nav: { label: string; href: string }[];
  sequences: SequenceConfig[];
  story: {
    eyebrow: string;
    heading: string;
    body: string;
  };
  menu: {
    eyebrow: string;
    heading: string;
    pdfUrl?: string;
    items: MenuItem[];
  };
  visit: {
    eyebrow: string;
    heading: string;
    address: string;
    hours: { label: string; value: string }[];
    mapsUrl: string;
    note?: string;
  };
  booking: {
    type: BookingType;
    label: string;
    value: string;
    hint?: string;
  };
  footer: {
    note: string;
  };
};
