export function initRubrique() {
  // Filtres (de momento solo cambian el estado activo)
  const filters = document.querySelectorAll(".filters__item[aria-pressed]");
  filters.forEach((btn) =>
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      // TODO: filtrer les cards par type (Articles, Vidéos, Podcasts)
    }),
  );

  // «Voir plus d'articles»: montre 4 cards plus chaque fois
  const more = document.querySelector("[data-load-more]");
  if (!more) return;

  const updateButton = () => {
    more.hidden = document.querySelectorAll(".card[hidden]").length === 0;
  };

  more.addEventListener("click", () => {
    const hidden = [...document.querySelectorAll(".card[hidden]")];
    hidden.slice(0, 4).forEach((c) => (c.hidden = false));
    updateButton();
  });

  updateButton();
}
