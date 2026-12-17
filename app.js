const STORAGE_KEY = "udl_sin_filtro_publicaciones_v1";

const PUBLICACIONES_INICIALES = [
  {
    alias: "ANÓNIMO_024",
    fechaCreacion: "16/12/2026 19:20",
    categoria: "Experiencias",
    texto: "A veces la universidad nos deja historias que contar"
  },
  {
    alias: "ANÓNIMO_108",
    fechaCreacion: "16/12/2026 19:29",
    categoria: "Confesiones",
    texto: "Estaría bueno tener un espacio para compartir nuestras opiniones."
  }
];

const feedEl = document.getElementById("feed");

function cargarPublicaciones() {
  const guardadas = localStorage.getItem(STORAGE_KEY);
  if (!guardadas) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(PUBLICACIONES_INICIALES));
    return [...PUBLICACIONES_INICIALES];
  }
  return JSON.parse(guardadas);
}

function escaparHtml(valor) {
  const div = document.createElement("div");
  div.textContent = valor || "";
  return div.innerHTML;
}

function renderizarPublicaciones() {
  const publicaciones = cargarPublicaciones();

  if (!publicaciones.length) {
    feedEl.innerHTML = `
      <div class="post">
        <p>No hay publicaciones disponibles por el momento.</p>
      </div>
    `;
    return;
  }

  feedEl.innerHTML = publicaciones
    .map(
      (p) => `
      <div class="post">
        <div class="post-header">
          <span class="alias">${escaparHtml(p.alias)}</span>
          <div class="meta-publicacion">
            ${p.fechaCreacion ? `<span class="fecha">${escaparHtml(p.fechaCreacion)}</span>` : ""}
            <span class="category">${escaparHtml(p.categoria)}</span>
          </div>
        </div>
        <p>${escaparHtml(p.texto)}</p>
      </div>
    `
    )
    .join("");
}

renderizarPublicaciones();