const SUPABASE_URL = "https://rrqvuqsjjcxzshezhweo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_9Gkku8vMKh4useoRjr6ZsQ_FB1xZXfQ";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const feedEl = document.getElementById("feed");
const postForm = document.getElementById("postForm");

function generarAlias() {
  const num = Math.floor(100 + Math.random() * 900);
  return `ANÓNIMO_${num}`;
}

function formatearFechaActual() {
  const ahora = new Date();
  const dd = String(ahora.getDate()).padStart(2, "0");
  const mm = String(ahora.getMonth() + 1).padStart(2, "0");
  const yyyy = ahora.getFullYear();
  const hh = String(ahora.getHours()).padStart(2, "0");
  const min = String(ahora.getMinutes()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
}

function escaparHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function renderizarPublicaciones(items) {
  if (!feedEl) return;

  if (!items || items.length === 0) {
    feedEl.innerHTML = `<p class="empty-feed">Aún no hay publicaciones. ¡Sé el primero en compartir algo!</p>`;
    return;
  }

  feedEl.innerHTML = items
    .map(
      (pub) => `
      <article class="post">
        <div class="post-meta">
          <span class="alias">${escaparHTML(pub.alias)}</span>
          <span class="post-info">${escaparHTML(pub.fecha)} &middot; ${escaparHTML(pub.categoria)}</span>
        </div>
        <p class="post-text">${escaparHTML(pub.texto)}</p>
      </article>
    `
    )
    .join("");
}

async function cargarPublicaciones() {
  if (!feedEl) return;

  const { data, error } = await supabaseClient
    .from("confesiones")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(30);

  if (error) {
    console.error("Error al cargar confesiones:", error);
    feedEl.innerHTML = `<p class="empty-feed">No se pudieron cargar las publicaciones en este momento.</p>`;
    return;
  }

  renderizarPublicaciones(data);
}

if (postForm) {
  postForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const categoriaEl = document.getElementById("categoria");
    const textoEl = document.getElementById("texto");
    const submitBtn = postForm.querySelector('button[type="submit"]');

    const categoria = categoriaEl.value.trim();
    const texto = textoEl.value.trim();

    if (!categoria || !texto) return;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "PUBLICANDO...";
    }

    const nuevaPublicacion = {
      alias: generarAlias(),
      categoria,
      texto,
      fecha: formatearFechaActual()
    };

    const { error } = await supabaseClient
      .from("confesiones")
      .insert([nuevaPublicacion]);

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "PUBLICAR ANÓNIMAMENTE";
    }

    if (error) {
      console.error("Error al publicar:", error);
      alert("Hubo un error al enviar tu publicación. Intenta de nuevo.");
      return;
    }

    postForm.reset();
    await cargarPublicaciones();
  });
}

cargarPublicaciones();