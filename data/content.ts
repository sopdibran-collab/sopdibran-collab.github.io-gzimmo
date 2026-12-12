import { company } from "./company";

export const whyItems = [
  "Gzimmo Sàrl est une entreprise de nettoyage à Romont, pas une régie immobilière.",
  "Nous travaillons pour des régies, des propriétaires et des promoteurs.",
  "Checklist de fin de bail. Devis avant le passage.",
  `Plus de ${company.teamExperienceYears} ans d'expérience dans le nettoyage`,
  "Produits fournis : parquet, carrelage, inox et verre.",
  "Basés à Romont, réponse sous 24 h dans les cantons de Fribourg et de Vaud.",
  "Garantie de remise de bail sur nos prestations fin de bail",
];

export const stats = [
  { value: `${company.teamExperienceYears}+`, label: "ans dans le métier" },
  { value: "24 h", label: "pour répondre à un devis" },
  { value: "7", label: "prestations au catalogue" },
] as const;
