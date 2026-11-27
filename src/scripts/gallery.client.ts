const links = Array.from(
  document.querySelectorAll<HTMLAnchorElement>('[data-category-link]'),
);
const items = Array.from(
  document.querySelectorAll<HTMLElement>('[data-photo-item]'),
).map((element) => {
  const card = element.querySelector<HTMLAnchorElement>('[data-photo-card]');
  return {
    element,
    category: card?.dataset.photoCategory ?? '',
  };
});
const empty = document.querySelector<HTMLElement>('[data-gallery-empty]');
const budgetCta =
  document.querySelector<HTMLAnchorElement>('[data-budget-cta]');
const baseMeta = document.querySelector<HTMLMetaElement>('meta[name="app-base"]');
const appBase = (baseMeta?.content ?? '/').replace(/\/$/, '');

const knownSlugs = new Set(
  links
    .map((link) => link.dataset.categoryLink)
    .filter((slug): slug is string => Boolean(slug && slug !== 'todos')),
);

function setActiveLink(slug: string): void {
  for (const link of links) {
    const isActive = link.dataset.categoryLink === slug;
    link.classList.toggle('is-active', isActive);

    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

function updateBudgetCta(slug: string): void {
  if (!budgetCta) return;

  budgetCta.href =
    slug === 'todos'
      ? `${appBase}/contato/`
      : `${appBase}/contato/?categoria=${slug}`;
}

function updateEmptyState(slug: string): void {
  if (!empty) return;

  const visible = items.some((item) => !item.element.hidden);
  empty.hidden = slug === 'todos' || visible;
}

function show(slug: string, updateUrl = true): void {
  for (const item of items) {
    item.element.hidden = slug !== 'todos' && item.category !== slug;
  }

  setActiveLink(slug);
  updateBudgetCta(slug);
  updateEmptyState(slug);

  if (updateUrl) {
    const url = new URL(window.location.href);
    if (slug === 'todos') {
      url.searchParams.delete('categoria');
    } else {
      url.searchParams.set('categoria', slug);
    }
    window.history.pushState({ categoria: slug }, '', url);
  }

  document.dispatchEvent(
    new CustomEvent('gallery:change', { detail: { slug } }),
  );
}

for (const link of links) {
  link.addEventListener('click', (event) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    const slug = link.dataset.categoryLink;
    if (!slug) return;

    event.preventDefault();
    show(slug);
  });
}

window.addEventListener('popstate', () => {
  const requested = new URL(window.location.href).searchParams.get('categoria');
  show(requested && knownSlugs.has(requested) ? requested : 'todos', false);
});

const requestedOnLoad = new URL(window.location.href).searchParams.get(
  'categoria',
);

show(
  requestedOnLoad && knownSlugs.has(requestedOnLoad) ? requestedOnLoad : 'todos',
  false,
);
