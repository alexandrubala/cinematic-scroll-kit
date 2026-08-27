import type { SiteConfig } from "./engine/types";

/** Example hospitality site. Replace every field before shipping a client. */
export const siteConfig: SiteConfig = {
  brand: {
    name: "Casa Lumen",
    shortName: "Lumen",
    tagline: "Wood fire, natural wine, forty seats.",
    locale: "ro",
    url: "https://example.com",
  },
  theme: {
    background: "#0c0a09",
    foreground: "#f5f0e8",
    muted: "#a8a29e",
    accent: "#c4a574",
  },
  nav: [
    { label: "Meniu", href: "#menu" },
    { label: "Vizită", href: "#visit" },
    { label: "Rezervă", href: "#reserve" },
  ],
  sequences: [
    {
      id: "hero",
      frameDir: "/frames/hero",
      frameCount: 120,
      eyebrow: "București · Dinner",
      title: "Casa Lumen",
      accentTitle: "after dark",
      subtitle: "Wood fire, natural wine, forty seats. Scroll to walk the room.",
      loadingLabel: "Lighting the hearth",
      seqLabel: "Sala",
      introFadeEnd: 0.08,
      beats: [
        {
          id: "b1",
          show: 0.1,
          hide: 0.3,
          kicker: "01",
          quote: "The first plate is smoke and bread.",
          attribution: "Open fire",
        },
        {
          id: "b2",
          show: 0.35,
          hide: 0.55,
          kicker: "02",
          quote: "Forty covers. No rush, no theatre for its own sake.",
          attribution: "The room",
        },
        {
          id: "b3",
          show: 0.6,
          hide: 0.8,
          kicker: "03",
          quote: "Wine list built around growers, not trophies.",
          attribution: "Cellar",
        },
      ],
    },
    {
      id: "kitchen",
      frameDir: "/frames/kitchen",
      frameCount: 120,
      eyebrow: "Atelier",
      title: "The fire",
      accentTitle: "does the talking",
      subtitle: "A second film: prep, ember, plate.",
      loadingLabel: "Entering the kitchen",
      seqLabel: "Atelier",
      introFadeEnd: 0.08,
      beats: [
        {
          id: "k1",
          show: 0.12,
          hide: 0.32,
          quote: "Ember, not flare.",
          attribution: "Grill",
        },
        {
          id: "k2",
          show: 0.4,
          hide: 0.62,
          quote: "We plate what the wood gives us that night.",
          attribution: "Chef",
        },
      ],
    },
  ],
  story: {
    eyebrow: "Casa",
    heading: "A small dining room with a long fire.",
    body: "Casa Lumen is an example brand in this kit. Replace this copy with the chef’s actual story — two short paragraphs, not a manifesto.",
  },
  menu: {
    eyebrow: "Tonight",
    heading: "A short list, written daily.",
    items: [
      { group: "Snacks", name: "Sourdough, cultured butter", price: "24" },
      { group: "Snacks", name: "Beef tartare, smoked egg", price: "62" },
      { group: "Fire", name: "Day-boat fish, fennels, capers", price: "96" },
      { group: "Fire", name: "Dry-aged pork, mustard greens", price: "88" },
      { group: "Sweet", name: "Wood-fired pear, whey, honey", price: "42" },
    ],
  },
  visit: {
    eyebrow: "Vizită",
    heading: "Find the door.",
    address: "Strada Exemplu 12, București",
    hours: [
      { label: "Wed–Sat", value: "18:00 – 23:00" },
      { label: "Sun–Tue", value: "Closed" },
    ],
    mapsUrl: "https://maps.google.com",
    note: "Walk-ins at the bar only. The room is reservation-first.",
  },
  booking: {
    type: "whatsapp",
    label: "Rezervă",
    value: "40700000000",
    hint: "Write the date, time, and number of guests.",
  },
  footer: {
    note: "Replace Casa Lumen with the client. This config is a template, not a real restaurant.",
  },
};
