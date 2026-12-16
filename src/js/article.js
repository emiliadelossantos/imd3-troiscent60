const fmt = (s) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function initArticle() {
  // Compartir: menú nativo del móvil o, si no existe, copia el enlace
  document
    .querySelector("[data-share]")
    ?.addEventListener("click", async () => {
      const data = { title: document.title, url: location.href };
      if (navigator.share) {
        navigator.share(data).catch(() => {});
        return;
      }
      await navigator.clipboard?.writeText(location.href);
    });

  // Lire plus tard: alterna el estado pulsado
  const bookmark = document.querySelector("[data-bookmark]");
  bookmark?.addEventListener("click", () => {
    const pressed = bookmark.getAttribute("aria-pressed") === "true";
    bookmark.setAttribute("aria-pressed", String(!pressed));
  });

  // Reproductor de audio
  const player = document.querySelector("[data-player]");
  if (!player) return;

  const audio = player.querySelector("audio");
  const btn = player.querySelector("[data-play]");
  const seek = player.querySelector("[data-seek]");
  const time = player.querySelector("[data-time]");

  btn.addEventListener("click", () =>
    audio.paused ? audio.play() : audio.pause(),
  );
  audio.addEventListener("play", () =>
    btn.setAttribute("aria-pressed", "true"),
  );
  audio.addEventListener("pause", () =>
    btn.setAttribute("aria-pressed", "false"),
  );
  audio.addEventListener(
    "loadedmetadata",
    () => (time.textContent = fmt(audio.duration)),
  );
  audio.addEventListener("timeupdate", () => {
    seek.value = (audio.currentTime / audio.duration) * 100 || 0;
    time.textContent = fmt(audio.currentTime);
  });
  seek.addEventListener("input", () => {
    audio.currentTime = (seek.value / 100) * audio.duration;
  });
}
