export type Service = {
  slug: string;
  /** Last editorial change (`git log -1 --format=%cI` on this service’s sources). Frozen — not the build date. */
  updatedAt: string;
  title: string;
  shortTitle: string;
  description: string;
  intro: string;
  benefits: string[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    objectPosition: string;
  };
};

export const services: Service[] = [
  {
    slug: "nettoyage-appartements",
    updatedAt: "2026-10-14T22:28:42+00:00",
    title: "Nettoyage d'appartements",
    shortTitle: "Nettoyage d'appartements",
    description:
      "Appartements, pièce par pièce : séjour, chambres, cuisine, sanitaires. Particuliers et régies.",
    intro:
      "Remise en ordre ou entretien : sols, cuisine, sanitaires et surfaces. Vitres intérieures sur demande.",
    benefits: [
      "Séjour, chambres, cuisine et sanitaires",
      "Produits fournis : parquet, carrelage, inox, verre",
      "Devis avant le passage",
    ],
    image: {
      src: "/images/services/nettoyage-appartements.webp",
      alt: "Nettoyage d'un appartement",
      width: 1500,
      height: 1000,
      objectPosition: "center 45%",
    },
  },
  {
    slug: "nettoyage-maisons",
    updatedAt: "2026-10-14T22:28:42+00:00",
    title: "Nettoyage de maisons",
    shortTitle: "Nettoyage de maisons",
    description:
      "Maisons : pièces de vie, escaliers, cuisine, sanitaires. Caves et terrasses si elles sont au devis.",
    intro:
      "Le devis liste les pièces et les niveaux. Produits selon le sol : parquet, pierre ou carrelage.",
    benefits: [
      "Pièces et niveaux inscrits au devis",
      "Parquet, pierre ou carrelage, selon le sol",
      "Caves et terrasses si elles sont au devis",
    ],
    image: {
      src: "/images/services/nettoyage-maisons.webp",
      alt: "Nettoyage de maison individuelle",
      width: 1500,
      height: 1000,
      objectPosition: "center 45%",
    },
  },
  {
    slug: "nettoyage-apres-chantier",
    updatedAt: "2026-10-14T22:28:42+00:00",
    title: "Nettoyage après chantier",
    shortTitle: "Nettoyage après chantier",
    description:
      "Remise en état après rénovation, chantier ou travaux : poussière fine, laitance, sols et vitres.",
    intro:
      "Après rénovation ou fin de chantier, le lieu est prêt à être habité ou livré.",
    benefits: [
      "Poussière fine, laitance, sols et vitres",
      "Vitres, sols et surfaces",
      "Devis sous 24 h",
    ],
    image: {
      src: "/images/services/nettoyage-apres-chantier.webp",
      alt: "Remise en état après travaux",
      width: 1500,
      height: 1000,
      objectPosition: "center 45%",
    },
  },
  {
    slug: "nettoyage-fin-de-bail",
    updatedAt: "2026-10-14T22:28:42+00:00",
    title: "Nettoyage fin de bail",
    shortTitle: "Nettoyage fin de bail",
    description:
      "Fin de bail : état des lieux et remise des clés. Si la régie refuse un point, nous revenons sans frais.",
    intro:
      "Checklist de la régie, état des lieux, remise des clés. Devis avant le passage.",
    benefits: [
      "Checklist de la régie",
      "Retour sans frais si un point est refusé",
      "Devis avant le passage",
    ],
    image: {
      src: "/images/services/nettoyage-fin-de-bail.webp",
      alt: "Nettoyage de fin de bail",
      width: 1500,
      height: 1021,
      objectPosition: "center 45%",
    },
  },
  {
    slug: "nettoyage-bureaux",
    updatedAt: "2026-10-14T22:28:42+00:00",
    title: "Nettoyage de bureaux",
    shortTitle: "Nettoyage de bureaux",
    description:
      "Nettoyage de bureaux et de locaux d'entreprise.",
    intro:
      "Bureaux, commerces et cabinets. Fréquence et horaires dans le devis.",
    benefits: [
      "Bureaux, commerces et cabinets",
      "Réponse sous 24 h",
    ],
    image: {
      src: "/images/services/nettoyage-bureaux.webp",
      alt: "Nettoyage de bureaux professionnels",
      width: 1500,
      height: 842,
      objectPosition: "center 45%",
    },
  },
  {
    slug: "nettoyage-vitres",
    updatedAt: "2026-10-14T22:28:42+00:00",
    title: "Nettoyage de vitres",
    shortTitle: "Nettoyage de vitres",
    description:
      "Vitres intérieures et extérieures accessibles, cadres et rebords. La hauteur se confirme au devis.",
    intro:
      "Vitres accessibles, intérieur et extérieur. Cadres et rebords. Hauteur confirmée au devis.",
    benefits: [
      "Vitres intérieures et extérieures accessibles",
      "Cadres, rebords et baies vitrées",
      "Hauteur selon la configuration, au devis",
    ],
    image: {
      src: "/images/services/nettoyage-vitres.webp",
      alt: "Lavage de vitres",
      width: 1500,
      height: 1000,
      objectPosition: "center 45%",
    },
  },
  {
    slug: "conciergerie",
    updatedAt: "2026-10-14T22:28:42+00:00",
    title: "Services de conciergerie",
    shortTitle: "Conciergerie",
    description:
      "Parties communes pour régies et PPE à Fribourg et en Vaud. Fréquence et prestations dans le contrat.",
    intro:
      "Cages d'escalier, halls et locaux partagés. Ce qui est fait, et à quelle fréquence, est écrit dans le contrat.",
    benefits: [
      "Halls, cages d'escalier, locaux partagés",
      "Fréquence et consignes dans le contrat",
      "Réponse sous 24 h",
    ],
    image: {
      src: "/images/services/entretien-locaux.webp",
      alt: "Conciergerie et entretien d'immeuble",
      width: 1500,
      height: 919,
      objectPosition: "center 55%",
    },
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
