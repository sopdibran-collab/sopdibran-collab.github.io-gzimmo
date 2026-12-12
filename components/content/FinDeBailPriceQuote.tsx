import { cn } from "@/lib/utils";

type FinDeBailPriceQuoteProps = {
  className?: string;
};

/**
 * Intention « prix » : devis gratuit au téléphone, pas de calculateur.
 */
export function FinDeBailPriceQuote({ className }: FinDeBailPriceQuoteProps) {
  return (
    <div className={cn("border-t-2 border-accent pt-8", className)}>
      <h2 className="font-display text-display-lg text-foreground">
        Prix d&apos;un nettoyage de fin de bail
      </h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Le prix dépend du nombre de pièces, de l&apos;état, de la checklist de la
        régie et de la date de l&apos;état des lieux. Il n&apos;y a pas de tarif affiché
        en ligne. Appelez, décrivez le bien et le délai. Devis gratuit avant
        d&apos;intervenir.
      </p>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Ce premier échange permet aussi de vérifier la checklist de remise des clés et
        de caler l&apos;intervention. Le tarif convenu est le tarif final.
      </p>
    </div>
  );
}
