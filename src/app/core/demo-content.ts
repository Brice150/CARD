import { SiteContent } from './content.model';

/**
 * Entreprise fictive, affichée par défaut. Les numéros appartiennent aux plages
 * que l'Arcep réserve à la fiction et le domaine `example.com` ne reçoit rien.
 */
export const demoContent: SiteContent = {
  name: 'Maison Aurèle',
  brand: ['Maison', 'Aurèle'],
  logo: 'assets/images/logo-aurele.svg',
  seo: {
    title: 'Maison Aurèle — Immobilier à Nantes (démonstration)',
    description:
      'Site de démonstration d’une entreprise immobilière fictive : présentation, contact et recrutement.',
    indexed: true,
  },
  hero: {
    eyebrow: 'Immobilier · Nantes',
    title: 'Des lieux choisis avec *soin*, gérés dans la *durée*.',
    lead: 'Maison Aurèle accompagne propriétaires, locataires et investisseurs dans la location, la vente et la gestion de leurs biens en Loire-Atlantique.',
    aboutLabel: 'Découvrir l’agence',
  },
  card: {
    tagline: 'Agence immobilière',
    title: 'CAMILLE AURÈLE',
    subtitle: 'Fondatrice et directrice',
  },
  coordinates: {
    phones: ['02 61 91 24 60', '06 39 98 41 17'],
    email: 'bonjour@maison-aurele.example.com',
    city: 'Nantes, Loire-Atlantique',
  },
  profiles: [
    {
      id: 'particulier',
      label: 'Particulier',
      icon: 'bxs-user',
      types: ['Locataire', 'Acheteur', 'Vendeur', 'Bailleur'],
    },
    {
      id: 'professionnel',
      label: 'Professionnel',
      icon: 'bxs-briefcase',
      types: ['Commerçant', 'Investisseur', 'Notaire', 'Banquier'],
    },
  ],
  about: {
    title: 'Une agence à taille humaine, *une exigence commune*.',
    heading: 'Notre histoire',
    paragraphs: [
      'Née en 2016 dans le quartier Graslin, Maison Aurèle réunit douze personnes autour d’une idée simple : un bien bien géré est un bien que l’on connaît.',
      'Chaque propriétaire garde le même interlocuteur, de la première visite au suivi des travaux.',
    ],
    facts: [
      { label: 'Création', value: '2016' },
      { label: 'Équipe', value: '12 personnes' },
      { label: 'Biens gérés', value: '340' },
      { label: 'Siège', value: 'Nantes' },
    ],
    goodsTitle: 'Nos biens',
    goods: [
      { name: 'Parkings', image: 'assets/images/goods/Parking.webp' },
      { name: 'Immeubles', image: 'assets/images/goods/Immeuble.webp' },
      { name: 'Maisons', image: 'assets/images/goods/Maison.webp' },
      { name: 'Appartements', image: 'assets/images/goods/Appartement.webp' },
    ],
    values: [
      {
        icon: 'bx-show',
        title: 'Transparence',
        text: 'Des honoraires affichés et des comptes rendus après chaque visite.',
      },
      {
        icon: 'bxs-group',
        title: 'Proximité',
        text: 'Un interlocuteur unique, joignable et présent sur le terrain.',
      },
      {
        icon: 'bxs-star',
        title: 'Qualité',
        text: 'Des biens entretenus, contrôlés avant chaque mise en location.',
      },
      {
        icon: 'bx-trending-up',
        title: 'Long terme',
        text: 'Des conseils qui protègent la valeur du patrimoine.',
      },
    ],
    quote:
      'Nous préférons cent clients qui reviennent à mille qui ne font que passer.',
    cta: {
      title: 'Un projet immobilier ?',
      text: 'Échangeons ensemble, nous vous répondons sous 48h.',
    },
  },
  contact: {
    title: 'Parlons de *votre projet*.',
    promise: 'Nous vous répondrons sous 48h !',
    hint: 'Locataire, acheteur, vendeur ou professionnel, écrivez-nous.',
  },
  footer: {
    lines: [
      'Entreprise fictive · Site de démonstration',
      'Nantes, Loire-Atlantique',
    ],
    copyright: 'Maison Aurèle',
  },
  recruitment: {
    title: 'Rejoignez *Maison Aurèle*.',
    lead: 'Nous recrutons des personnes qui aiment les lieux autant que ceux qui les habitent.',
    perks: [
      {
        icon: 'bx-time-five',
        title: 'Horaires souples',
        text: 'Semaine de 4,5 jours et télétravail pour les tâches de fond.',
      },
      {
        icon: 'bxs-graduation',
        title: 'Formation',
        text: 'Carte professionnelle et formations financées.',
      },
      {
        icon: 'bx-cycling',
        title: 'Mobilité',
        text: 'Vélo de fonction et visites groupées par quartier.',
      },
    ],
    jobs: [
      {
        id: 'gestion-locative',
        title: 'Gestionnaire locatif',
        contract: 'CDI',
        location: 'Nantes',
        summary: 'Suivre un portefeuille d’environ 80 lots et leurs occupants.',
        missions: [
          'Rédiger les baux et les états des lieux',
          'Suivre les loyers et les régularisations',
          'Coordonner les interventions des artisans',
        ],
      },
      {
        id: 'negociation',
        title: 'Négociateur immobilier',
        contract: 'CDI',
        location: 'Nantes et périphérie',
        summary:
          'Accompagner vendeurs et acheteurs de l’estimation à la signature.',
        missions: [
          'Estimer les biens et conseiller les vendeurs',
          'Organiser et mener les visites',
          'Suivre les offres jusque chez le notaire',
        ],
      },
      {
        id: 'alternance-communication',
        title: 'Alternance communication',
        contract: 'Alternance',
        location: 'Nantes',
        summary: 'Faire connaître l’agence en ligne et dans le quartier.',
        missions: [
          'Photographier et décrire les biens',
          'Animer le site et les réseaux sociaux',
          'Préparer les supports imprimés',
        ],
      },
    ],
  },
};
