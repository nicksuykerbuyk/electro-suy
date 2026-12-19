/**
 * Foto's van de vorige site staan in src/assets/ onder hun oorspronkelijke bestandsnaam.
 * photo('Electro-Suy.jpeg') geeft de afbeelding terug, of undefined als ze er (nog) niet is.
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/*.{jpeg,jpg,png,webp}', { eager: true });

export const photo = (name: string): ImageMetadata | undefined => files[`/src/assets/${name}`]?.default;
