(() => {
"use strict";

/* ---------- Configuración de las pruebas ---------- */
const TESTS = {
  i27: {
    id: "i27",
    nombre: "PAES de Invierno · Admisión 2027",
    corto: "Invierno 2027",
    detalle: "Forma 151 · aplicada el 16 de junio de 2026 · prueba completa de 80 preguntas",
    pdf: "https://demre.cl/publicaciones/pdf/2027-26-06-16-paes-invierno-oficial-ciencias-biologia-p2027.pdf",
    clav: "https://demre.cl/publicaciones/pdf/2027-26-07-17-clavijero-paes-invierno-ciencias-biologia.pdf",
    completa: true,
    // Tabla oficial de transformación (clavijero DEMRE, Forma 151): puntaje P (0-75) → puntaje PAES
    tabla: [100,129,151,172,192,211,227,242,255,270,284,299,311,322,330,339,349,360,374,386,397,405,412,417,422,429,439,450,463,475,485,491,496,500,504,509,516,525,537,550,562,571,577,582,586,590,595,603,613,625,638,649,658,665,670,676,683,692,704,717,730,741,751,760,770,782,796,812,827,842,857,875,895,916,939,1000],
    minutos: 160
  },
  r26: {
    id: "r26",
    nombre: "PAES Regular · Admisión 2026",
    corto: "Regular 2026",
    detalle: "Forma 153 · aplicada el 2 de diciembre de 2025 · selección oficial de 56 preguntas",
    pdf: "https://demre.cl/publicaciones/pdf/2026-25-12-02-paes-regular-ciencias-biologia-p2026.pdf",
    clav: "https://demre.cl/publicaciones/pdf/2026-26-01-05-clavijero-paes-regular-ciencias-biologia.pdf",
    completa: false,
    minutos: 112 // proporcional: 56 preguntas × 2 min
  }
};
const ORDER = ["i27", "r26"];
const DATA = window.PAES_DATA || {};
for (const id of ORDER) (DATA[id] || []).sort((a, b) => a.n - b.n);

const HAB_DESC = {
  "Observar y plantear preguntas": "Formular preguntas investigables e hipótesis que se puedan poner a prueba.",
  "Planificar y conducir una investigación": "Identificar variables, objetivos, procedimientos, instrumentos y componentes de una investigación.",
  "Procesar y analizar la evidencia": "Interpretar datos, gráficos y tablas para encontrar tendencias, predicciones e inferencias.",
  "Evaluar": "Juzgar la validez, la confiabilidad y la coherencia de una investigación, y sus aplicaciones.",
  "Comunicar": "Elegir la mejor forma de representar información científica (gráficos, tablas, esquemas)."
};

/* ---------- Estado (guardado en este dispositivo) ---------- */
const KEY = "solucionario-paes-bio-v1";
let S = load();
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY) || "{}"); return normalize(s); }
  catch { return normalize({}); }
}
function normalize(s) {
  for (const id of ORDER) { s[id] = s[id] || {}; s[id].ans = s[id].ans || {}; s[id].rev = s[id].rev || {}; }
  return s;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }

/* ---------- Utilidades ---------- */
const $app = document.getElementById("app");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const letters = q => (q.c === "E" || (q.dis && q.dis.E)) ? ["A", "B", "C", "D", "E"] : ["A", "B", "C", "D"];
const modulo = (q) => q.n <= 54 ? "Módulo común" : "Módulo electivo Biología";
const getQ = (id, n) => (DATA[id] || []).find(q => q.n === n);
const pdfAt = (t, p) => `${t.pdf}#page=${p}`;
function status(id, q) {
  const st = S[id]; const a = st.ans[q.n];
  if (!a || !st.rev[q.n]) return a ? "marcada" : "pend";
  return a === q.c ? "ok" : "bad";
}
function stats(id, filter = () => true) {
  const qs = (DATA[id] || []).filter(filter);
  let ok = 0, bad = 0;
  for (const q of qs) { const s = status(id, q); if (s === "ok") ok++; else if (s === "bad") bad++; }
  return { total: qs.length, ok, bad, done: ok + bad };
}
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const lvl = p => p >= 70 ? "lvl-hi" : p >= 45 ? "lvl-mid" : "lvl-lo";

function setNav(id, active) {
  const nav = document.getElementById("topnav");
  if (!id) { nav.innerHTML = ""; return; }
  const items = [["practica", "Practicar"], ["hoja", "Ensayo"], ["temas", "Por tema"], ["resultados", "Mi avance"]];
  nav.innerHTML = items.map(([k, l]) => `<a href="#/${id}/${k}" class="${active === k ? "on" : ""}">${l}</a>`).join("");
}
function tabs(id, active) {
  const t = TESTS[id];
  return `<div class="row spread" style="margin-bottom:6px"><div><span class="kicker">${esc(t.nombre)}</span></div>
    <a class="small" href="#/">Cambiar de prueba</a></div>`;
}

/* ---------- Vistas ---------- */
function viewHome() {
  setNav(null);
  const cards = ORDER.map(id => {
    const t = TESTS[id], st = stats(id);
    const p = pct(st.done, st.total);
    return `<article class="card testcard">
      <span class="kicker">${t.completa ? "Prueba completa" : "Selección oficial"}</span>
      <h2>${esc(t.nombre)}</h2>
      <div class="meta">${esc(t.detalle)}</div>
      <div class="row spread small"><span>${st.done} de ${st.total} respondidas</span><span>${st.done ? pct(st.ok, st.done) + "% de logro" : ""}</span></div>
      <div class="progress" style="margin:6px 0 14px"><span style="width:${p}%"></span></div>
      <div class="row">
        <a class="btn primary" href="#/${id}/practica">Practicar con explicaciones</a>
        <a class="btn" href="#/${id}/hoja">Hacer el ensayo</a>
      </div>
      <div style="margin-top:14px">${window.Folleto && Folleto.has(id)
        ? `<p class="small" style="margin:0"><span style="color:var(--ok);font-weight:700">✓ Folleto cargado en este dispositivo:</span> verás cada pregunta dentro de la app.</p>`
        : loaderHTML(id, 0, true)}</div>
    </article>`;
  }).join("");
  $app.innerHTML = `
  <section class="hero">
    <span class="kicker">Material de estudio · PAES Ciencias Biología</span>
    <h1>Practica con preguntas reales y entiende el porqué de cada respuesta</h1>
    <p>Este solucionario acompaña los folletos oficiales que publica el DEMRE. Para cada pregunta encontrarás la respuesta correcta y una explicación del contenido, la habilidad científica que se evalúa, por qué cada distractor es incorrecto y una estrategia para enfrentar preguntas similares.</p>
  </section>
  <div class="grid g2">${cards}</div>
  <section class="card howto" style="margin-top:16px">
    <h2>Cómo usarlo</h2>
    <ol>
      <li><b>La primera vez, carga el folleto oficial:</b> lo descargas desde el DEMRE con un botón y lo eliges con otro. Queda guardado en tu dispositivo y desde ahí cada pregunta aparece dentro de la app.</li>
      <li><b>Lee y resuelve la pregunta</b> sin mirar la respuesta.</li>
      <li><b>Marca tu alternativa.</b> Verás al instante si es correcta y la explicación completa, con esquemas cuando ayudan. Lee también por qué las otras opciones no lo son: ahí está el aprendizaje.</li>
      <li><b>Revisa «Mi avance»</b> para identificar los ejes, las áreas y las habilidades que más necesitas reforzar.</li>
    </ol>
    <p class="note" style="margin-top:12px">¿Prefieres simular la prueba? Usa <b>«Hacer el ensayo»</b>: marca todas tus respuestas con el cronómetro y corrige al final. La prueba de Invierno 2027 está completa (80 preguntas), así que además verás una estimación de tu puntaje con la tabla oficial del DEMRE.
    Tus respuestas se guardan solo en este dispositivo.</p>
  </section>`;
  bindLoader();
}

function viewTestHome(id) { location.replace(`#/${id}/practica`); }

function firstPending(id) {
  const qs = DATA[id]; const st = S[id];
  const q = qs.find(q => !st.rev[q.n]);
  return (q || qs[0]).n;
}

function viewPractice(id, n) {
  const t = TESTS[id], qs = DATA[id];
  if (!n) { location.replace(`#/${id}/practica/${firstPending(id)}`); return; }
  const q = getQ(id, n);
  if (!q) { location.replace(`#/${id}/practica/${qs[0].n}`); return; }
  setNav(id, "practica");
  const st = S[id];
  const chosen = st.ans[n];
  const revealed = !!st.rev[n] && !!chosen;
  const idx = qs.indexOf(q);
  const prev = qs[idx - 1], next = qs[idx + 1];
  const L = letters(q);

  const optBtns = L.map(l => {
    let cls = "opt";
    if (revealed) { if (l === q.c) cls += " ok"; else if (l === chosen) cls += " bad"; }
    else if (l === chosen) cls += " sel";
    return `<button class="${cls}" data-l="${l}" ${revealed ? "disabled" : ""} aria-label="Alternativa ${l}">${l}</button>`;
  }).join("");

  let body = "";
  if (revealed) {
    const ok = chosen === q.c;
    const disItems = L.filter(l => l !== q.c && q.dis[l]).map(l =>
      `<li class="${l === chosen ? "mine" : ""}"><span class="l">${l}</span><div>${l === chosen ? '<b>Tu respuesta. </b>' : ""}${esc(q.dis[l])}</div></li>`).join("");
    body = `
      <div class="verdict ${ok ? "ok" : "bad"}" role="status">
        <span class="big">${ok ? "✓" : "✗"}</span>
        <span>${ok ? `¡Correcto! La respuesta es ${q.c}.` : `Respondiste ${chosen}. La respuesta correcta es ${q.c}.`}</span>
      </div>
      <div class="sec"><h3><span class="ico">1</span>De qué trata la pregunta</h3><p>${esc(q.res)}</p></div>
      ${lessonsHTML(id, q.n, !ok, false)}
      <div class="sec"><h3><span class="ico">2</span>Por qué la respuesta correcta es ${q.c}</h3><p>${esc(q.exp)}</p></div>
      ${figsHTML(id, q.n)}
      <div class="sec"><h3><span class="ico">3</span>Por qué las otras alternativas son incorrectas</h3><ul class="dis">${disItems}</ul></div>
      <div class="sec callout"><b>Idea clave para recordar</b>${esc(q.idea)}</div>
      <div class="sec callout tip"><b>Estrategia PAES</b>${esc(q.tip)}</div>
      <div class="row" style="margin-top:14px"><button class="btn sm ghost" id="retry">Volver a intentar esta pregunta</button></div>`;
  } else {
    body = `<p class="hint">Lee la pregunta y marca tu alternativa. Atajo: teclas A–${L[L.length - 1]}, ← →.</p>
      ${lessonsHTML(id, q.n, false, true)}`;
  }

  const sAll = stats(id);
  $app.innerHTML = `
    ${tabs(id)}
    <div class="card">
      <div class="qhead">
        <div class="qnum">Pregunta ${q.n}<small>${idx + 1} de ${qs.length} · ${modulo(q)}</small></div>
        <div class="small muted" style="text-align:right">${sAll.ok} correctas<br>${sAll.bad} incorrectas</div>
      </div>
      <h2 style="margin-bottom:4px">${esc(q.t)}</h2>
      <div class="chips">
        <span class="chip eje-${esc(q.eje)}"><span class="dot"></span>${esc(q.eje)}</span>
        <span class="chip">${esc(q.area)}</span>
        <span class="chip" title="${esc(HAB_DESC[q.hab] || "")}">Habilidad: ${esc(q.hab)}</span>
        ${q.piloto ? '<span class="chip pil" title="El DEMRE no la consideró en el cálculo del puntaje">Pregunta piloto</span>' : ""}
      </div>
      ${questionBox(id, q)}
      <div class="opts" role="group" aria-label="Alternativas" style="grid-template-columns:repeat(${L.length},minmax(0,1fr))">${optBtns}</div>
      ${body}
      <div class="qnav">
        ${prev ? `<a class="btn" href="#/${id}/practica/${prev.n}">← Pregunta ${prev.n}</a>` : "<span></span>"}
        ${next ? `<a class="btn ${revealed ? "primary" : ""}" href="#/${id}/practica/${next.n}">Pregunta ${next.n} →</a>` : `<a class="btn primary" href="#/${id}/resultados">Ver mi avance →</a>`}
      </div>
    </div>`;

  $app.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => answer(id, n, b.dataset.l)));
  bindQuestionBox(id, q);
  const r = document.getElementById("retry");
  if (r) r.addEventListener("click", () => { delete st.ans[n]; delete st.rev[n]; save(); render(); });
  keyHandler = e => {
    if (e.target.closest("input,select,textarea")) return;
    const k = e.key.toUpperCase();
    if (!revealed && L.includes(k)) answer(id, n, k);
    else if (e.key === "ArrowRight" && next) location.hash = `#/${id}/practica/${next.n}`;
    else if (e.key === "ArrowLeft" && prev) location.hash = `#/${id}/practica/${prev.n}`;
  };
}
/* --- Pregunta dentro de la app (visor del folleto) --- */
let fullPage = false, fullFor = "";
function loaderHTML(id, p, compact) {
  const t = TESTS[id];
  return `<div class="loader">
    ${compact ? `<h3>Para ver las preguntas: carga este folleto (solo la primera vez)</h3>` : `<h3>Para ver la pregunta aquí, haz este paso UNA sola vez</h3>
    <p>La pregunta aún no aparece porque falta cargar el folleto oficial. El DEMRE no permite que otras páginas muestren su folleto directamente, así que tú lo descargas y lo eliges. <b>Después, todas las preguntas aparecerán solas en esta pantalla</b> y no tendrás que repetirlo.</p>`}
    <div class="steps">
      <a class="btn" href="${t.pdf}" target="_blank" rel="noopener" download><span class="stepn">1</span>Descargar folleto oficial (DEMRE)</a>
      <label class="btn primary"><span class="stepn">2</span>Elegir el archivo descargado<input type="file" accept="application/pdf,.pdf" class="pdfin" data-id="${id}" hidden></label>
    </div>
    <p class="lmsg" role="status"></p>
    <p class="small muted" style="margin:0">El archivo queda guardado solo en tu dispositivo. En iPhone: abre el folleto, toca <b>Compartir → Guardar en Archivos</b> y luego elígelo en el paso 2.${p ? ` Si prefieres no cargarlo, puedes <a href="${pdfAt(t, p)}" target="_blank" rel="noopener">abrirlo en otra pestaña en la página ${p}</a>.` : ""}</p>
  </div>`;
}
function bindLoader() {
  $app.querySelectorAll(".pdfin").forEach(inp => inp.addEventListener("change", async () => {
    const id = inp.dataset.id;
    const box = inp.closest(".loader"), msg = box.querySelector(".lmsg");
    msg.className = "lmsg"; msg.textContent = "Cargando el folleto…";
    try {
      const r = await Folleto.load(inp.files[0], id);
      if (r.otro) {
        msg.className = "lmsg ok";
        msg.textContent = `Ese archivo es el folleto de ${TESTS[r.id].nombre}. Quedó guardado para esa prueba; para esta, descarga y elige su propio folleto.`;
        inp.value = ""; return;
      }
      render(true);
    } catch (e) { msg.className = "lmsg err"; msg.textContent = e.message; inp.value = ""; }
  }));
}
function questionBox(id, q) {
  if (fullFor !== id + q.n) { fullPage = false; fullFor = id + q.n; }
  if (!window.Folleto || !Folleto.has(id)) return loaderHTML(id, q.p);
  return `<figure class="qview">
      <div class="paper"><canvas id="qcanvas" role="img" aria-label="Pregunta ${q.n} del folleto oficial"></canvas><div class="qwait">Cargando la pregunta…</div></div>
      <figcaption class="row spread small">
        <span class="muted">Folleto oficial DEMRE · página ${q.p}</span>
        <span class="row" style="gap:6px"><button class="btn sm primary" id="qzoom">🔍 Ampliar</button>
        <button class="btn sm ghost" id="qfull">${fullPage ? "Solo la pregunta" : "Página completa"}</button></span>
      </figcaption>
    </figure>`;
}
function bindQuestionBox(id, q) {
  bindLoader(id);
  const c = document.getElementById("qcanvas");
  if (!c) return;
  const wait = c.parentElement.querySelector(".qwait");
  Folleto.drawQuestion(id, q.n, c, fullPage)
    .then(() => { if (wait) wait.remove(); })
    .catch(e => {
      const fig = c.closest(".qview");
      if (fig) { fig.outerHTML = loaderHTML(id, q.p); bindLoader(id); const m = $app.querySelector(".lmsg"); if (m) { m.className = "lmsg err"; m.textContent = e.message; } }
    });
  const b = document.getElementById("qfull");
  if (b) b.addEventListener("click", () => { fullPage = !fullPage; render(true); });
  const open = () => openZoom(cv => Folleto.drawQuestion(id, q.n, cv, fullPage), `Pregunta ${q.n}`);
  document.getElementById("qzoom").addEventListener("click", open);
  c.addEventListener("click", open);
}

/* --- Vista ampliada (pantalla completa con zoom) --- */
function openZoom(drawFn, title) {
  const levels = [100, 150, 200, 250, 300];
  let li = window.innerWidth < 700 ? 2 : 1;
  const ov = document.createElement("div");
  ov.className = "zoomov";
  ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", title);
  ov.innerHTML = `<div class="zbar"><b>${esc(title)}</b>
      <span class="row" style="gap:6px"><button class="btn sm" data-z="-1" aria-label="Alejar">−</button><span class="zlv small"></span>
      <button class="btn sm" data-z="1" aria-label="Acercar">+</button><button class="btn sm primary" data-close>✕ Cerrar</button></span></div>
    <div class="zscroll"><div class="zwrap"><canvas></canvas></div></div>
    <p class="zhint small">Desliza para moverte. En el celular, también puedes girarlo para ver más grande.</p>`;
  document.body.appendChild(ov);
  document.body.style.overflow = "hidden";
  const wrap = ov.querySelector(".zwrap"), cv = ov.querySelector("canvas"), lv = ov.querySelector(".zlv");
  const draw = () => {
    const base = ov.querySelector(".zscroll").clientWidth - 16;
    wrap.style.width = Math.round(base * levels[li] / 100) + "px";
    lv.textContent = levels[li] + " %";
    drawFn(cv).catch(() => {});
  };
  const close = () => { ov.remove(); document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  const onKey = e => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  ov.querySelectorAll("[data-z]").forEach(bt => bt.addEventListener("click", () => { li = Math.min(levels.length - 1, Math.max(0, li + +bt.dataset.z)); draw(); }));
  ov.querySelector("[data-close]").addEventListener("click", close);
  draw();
}

/* --- Mini-clases de contenido --- */
function lessonsHTML(id, n, open, pre) {
  const ids = ((window.PAES_LECMAP || {})[id] || {})[n] || [];
  return ids.map(k => (window.PAES_LECCIONES || {})[k]).filter(Boolean).map((l, i) => `
    <details class="lesson${pre ? " prev-lesson" : ""}"${open && i === 0 ? " open" : ""}>
      <summary><span class="ico" style="width:26px;height:26px;border-radius:8px;background:var(--brand-soft);display:inline-flex;align-items:center;justify-content:center">📘</span>
        ${pre ? "Repasar el tema antes de responder: " : "Aprende el contenido: "}${esc(l.t)}</summary>
      <div class="lesson-body">${l.h}</div>
    </details>`).join("");
}

/* --- Esquemas de apoyo --- */
function figsHTML(id, n) {
  const ids = ((window.PAES_FIGMAP || {})[id] || {})[n] || [];
  return ids.map(k => (window.PAES_FIGS || {})[k]).filter(Boolean).map(f => `
    <div class="sec"><h3><span class="ico">✎</span>${esc(f.t)}</h3>
      <div class="figbox">${f.svg}</div>
      ${f.cap ? `<p class="small muted figcap">${esc(f.cap)}</p>` : ""}</div>`).join("");
}

function answer(id, n, l) {
  S[id].ans[n] = l; S[id].rev[n] = true; save(); render(true);
  const v = document.querySelector(".verdict");
  if (v) v.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* --- Ensayo (hoja de respuestas) --- */
let timerInt = null;
const VP = {}; // página visible del folleto en el ensayo, por prueba
function viewSheet(id) {
  const t = TESTS[id], qs = DATA[id], st = S[id];
  setNav(id, "hoja");
  const allRev = qs.every(q => st.rev[q.n] && st.ans[q.n]);
  const answered = qs.filter(q => st.ans[q.n]).length;
  const rows = qs.map(q => {
    const a = st.ans[q.n], rev = !!st.rev[q.n] && !!a;
    const bubs = letters(q).map(l => {
      let c = "bub";
      if (rev) { if (l === a) c += l === q.c ? " ok" : " bad"; else if (l === q.c) c += " key"; }
      else if (l === a) c += " sel";
      return `<button class="${c}" data-n="${q.n}" data-l="${l}" ${rev ? "disabled" : ""} aria-label="Pregunta ${q.n}, alternativa ${l}">${l}</button>`;
    }).join("");
    return `<div class="srow"><button class="n ${q.piloto ? "pil" : ""}" data-pg="${q.p}" title="Ver en el folleto (página ${q.p})${q.piloto ? " · pregunta piloto" : ""}">${q.n}</button>${bubs}
      ${rev ? `<a class="go" href="#/${id}/practica/${q.n}">ver</a>` : ""}</div>`;
  }).join("");
  const tm = st.timer;
  const hasF = window.Folleto && Folleto.has(id);
  if (!VP[id]) VP[id] = qs[0].p;
  $app.innerHTML = `
    ${tabs(id)}
    <h1>Ensayo: hoja de respuestas</h1>
    <p class="muted">Resuelve en el <a href="${t.pdf}" target="_blank" rel="noopener">folleto oficial</a> y marca aquí tus respuestas, como en la hoja real. Al terminar, presiona <b>Corregir</b>. Tiempo sugerido: ${Math.floor(t.minutos / 60)} h ${t.minutos % 60} min${t.completa ? " (el mismo de la PAES)" : " (proporcional a la cantidad de preguntas)"}.</p>
    <div class="card row spread" style="margin-bottom:14px">
      <div><span class="small muted">Cronómetro</span><div class="timer" id="timer" style="font-size:1.4rem">${fmtTime(remaining(id))}</div></div>
      <div class="row">
        <button class="btn sm" id="tstart">${tm && tm.run ? "Pausar" : (tm && tm.left != null && tm.left < t.minutos * 60 ? "Reanudar" : "Iniciar")}</button>
        <button class="btn sm ghost" id="treset">Reiniciar tiempo</button>
      </div>
    </div>
    ${hasF ? `<div class="ensayo">
      <aside class="card viewer">
        <div class="row spread vbar"><b>Folleto oficial</b>
          <div class="row"><button class="btn sm" id="vprev" aria-label="Página anterior">◀</button>
          <span class="small">Página <b id="vpg">${VP[id]}</b> de ${t.completa ? 55 : 41}</span>
          <button class="btn sm" id="vnext" aria-label="Página siguiente">▶</button>
          <button class="btn sm primary" id="vzoom">🔍 Ampliar</button></div></div>
        <div class="paper vpaper"><canvas id="vcanvas" role="img" aria-label="Página del folleto oficial"></canvas></div>
        <p class="small muted" style="margin:8px 0 0">Toca el número de una pregunta en la hoja para ir a su página.</p>
      </aside>
      <div class="sheet">${rows}</div></div>` : `${loaderHTML(id, qs[0].p)}<div class="sheet" style="margin-top:14px">${rows}</div>`}
    <div class="sticky-bar">
      <span class="small"><b id="cnt">${answered}</b> de ${qs.length} marcadas</span>
      <div class="row">
        <button class="btn sm ghost" id="clear">Borrar hoja</button>
        ${allRev ? `<a class="btn primary" href="#/${id}/resultados">Ver resultados</a>` : `<button class="btn primary" id="grade">Corregir</button>`}
      </div>
    </div>`;

  $app.querySelectorAll(".bub:not([disabled])").forEach(b => b.addEventListener("click", () => {
    const n = +b.dataset.n, l = b.dataset.l;
    if (st.ans[n] === l) delete st.ans[n]; else st.ans[n] = l;
    save();
    b.parentElement.querySelectorAll(".bub").forEach(x => x.classList.toggle("sel", st.ans[n] === x.dataset.l));
    document.getElementById("cnt").textContent = qs.filter(q => st.ans[q.n]).length;
  }));
  bindLoader(id);
  if (hasF) {
    const last = t.completa ? 55 : 41; // última página con preguntas
    const show = p => {
      VP[id] = Math.min(Math.max(3, p), last);
      document.getElementById("vpg").textContent = VP[id];
      Folleto.drawPage(id, VP[id], document.getElementById("vcanvas")).catch(e => { const v = document.querySelector(".viewer"); if (v) v.innerHTML = `<p class="lmsg err">${esc(e.message)}</p>`; });
    };
    show(VP[id]);
    document.getElementById("vprev").addEventListener("click", () => show(VP[id] - 1));
    document.getElementById("vnext").addEventListener("click", () => show(VP[id] + 1));
    document.getElementById("vzoom").addEventListener("click", () => openZoom(cv => Folleto.drawPage(id, VP[id], cv), `Folleto · página ${VP[id]}`));
    $app.querySelectorAll(".srow .n").forEach(b => b.addEventListener("click", () => {
      show(+b.dataset.pg);
      if (window.innerWidth < 900) document.querySelector(".viewer").scrollIntoView({ behavior: "smooth", block: "start" });
    }));
  }
  const g = document.getElementById("grade");
  if (g) g.addEventListener("click", () => {
    const blanks = qs.filter(q => !st.ans[q.n]).length;
    if (blanks && !confirm(`Tienes ${blanks} pregunta(s) sin marcar. En la PAES no se descuenta por error: conviene responder todas. ¿Corregir de todos modos?`)) return;
    qs.forEach(q => { if (st.ans[q.n]) st.rev[q.n] = true; });
    if (st.timer) { st.timer.left = remaining(id); st.timer.run = false; }
    save(); location.hash = `#/${id}/resultados`;
  });
  document.getElementById("clear").addEventListener("click", () => {
    if (!confirm("¿Borrar todas las respuestas de esta prueba (también las de Practicar)?")) return;
    S[id] = { ans: {}, rev: {} }; save(); render();
  });
  document.getElementById("tstart").addEventListener("click", () => {
    const tmr = st.timer || (st.timer = { left: t.minutos * 60, run: false });
    if (tmr.run) { tmr.left = remaining(id); tmr.run = false; }
    else { tmr.run = true; tmr.since = Date.now(); }
    save(); render();
  });
  document.getElementById("treset").addEventListener("click", () => { st.timer = { left: t.minutos * 60, run: false }; save(); render(); });
  timerInt = setInterval(() => { const el = document.getElementById("timer"); if (el) el.textContent = fmtTime(remaining(id)); }, 1000);
}
function remaining(id) {
  const t = TESTS[id], tm = S[id].timer;
  if (!tm) return t.minutos * 60;
  let left = tm.left;
  if (tm.run) left -= Math.floor((Date.now() - tm.since) / 1000);
  return Math.max(0, left);
}
function fmtTime(s) {
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}`;
}

/* --- Resultados / avance --- */
function groupBars(id, field, order) {
  const qs = DATA[id];
  const keys = order || [...new Set(qs.map(q => q[field]))];
  return keys.map(k => {
    const s = stats(id, q => q[field] === k);
    if (!s.total) return "";
    const p = pct(s.ok, s.done);
    return `<div class="bar"><span class="lbl">${esc(k)}</span>
      <span class="val">${s.done ? `${s.ok}/${s.done} · ${p}%` : `0/${s.total} resp.`}</span>
      <div class="track"><span class="${s.done ? lvl(p) : ""}" style="width:${s.done ? Math.max(p, 3) : 0}%"></span></div></div>`;
  }).join("");
}
function viewResults(id) {
  const t = TESTS[id], qs = DATA[id], st = S[id];
  setNav(id, "resultados");
  const s = stats(id);
  const cells = qs.map(q => {
    const x = status(id, q);
    const cls = x === "ok" ? "ok" : x === "bad" ? "bad" : "pend";
    return `<a class="qcell ${cls}" href="#/${id}/practica/${q.n}" title="Pregunta ${q.n}">${q.n}</a>`;
  }).join("");

  // Puntaje PAES estimado (solo prueba completa, todas respondidas)
  let paes = "";
  if (t.completa) {
    const scoring = qs.filter(q => !q.piloto);
    const allDone = qs.every(q => st.rev[q.n] && st.ans[q.n]);
    const P = scoring.filter(q => status(id, q) === "ok").length;
    paes = allDone
      ? `<div class="card"><span class="small muted">Puntaje PAES estimado</span><div class="stat">${t.tabla[P]} <small>puntos</small></div>
         <p class="small muted" style="margin:6px 0 0">Puntaje P = ${P} correctas de 75 (sin contar las 5 preguntas piloto). Calculado con la tabla oficial de transformación del DEMRE para esta forma. Es una referencia: cada aplicación tiene su propia tabla.</p></div>`
      : `<div class="card"><span class="small muted">Puntaje PAES estimado</span><p class="small" style="margin:6px 0 0">Responde las 80 preguntas (en «Ensayo» o en «Practicar») para ver tu puntaje estimado con la tabla oficial del DEMRE.</p></div>`;
  } else {
    paes = `<div class="card"><span class="small muted">Sobre el puntaje</span><p class="small" style="margin:6px 0 0">Esta es una selección de 56 de las 80 preguntas, así que no corresponde convertirla a puntaje PAES. Usa tu porcentaje de logro y el detalle por área para orientar tu estudio.</p></div>`;
  }

  // Recomendaciones: áreas y habilidades más bajas (mínimo 3 respondidas)
  const recs = [];
  for (const f of ["area", "hab"]) {
    for (const k of new Set(qs.map(q => q[f]))) {
      const x = stats(id, q => q[f] === k);
      if (x.done >= 3) recs.push({ k, f, p: pct(x.ok, x.done), x });
    }
  }
  recs.sort((a, b) => a.p - b.p);
  const weak = recs.filter(r => r.p < 70).slice(0, 3);
  const wrong = qs.filter(q => status(id, q) === "bad");
  const recHtml = s.done < 5
    ? `<p class="muted small">Responde al menos 5 preguntas para recibir recomendaciones.</p>`
    : weak.length
      ? `<ul style="margin:0;padding-left:1.2em">${weak.map(r => `<li><b>${esc(r.k)}</b> (${r.f === "hab" ? "habilidad" : "área temática"}): ${r.x.ok} de ${r.x.done} correctas. ${r.f === "hab" ? esc(HAB_DESC[r.k] || "") : "Repasa las explicaciones de las preguntas falladas de esta área."}</li>`).join("")}</ul>`
      : `<p class="small">¡Vas muy bien! Todas tus áreas y habilidades superan el 70 % de logro. Repasa las preguntas que fallaste para afinar los detalles.</p>`;

  $app.innerHTML = `
    ${tabs(id)}
    <h1>Mi avance</h1>
    <div class="grid g3" style="margin-bottom:14px">
      <div class="card"><span class="small muted">Respondidas</span><div class="stat">${s.done} <small>de ${s.total}</small></div></div>
      <div class="card"><span class="small muted">Logro</span><div class="stat">${s.done ? pct(s.ok, s.done) : 0}% <small>${s.ok} correctas</small></div></div>
      ${paes}
    </div>
    <div class="card" style="margin-bottom:14px">
      <h2>Mapa de preguntas</h2>
      <div class="qgrid">${cells}</div>
      <div class="legend"><span><i style="background:var(--ok-soft);border:1px solid var(--ok)"></i>Correcta</span><span><i style="background:var(--bad-soft);border:1px solid var(--bad)"></i>Incorrecta</span><span><i style="background:var(--surface-2);border:1px solid var(--line)"></i>Sin responder</span></div>
    </div>
    <div class="card" style="margin-bottom:14px">
      <h2>¿Qué reforzar?</h2>
      ${recHtml}
      ${wrong.length ? `<p class="small" style="margin:12px 0 6px"><b>Preguntas para repasar (${wrong.length}):</b></p><div class="row">${wrong.slice(0, 30).map(q => `<a class="btn sm" href="#/${id}/practica/${q.n}">P${q.n}</a>`).join("")}</div>` : ""}
    </div>
    <div class="grid g2">
      <div class="card"><h2>Por eje</h2><div class="bars">${groupBars(id, "eje", ["Biología", "Física", "Química"])}</div>
        <h3 style="margin-top:18px">Por módulo</h3><div class="bars">${["Módulo común", "Módulo electivo Biología"].map(m => {
          const x = stats(id, q => modulo(q) === m); const p = pct(x.ok, x.done);
          return `<div class="bar"><span class="lbl">${m}</span><span class="val">${x.done ? `${x.ok}/${x.done} · ${p}%` : `0/${x.total} resp.`}</span><div class="track"><span class="${x.done ? lvl(p) : ""}" style="width:${x.done ? Math.max(p, 3) : 0}%"></span></div></div>`;
        }).join("")}</div></div>
      <div class="card"><h2>Por habilidad científica</h2><div class="bars">${groupBars(id, "hab", Object.keys(HAB_DESC))}</div></div>
    </div>
    <div class="card" style="margin-top:14px"><h2>Por área temática</h2><div class="bars">${groupBars(id, "area")}</div></div>
    <div class="row" style="margin-top:16px">
      <a class="btn primary" href="#/${id}/practica">Seguir practicando</a>
      <button class="btn ghost" id="reset">Borrar mi avance en esta prueba</button>
    </div>`;
  document.getElementById("reset").addEventListener("click", () => {
    if (!confirm("¿Borrar todas tus respuestas de esta prueba? No se puede deshacer.")) return;
    S[id] = { ans: {}, rev: {} }; save(); render();
  });
}

/* --- Por tema --- */
let F = { eje: "", area: "", hab: "", est: "" };
function viewTopics(id) {
  const qs = DATA[id];
  setNav(id, "temas");
  const opts = (field, label) => {
    const vals = [...new Set(qs.map(q => q[field]))];
    return `<select data-f="${field}" aria-label="${label}"><option value="">${label}: todas</option>${vals.map(v => `<option ${F[field] === v ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>`;
  };
  const list = qs.filter(q =>
    (!F.eje || q.eje === F.eje) && (!F.area || q.area === F.area) && (!F.hab || q.hab === F.hab) &&
    (!F.est || (F.est === "pend" ? !["ok", "bad"].includes(status(id, q)) : status(id, q) === F.est)));
  const items = list.map(q => {
    const s = status(id, q);
    const b = s === "ok" ? '<span class="badge ok">Correcta</span>' : s === "bad" ? '<span class="badge bad">Repasar</span>' : '<span class="badge pend">Pendiente</span>';
    return `<a class="litem" href="#/${id}/practica/${q.n}"><span class="n">${q.n}</span>
      <span><span class="t">${esc(q.t)}</span><br><span class="s">${esc(q.eje)} · ${esc(q.area)} · ${esc(q.hab)}${q.piloto ? " · piloto" : ""}</span></span>${b}</a>`;
  }).join("");
  $app.innerHTML = `
    ${tabs(id)}
    <h1>Preguntas por tema</h1>
    <p class="muted">Filtra por eje, área temática o habilidad para estudiar un contenido a fondo.</p>
    <div class="filters">
      ${opts("eje", "Eje")}${opts("area", "Área")}${opts("hab", "Habilidad")}
      <select data-f="est" aria-label="Estado"><option value="">Estado: todas</option>
        <option value="pend" ${F.est === "pend" ? "selected" : ""}>Pendientes</option>
        <option value="bad" ${F.est === "bad" ? "selected" : ""}>Para repasar</option>
        <option value="ok" ${F.est === "ok" ? "selected" : ""}>Correctas</option></select>
      ${(F.eje || F.area || F.hab || F.est) ? '<button class="btn sm ghost" id="fclear">Quitar filtros</button>' : ""}
    </div>
    <p class="small muted">${list.length} pregunta(s)</p>
    <div class="list">${items || '<p class="muted">No hay preguntas con esos filtros.</p>'}</div>`;
  $app.querySelectorAll("select[data-f]").forEach(s => s.addEventListener("change", () => { F[s.dataset.f] = s.value; render(); }));
  const c = document.getElementById("fclear");
  if (c) c.addEventListener("click", () => { F = { eje: "", area: "", hab: "", est: "" }; render(); });
}

/* ---------- Router ---------- */
let keyHandler = null;
document.addEventListener("keydown", e => { if (keyHandler) keyHandler(e); });
function render(keepScroll) {
  if (timerInt) { clearInterval(timerInt); timerInt = null; }
  keyHandler = null;
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [id, view, arg] = parts;
  $app.classList.toggle("wide", view === "hoja" && !!(window.Folleto && Folleto.has(id)));
  if (!id || !TESTS[id] || !DATA[id]) viewHome();
  else if (!view) viewTestHome(id);
  else if (view === "practica") viewPractice(id, arg ? +arg : 0);
  else if (view === "hoja") viewSheet(id);
  else if (view === "resultados") viewResults(id);
  else if (view === "temas") { if (F._id !== id) F = { eje: "", area: "", hab: "", est: "", _id: id }; viewTopics(id); }
  else viewHome();
  if (!keepScroll) window.scrollTo(0, 0);
}
window.addEventListener("hashchange", () => render());
/* Tema: claro por defecto; el botón alterna y se recuerda en este dispositivo */
(() => {
  const btn = document.getElementById("themebtn");
  const sync = () => { const dark = document.documentElement.getAttribute("data-theme") === "dark"; btn.textContent = dark ? "☀️" : "🌙"; btn.title = dark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"; };
  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("solucionario-tema", next); } catch {}
    sync();
  });
  sync();
})();
(window.Folleto ? Folleto.init() : Promise.resolve()).finally(() => render());
})();
