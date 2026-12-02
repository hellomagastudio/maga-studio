import { layout } from '../templates/layout.mjs';
import { arrow, star, esc, closing } from '../templates/components.mjs';
import { categories, products } from '../data/shop.mjs';

export function shopPage(ctx) {
  const { t, pick } = ctx;
  // Tarjeta: imagen 4:5 (la segunda aparece al pasar el mouse), categoría, nombre y botón "Comprar".
  // Sin precio ni campos vacíos. Si la imagen aún no existe, se ve un espacio de color de la paleta.
  const picture = (im, k, name) => `<img class="product__img${k ? ' product__img--hover' : ''}" src="${im.file.src}" width="${im.file.w}" height="${im.file.h}" alt="${k ? '' : esc(name)}" loading="lazy" decoding="async" style="object-position:${im.focus}">`;
  const card = (p) => `
  <article class="product reveal" data-cat="${p.category}">
    <div class="product__media${p.images.length ? '' : ' product__media--empty'}${p.images.length > 1 ? ' has-hover' : ''}">
      ${p.images.slice(0, 2).map((im, k) => picture(im, k, pick(p.name))).join('')}
      <span class="product__cat">${pick(categories.find((c) => c.key === p.category).label)}</span>
    </div>
    <h3 class="product__name">${esc(pick(p.name))}</h3>
    ${p.url ? `<a class="btn btn--dark" href="${esc(p.url)}" target="_blank" rel="noopener">${p.action === 'descargar' ? t('Descargar', 'Download') : t('Comprar', 'Buy')} ${arrow()}<span class="visually-hidden">: ${esc(pick(p.name))}</span></a>` : ''}
  </article>`;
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
    <div class="shop-grid" data-shop-grid style="--n:${products.length}">${products.map(card).join('')}</div>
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
