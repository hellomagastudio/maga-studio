// Textos alternativos (accesibilidad y SEO) para cada imagen.
export const alts = {
  'bare-logo': 'Logotipo de Bare Skin en minúsculas sobre fondo blanco texturizado',
  'bare-serum': 'Modelo aplicando Essence Serum de Bare Skin junto al envase de Gentle Cleanser',
  'bare-stories': 'Historias de Instagram de Bare Skin con titulares y productos',
  'bare-routine': 'Pieza de campaña de Bare Skin: una rutina simple para cada tipo de piel',
  'onar-lineup': 'Línea de productos Onar presentada en tres láminas',
  'onar-products': 'Packaging de Onar: jabón, tubo, caja y frasco dispensador en blanco y negro',
  'onar-cards': 'Tarjetas de Onar con el logotipo horizontal y la versión apilada',
  'aire-logo': 'Logotipo de Aire en relieve sobre papel crema',
  'aire-moodboard': 'Moodboard de Aire con fotografía de lifestyle, lino y espacios de trabajo',
  'aire-cards': 'Tarjetas de presentación de Aire en crema y azul grisáceo',
  'aire-logo-blue': 'Logotipo de Aire en relieve sobre papel azul grisáceo',
  'habit-logo': 'Logotipo de The Habit Base sobre verde oliva',
  'habit-book': 'Wellness book de The Habit Base sobre un sillón de terciopelo verde',
  'habit-social': 'Retícula de publicaciones de Instagram de The Habit Base',
  'champagne-logo': 'Logotipo de Champagne Pages en azul empolvado sobre vino profundo',
  'champagne-monogram': 'Lámina del monograma de Champagne Pages con su explicación',
  'champagne-tablet': 'Manifestation Journal digital de Champagne Pages en una tablet',
  'champagne-planners': 'Weekly Planner, Daily Wellness Planner y Dream Life Planner de Champagne Pages',
  'botanical-box': 'Troquel de la caja de Botanical Repair Serum con ilustración botánica',
  'botanical-bottle': 'Frasco de Infused Rosewater con etiqueta ilustrada',
  'astro-desktop': 'Landing page de la joyería Astro en desktop',
  'astro-full': 'Página completa de la landing de Astro con sus secciones',
  'astro-phone': 'Landing page de Astro en un teléfono móvil',
  'social-hero': 'Retícula de publicaciones de Instagram sobre un teléfono',
  leis: 'Leis, fundadora y directora creativa de Maga Studio',
  'star-lilac': '',
  'star-lime': '',
};

const groups = {
  podcast: 'Publicación para Instagram de un podcast',
  fitness: 'Publicación para Instagram de un estudio de pilates',
  personal: 'Publicación para Instagram de marca personal',
  lifestyle: 'Publicación para Instagram de lifestyle en Medellín',
  reel: 'Portada del reel',
};

export function altFor(name) {
  if (name in alts) return alts[name];
  const key = name.split('-')[0];
  return groups[key] ? `${groups[key]} (${name.split('-').slice(1).join(' ')})` : '';
}
