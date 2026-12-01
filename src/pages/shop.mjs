import { layout } from '../templates/layout.mjs';
import { arrow, star, esc, todo, closing } from '../templates/components.mjs';
import { categories, products } from '../data/shop.mjs';

export function shopPage(ctx) {
  const { t, pick } = ctx;
  const card = (p) => {
    const ready = p.name && p.url;
    const action = p.type === 'descarga' ? t('Descargar', 'Download') : t('Comprar', 'Buy');
    return `
  <article class="product reveal" data-cat="${p.category}">
    <div class="product__media">
      ${p.image ? `<img src="${p.image}" alt="${esc(pick(p.name))}" loading="lazy">` : `<div class="placeholder-frame">${star({ size: 30 })}<span>${t('Imagen del producto', 'Product image')}</span></div>`}
      <span class="product__cat">${pick(categories.find((c) => c.key === p.category).label)}</span>
    </div>
    <h3 class="h3 product__name">${p.name ? esc(pick(p.name)) : todo(ctx, t('nombre', 'name'))}</h3>
    <p class="product__price">${p.type === 'descarga' && !p.price ? t('Descarga gratuita', 'Free download') : p.price ? esc(pick(p.price)) : todo(ctx, t('precio', 'price'))}</p>
    ${ready ? `<a class="btn btn--dark" href="${p.url}" target="_blank" rel="noopener">${action} ${arrow()}</a>` : `<span class="btn btn--dark is-disabled" aria-disabled="true">${action}</span>`}
  </article>`;
  };
  const body = `
<section class="band band--dark page-hero">
  <div class="container">
    <p class="label reveal">${t('Tienda', 'Shop')}</p>
    <h1 class="display reveal">${t('Recursos con <em>magia</em>', 'Resources with <em>magic</em>')}</h1>
    <p class="lead page-hero__lead reveal">${t('Mis productos digitales y colecciones de Canva para que tu marca se vea bien todos los días.', 'My digital products and Canva collections to help your brand look good every day.')}</p>
  </div>
</section>
<section class="band band--cream" aria-labelledby="shop-title">
  <div class="container">
    <h2 class="visually-hidden" id="shop-title">${t('Productos', 'Products')}</h2>
    <div class="filters" role="group" aria-label="${t('Categorías', 'Categories')}" data-shop-filters>
      <button type="button" class="filter is-active" data-filter="all" aria-pressed="true">${t('Todo', 'All')}</button>
      ${categories.map((c) => `<button type="button" class="filter" data-filter="${c.key}" aria-pressed="false">${pick(c.label)}</button>`).join('')}
    </div>
    <p class="note reveal">${star({ size: 12 })} ${t('La tienda está en preparación: los productos aparecerán aquí muy pronto.', 'The shop is being prepared: products will appear here very soon.')}</p>
    <div class="shop-grid" data-shop-grid>${products.map(card).join('')}</div>
  </div>
</section>
${closing(ctx, { title: t('¿Buscas algo <em>a medida</em>?', 'Looking for something <em>custom</em>?'), tone: 'dark' })}`;
  return layout(ctx, {
    title: t('Tienda', 'Shop'),
    description: t('Productos digitales y colecciones de Canva de Maga Studio.', 'Digital products and Canva collections by Maga Studio.'),
    path: '/tienda/',
    bodyClass: 'page-shop',
    body,
  });
}
