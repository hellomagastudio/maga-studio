// Tienda: productos digitales y colecciones de Canva.
// Para publicar un producto completa sus campos. Un campo vacío no se muestra
// y, mientras falten el nombre o el enlace, el botón queda desactivado.
// Los filtros solo muestran categorías que tienen al menos un producto.
//   name:  { es, en }       nombre del producto
//   images: ['tienda-...']  ids de src/data/images.json (la primera es la portada; el resto se ven con los puntos)
//   price: { es, en }       ej. { es: 'USD 15', en: 'USD 15' }
//   url:   enlace de compra o descarga (Canva, Gumroad, Hotmart, etc.)
//   type:  'compra' | 'descarga'
export const categories = [
  { key: 'canva', label: { es: 'Plantillas de Canva', en: 'Canva templates' } },
  { key: 'digital', label: { es: 'Productos digitales', en: 'Digital products' } },
  { key: 'kits', label: { es: 'Kits de marca', en: 'Brand kits' } },
  { key: 'video', label: { es: 'Plantillas de video', en: 'Video templates' } },
  { key: 'gratis', label: { es: 'Recursos gratuitos', en: 'Free resources' } },
];

const empty = (category, type) => ({ category, type, name: '', images: [], price: '', url: '' });

export const products = [
  {
    category: 'canva',
    type: 'descarga',
    name: { es: 'Christmas Collection', en: 'Christmas Collection' },
    images: ['tienda-christmas-collection-portada', 'tienda-christmas-collection-mockup', 'tienda-christmas-collection-grid', 'tienda-christmas-collection-canva'],
    price: '',
    url: 'https://www.canva.com/p/magastudio/',
  },
  {
    category: 'canva',
    type: 'descarga',
    name: { es: 'Plantillas Podcast', en: 'Podcast templates' },
    images: ['tienda-plantillas-podcast-portada', 'podcast-1', 'podcast-2', 'podcast-3', 'podcast-4', 'podcast-5', 'podcast-6'],
    price: '',
    url: 'https://canva.link/d4bv89waj4tfsuu',
  },
  empty('video', 'compra'),
  empty('gratis', 'descarga'),
];
