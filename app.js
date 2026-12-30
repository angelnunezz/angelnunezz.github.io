// Lógica de la web. No hace falta tocar este archivo para cambiar el contenido:
// todo el texto está en contenido.js.

const UI = {
  es: {
    resumen: "Resumen", sobreMi: "Sobre mí", proyectos: "Proyectos", experiencia: "Experiencia",
    formacion: "Formación", logros: "Logros", habilidades: "Habilidades", competencias: "Competencias", herramientas: "Herramientas", idiomas: "Idiomas",
    contactoTitulo: "¿Hablamos?",
    contactoTexto: "Estoy abierto a oportunidades en finanzas en cualquier ciudad. Escríbeme: normalmente respondo en pocas horas y siempre en menos de 24.",
    respuesta: "Respuesta en menos de 24 h",
    meta: (c) => ({ proyectos: `${c.proyectos.length} ${c.proyectos.length === 1 ? "proyecto" : "proyectos"}`, experiencia: `${c.experiencia.length} experiencias`, formacion: `${c.formacion.length} títulos`, logros: `${c.logros.length} ${c.logros.length === 1 ? "logro" : "logros"}` }),
    escribeme: "Escríbeme", llamame: "Llámame", lblEmail: "Email", lblTel: "Teléfono", lblNac: "Fecha de nacimiento", descargarCV: "Descargar CV", verLinkedin: "LinkedIn", verProyecto: "Ver proyecto", verCert: "Ver certificado", cerrar: "Cerrar",
    nav: [["sobre-mi", "Sobre mí"], ["experiencia", "Experiencia"], ["contacto", "Contacto"]]
  },
  en: {
    resumen: "Overview", sobreMi: "About me", proyectos: "Projects", experiencia: "Experience",
    formacion: "Education", logros: "Achievements", habilidades: "Skills", competencias: "Key skills", herramientas: "Tools", idiomas: "Languages",
    contactoTitulo: "Let's talk.",
    contactoTexto: "I'm open to finance opportunities in any city. Drop me a line: I usually reply within a few hours, and always within 24.",
    respuesta: "Reply within 24 h",
    meta: (c) => ({ proyectos: `${c.proyectos.length} ${c.proyectos.length === 1 ? "project" : "projects"}`, experiencia: `${c.experiencia.length} roles`, formacion: `${c.formacion.length} qualifications`, logros: `${c.logros.length} ${c.logros.length === 1 ? "achievement" : "achievements"}` }),
    escribeme: "Email me", llamame: "Call me", lblEmail: "Email", lblTel: "Phone", lblNac: "Date of birth", descargarCV: "Download CV", verLinkedin: "LinkedIn", verProyecto: "View project", verCert: "View certificate", cerrar: "Close",
    nav: [["sobre-mi", "About"], ["experiencia", "Experience"], ["contacto", "Contact"]]
  }
};

const C = CONTENIDO;
// Versión de la publicación (sale de index.html) para que el móvil descargue siempre lo último
const VERSION = (document.querySelector('script[src^="app.js"]')?.getAttribute("src").split("v=")[1]) || "";
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Edad calculada a partir de "nacimiento" (año-mes), para no tener que actualizarla a mano
function edad() {
  const [y, m] = (C.nacimiento || "").split("-").map(Number);
  if (!y) return "";
  const now = new Date();
  return now.getFullYear() - y - (now.getMonth() + 1 < m ? 1 : 0);
}

// ---- Certificados ----
function certBtn(item, t) {
  return item.certificado
    ? `<button class="cert-btn" data-cert="${esc(item.certificado)}" data-title="${esc((item.titulo[document.documentElement.lang] || ""))}">${t.verCert} →</button>`
    : "";
}
function abrirCert(ruta, titulo) {
  const esPdf = /\.pdf$/i.test(ruta);
  $("cert-title").textContent = titulo;
  $("cert-open").href = ruta;
  $("cert-body").innerHTML = esPdf
    ? `<iframe src="${esc(ruta)}#view=FitH" title="${esc(titulo)}"></iframe>`
    : `<img src="${esc(ruta)}" alt="${esc(titulo)}">`;
  $("cert-modal").hidden = false;
  document.body.classList.add("locked");
}
function cerrarCert() {
  $("cert-modal").hidden = true;
  $("cert-body").innerHTML = "";
  document.body.classList.remove("locked");
}
document.addEventListener("click", (e) => {
  const b = e.target.closest(".cert-btn");
  if (b) { e.stopPropagation(); abrirCert(b.dataset.cert, b.dataset.title); }
  if (e.target.id === "cert-modal" || e.target.closest("#cert-close")) cerrarCert();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("cert-modal").hidden) cerrarCert(); });

function initials(name) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
}

function buttons(lang) {
  const t = UI[lang];
  return `
    <a class="btn primary" href="mailto:${esc(C.email)}">${t.escribeme}</a>
    <a class="btn" href="${esc(C.cv[lang])}?v=${VERSION}" target="_blank" rel="noopener">${t.descargarCV}</a>
    <a class="btn" href="${esc(C.linkedin)}" target="_blank" rel="noopener">${t.verLinkedin}</a>`;
}

function render(lang) {
  const t = UI[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => (el.textContent = t[el.dataset.t]));
  document.querySelectorAll(".lang-switch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));

  $("nav-name").textContent = C.nombre;
  $("nav-links").innerHTML = t.nav.map(([id, label]) => `<a href="#${id}">${label}</a>`).join("");

  $("avatar").innerHTML = C.foto
    ? `<img src="${esc(C.foto)}" alt="${esc(C.nombre)}">`
    : `<span>${esc(initials(C.nombre))}</span>`;
  $("status").textContent = C.portada.estado[lang];
  $("hero-hello").innerHTML = esc(C.portada.saludo[lang]).replace(esc(C.nombreCorto), `<span class="silver-text">${esc(C.nombreCorto)}</span>`);
  $("hero-title").textContent = C.portada.titular[lang];
  $("hero-intro").textContent = C.portada.intro[lang];
  $("hero-actions").innerHTML = buttons(lang);

  $("summary").innerHTML = C.resumen.map((r) => `
    <li class="row">
      <div class="row-main"><span class="row-label">${esc(r.etiqueta[lang])}</span><span class="row-value">${esc(r.valor[lang])}</span></div>
      <span class="row-side">${esc(r.detalle[lang])}</span>
    </li>`).join("");

  $("about").innerHTML = C.sobreMi[lang].map((p) => `<p>${esc(p.replace("{edad}", edad()))}</p>`).join("");

  $("achievements").innerHTML = C.logros.map((l) => `
    <article class="achievement">
      <div class="ach-head"><h3>${esc(l.titulo[lang])}</h3>${l.detalle[lang] ? `<span class="pill">${esc(l.detalle[lang])}</span>` : ""}</div>
      <p>${esc(l.texto[lang])}</p>
      ${certBtn(l, t)}
    </article>`).join("");

  $("projects").innerHTML = C.proyectos.map((p) => `
    <article class="card">
      <span class="pill">${esc(p.estado[lang])}</span>
      <h3>${esc(p.titulo[lang])}</h3>
      <p>${esc(p.texto[lang])}</p>
      <div class="chips small">${(lang === "en" ? p.etiquetasEn : p.etiquetas).map((e) => `<span class="chip">${esc(e)}</span>`).join("")}</div>
      ${p.enlace ? `<a class="link" href="${esc(p.enlace)}" target="_blank" rel="noopener">${t.verProyecto} →</a>` : ""}
    </article>`).join("");

  $("experience").innerHTML = C.experiencia.map((e) => `
    <li>
      <div class="tl-head">
        <h3>${esc(e.puesto[lang])}</h3>
        ${e.fechas[lang] ? `<span class="row-side">${esc(e.fechas[lang])}</span>` : ""}
      </div>
      ${e.empresa ? `<p class="tl-company">${esc(e.empresa)}</p>` : ""}
      <p>${esc(e.texto[lang])}</p>
    </li>`).join("");

  $("education").innerHTML = C.formacion.map((f) => `
    <li class="row">
      <div class="row-main"><span class="row-value">${esc(f.titulo[lang])}</span>${f.centro ? `<span class="row-label">${esc(f.centro)}</span>` : ""}${certBtn(f, t)}</div>
      ${f.fechas[lang] ? `<span class="row-side">${esc(f.fechas[lang])}</span>` : ""}
    </li>`).join("");

  $("skills").innerHTML = C.competencias[lang].map((s) => `<span class="chip">${esc(s)}</span>`).join("");

  $("tools").innerHTML = C.herramientas.map((h) => `
    <li class="row"><span class="row-value">${esc(h.nombre)}</span><span class="row-side muted">${esc(h.detalle[lang])}</span></li>`).join("");

  $("languages").innerHTML = C.idiomas.map((i) => `
    <li class="row"><span class="row-value">${esc(i.idioma[lang])}</span><span class="row-side">${esc(i.nivel[lang])}</span></li>`).join("");

  const metas = t.meta(C);
  document.querySelectorAll("[data-meta]").forEach((el) => (el.textContent = metas[el.dataset.meta] || ""));
  $("response").textContent = t.respuesta;
  const tel = C.telefono ? C.telefono.replace(/\s/g, "") : "";
  $("contact-details").innerHTML = [
    [t.lblEmail, `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`],
    C.telefono ? [t.lblTel, `<a href="tel:+34${esc(tel)}">${esc(C.telefono)}</a>`] : null,
  ].filter(Boolean).map(([k, v]) => `<li><span>${k}</span>${v}</li>`).join("");
  $("cert-close").textContent = t.cerrar;
  $("contact-actions").innerHTML = buttons(lang).replace("</a>", "</a>" + (C.telefono ? `<a class="btn" href="tel:+34${esc(tel)}">${t.llamame}</a>` : ""));
  $("footer").innerHTML = `<span>© ${new Date().getFullYear()} ${esc(C.nombre)}</span><a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`;
}

function setLang(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) {}
  render(lang);
  $("gate").hidden = true;
  document.body.classList.remove("locked");
}

// ---- Pestañas desplegables ----
function toggleAcc(sec, open) {
  const isOpen = open ?? !sec.classList.contains("open");
  sec.classList.toggle("open", isOpen);
  sec.querySelector(".acc-head").setAttribute("aria-expanded", isOpen);
}
document.querySelectorAll(".acc-head").forEach((h) => h.addEventListener("click", () => toggleAcc(h.closest(".acc"))));
// Los enlaces del menú abren la pestaña correspondiente
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const sec = document.querySelector(a.getAttribute("href"));
  if (sec && sec.classList.contains("acc")) toggleAcc(sec, true);
});

if (C.foto) $("gate-photo").innerHTML = `<img src="${esc(C.foto)}" alt="${esc(C.nombre)}">`;

document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

if (C.banner) dibujarBanner($("banner"), C.banner); else $("banner").remove();

// Idioma: ?lang=en en la URL > elección guardada > pantalla de elección
const fromUrl = new URLSearchParams(location.search).get("lang");
let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) {}
const initial = UI[fromUrl] ? fromUrl : UI[saved] ? saved : null;

if (initial) {
  render(initial);
} else {
  render((navigator.language || "es").startsWith("es") ? "es" : "en");
  $("gate").hidden = false;
  document.body.classList.add("locked");
}
