import { layout } from '../templates/layout.mjs';
import { img, arrow, star, esc, closing } from '../templates/components.mjs';
import { categories, products } from '../data/shop.mjs';

export function shopPage(ctx) {
  const { t, pick } = ctx;
  const card = (p) => {
    const ready = p.name && p.url;
    const action = p.type === 'descarga' ? t('Descargar', 'Download') : t('Comprar', 'Buy');
    return `
  <article class="product reveal" data-cat="${p.category}">
    <div class="product__media"${p.images.length > 1 ? ' data-product-gallery' : ''}>
      ${p.images.length ? p.images.map((id, k) => img(ctx, id, { cls: `product__img${k ? '' : ' is-on'}`, alt: k ? '' : esc(pick(p.name)) })).join('') : `<div class="placeholder-frame" aria-hidden="true">${star({ size: 30 })}</div>`}
      ${p.images.length > 1 ? `<div class="product__dots">${p.images.map((_, k) => `<button type="button" class="product__dot${k ? '' : ' is-on'}" data-dot="${k}" aria-label="${t('Ver imagen', 'Show image')} ${k + 1}"${k ? '' : ' aria-current="true"'}></button>`).join('')}</div>` : ''}
      <span class="product__cat">${pick(categories.find((c) => c.key === p.category).label)}</span>
    </div>
    ${p.name ? `<h3 class="h3 product__name">${esc(pick(p.name))}</h3>` : ''}
    ${p.price ? `<p class="product__price">${esc(pick(p.price))}</p>` : p.category === 'gratis' ? `<p class="product__price">${t('Descarga gratuita', 'Free download')}</p>` : ''}
    ${ready ? `<a class="btn btn--dark" href="${p.url}" target="_blank" rel="noopener">${action} ${arrow()}</a>` : `<span class="btn btn--dark is-disabled" aria-disabled="true">${action}</span>`}
  </article>`;
  };
  // Solo las categorías que tienen productos
  const cats = categories.filter((c) => products.some((p) => p.category === c.key));
  const body = `
<section class="band band--dark page-hero">
  <div class="container">
    <p class="label reveal">${t('Tienda', 'Shop')}</p>
    <h1 class="display shop-title reveal">${t('Recursos <em>mágicos</em>', 'Magical <em>resources</em>')}</h1>
    <p class="lead page-hero__lead reveal">${t('Mis productos digitales y colecciones de Canva para que tu marca se vea bien todos los días.', 'My digital products and Canva collections to help your brand look good every day.')}</p>
  </div>
</section>
<section class="band band--cream" aria-labelledby="shop-title">
  <div class="container">
    <h2 class="visually-hidden" id="shop-title">${t('Productos', 'Products')}</h2>
    <div class="filters" role="group" aria-label="${t('Categorías', 'Categories')}" data-shop-filters>
      <button type="button" class="filter is-active" data-filter="all" aria-pressed="true">${t('Todo', 'All')}</button>
      ${cats.map((c) => `<button type="button" class="filter" data-filter="${c.key}" aria-pressed="false">${pick(c.label)}</button>`).join('')}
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
