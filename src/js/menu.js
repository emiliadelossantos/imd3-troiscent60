export function initMenu() {
  const header = document.querySelector(".site-header");
  const burger = document.querySelector("[data-burger]");
  if (!header || !burger) return;

  const setOpen = (open) => {
    header.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  };

  burger.addEventListener("click", () => {
    setOpen(burger.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  // 1100 = $bp-desktop: al pasar a desktop se cierra el panel móvil
  window.matchMedia("(min-width: 1100px)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
}
