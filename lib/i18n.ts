export type Locale = 'en' | 'es';
/** Pages that exist in both languages, paired for hreflang and the toggle. */
export const routePairs: { en: string; es: string }[] = [
  { en: '/', es: '/es' },
  { en: '/care', es: '/es/cuidado' },
  { en: '/new-patients', es: '/es/nuevos-pacientes' },
  { en: '/contact', es: '/es/visitanos' },
  { en: '/chiropractic-care', es: '/es/quiropractica' },
  { en: '/acupuncture', es: '/es/acupuntura' },
  { en: '/cox-spinal-decompression', es: '/es/descompresion-cox' },
  { en: '/sports-chiropractic', es: '/es/quiropractica-deportiva' },
  { en: '/exercise-recovery', es: '/es/recuperacion' },
  { en: '/soft-tissue-therapy', es: '/es/terapia-de-tejidos-blandos' },
  { en: '/back-pain', es: '/es/dolor-de-espalda' },
  { en: '/neck-pain', es: '/es/dolor-de-cuello' },
  { en: '/sciatica', es: '/es/ciatica' },
  { en: '/about-us', es: '/es/conozca-al-dr-frankie' },
];
/**
 * The URL the host actually serves. Netlify answers /care with a redirect to
 * /care/, so canonicals, hreflang, the sitemap and internal links all have to
 * use the slashed form or they point Google at a redirect.
 */
export function withSlash(path: string) {
  const [route, hash] = path.split('#');
  const slashed = route.endsWith('/') ? route : `${route}/`;
  return hash ? `${slashed}#${hash}` : slashed;
}
export function pairFor(path: string) {
  return routePairs.find((pair) => pair.en === path || pair.es === path);
}
/**
 * hreflang map for a translated page. Untranslated pages get nothing, so we
 * never point Google at a language that does not exist.
 */
export function languageAlternates(path: string) {
  const pair = pairFor(path);
  if (!pair) return undefined;
  return {
    'en-US': withSlash(pair.en),
    'es-US': withSlash(pair.es),
    'x-default': withSlash(pair.en),
  };
}
/** The other language's URL for the header toggle, or null if untranslated. */
export function counterpart(path: string): { href: string; to: Locale } | null {
  const pair = pairFor(path);
  if (!pair) return null;
  return path === pair.es
    ? { href: pair.en, to: 'en' }
    : { href: pair.es, to: 'es' };
}
export const uiEs = {
  book: 'Reservar una cita',
  breadcrumbHome: 'Inicio',
  breadcrumbCare: 'Nuestro cuidado',
  faqEyebrow: 'Antes de su visita',
  faqTitle: 'Algunas buenas preguntas.',
  keepExploring: 'Siga explorando',
  learnMore: 'Más información',
  disclaimer:
    'Información general únicamente. Se necesita un examen individual para recomendar un tratamiento. En caso de emergencia médica, llame al 911.',
};
