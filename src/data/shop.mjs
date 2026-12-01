// Tienda: productos digitales y colecciones de Canva.
// Para publicar un producto completa sus campos. Mientras un campo esté vacío,
// el sitio lo muestra como "Por completar" y el botón queda desactivado.
//   name:  { es, en }       nombre del producto
//   image: '/assets/shop/mi-producto.webp'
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

const empty = (category, type) => ({ category, type, name: '', image: '', price: '', url: '' });

export const products = [
  empty('canva', 'compra'), empty('canva', 'compra'),
  empty('digital', 'compra'), empty('digital', 'compra'),
  empty('kits', 'compra'), empty('kits', 'compra'),
  empty('video', 'compra'), empty('video', 'compra'),
  empty('gratis', 'descarga'), empty('gratis', 'descarga'),
];
