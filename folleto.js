/* Visor del folleto oficial.
   El estudiante carga UNA vez el PDF que descargó desde demre.cl; se guarda solo en su dispositivo
   (IndexedDB) y se dibuja con PDF.js. Este sitio no aloja ni reenvía los folletos. */
(() => {
"use strict";
const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
const WORKER = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
// Cómo reconocer cada folleto: número de páginas y forma impresa en el encabezado.
const FIRMAS = { r26: { paginas: 42, forma: "153" }, i27: { paginas: 56, forma: "151" } };
const X0 = 40, X1 = 575; // margen horizontal del recorte (puntos PDF)

let libPromise = null;
function lib() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (!libPromise) libPromise = new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = PDFJS; s.async = true;
    s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = WORKER; ok(window.pdfjsLib); };
    s.onerror = () => { libPromise = null; fail(new Error("No se pudo cargar el visor de PDF. Revisa tu conexión a internet.")); };
    document.head.appendChild(s);
  });
  return libPromise;
}

/* ---- Almacenamiento local (IndexedDB) ---- */
function db() {
  return new Promise((ok, fail) => {
    if (!window.indexedDB) return fail(new Error("Este navegador no permite guardar archivos."));
    const r = indexedDB.open("solucionario-paes", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("folletos");
    r.onsuccess = () => ok(r.result);
    r.onerror = () => fail(r.error);
  });
}
async function idb(mode, fn) {
  const d = await db();
  return new Promise((ok, fail) => {
    const tx = d.transaction("folletos", mode), st = tx.objectStore("folletos");
    const req = fn(st);
    tx.oncomplete = () => ok(req && req.result);
    tx.onerror = () => fail(tx.error);
  });
}
const idbGet = k => idb("readonly", s => s.get(k));
const idbSet = (k, v) => idb("readwrite", s => s.put(v, k));
const idbDel = k => idb("readwrite", s => s.delete(k));
const idbKeys = () => idb("readonly", s => s.getAllKeys());

/* ---- Estado ---- */
const docs = {};      // id -> PDFDocumentProxy (en memoria)
const present = {};   // id -> true si está guardado en el dispositivo

async function init() {
  try { (await idbKeys() || []).forEach(k => { present[k] = true; }); } catch { /* sin almacenamiento */ }
}
function has(id) { return !!present[id] || !!docs[id]; }

async function getDoc(id) {
  if (docs[id]) return docs[id];
  const buf = await idbGet(id);
  if (!buf) { delete present[id]; throw new Error("El folleto ya no está guardado en este dispositivo. Vuelve a cargarlo."); }
  const L = await lib();
  docs[id] = await L.getDocument({ data: new Uint8Array(buf) }).promise;
  return docs[id];
}

async function identify(doc) {
  const page = await doc.getPage(Math.min(3, doc.numPages));
  const text = (await page.getTextContent()).items.map(i => i.str).join(" ");
  for (const [id, f] of Object.entries(FIRMAS)) {
    if (doc.numPages === f.paginas && new RegExp("FORMA\\s*" + f.forma).test(text)) return id;
  }
  return null;
}

/* Carga un archivo elegido por el estudiante. Devuelve el id de la prueba reconocida. */
async function load(file, esperado) {
  if (!file) throw new Error("No se eligió ningún archivo.");
  if (!/pdf$/i.test(file.type) && !/\.pdf$/i.test(file.name)) throw new Error("El archivo debe ser el PDF del folleto.");
  const buf = await file.arrayBuffer();
  const L = await lib();
  let doc;
  try { doc = await L.getDocument({ data: new Uint8Array(buf.slice(0)) }).promise; }
  catch { throw new Error("No se pudo abrir el archivo. ¿Es el PDF descargado desde demre.cl?"); }
  const id = await identify(doc);
  if (!id) throw new Error("Este PDF no corresponde a ninguno de los dos folletos de Biología de este solucionario. Descárgalo con el botón «Descargar folleto oficial».");
  docs[id] = doc; present[id] = true;
  try { await idbSet(id, buf); } catch { /* si no se puede guardar, igual sirve en esta sesión */ }
  return { id, otro: esperado && esperado !== id };
}
async function remove(id) { delete docs[id]; delete present[id]; try { await idbDel(id); } catch {} }

/* ---- Dibujo ---- */
async function draw(id, pageNum, canvas, clip) {
  const doc = await getDoc(id);
  const page = await doc.getPage(pageNum);
  const base = page.getViewport({ scale: 1 });
  const cssW = Math.max(280, canvas.parentElement.clientWidth || 600);
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const x0 = clip ? X0 : 0, x1 = clip ? X1 : base.width;
  const y0 = clip ? clip[0] : 0, y1 = clip ? clip[1] : base.height;
  const scale = (cssW / (x1 - x0)) * dpr;
  const vp = page.getViewport({ scale });
  const off = document.createElement("canvas");
  off.width = Math.ceil(vp.width); off.height = Math.ceil(vp.height);
  const octx = off.getContext("2d");
  octx.fillStyle = "#fff"; octx.fillRect(0, 0, off.width, off.height);
  await page.render({ canvasContext: octx, viewport: vp }).promise;
  const w = Math.round((x1 - x0) * scale), h = Math.round((y1 - y0) * scale);
  canvas.width = w; canvas.height = h;
  canvas.style.width = "100%"; canvas.style.aspectRatio = `${w} / ${h}`;
  canvas.getContext("2d").drawImage(off, Math.round(x0 * scale), Math.round(y0 * scale), w, h, 0, 0, w, h);
}
function region(id, n) { const r = (window.PAES_REGIONES || {})[id]; return r && r[n]; }
async function drawQuestion(id, n, canvas, full) {
  const r = region(id, n);
  if (!r) throw new Error("No se encontró la ubicación de esta pregunta.");
  return draw(id, r[0], canvas, full ? null : [r[1], r[2]]);
}
async function drawPage(id, p, canvas) { return draw(id, p, canvas, null); }
async function pages(id) { return (await getDoc(id)).numPages; }

window.Folleto = { init, has, load, remove, drawQuestion, drawPage, pages, region };
})();
