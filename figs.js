/* Esquemas propios (SVG) que acompañan las explicaciones. Usan los colores del tema (claro/oscuro). */
(() => {
"use strict";
const W = 560;
const DEFS = `<defs>
  <marker id="fa" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="fg-t"/></marker>
  <marker id="fab" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="fg-b"/></marker>
  <marker id="fabad" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="fg-bad"/></marker>
  <marker id="faok" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="fg-ok"/></marker>
  <marker id="faw" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" class="fg-w"/></marker>
  <linearGradient id="fgrb" x1="0" x2="1"><stop offset="0" stop-color="#e53935"/><stop offset=".2" stop-color="#fb8c00"/><stop offset=".4" stop-color="#fdd835"/><stop offset=".6" stop-color="#43a047"/><stop offset=".8" stop-color="#1e88e5"/><stop offset="1" stop-color="#8e24aa"/></linearGradient>
</defs>`;
const S = (h, b, label) => `<svg viewBox="0 0 ${W} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || "Esquema"}">${DEFS}${b}</svg>`;
function T(x, y, s, o = {}) {
  const L = Array.isArray(s) ? s : [s], fs = o.s || 15;
  return `<text x="${x}" y="${y}" font-size="${fs}" text-anchor="${o.a || "middle"}" class="${o.c || "fg-t"}"${o.w ? ` font-weight="${o.w}"` : ""}>${L.map((l, i) => `<tspan x="${x}" dy="${i ? fs * 1.22 : 0}">${l}</tspan>`).join("")}</text>`;
}
const R = (x, y, w, h, c = "fg-s", rx = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c}" stroke-width="1.5"/>`;
const A = (x1, y1, x2, y2, c = "fg-l", m = "fa", sw = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" stroke-width="${sw}" marker-end="url(#${m})"/>`;
const Ln = (x1, y1, x2, y2, c = "fg-l", sw = 2, extra = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" stroke-width="${sw}" ${extra}/>`;
const C = (cx, cy, r, c = "fg-s", sw = 1.5) => `<circle cx="${cx}" cy="${cy}" r="${r}" class="${c}" stroke-width="${sw}"/>`;
const P = (d, c = "fg-l", sw = 2, extra = "") => `<path d="${d}" class="${c}" stroke-width="${sw}" ${extra}/>`;
const G = (inner, cls = "", style = "") => `<g${cls ? ` class="${cls}"` : ""}${style ? ` style="${style}"` : ""}>${inner}</g>`;
// Cajas en fila unidas por flechas animadas
function flow(items, y, h = 70, c = "fg-bs", fs = 13.5) {
  const n = items.length, gap = 26, w = (W - 20 - gap * (n - 1)) / n;
  let out = "";
  items.forEach((it, i) => {
    const x = 10 + i * (w + gap), L = Array.isArray(it) ? it : [it];
    out += R(x, y, w, h, Array.isArray(c) ? c[i] : c) + T(x + w / 2, y + h / 2 - (L.length - 1) * fs * 0.61 + 5, L, { s: fs });
    if (i < n - 1) out += A(x + w + 2, y + h / 2, x + w + gap - 2, y + h / 2, "fg-l an-flow");
  });
  return out;
}
// Cromátida horizontal y cromosoma duplicado (dos cromátidas unidas)
const rod = (x, y, w, c) => `<rect x="${x}" y="${y}" width="${w}" height="9" rx="4.5" class="${c}"/>`;
const chrom = (x, y, w, c) => rod(x, y - 10, w, c) + rod(x, y + 1, w, c) + `<circle cx="${x + w / 2}" cy="${y}" r="4" class="fg-t"/>`;
const pt = (cx, cy, r, deg) => [cx + r * Math.sin(deg * Math.PI / 180), cy - r * Math.cos(deg * Math.PI / 180)];
function arc(cx, cy, r, a0, a1) {
  const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a1);
  return `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)}`;
}
const F = {};

/* ---------- Biología celular ---------- */
F.nucleolo = { t: "Esquema: del nucléolo al ribosoma",
  cap: "La sustancia bloquea el primer paso; todo lo que sigue disminuye. Por eso el efecto directo es «menos ribosomas por unidad de tiempo».",
  svg: S(190, flow([["ADN del nucléolo", "(genes de ARNr)"], ["ARN ribosomal", "(ARNr)"], ["Subunidades", "ribosomales"], ["Ribosomas en", "el citoplasma"]], 30, 74)
    + G(Ln(130, 55, 146, 79, "fg-lbad", 4) + Ln(146, 55, 130, 79, "fg-lbad", 4), "an-pulse")
    + T(138, 134, ["La sustancia", "bloquea aquí"], { s: 13, c: "fg-bad", w: 700 })
    + T(375, 134, ["Resultado: menos ribosomas", "→ menos síntesis de proteínas"], { s: 13, c: "fg-m" }), "Del nucléolo al ribosoma") };

F.vacuola = { t: "Esquema: célula vegetal y vacuola",
  cap: "El agua con colorante sube por el xilema y entra a las células del pétalo. Se acumula en la vacuola central, el gran depósito de agua y solutos.",
  svg: S(230, R(190, 20, 280, 190, "fg-s", 8) + R(196, 26, 268, 178, "fg-s", 6)
    + G(R(215, 48, 200, 128, "fg-fis", 40), "an-pulse", "opacity:.45")
    + T(315, 118, ["Vacuola central", "(agua + colorante)"], { s: 14, w: 700 })
    + C(438, 60, 15, "fg-bs") + T(438, 98, "Núcleo", { s: 12, c: "fg-m" })
    + `<ellipse cx="440" cy="170" rx="16" ry="8" class="fg-ws" stroke-width="1.5"/>` + T(440, 196, "Mitocondria", { s: 12, c: "fg-m" })
    + A(20, 115, 185, 115, "fg-lb an-flow", "fab", 3) + T(85, 95, ["Xilema:", "agua + colorante"], { s: 13, c: "fg-b", w: 700 })
    + T(330, 16, "Pared celular", { s: 12, c: "fg-m" }), "Célula vegetal") };

F.endosimbiosis = { t: "Esquema animado: teoría endosimbiótica",
  cap: "Una célula grande incorporó una bacteria que usaba O₂ y no la digirió. Con el tiempo se convirtió en la mitocondria: por eso tiene doble membrana, ADN circular y ribosomas propios.",
  svg: S(240, C(110, 110, 80, "fg-s") + T(110, 222, "1. Célula hospedadora", { s: 13, c: "fg-m" })
    + G(`<ellipse cx="225" cy="70" rx="22" ry="12" class="fg-ws" stroke-width="1.5"/>`, "an-in")
    + T(240, 40, "bacteria aeróbica", { s: 12, c: "fg-w" })
    + A(205, 110, 255, 110, "fg-l an-flow")
    + C(355, 110, 80, "fg-s") + `<ellipse cx="355" cy="110" rx="34" ry="20" class="fg-ws" stroke-width="1.5"/><ellipse cx="355" cy="110" rx="27" ry="14" class="fg-ws" stroke-width="1.5"/>`
    + `<circle cx="352" cy="110" r="6" fill="none" class="fg-lw" stroke-width="1.5"/>`
    + T(355, 222, "2. La incorpora sin digerirla", { s: 13, c: "fg-m" })
    + T(446, 66, ["Mitocondria:", "• doble membrana", "• ADN circular", "• ribosomas 70S", "• se divide sola"], { s: 12.5, a: "start" }), "Endosimbiosis") };

F.organelos = { t: "Esquema: organelos según sus membranas",
  cap: "Las células hepáticas son animales: no tienen cloroplastos. Entre las opciones, la única estructura de doble membrana es la mitocondria.",
  svg: S(200, R(10, 20, 170, 160, "fg-bs") + T(95, 46, "Doble membrana", { w: 700 }) + T(95, 80, ["Núcleo", "Mitocondria", "Cloroplasto", "(solo vegetales)"], { s: 14 })
    + R(195, 20, 170, 160, "fg-s") + T(280, 46, "Una membrana", { w: 700 }) + T(280, 80, ["Retículo endoplasmático", "Aparato de Golgi", "Lisosomas, vacuolas", "Peroxisomas"], { s: 13 })
    + R(380, 20, 170, 160, "fg-ws") + T(465, 46, "Sin membrana", { w: 700 }) + T(465, 80, ["Ribosomas", "Centriolos", "Citoesqueleto"], { s: 14 })
    + T(280, 196, "La membrana plasmática es UNA bicapa de fosfolípidos", { s: 12, c: "fg-m" }), "Organelos y membranas") };

F.ciclo = { t: "Esquema animado: ciclo celular y sus puntos de control",
  cap: "Cada punto de control revisa algo distinto. Un control solo puede detener a la célula por problemas ocurridos ANTES de él.",
  svg: (() => {
    const cx = 280, cy = 150, r = 88;
    const seg = (a0, a1, cls) => P(arc(cx, cy, r, a0, a1), cls, 26, 'fill="none"');
    const lab = (a, txt) => { const [x, y] = pt(cx, cy, r, a); return T(x, y + 5, txt, { s: 14, w: 700, c: "fg-t" }); };
    const ck = (a) => { const [x, y] = pt(cx, cy, r, a); return `<g class="an-pulse"><circle cx="${x}" cy="${y}" r="13" class="fg-bad"/><text x="${x}" y="${y + 5}" font-size="14" text-anchor="middle" fill="#fff" font-weight="800">!</text></g>`; };
    return S(300, seg(2, 148, "fg-lbio") + seg(152, 248, "fg-lfis") + seg(252, 308, "fg-lqui") + seg(312, 358, "fg-lm")
      + lab(75, "G1") + lab(200, "S") + lab(280, "G2") + lab(324, "M")
      + T(cx, cy - 6, "Interfase:", { s: 13, c: "fg-m" }) + T(cx, cy + 12, "G1 → S → G2", { s: 13, c: "fg-m" }) + T(cx, cy + 32, "luego mitosis (M)", { s: 12, c: "fg-m" })
      + ck(150) + ck(310) + ck(347)
      + `<g class="an-spin" style="transform-origin:${cx}px ${cy}px"><circle cx="${cx}" cy="${cy - r}" r="7" class="fg-t"/></g>`
      + T(452, 240, ["Control G1/S:", "tamaño, nutrientes,", "¿ADN dañado?"], { s: 12.5, c: "fg-bad" })
      + T(95, 70, ["Control G2/M:", "¿se completó la", "replicación?"], { s: 12.5, c: "fg-bad" })
      + T(430, 30, ["Control de metafase (huso):", "¿todos los cromosomas", "unidos y alineados?"], { s: 12.5, c: "fg-bad" })
      + T(108, 250, ["S = se duplica el ADN"], { s: 12.5, c: "fg-m" }), "Ciclo celular");
  })() };

F.mitosis_adn = { t: "Esquema: cantidad de ADN por célula a lo largo del ciclo",
  cap: "El ADN se duplica en la fase S (2c → 4c) y se reparte recién en la citocinesis. Desde G2 hasta la telofase la célula tiene la misma cantidad (4c), aunque en la telofase esté repartida en dos núcleos.",
  svg: (() => {
    const st = ["G1", "S", "G2", "Profase", "Metafase", "Anafase", "Telofase", "Citocin."];
    const x0 = 60, dx = 62, yL = 200, yH = 90;
    let b = Ln(x0, 40, x0, 220, "fg-l", 1.5) + Ln(x0, 220, 545, 220, "fg-l", 1.5)
      + T(48, yL + 5, "2c", { s: 13, a: "end" }) + T(48, yH + 5, "4c", { s: 13, a: "end" }) + T(30, 30, "ADN por célula", { s: 12, a: "start", c: "fg-m" });
    st.forEach((s, i) => { b += T(x0 + dx * i + dx / 2, 240, s, { s: 12, c: "fg-m" }); });
    b += R(x0 + dx * 2, yH - 22, dx * 5, 16, "fg-bs", 4) + T(x0 + dx * 4.5, yH - 10, "misma cantidad de ADN (4c)", { s: 11.5, c: "fg-b", w: 700 });
    b += P(`M${x0},${yL} H${x0 + dx} L${x0 + dx * 2},${yH} H${x0 + dx * 7.3} V${yL} H${x0 + dx * 8}`, "fg-lb an-draw", 3.5, 'fill="none"');
    return S(255, b, "ADN en el ciclo celular");
  })() };

F.meiosis = { t: "Esquema animado: ¿qué se separa en cada anafase?",
  cap: "En la anafase I se separan los cromosomas HOMÓLOGOS (cada uno sigue con sus 2 cromátidas). En la anafase II (y en la mitosis) se separan las CROMÁTIDAS HERMANAS.",
  svg: S(270, `<ellipse cx="140" cy="130" rx="125" ry="100" class="fg-s" stroke-width="1.5"/>` + Ln(25, 130, 255, 130, "fg-lm", 1, 'stroke-dasharray="4 4"')
    + G(chrom(70, 112, 60, "fg-bio") + chrom(150, 112, 40, "fg-fis"), "an-u") + G(chrom(70, 148, 60, "fg-bio") + chrom(150, 148, 40, "fg-fis"), "an-d")
    + T(140, 22, "Anafase I", { w: 700, s: 16 }) + T(140, 252, ["Se separan los homólogos"], { s: 13, c: "fg-m" })
    + `<ellipse cx="420" cy="130" rx="125" ry="100" class="fg-s" stroke-width="1.5"/>` + Ln(305, 130, 535, 130, "fg-lm", 1, 'stroke-dasharray="4 4"')
    + G(rod(355, 120, 60, "fg-bio") + rod(435, 120, 40, "fg-fis"), "an-u") + G(rod(355, 131, 60, "fg-bio") + rod(435, 131, 40, "fg-fis"), "an-d")
    + T(420, 22, "Anafase II", { w: 700, s: 16 }) + T(420, 252, ["Se separan las cromátidas hermanas"], { s: 13, c: "fg-m" }), "Anafase I y II") };

F.aneuploidia = { t: "Esquema: gameto n + 1 en la fecundación",
  cap: "Si el gameto alterado tiene 5 cromosomas (n + 1), entonces n = 4. Al unirse con un gameto normal (4) se forma un cigoto de 9 cromosomas: 2n + 1, una trisomía.",
  svg: (() => {
    const rods = (cx, cy, n, c) => { let s = ""; for (let i = 0; i < n; i++) s += rod(cx - 30 + (i % 3) * 22, cy - 22 + Math.floor(i / 3) * 18, 18, c); return s; };
    return S(200, C(85, 90, 55) + rods(95, 85, 5, "fg-w") + T(85, 170, ["Gameto alterado", "n + 1 = 5"], { s: 13 })
      + T(170, 98, "+", { s: 30, w: 700 }) + C(255, 90, 55) + rods(265, 85, 4, "fg-bio") + T(255, 170, ["Gameto normal", "n = 4"], { s: 13 })
      + T(340, 98, "=", { s: 30, w: 700 }) + C(445, 90, 70, "fg-bs") + rods(445, 80, 9, "fg-b").replace(/fg-b"/g, 'fg-b"') + T(445, 184, ["Cigoto: 9 cromosomas", "2n + 1 (trisomía)"], { s: 13, w: 700 }), "Aneuploidía");
  })() };

/* ---------- Fotosíntesis ---------- */
F.cloroplasto = { t: "Esquema animado: dónde ocurre cada etapa de la fotosíntesis",
  cap: "Tilacoides = fase dependiente de la luz: allí se rompe el agua (fotólisis) y se libera O₂, ATP y NADPH. Estroma = ciclo de Calvin: la RuBisCO fija el CO₂ usando ese ATP y NADPH.",
  svg: (() => {
    let grana = "";
    for (let g = 0; g < 3; g++) for (let i = 0; i < 4; i++) grana += R(95 + g * 52, 120 + i * 13 - g * 6, 44, 11, "fg-lbio2", 5);
    return S(300, `<ellipse cx="270" cy="160" rx="235" ry="112" class="fg-s" stroke-width="2"/><ellipse cx="270" cy="160" rx="225" ry="102" class="fg-s" stroke-width="1.5"/>`
      + grana + T(170, 205, ["Tilacoides", "(fase luminosa)"], { s: 13.5, w: 700, c: "fg-bio" })
      + T(390, 150, ["Estroma", "(ciclo de Calvin)"], { s: 13.5, w: 700, c: "fg-b" }) + T(390, 192, "RuBisCO fija el CO₂", { s: 12.5, c: "fg-m" })
      + A(245, 140, 330, 140, "fg-lw an-flow", "faw", 3) + T(288, 128, "ATP + NADPH", { s: 12, c: "fg-w", w: 700 })
      + A(60, 20, 120, 105, "fg-lw an-flow", "faw", 3) + T(48, 16, "Luz", { s: 14, c: "fg-w", w: 700 })
      + A(20, 175, 90, 160, "fg-lfis", "fa", 2.5) + T(30, 198, "H₂O", { s: 14, w: 700 })
      + A(160, 112, 170, 30, "fg-lok an-flow", "faok", 2.5) + T(195, 26, "O₂ (sale)", { s: 14, c: "fg-ok", w: 700 })
      + A(530, 60, 450, 115, "fg-l", "fa", 2.5) + T(520, 50, "CO₂", { s: 14, w: 700 })
      + A(430, 215, 520, 265, "fg-lb an-flow", "fab", 2.5) + T(470, 290, "Glucosa (azúcares)", { s: 13.5, c: "fg-b", w: 700 }), "Cloroplasto");
  })() };

F.compensacion = { t: "Esquema: punto de compensación lumínica (Ic)",
  cap: "Bajo Ic la planta respira más de lo que fotosintetiza (pierde materia). En Ic ambos procesos se igualan: el O₂ producido es igual al consumido. Sobre Ic hay ganancia neta.",
  svg: S(270, Ln(50, 30, 50, 220, "fg-l", 1.5) + Ln(50, 220, 540, 220, "fg-l", 1.5)
    + T(295, 250, "Intensidad de luz", { s: 13, c: "fg-m" }) + T(20, 125, "Tasa", { s: 13, c: "fg-m" })
    + Ln(50, 150, 530, 150, "fg-lbad", 2.5, 'stroke-dasharray="7 5"') + T(530, 142, "Respiración (constante)", { s: 12.5, a: "end", c: "fg-bad" })
    + P("M50,220 C130,150 220,95 330,70 S500,55 530,52", "fg-lok an-draw", 3, 'fill="none"') + T(520, 44, "Fotosíntesis", { s: 12.5, a: "end", c: "fg-ok" })
    + C(152, 150, 7, "fg-b") + Ln(152, 150, 152, 220, "fg-lb", 1.5, 'stroke-dasharray="3 3"') + T(152, 238, "Ic", { s: 15, w: 700, c: "fg-b" })
    + T(100, 138, "← pierde", { s: 12, c: "fg-bad" }) + T(330, 120, "ganancia neta (crece)", { s: 12.5, c: "fg-ok" })
    + T(205, 175, ["en Ic: O₂ producido", "= O₂ consumido"], { s: 12, a: "start", c: "fg-b", w: 700 }), "Punto de compensación") };

/* ---------- Reproducción ---------- */
F.ovarico = { t: "Esquema: ciclo ovárico y ciclo uterino",
  cap: "La fase lútea dura casi siempre unos 14 días; lo que cambia entre personas es la fase folicular. Ovulación ≈ duración del ciclo − 14 (día 14 en ciclos de 28 días; día 18 en ciclos de 32).",
  svg: (() => {
    const x = d => 20 + (d - 1) * 16.25;
    const bar = (d0, d1, y, c, txt) => R(x(d0), y, x(d1 + 1) - x(d0) - 2, 28, c, 6) + T((x(d0) + x(d1 + 1)) / 2, y + 19, txt, { s: 12.5, w: 700 });
    const star = (d, y) => `<g class="an-pulse"><circle cx="${x(d + 1) - 1}" cy="${y + 14}" r="9" class="fg-bad"/></g>` + T(x(d + 1) - 1, y - 6, `ovulación (día ${d})`, { s: 11.5, c: "fg-bad", w: 700 });
    let s = T(20, 34, "Ciclo de 28 días · ovario", { s: 12.5, a: "start", c: "fg-m" }) + bar(1, 14, 42, "fg-bs", "Fase folicular") + bar(15, 28, 42, "fg-ws", "Fase lútea (14 días)") + star(14, 42)
      + T(20, 100, "Ciclo de 28 días · útero (endometrio)", { s: 12.5, a: "start", c: "fg-m" }) + bar(1, 5, 108, "fg-bad-s", "Menstrual") + bar(6, 14, 108, "fg-bs", "Proliferativa") + bar(15, 28, 108, "fg-ws", "Secretora")
      + T(20, 176, "Ciclo de 32 días · ovario", { s: 12.5, a: "start", c: "fg-m" }) + bar(1, 18, 184, "fg-bs", "Fase folicular (más larga)") + bar(19, 32, 184, "fg-ws", "Lútea (14 días)") + star(18, 184)
      + P(`M${x(6)},232 V240 H${x(18) - 2} V232`, "fg-lb", 2, 'fill="none"') + T(20, 258, "Estimulación ovárica: días 6 a 17 (12 días antes del fin de la fase folicular)", { s: 11.5, a: "start", c: "fg-b", w: 700 });
    for (const d of [1, 7, 14, 21, 28, 32]) s += T(x(d) + 8, 282, d, { s: 11, c: "fg-m" });
    return S(292, s, "Ciclo ovárico y uterino");
  })() };

F.esperma = { t: "Esquema: estructura del espermatozoide",
  cap: "Cada parte tiene una función clave. El acrosoma contiene enzimas (hialuronidasa, acrosina) que digieren la corona radiada y la zona pelúcida del ovocito.",
  svg: S(210, `<ellipse cx="110" cy="100" rx="58" ry="34" class="fg-s" stroke-width="2"/>`
    + P("M140,70 Q95,58 58,80 Q46,100 58,120 Q95,142 140,130 Q112,100 140,70 Z", "fg-ws", 2) + `<ellipse cx="118" cy="100" rx="32" ry="21" class="fg-bs" stroke-width="1.5"/>`
    + R(168, 88, 90, 24, "fg-s", 8) + [0, 1, 2, 3, 4].map(i => `<ellipse cx="${180 + i * 17}" cy="100" rx="7" ry="9" class="fg-ws" stroke-width="1"/>`).join("")
    + P("M258,100 C290,70 310,130 340,100 S390,70 420,100 S470,130 500,100 S540,80 552,96", "fg-l an-wave", 2.5, 'fill="none"')
    + Ln(70, 76, 90, 34, "fg-l", 1) + T(95, 30, "Acrosoma (en la punta): enzimas que digieren las cubiertas del ovocito", { s: 12.5, a: "start", w: 700, c: "fg-w" })
    + Ln(118, 112, 80, 165, "fg-l", 1) + T(70, 182, ["Núcleo: ADN (n)"], { s: 12.5, w: 700, c: "fg-b" })
    + Ln(215, 112, 300, 165, "fg-l", 1) + T(320, 182, ["Pieza intermedia: mitocondrias → ATP"], { s: 12.5, w: 700 })
    + T(450, 150, "Flagelo: movimiento", { s: 12.5, w: 700, c: "fg-m" }), "Espermatozoide") };

F.via = { t: "Esquema: recorrido de los espermatozoides y vasectomía",
  cap: "La vasectomía corta el conducto deferente: los testículos siguen produciendo espermatozoides, pero no llegan al semen. Si la reconexión funcionó, vuelven a aparecer espermatozoides en el semen.",
  svg: S(180, flow([["Testículo", "(los produce)"], ["Epidídimo", "(maduran)"], ["Conducto", "deferente"], ["Semen", "(¿hay esperma?)"]], 40, 74, ["fg-s", "fg-s", "fg-ws", "fg-bs"])
    + T(355, 30, "✂ aquí se corta", { s: 13, c: "fg-bad", w: 700 }) + T(280, 160, "Comprobar la reversión = buscar espermatozoides en el semen (al microscopio)", { s: 12.5, c: "fg-b", w: 700 }), "Vasectomía") };

F.its = { t: "Esquema: agentes de las ITS y su tratamiento",
  cap: "Los antibióticos solo actúan sobre bacterias; los antivirales, sobre virus. Clasificar primero cada patógeno según el fármaco que funciona resuelve la pregunta.",
  svg: S(210, R(10, 20, 170, 170, "fg-bs") + T(95, 48, "Virus", { w: 700, s: 17 }) + T(95, 72, "→ antivirales", { s: 13, c: "fg-b" }) + T(95, 104, ["VIH", "VPH (papiloma)", "Herpes", "Hepatitis B"], { s: 14 })
    + R(195, 20, 170, 170, "fg-ws") + T(280, 48, "Bacterias", { w: 700, s: 17 }) + T(280, 72, "→ antibióticos", { s: 13, c: "fg-w" }) + T(280, 104, ["Gonorrea", "Sífilis", "Clamidia"], { s: 14 })
    + R(380, 20, 170, 170, "fg-s") + T(465, 48, "Hongos", { w: 700, s: 17 }) + T(465, 72, "→ antifúngicos", { s: 13, c: "fg-m" }) + T(465, 104, ["Candidiasis"], { s: 14 }), "ITS") };

/* ---------- Herencia y evolución ---------- */
F.seleccion = { t: "Esquema animado: la selección natural cambia frecuencias, no individuos",
  cap: "Ningún escarabajo cambia de color. Los que tienen el color que camufla en el ambiente actual sobreviven y se reproducen más, y su proporción aumenta generación tras generación.",
  svg: (() => {
    const row = (y, label, verde, cls = "") => T(10, y + 21, label, { s: 13, a: "start" })
      + G(R(170, y, 300 * (1 - verde), 30, "fg-w-s", 4) + R(170 + 300 * (1 - verde), y, 300 * verde, 30, "fg-bio-s", 4), cls, "transform-origin:170px 0")
      + T(480, y + 21, `${Math.round(verde * 100)} % verdes`, { s: 13, a: "start", c: "fg-bio", w: 700 });
    return S(250, T(170, 22, "café", { s: 12, a: "start", c: "fg-w" }) + T(470, 22, "verde", { s: 12, a: "end", c: "fg-bio" })
      + row(32, "Suelo rocoso", 0.2) + R(10, 80, 540, 30, "fg-bs", 6) + T(280, 100, "El ambiente cambia: aumenta la vegetación (ahora el verde camufla)", { s: 12.5, w: 700, c: "fg-b" })
      + row(122, "Generación 1", 0.45, "an-grow") + row(162, "Generación 3", 0.7, "an-grow") + row(202, "Generación 6", 0.88, "an-grow"), "Selección natural");
  })() };

/* ---------- Ciencia: investigación ---------- */
F.experimento = { t: "Esquema: anatomía de un experimento",
  cap: "Para atribuir un efecto a la variable independiente, todo lo demás debe mantenerse igual (variables controladas) y debe existir un grupo de referencia (control).",
  svg: S(260, R(195, 95, 170, 70, "fg-s") + T(280, 135, "Experimento", { w: 700 })
    + R(10, 95, 160, 70, "fg-bs") + T(90, 122, ["Variable independiente", "lo que TÚ cambias"], { s: 13 })
    + R(390, 95, 160, 70, "fg-ok-s") + T(470, 122, ["Variable dependiente", "lo que MIDES"], { s: 13 })
    + A(172, 130, 192, 130, "fg-l an-flow") + A(367, 130, 387, 130, "fg-l an-flow")
    + R(130, 190, 300, 56, "fg-ws") + T(280, 214, ["Variables controladas", "lo que mantienes IGUAL en todos los grupos"], { s: 13 })
    + R(130, 14, 300, 56, "fg-s") + T(280, 38, ["Grupo control", "igual a los demás, pero SIN el tratamiento"], { s: 13 }), "Variables de un experimento") };

F.componentes = { t: "Esquema: componentes de una investigación científica",
  cap: "Pista para reconocerlos: un resultado es lo que se midió (datos); una inferencia o conclusión interpreta esos datos; una predicción anticipa lo que pasará («si…, entonces…»).",
  svg: S(230, flow([["Observación", "lo que se percibe"], ["Pregunta", "¿qué quiero saber?"], ["Hipótesis", "explicación tentativa"], ["Predicción", "«si…, entonces…»"]], 20, 70, "fg-bs", 12.5)
    + P("M535,90 C560,120 560,120 520,128 L60,128 C10,130 10,140 22,150", "fg-lm", 1.5, 'fill="none" marker-end="url(#fa)"')
    + flow([["Procedimiento", "pasos que se siguen"], ["Resultado", "datos obtenidos"], ["Inferencia", "interpretación"], ["Conclusión", "respuesta final"]], 150, 70, ["fg-s", "fg-ok-s", "fg-ws", "fg-ws"], 12.5), "Componentes de una investigación") };

/* ---------- Física ---------- */
F.espectro = { t: "Esquema: espectro electromagnético",
  cap: "Ordenado de menor a mayor frecuencia (y energía): radio, microondas, infrarrojo, VISIBLE, ultravioleta, rayos X y gamma. La luz visible está entre el infrarrojo y el ultravioleta.",
  svg: (() => {
    const segs = [["Radio", 90], ["Micro-", 70, "ondas"], ["Infra-", 70, "rrojo"], ["Visible", 70], ["UV", 60], ["Rayos X", 75], ["Gamma", 75]];
    let x = 10, s = "";
    segs.forEach(([n, w, n2], i) => {
      s += i === 3 ? `<rect x="${x}" y="50" width="${w}" height="56" fill="url(#fgrb)" rx="4"/>` : R(x, 50, w, 56, i < 3 ? "fg-bs" : "fg-ws", 4);
      s += T(x + w / 2, n2 ? 74 : 83, n2 ? [n, n2] : n, { s: 13, w: 700, c: i === 3 ? "fg-t" : "fg-t" }); x += w + 2;
    });
    return S(170, s + A(20, 130, 540, 130, "fg-l") + T(280, 152, "aumenta la frecuencia y la energía →", { s: 13, c: "fg-m" })
      + A(540, 30, 20, 30, "fg-lm") + T(280, 22, "← aumenta la longitud de onda", { s: 13, c: "fg-m" }), "Espectro electromagnético");
  })() };

F.lente = { t: "Esquema: reversibilidad de la luz en una lente",
  cap: "Objeto e imagen son intercambiables. Si al poner el objeto en P la imagen (en Q) sale más grande, al poner el objeto en Q la imagen sale en P, invertida y MÁS PEQUEÑA.",
  svg: (() => {
    const row = (y, oX, oH, iX, iH, title) => {
      const lens = `<ellipse cx="300" cy="${y}" rx="10" ry="55" class="fg-bs" stroke-width="1.5"/>`;
      return T(10, y - 60, title, { s: 13, a: "start", w: 700 }) + Ln(40, y, 540, y, "fg-lm", 1, 'stroke-dasharray="5 4"') + lens
        + A(oX, y, oX, y - oH, "fg-l", "fa", 3) + A(iX, y, iX, y - iH, "fg-lb", "fab", 3)
        + Ln(oX, y - oH, iX, y - iH, "fg-lw an-flow", 1.5)
        + T(oX, oH < 0 ? y - 8 : y + 18, oX > 300 ? "P" : "Q", { s: 14, w: 700 }) + T(iX, iH < 0 ? y - 8 : y + 18, iX > 300 ? "P" : "Q", { s: 14, w: 700 })
        + T(oX + 14, y - oH / 2 + 4, "objeto", { s: 11.5, a: "start", c: "fg-m" }) + T(iX + 14, y - iH / 2 + 4, "imagen", { s: 11.5, a: "start", c: "fg-b" });
    };
    return S(320, row(95, 380, -26, 140, 52, "1) Objeto en P → imagen en Q: invertida y MAYOR")
      + row(250, 140, 44, 380, -22, "2) Objeto en Q → imagen en P: invertida y MENOR"), "Lente");
  })() };

F.expansor = { t: "Esquema animado: lente divergente + convergente (expansor de haz)",
  cap: "La lente divergente separa los haces y la convergente los vuelve paralelos: salen paralelos pero más separados que al entrar.",
  svg: S(200, R(10, 80, 70, 40, "fg-s", 6) + T(45, 105, "Láser", { s: 13 })
    + P("M230,30 Q244,100 230,170 L262,170 Q248,100 262,30 Z", "fg-bs", 1.5) + P("M360,30 Q330,100 360,170 Q390,100 360,30 Z", "fg-bs", 1.5)
    + [-14, 0, 14].map(d => { const y2 = 100 + d * 3.4; return Ln(80, 100 + d, 246, 100 + d, "fg-lbad an-flow", 2) + Ln(246, 100 + d, 360, y2, "fg-lbad an-flow", 2) + Ln(360, y2, 545, y2, "fg-lbad an-flow", 2); }).join("")
    + T(246, 192, "Lente 1: divergente", { s: 12.5, c: "fg-m" }) + T(360, 22, "Lente 2: convergente", { s: 12.5, c: "fg-m" }), "Expansor de haz") };

F.colores = { t: "Esquema: mezcla aditiva de luces de colores",
  cap: "Donde llegan dos luces, sus colores se suman (rojo + verde = amarillo; rojo + azul = magenta o fucsia). Una sombra es un lugar donde llega UNA sola luz: toma el color de esa luz.",
  svg: S(250, `<g style="isolation:isolate"><rect x="10" y="10" width="270" height="230" rx="12" fill="#000"/>`
    + `<circle cx="110" cy="100" r="62" fill="#ff2a2a" style="mix-blend-mode:screen"/><circle cx="180" cy="100" r="62" fill="#22dd22" style="mix-blend-mode:screen"/><circle cx="145" cy="160" r="62" fill="#2a5bff" style="mix-blend-mode:screen"/></g>`
    + `<text x="145" y="86" font-size="12" text-anchor="middle" fill="#000" font-weight="700">amarillo</text><text x="104" y="150" font-size="12" text-anchor="middle" fill="#000" font-weight="700">magenta</text><text x="188" y="150" font-size="12" text-anchor="middle" fill="#000" font-weight="700">cian</text><text x="145" y="124" font-size="12" text-anchor="middle" fill="#000" font-weight="700">blanco</text>`
    + T(300, 60, ["Pared iluminada por las dos luces:", "se ve la mezcla (amarillo o fucsia)."], { s: 13, a: "start" })
    + T(300, 130, ["Sombra del cubo: falta una luz,", "solo llega la otra → se ve de", "ese color (rojo, verde o azul)."], { s: 13, a: "start" }), "Colores aditivos") };

F.placas = { t: "Esquema: tipos de límites entre placas",
  cap: "Compara las flechas a cada lado del límite: si se alejan, es divergente (dorsal); si se acercan, es convergente (subducción o cordilleras); si se deslizan, es transformante (fallas).",
  svg: S(220, T(95, 22, "Divergente", { w: 700 }) + R(10, 80, 80, 40, "fg-ws", 4) + R(100, 80, 80, 40, "fg-ws", 4) + A(70, 100, 25, 100) + A(120, 100, 165, 100)
    + G(P("M95,175 C90,150 100,140 95,120", "fg-lbad", 4, 'fill="none" marker-end="url(#fabad)"'), "an-pulse") + T(95, 200, ["sube magma → dorsal"], { s: 12.5, c: "fg-bad" })
    + T(285, 22, "Convergente", { w: 700 }) + R(195, 80, 90, 40, "fg-bs", 4) + P("M290,80 L375,80 L375,120 L330,120 Q305,140 290,175 Z", "fg-ws", 1.5) + A(205, 70, 255, 70) + A(365, 70, 315, 70)
    + T(285, 200, ["una placa se hunde: subducción"], { s: 12.5, c: "fg-m" })
    + T(470, 22, "Transformante", { w: 700 }) + R(390, 60, 78, 90, "fg-ws", 4) + R(472, 60, 78, 90, "fg-bs", 4) + A(430, 135, 430, 75) + A(510, 75, 510, 135)
    + T(470, 200, ["se deslizan: fallas"], { s: 12.5, c: "fg-m" }), "Límites de placas") };

F.fuerzas = { t: "Esquema: fuerzas sobre un cuerpo en reposo",
  cap: "Peso y normal actúan sobre el MISMO cuerpo y se equilibran: NO son acción-reacción (ese par actúa sobre cuerpos distintos). El roce estático toma el valor justo para impedir el movimiento.",
  svg: S(250, R(10, 160, 250, 14, "fg-s", 2) + R(95, 100, 80, 60, "fg-bs", 4)
    + A(135, 130, 135, 40, "fg-lok", "faok", 3) + T(150, 50, "N (normal)", { s: 13, a: "start", c: "fg-ok", w: 700 })
    + A(135, 130, 135, 222, "fg-lbad", "fabad", 3) + T(150, 215, "P (peso)", { s: 13, a: "start", c: "fg-bad", w: 700 })
    + T(135, 245, "mismo módulo, misma dirección, sentidos opuestos", { s: 11.5, c: "fg-m" })
    + R(290, 160, 210, 14, "fg-s", 2) + C(510, 160, 12) + Ln(510, 172, 510, 222, "fg-l", 1.5) + R(498, 222, 24, 20, "fg-ws", 3)
    + R(340, 115, 70, 45, "fg-bs", 4) + Ln(410, 137, 503, 150, "fg-l", 1.5)
    + A(410, 137, 470, 137, "fg-lb", "fab", 3) + T(440, 126, "T", { s: 14, c: "fg-b", w: 700 })
    + A(340, 152, 290, 152, "fg-lbad", "fabad", 3) + T(312, 142, "fₑ", { s: 14, c: "fg-bad", w: 700 })
    + T(400, 40, ["En reposo: roce estático = tensión.", "Más masa colgando → más tensión", "→ más roce (hasta su máximo μₑN)."], { s: 12.5 }), "Fuerzas") };

F.hooke = { t: "Esquema: ley de Hooke (F = k · x)",
  cap: "La fuerza es proporcional al estiramiento: la recta pasa por el origen. Si el estiramiento se multiplica por 2,25 (de 20 a 45 cm), la fuerza también (de 30 a 67,5 N).",
  svg: (() => {
    const X = cm => 60 + cm * 9.5, Y = N => 220 - N * 2.4;
    return S(260, Ln(60, 20, 60, 220, "fg-l", 1.5) + Ln(60, 220, 545, 220, "fg-l", 1.5) + T(300, 250, "Estiramiento x (cm)", { s: 13, c: "fg-m" }) + T(22, 120, "F (N)", { s: 13, c: "fg-m" })
      + P(`M${X(0)},${Y(0)} L${X(50)},${Y(75)}`, "fg-lb an-draw", 3, 'fill="none"')
      + C(X(20), Y(30), 6, "fg-b") + Ln(X(20), Y(30), X(20), 220, "fg-lm", 1, 'stroke-dasharray="3 3"') + Ln(60, Y(30), X(20), Y(30), "fg-lm", 1, 'stroke-dasharray="3 3"') + T(X(20), 238, "20", { s: 12 }) + T(52, Y(30) + 4, "30", { s: 12, a: "end" })
      + C(X(45), Y(67.5), 6, "fg-ok") + Ln(X(45), Y(67.5), X(45), 220, "fg-lm", 1, 'stroke-dasharray="3 3"') + Ln(60, Y(67.5), X(45), Y(67.5), "fg-lm", 1, 'stroke-dasharray="3 3"') + T(X(45), 238, "45", { s: 12 }) + T(52, Y(67.5) + 4, "67,5", { s: 12, a: "end" })
      + T(120, 50, ["k = 30 N / 0,20 m = 150 N/m", "F = 150 · 0,45 = 67,5 N"], { s: 13, a: "start", w: 700, c: "fg-b" }), "Ley de Hooke");
  })() };

F.hooke2 = { t: "Esquema: interpolar en un gráfico lineal",
  cap: "Los puntos siguen una misma recta. Al seguirla en el tramo sin datos (3 a 6 N), la deformación queda entre unos 0,33 y 0,67 m.",
  svg: (() => {
    const X = f => 60 + f * 48, Y = m => 220 - m * 190;
    const pts = [[0.5, .05], [1, .1], [1.5, .16], [1.8, .22], [2.4, .27], [7, .78], [7.5, .84], [8.1, .9], [8.5, .95]];
    return S(260, Ln(60, 20, 60, 220, "fg-l", 1.5) + Ln(60, 220, 545, 220, "fg-l", 1.5) + T(300, 250, "Fuerza (N)", { s: 13, c: "fg-m" }) + T(25, 110, "x (m)", { s: 13, c: "fg-m" })
      + `<rect x="${X(3)}" y="20" width="${X(6) - X(3)}" height="200" class="fg-ws" opacity=".55"/>` + T((X(3) + X(6)) / 2, 36, "sin datos", { s: 12, c: "fg-w", w: 700 })
      + P(`M${X(0)},${Y(0)} L${X(9)},${Y(1.0)}`, "fg-lb", 2, 'stroke-dasharray="6 4" fill="none"')
      + pts.map(([f, m]) => C(X(f), Y(m), 5, "fg-t")).join("")
      + C(X(3), Y(.33), 6, "fg-b") + C(X(6), Y(.67), 6, "fg-b") + T(X(3) - 8, Y(.33) - 8, "≈ 0,33 m", { s: 12, a: "end", c: "fg-b", w: 700 }) + T(X(6) + 8, Y(.67) + 16, "≈ 0,67 m", { s: 12, a: "start", c: "fg-b", w: 700 })
      + [0, 2, 4, 6, 8].map(f => T(X(f), 238, f, { s: 12 })).join(""), "Interpolación");
  })() };

F.circuitos = { t: "Esquema: circuitos en serie y en paralelo",
  cap: "En serie la corriente es la misma y los voltajes se suman. En paralelo el voltaje es el mismo y las corrientes se suman. Ley de Ohm: V = I · R.",
  svg: (() => {
    const res = (x, y, vert) => vert ? P(`M${x},${y} l0,8 l-8,4 l16,8 l-16,8 l16,8 l-8,4 l0,8`, "fg-lb", 2.5, 'fill="none"') : P(`M${x},${y} l8,0 l4,-8 l8,16 l8,-16 l8,16 l4,-8 l8,0`, "fg-lb", 2.5, 'fill="none"');
    const bat = (x, y) => Ln(x, y - 14, x, y + 14, "fg-l", 3) + Ln(x + 9, y - 8, x + 9, y + 8, "fg-l", 3);
    return S(270, T(140, 22, "Serie", { w: 700 }) + P("M40,60 H90", "fg-l") + res(90, 60) + P("M138,60 H170", "fg-l") + res(170, 60) + P("M218,60 H250 V170 H149 M140,170 H40 V60", "fg-l", 2, 'fill="none"') + bat(140, 170)
      + G(C(40, 115, 4, "fg-bad"), "an-loop1") + T(140, 210, ["misma corriente en todas", "V total = V₁ + V₂", "R_eq = R₁ + R₂ (mayor)"], { s: 12.5 })
      + T(420, 22, "Paralelo", { w: 700 }) + P("M320,60 H520 M320,170 H409 M418,170 H520 M320,60 V170 M520,60 V170", "fg-l", 2, 'fill="none"') + bat(409, 170)
      + P("M390,60 V82", "fg-l") + res(390, 82, true) + P("M390,130 V170", "fg-l") + P("M460,60 V82", "fg-l") + res(460, 82, true) + P("M460,130 V170", "fg-l")
      + T(420, 210, ["mismo voltaje en cada rama", "I total = I₁ + I₂", "R_eq menor que la menor"], { s: 12.5 }), "Circuitos");
  })() };

/* ---------- Química ---------- */
F.separacion = { t: "Esquema: cada método de separación aprovecha una propiedad",
  cap: "Identifica la propiedad en que difieren los componentes (tamaño, densidad o punto de ebullición) y elige el método que la aprovecha.",
  svg: (() => {
    const rows = [["Tamaño de partícula", "Filtración · tamizado"], ["Densidad / masa", "Decantación · centrifugación"], ["Punto de ebullición", "Destilación (fraccionada)"], ["Afinidad por un medio", "Cromatografía"]];
    return S(230, rows.map(([a, b], i) => R(10, 12 + i * 54, 220, 44, "fg-bs", 8) + T(120, 39 + i * 54, a, { s: 14, w: 700 }) + A(234, 34 + i * 54, 300, 34 + i * 54, "fg-l an-flow") + R(304, 12 + i * 54, 246, 44, "fg-s", 8) + T(427, 39 + i * 54, b, { s: 14 })).join(""), "Métodos de separación");
  })() };

F.grupos = { t: "Esquema: grupos funcionales con oxígeno",
  cap: "Mira qué tiene el oxígeno a su lado: C–O–C sin carbonilo = éter; C–O–C=O = éster; C=O con OH = ácido carboxílico; C=O al extremo con H = aldehído; C=O al interior = cetona.",
  svg: (() => {
    const g = [["Alcohol", "R–OH"], ["Éter", "R–O–R'"], ["Aldehído", "R–CHO (C=O al extremo)"], ["Cetona", "R–CO–R' (C=O al interior)"], ["Ácido carboxílico", "R–COOH"], ["Éster", "R–COO–R'"]];
    return S(210, g.map(([n, f], i) => { const x = 10 + (i % 2) * 275, y = 10 + Math.floor(i / 2) * 66; return R(x, y, 265, 56, i === 5 ? "fg-bs" : "fg-s", 8) + T(x + 132, y + 23, n, { s: 14, w: 700 }) + T(x + 132, y + 44, f, { s: 13.5, c: "fg-m" }); }).join(""), "Grupos funcionales");
  })() };

F.estireno = { t: "Esquema: contar enlaces σ y π en el estireno",
  cap: "Enlace simple = 1 σ; doble = 1 σ + 1 π. Todos los enlaces C–H son σ. Dibuja siempre los hidrógenos implícitos antes de contar.",
  svg: (() => {
    const cx = 130, cy = 130, r = 52, v = [0, 1, 2, 3, 4, 5].map(k => pt(cx, cy, r, k * 60));
    let s = "";
    for (let k = 0; k < 6; k++) { const a = v[k], b = v[(k + 1) % 6]; s += Ln(a[0], a[1], b[0], b[1], "fg-l", 2.5); if (k % 2 === 0) { const ia = pt(cx, cy, r - 9, k * 60 + 8), ib = pt(cx, cy, r - 9, (k + 1) * 60 - 8); s += Ln(ia[0], ia[1], ib[0], ib[1], "fg-lb", 2.5); } }
    // vinilo desde el vértice 1 (60°)
    const c1 = v[1], ca = [c1[0] + 45, c1[1] - 26], cb = [ca[0] + 45, ca[1] + 26];
    s += Ln(c1[0], c1[1], ca[0], ca[1], "fg-l", 2.5) + Ln(ca[0], ca[1], cb[0], cb[1], "fg-l", 2.5) + Ln(ca[0] + 3, ca[1] + 9, cb[0] - 5, cb[1] + 1, "fg-lb", 2.5);
    [0, 2, 3, 4, 5].forEach(k => { const o = pt(cx, cy, r + 26, k * 60), i = pt(cx, cy, r + 4, k * 60); s += Ln(i[0], i[1], o[0] - (o[0] - i[0]) * .25, o[1] - (o[1] - i[1]) * .25, "fg-lm", 1.5) + T(o[0], o[1] + 5, "H", { s: 13, c: "fg-m" }); });
    s += T(ca[0], ca[1] - 12, "H", { s: 13, c: "fg-m" }) + T(cb[0] + 18, cb[1] - 6, "H", { s: 13, c: "fg-m" }) + T(cb[0] + 4, cb[1] + 24, "H", { s: 13, c: "fg-m" });
    s += T(300, 60, "σ C–C: 6 (anillo) + 1 + 1 = 8", { s: 14, a: "start", w: 700 }) + T(300, 100, "π C–C: 3 (anillo) + 1 = 4", { s: 14, a: "start", w: 700, c: "fg-b" })
      + T(300, 140, "σ C–H: 5 (anillo) + 3 = 8", { s: 14, a: "start", w: 700, c: "fg-m" }) + T(300, 190, "Respuesta: 8 · 4 · 8", { s: 15, a: "start", w: 700, c: "fg-ok" });
    return S(240, s, "Estireno");
  })() };

F.esteq = { t: "Esquema: ruta para cálculos estequiométricos",
  cap: "Los coeficientes de la ecuación relacionan MOLES, no gramos. Por eso siempre conviene pasar primero a moles.",
  svg: S(210, flow([["Gramos", "de A"], ["Moles", "de A"], ["Moles", "de B"], ["Gramos", "de B"]], 30, 60, ["fg-s", "fg-bs", "fg-bs", "fg-s"])
    + T(100, 120, "÷ masa molar de A", { s: 12, c: "fg-b", w: 700 }) + T(280, 120, "× coeficientes (B/A)", { s: 12, c: "fg-b", w: 700 }) + T(460, 120, "× masa molar de B", { s: 12, c: "fg-b", w: 700 })
    + R(10, 140, 540, 56, "fg-ws", 8) + T(280, 163, "Ejemplo: 32 g CH₄ ÷ 16 g/mol = 2 mol → (1:1) → 2 mol CO₂", { s: 13 }) + T(280, 184, "2 mol × 44 g/mol = 88 g de CO₂", { s: 13, w: 700 }), "Estequiometría") };

F.porcentaje = { t: "Esquema: composición porcentual en masa",
  cap: "Calcula qué fracción de la masa molar corresponde al elemento y aplícala a la masa de la muestra.",
  svg: S(200, T(10, 30, "SO₃ = 80 g/mol", { s: 15, a: "start", w: 700 })
    + R(10, 45, 216, 50, "fg-ws", 6) + R(226, 45, 324, 50, "fg-bs", 6) + T(118, 76, "S: 32 g (40 %)", { s: 14, w: 700 }) + T(388, 76, "O: 3 × 16 = 48 g (60 %)", { s: 14, w: 700 })
    + T(280, 130, "En 200 g de SO₃:  0,60 × 200 g = 120 g de oxígeno", { s: 14.5, w: 700, c: "fg-b" })
    + T(280, 170, "Atajo para comparar: más oxígenos por cada nitrógeno → menor % de N (NO₂ tiene 2 O por N)", { s: 12, c: "fg-m" }), "Composición porcentual") };

F.molaridad = { t: "Esquema: preparar una solución de concentración exacta",
  cap: "La molaridad usa el volumen de la SOLUCIÓN. Se disuelve el soluto y se agrega agua hasta la marca (aforo); no se agregan 100 mL de agua sobre el soluto.",
  svg: (() => {
    // matraz de aforo: cuello angosto con la marca de 100 mL; el líquido llega hasta "top"
    const flask = (x, top) => P(`M${x - 12},${top} V80 L${x - 60},175 Q${x - 64},190 ${x - 48},190 H${x + 48} Q${x + 64},190 ${x + 60},175 L${x + 12},80 V${top} Z`, "fg-fis", 0, 'opacity=".4"')
      + P(`M${x - 12},20 V80 L${x - 60},175 Q${x - 64},190 ${x - 48},190 H${x + 48} Q${x + 64},190 ${x + 60},175 L${x + 12},80 V20`, "fg-l", 2, 'fill="none"')
      + Ln(x - 20, 55, x + 20, 55, "fg-lbad", 2) + T(x + 26, 59, "aforo 100 mL", { s: 12, a: "start", c: "fg-bad" });
    return S(250, flask(130, 55)
      + T(130, 214, "✓ Agua HASTA la marca", { s: 13.5, c: "fg-ok", w: 700 }) + T(130, 236, "0,6 mol / 0,100 L = 6 mol/L", { s: 12.5 })
      + flask(410, 30) + T(410, 214, "✗ 108 g + 100 mL de agua", { s: 13.5, c: "fg-bad", w: 700 }) + T(410, 236, "queda sobre la marca: > 100 mL → menos de 6 mol/L", { s: 12.5 }), "Molaridad");
  })() };

F.miscibilidad = { t: "Esquema: deducir qué líquidos se mezclan",
  cap: "Si dos líquidos forman una sola fase son miscibles; si forman dos, son inmiscibles. X y Z se mezclan; X e Y no. Por eso X + Z forman una fase e Y queda aparte.",
  svg: S(210, [["W + Y", "2 fases", "fg-bad"], ["X + Z", "1 fase", "fg-ok"], ["W + X", "1 fase", "fg-ok"], ["X + Y", "2 fases", "fg-bad"]].map(([a, b, c], i) => R(10 + i * 136, 15, 126, 56, "fg-s", 8) + T(73 + i * 136, 38, a, { s: 14, w: 700 }) + T(73 + i * 136, 60, b, { s: 13, c })).join("")
    + R(200, 95, 160, 105, "fg-s", 6) + `<rect x="202" y="98" width="156" height="40" class="fg-ws" opacity=".7"/><rect x="202" y="140" width="156" height="58" class="fg-bs" opacity=".7"/>`
    + T(280, 124, "Y", { s: 15, w: 700 }) + T(280, 176, "X + Z", { s: 15, w: 700 }) + T(380, 150, ["Mezcla de X, Y y Z:", "dos fases"], { s: 13, a: "start" }), "Miscibilidad") };

window.PAES_FIGS = F;
window.PAES_FIGMAP = {
  r26: { 1: ["nucleolo"], 2: ["vacuola"], 4: ["experimento"], 7: ["componentes"], 8: ["experimento"], 11: ["ciclo"], 12: ["meiosis"], 13: ["componentes"], 14: ["seleccion"],
    16: ["cloroplasto"], 20: ["espectro"], 21: ["experimento"], 23: ["lente"], 24: ["expansor"], 26: ["experimento"], 27: ["fuerzas"], 29: ["hooke"], 32: ["placas"], 33: ["placas"],
    34: ["experimento"], 35: ["circuitos"], 37: ["separacion"], 38: ["separacion"], 41: ["experimento"], 42: ["grupos"], 46: ["esteq"], 47: ["porcentaje"], 51: ["experimento"],
    52: ["componentes"], 53: ["molaridad"], 57: ["organelos"], 58: ["cloroplasto"], 59: ["organelos", "endosimbiosis"], 62: ["esperma"], 64: ["its"], 66: ["ovarico"], 67: ["ovarico"],
    68: ["mitosis_adn"], 70: ["ciclo"], 71: ["aneuploidia"], 72: ["seleccion"], 73: ["seleccion"], 74: ["ciclo"], 75: ["mitosis_adn"], 77: ["cloroplasto"], 79: ["compensacion"], 80: ["cloroplasto"] },
  i27: { 1: ["endosimbiosis"], 2: ["experimento"], 3: ["separacion"], 6: ["ovarico"], 7: ["experimento"], 8: ["via"], 10: ["ciclo"], 11: ["mitosis_adn"], 12: ["meiosis"], 14: ["componentes"],
    16: ["cloroplasto"], 18: ["experimento"], 19: ["experimento"], 22: ["espectro"], 24: ["colores"], 25: ["experimento"], 26: ["componentes"], 27: ["fuerzas"], 28: ["experimento"],
    29: ["hooke2"], 33: ["placas"], 34: ["circuitos"], 35: ["circuitos"], 36: ["circuitos"], 38: ["componentes"], 41: ["estireno"], 42: ["grupos"], 46: ["esteq"], 47: ["esteq"],
    48: ["porcentaje"], 49: ["experimento"], 50: ["molaridad"], 51: ["molaridad"], 52: ["componentes"], 53: ["miscibilidad"], 54: ["experimento"], 55: ["experimento"], 56: ["organelos"],
    60: ["experimento"], 61: ["ovarico"], 63: ["ovarico"], 64: ["esperma"], 65: ["esperma"], 68: ["meiosis"], 70: ["ciclo"], 71: ["seleccion"], 72: ["meiosis"], 74: ["seleccion"],
    76: ["cloroplasto"], 77: ["cloroplasto"], 78: ["cloroplasto"], 80: ["cloroplasto"] }
};
})();
