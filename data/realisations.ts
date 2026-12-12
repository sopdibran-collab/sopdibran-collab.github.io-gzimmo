export type Realisation = {
  id: string;
  title: string;
  service: string;
  location: string;
  clientType: string;
  problem: string;
  result: string;
  description: string;
  /** Chemin sous public/ — affiché seulement si le fichier est ajouté */
  image?: string;
};

export const realisations: Realisation[] = [
  {
    id: "bureaux-lausanne",
    title: "Entretien régulier de bureaux",
    service: "Nettoyage de bureaux",
    location: "Lausanne",
    clientType: "PME",
    problem:
      "Bureaux de 800 m² nécessitant un entretien hebdomadaire en dehors des heures d'activité.",
    result:
      "Passage le soir, une fois par semaine. Sols, sanitaires et espaces communs.",
    description:
      "Passage chaque semaine, le soir, hors des heures de bureau. Sols, sanitaires et espaces communs.",
    image: "/images/realisations/bureaux.jpg",
  },
  {
    id: "fin-bail-fribourg",
    title: "Remise en état fin de bail",
    service: "Nettoyage fin de bail",
    location: "Fribourg",
    clientType: "Régie immobilière",
    problem:
      "Appartement 4.5 pièces en fin de bail. Checklist de la régie pour l'état des lieux.",
    result:
      "État des lieux validé du premier coup. Pas de retenue sur la garantie locative.",
    description:
      "Appartement 4.5 pièces. Cuisine, sanitaires et vitres.",
    image: "/images/realisations/fin-de-bail.jpg",
  },
  {
    id: "chantier-morges",
    title: "Nettoyage après rénovation",
    service: "Nettoyage après chantier",
    location: "Morges",
    clientType: "Promoteur",
    problem:
      "Remise en état complète après rénovation d'un immeuble, poussières fines sur toutes les surfaces.",
    result:
      "Livraison dans les délais convenus. Poussières de chantier retirées.",
    description:
      "Poussières de construction retirées avant livraison au propriétaire.",
    image: "/images/realisations/salle-de-bain.jpg",
  },
  {
    id: "vitres-romont",
    title: "Vitres et façades vitrées",
    service: "Nettoyage de vitres",
    location: "Romont",
    clientType: "Commerce",
    problem: "Vitrines de centre-ville encrassées.",
    result: "Vitrines lavées, intérieur et extérieur. Passage régulier.",
    description:
      "Nettoyage intérieur et extérieur de surfaces vitrées pour un commerce en centre-ville.",
  },
];

export const featuredRealisations: Realisation[] = [
  realisations.find((item) => item.id === "fin-bail-fribourg")!,
  realisations.find((item) => item.id === "bureaux-lausanne")!,
  realisations.find((item) => item.id === "chantier-morges")!,
];
