import { company } from "@/data/company";
import { faq, type FaqItem } from "@/data/faq";

const { phoneDisplay, email } = company;

/** FAQ prix et fin de bail. Devis gratuit au téléphone. */
export const finDeBailPriceFaqs: FaqItem[] = [
  faq(
    "prix-fin-de-bail",
    "tarifs",
    "Quel est le prix d'un nettoyage de fin de bail ?",
    `Il n'y a pas de tarif affiché en ligne. Le prix dépend du logement, de son état et de ce que la régie exige à l'état des lieux. Appelez le ${phoneDisplay} : vous expliquez le logement, nous établissons un devis gratuit. ${email}`,
  ),
  faq(
    "devis-fin-de-bail",
    "tarifs",
    "Comment obtenir un devis gratuit pour un nettoyage de fin de bail ?",
    `Le plus simple est d'appeler le ${phoneDisplay}. Un premier échange (pièces, régie, date de remise des clés) suffit pour un devis gratuit, sans engagement. Le tarif convenu est le tarif final.`,
  ),
  faq(
    "garantie-etat-des-lieux",
    "qualite",
    "Que couvre la garantie d'état des lieux ?",
    "Si un point de la checklist n'est pas validé à l'état des lieux, nous revenons le corriger sans frais. Cela couvre les sanitaires, la cuisine, les joints, les vitres et les détails souvent relevés par les régies.",
  ),
  faq(
    "fin-de-bail-regie-zones",
    "zone",
    "Intervenez-vous à Fribourg, en Vaud et pour les régies ?",
    "Oui. Nous travaillons pour des locataires et des régies dans les cantons de Fribourg et de Vaud. Le passage suit la checklist de votre régie.",
  ),
  faq(
    "delai-fin-de-bail",
    "delais",
    "Combien de temps à l'avance réserver un nettoyage de fin de bail ?",
    `Dès que la date de remise des clés est connue. Nous répondons sous 24 h et nous fixons le passage selon notre planning. Appelez le ${phoneDisplay}.`,
  ),
];
