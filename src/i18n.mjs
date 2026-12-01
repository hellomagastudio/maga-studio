// Español / inglés. El español vive en la raíz y el inglés en /en/.
export const LANGS = ['es', 'en'];

export function makeCtx(lang, version) {
  const t = (es, en) => (lang === 'en' ? en ?? es : es);
  const u = (path) => (lang === 'en' ? '/en' + path : path);
  // Elige el texto de un objeto { es, en } o devuelve el valor tal cual.
  const pick = (v) => (v && typeof v === 'object' && 'es' in v ? (lang === 'en' ? v.en ?? v.es : v.es) : v);
  return { lang, version, t, u, pick };
}

export const altPath = (lang, path) => (lang === 'en' ? path : '/en' + path);
