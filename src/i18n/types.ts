import type { StructureType } from "@/content/types";

/** Ids of the works in `src/content/references.ts`; their wording lives in the dictionaries. */
export type ReferenceId =
  | "yusuf-kara-2026"
  | "yusuf-kara-2022"
  | "robo-2021"
  | "yusuf-kara-2020"
  | "robo-2017"
  | "modem-2012"
  | "ncity-2011"
  | "kopuzlar"
  | "kullar";

export interface PageMeta {
  title: string;
  description: string;
}

/**
 * Every piece of visible copy. `tr` is the source of truth; `en` and `ar` must satisfy this type,
 * so a missing key fails the build instead of showing up as a blank on the live site.
 * Strings with `{n}` / `{phone}` placeholders are filled with `fill()` from `@/i18n/format`.
 */
type IntroStat = { format: string; label: string };

export interface Dictionary {
  meta: PageMeta & { siteName: string; ogAlt: string };
  skipLink: string;
  hours: string;
  optional: string;

  nav: {
    home: string;
    main: string;
    footer: string;
    menu: string;
    close: string;
    dialog: string;
    tag: string;
    language: string;
    items: { services: string; references: string; about: string; contact: string };
    quote: string;
  };
  mobileBar: { call: string; whatsapp: string };
  /** Accessible names of the floating WhatsApp and back-to-top buttons. */
  floating: { whatsapp: string; top: string };
  footer: { tagline: string; pages: string; contact: string; rights: string; kvkk: string };

  hero: { imageAlt: string; title: string; text: string; primaryCta: string; secondaryCta: string; lengthLabel: string };
  intro: {
    label: string;
    text: string;
    /** Figures totalled from the reference list. `format` has an `{n}` placeholder and ends in "+" because the list holds only the main works. */
    stats: { works: IntroStat; tons: IntroStat; area: IntroStat };
    /** Small line under the figures: they come from the main references, there is more. */
    note: string;
  };
  process: {
    title: string;
    intro: string;
    steps: { name: string; text: string }[];
    imageAlt: string;
    videoAlt: string;
    playLabel: string;
    drawingLabel: string;
  };
  facility: { title: string; text: string; cta: string; imageAlt: string };

  references: {
    sectionTitle: string;
    all: string;
    meta: PageMeta;
    title: string;
    intro: string;
    ctaText: string;
    noYear: string;
    areaFormat: string;
    tonsFormat: string;
    items: Record<ReferenceId, { title: string; place?: string; note?: string }>;
  };

  quoteSection: {
    title: string;
    text: string;
    call: string;
    whatsapp: string;
    whatsappNote: string;
    whatsappAction: string;
    craneNote: string;
  };

  services: {
    meta: PageMeta;
    title: string;
    intro: string;
    items: { name: string; text: string; points: string[] }[];
    crane: { name: string; text: string; call: string };
    whichTitle: string;
    structures: Record<StructureType, string>;
  };

  about: { meta: PageMeta; heading: string; p1: string; p2: string; p3: string; details: string };

  contact: {
    meta: PageMeta;
    title: string;
    intro: string;
    quoteHeading: string;
    reachHeading: string;
    phone: string;
    whatsapp: string;
    whatsappLink: string;
    email: string;
    address: string;
    openMap: string;
    mapTitle: string;
    hoursLabel: string;
  };

  form: {
    structureType: string;
    area: string;
    location: string;
    name: string;
    phone: string;
    email: string;
    message: string;
    messagePlaceholder: string;
    kvkkLink: string;
    kvkkText: string;
    submit: string;
    sending: string;
    successTitle: string;
    successText: string;
    fix: string;
    sendFail: string;
    errors: {
      nameRequired: string;
      nameLong: string;
      phoneInvalid: string;
      emailInvalid: string;
      structureRequired: string;
      areaDigits: string;
      locationLong: string;
      messageLong: string;
      kvkkRequired: string;
    };
  };

  kvkk: {
    meta: { title: string };
    title: string;
    draftNote: string;
    sections: { title: string; text: string }[];
  };

  notFound: { title: string; text: string; back: string };
}
