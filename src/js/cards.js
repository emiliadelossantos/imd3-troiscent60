import { articles } from "./data/articles.js";

// La card se define UNA vez aquí
export function renderCard(
  { rubrique, titre, author, readTime, img, href },
  hidden = false,
) {
  const meta =
    author && author !== "Non indiqué"
      ? `${author} · ${readTime} min de lecture`
      : `${readTime} min de lecture`;

  return `
    <article class="card"${hidden ? " hidden" : ""}>
      <a class="card__link" href="${href}">
        <img class="card__img" src="${img}" alt="" loading="lazy" />
        <div class="card__text">
          <p class="card__eyebrow">${rubrique}</p>
          <h3 class="card__title">${titre}</h3>
          <p class="card__meta">${meta}</p>
        </div>
      </a>
    </article>`;
}

// Rellena cada grid que tenga el atributo data-cards
export function initCards() {
  document.querySelectorAll("[data-cards]").forEach((grid) => {
    const { rubrique, count, visible } = grid.dataset;

    let items = rubrique
      ? articles.filter((a) => a.rubrique === rubrique)
      : articles;
    if (count) items = items.slice(0, Number(count));

    const shown = visible ? Number(visible) : items.length;
    grid.innerHTML = items
      .map((item, i) => renderCard(item, i >= shown))
      .join("");
  });
}
