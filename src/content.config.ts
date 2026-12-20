/**
 * Vaste velden voor inhoud die zich herhaalt (vergelijkbaar met ACF-veldgroepen).
 * Enkel gebruiken waar het zinvol is: diensten, realisaties, blog, team…
 * Eenmalige pagina's (homepage, over ons) bouw je gewoon vrij in src/pages.
 *
 * Elk item = één markdownbestand in src/content/<collectie>/.
 * Bestanden die met _ beginnen worden genegeerd (handig voor drafts).
 * Ongebruikte collecties mag je per klant gewoon weghalen.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const diensten = defineCollection({
  loader: glob({ base: './src/content/diensten', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),
    /** Tekst op de dienstkaart (de vorige site toonde de eerste 20 woorden van de omschrijving) */
    kaart: z.string(),
    /** Meta description */
    summary: z.string().max(170),
    /** Bestandsnaam in src/assets/ voor de bannerfoto */
    foto: z.string(),
    fotoAlt: z.string(),
    /** Benaming in de keuzelijst van het formulier */
    formulier: z.string(),
    /** Icoon op de dienstkaart (naam uit src/components/ui/Icon.astro) */
    icoon: z.enum(['zap', 'house-cog', 'wifi']).default('zap'),
    order: z.number().default(0),
    seoTitle: z.string().optional(),
    /** Optionele voor-en-na-sectie */
    voorNa: z
      .object({
        titel: z.string(),
        tekst: z.string(),
        voor: z.string(),
        voorAlt: z.string(),
        na: z.string(),
        naAlt: z.string(),
      })
      .optional(),
  }),
});

export const collections = { diensten };
