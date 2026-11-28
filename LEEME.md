# Solucionario PAES Biología

Sitio estático (HTML + CSS + JS, sin compilación) con explicaciones pedagógicas de:

- **PAES de Invierno · Admisión 2027** (Forma 151, 80 preguntas, con puntaje estimado usando la tabla oficial).
- **PAES Regular · Admisión 2026** (Forma 153, selección oficial de 56 preguntas).

## Qué contiene

| Archivo | Para qué sirve |
|---|---|
| `index.html`, `styles.css`, `app.js` | La aplicación |
| `data/r26a.js`, `data/r26b.js` | Claves y explicaciones de la PAES Regular 2026 |
| `data/i27a.js`, `data/i27b.js`, `data/i27c.js` | Claves y explicaciones de la PAES de Invierno 2027 |
| `vercel.json` | Configuración de Vercel (encabezados de seguridad) |

Cada pregunta incluye: clave, página del folleto, eje, área temática y habilidad (según el temario oficial
DEMRE), un resumen de la situación, el fundamento de la respuesta correcta, por qué es incorrecto cada
distractor, una idea clave y una estrategia PAES.

Las claves se verificaron, una por una, contra los clavijeros oficiales (136 de 136 coinciden).

## Derechos de autor

Los folletos dicen «Propiedad Intelectual Universidad de Chile — Prohibida su reproducción total o parcial».
Por eso el sitio **no copia los enunciados ni las figuras**: enlaza los PDF oficiales que el DEMRE publica en
demre.cl (cada pregunta abre su página) y entrega explicaciones originales.

## Dónde está publicado

**https://gonzalomorenodinamarca.github.io/solucionario-paes-biologia/** (GitHub Pages, desde la rama `main`
del repositorio público `GonzaloMorenoDinamarca/solucionario-paes-biologia`). Cada `git push` a `main` se
publica solo en 1-2 minutos.

## Publicar también en Vercel (opcional)

Vercel pide verificar la identidad con la llave de acceso (passkey) al crear un proyecto nuevo.

Opción A (sin instalar nada): en vercel.com → *Add New… → Project* → arrastrar esta carpeta, o subirla
a un repositorio de GitHub e importarlo. Framework: **Other**. Build command: vacío. Output: la raíz.

Opción B (terminal):

```
npx vercel --prod
```

## Probar en el computador

Basta con abrir `index.html` en el navegador. Las respuestas de cada estudiante se guardan solo en su
propio dispositivo (localStorage); el sitio no recopila datos.
