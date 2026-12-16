// Marque l’élément de navigation correspondant à la page courante avec aria-current="page"
export function initNav() {
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach((a) => {
    const file = (a.getAttribute("href") || "").split("/").pop();
    if (file && file !== "#" && file === here)
      a.setAttribute("aria-current", "page");
  });
}
