/**
 * Tout ce qui distingue un site d'entreprise d'un autre. Le code n'affiche que
 * ces données : changer d'entreprise revient à fournir un autre fichier.
 */
export interface SiteContent {
  /** Nom complet de l'entreprise. */
  name: string;
  /** Nom court de l'entête, sur deux lignes. */
  brand: [string, string];
  logo: string;
  seo: {
    title: string;
    description: string;
    /** Laisser les moteurs de recherche référencer le site. */
    indexed: boolean;
  };
  hero: {
    eyebrow: string;
    /** Les mots entre *astérisques* sont mis en valeur. */
    title: string;
    lead: string;
    aboutLabel: string;
  };
  card: {
    tagline: string;
    title: string;
    subtitle: string;
  };
  coordinates: {
    phones: string[];
    email: string;
    city: string;
  };
  profiles: Profile[];
  about: {
    title: string;
    heading: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
    goodsTitle: string;
    goods: { name: string; image: string }[];
    values: { icon: string; title: string; text: string }[];
    quote: string;
    cta: { title: string; text: string };
  };
  contact: {
    title: string;
    promise: string;
    hint: string;
    /** Adresse du service d'envoi. Absente, le formulaire est une démonstration. */
    endpoint?: string;
  };
  footer: {
    lines: string[];
    copyright: string;
  };
  /** Absente, le site n'a ni page ni lien de recrutement. */
  recruitment?: Recruitment;
}

export interface Profile {
  id: string;
  label: string;
  icon: string;
  types: string[];
}

export interface Recruitment {
  title: string;
  lead: string;
  perks: { icon: string; title: string; text: string }[];
  jobs: Job[];
}

export interface Job {
  id: string;
  title: string;
  contract: string;
  location: string;
  summary: string;
  missions: string[];
}
