// Colecciones: redes sociales (por nicho) y edición de video.
export const social = {
  slug: 'social-media',
  name: { es: 'Redes sociales', en: 'Social media' },
  intro: {
    es: 'Cada nicho pide un tono distinto. Diseño líneas visuales que pueden sentirse íntimas, energéticas, aspiracionales o espontáneas según la tipografía, el color y la fotografía.',
    en: 'Every niche needs its own tone. I design visual lines that can feel intimate, energetic, aspirational or spontaneous through type, colour and photography.',
  },
  niches: [
    { key: 'podcast', title: { es: 'Podcast', en: 'Podcast' }, images: ['podcast-1', 'podcast-2', 'podcast-3', 'podcast-4', 'podcast-5', 'podcast-6'] },
    { key: 'wellness', title: { es: 'Fitness y wellness', en: 'Fitness & wellness' }, images: ['fitness-1', 'fitness-2', 'fitness-3', 'fitness-4', 'fitness-5', 'fitness-6'] },
    { key: 'personal', title: { es: 'Marca personal', en: 'Personal brand' }, images: ['personal-1', 'personal-2', 'personal-3', 'personal-4', 'personal-5', 'personal-6', 'personal-7', 'personal-8', 'personal-9'] },
    { key: 'lifestyle', title: { es: 'Lifestyle', en: 'Lifestyle' }, images: ['lifestyle-1', 'lifestyle-2', 'lifestyle-3', 'lifestyle-4', 'lifestyle-5', 'lifestyle-6'] },
    { key: 'plantillas', title: { es: 'Content Creator', en: 'Content Creator' }, images: ['pf/redes-plantillas-instagram-01', 'pf/redes-plantillas-instagram-02', 'pf/redes-plantillas-instagram-03', 'pf/redes-plantillas-skincare-01'] },
    { key: 'navidad', title: { es: 'Navidad', en: 'Christmas' }, images: ['pf/redes-navidad-01', 'pf/redes-navidad-02', 'pf/redes-navidad-03', 'pf/redes-navidad-04', 'pf/redes-navidad-05'] },
  ],
};

export const reels = {
  slug: 'edicion-de-video',
  name: { es: 'Edición de video', en: 'Video editing' },
  intro: {
    es: 'Nueve formatos, nueve ritmos: edición pensada para retener, con subtítulos y tipografía integrados en la imagen.',
    en: 'Nine formats, nine rhythms: editing built to hold attention, with subtitles and type woven into the image.',
  },
  items: [
    { slug: 'tutoriales', label: { es: 'Tutoriales', en: 'Tutorials' } },
    { slug: 'contenido', label: { es: 'Contenido', en: 'Content' } },
    { slug: 'unboxing', label: { es: 'Unboxing', en: 'Unboxing' } },
    { slug: 'voice-over', label: { es: 'Voice over', en: 'Voice-over' } },
    { slug: 'promocion', label: { es: 'Promoción', en: 'Promo' } },
    { slug: 'bienestar', label: { es: 'Bienestar', en: 'Wellbeing' } },
    { slug: 'moda-lifestyle', label: { es: 'Moda y lifestyle', en: 'Fashion & lifestyle' } },
    { slug: 'inspiracional', label: { es: 'Inspiracional', en: 'Inspirational' } },
    { slug: 'ecommerce', label: { es: 'E-commerce', en: 'E-commerce' } },
  ],
};
