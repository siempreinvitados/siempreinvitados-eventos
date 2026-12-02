/* ==========================================================================
   Cielito Lindo — librería compartida de las plantillas
   --------------------------------------------------------------------------
   Todo el arte es SVG de línea dibujado a mano (sin imágenes), en
   `currentColor`, para que cada plantilla lo pinte con su propia paleta.

   Uso en HTML:   <span class="cl-art" data-cl="violin"></span>
   y al cargar:   CL.mount();   // reemplaza cada [data-cl] por su SVG

   Expone window.CL = { svg, mount, peeks, fanfarria, countdown, drawOnView,
   starfield, papelPicado, reduced }
   ========================================================================== */
(function () {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Cada SVG usa trazos con pathLength="1" para poder "dibujarlos"
     animando stroke-dashoffset de 1 → 0 (ver .cl-draw en cielito.css). */
  const L = 'pathLength="1"';

  const svg = {
    /* ---------- Instrumentos del mariachi (línea) ---------- */
    violin: () => `
<svg viewBox="0 0 60 160" class="cl-svg cl-violin" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path ${L} d="M30 4c-4 0-5.5 3-4.5 5.5 1 2.6 4.7 2.6 5.2.2.4-2-1.7-2.9-2.7-1.6"/>
    <path ${L} d="M27 13h6l-.5 15h-5z"/>
    <path ${L} d="M27.5 28 27 100h6l-.5-72"/>
    <path ${L} d="M30 58C18 58 12 62 12 72s8 12 8 20c0 6-11 8-11 26 0 20 11 30 21 30s21-10 21-30c0-18-11-20-11-26 0-8 8-10 8-20s-6-14-18-14Z"/>
    <path ${L} d="M23 100c-2.2 4 2.2 8 0 14M37 100c2.2 4-2.2 8 0 14"/>
    <path ${L} d="M25 116h10"/>
    <path ${L} d="M27 126h6l-1 14h-4z"/>
    <path ${L} d="M29 28v98M31 28v98" stroke-width=".7"/>
  </g>
  <g class="cl-bow" fill="none" stroke="currentColor" stroke-linecap="round">
    <path ${L} d="M-2 150 58 34" stroke-width="1.4"/>
    <path ${L} d="M1 148 57 40" stroke-width=".6"/>
  </g>
</svg>`,

    trompeta: () => `
<svg viewBox="0 0 160 62" class="cl-svg cl-trompeta" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path ${L} d="M2 33 7 35h6v4H7l-5 2z"/>
    <path ${L} d="M13 35h51M13 39h51"/>
    <path ${L} d="M64 14h7v34h-7zM75 14h7v34h-7zM86 14h7v34h-7z"/>
    <path ${L} d="M63 10h9v4h-9zM74 10h9v4h-9zM85 10h9v4h-9z"/>
    <path ${L} d="M67.5 10V4M78.5 10V4M89.5 10V4"/>
    <path ${L} d="M93 24h17M93 28h17"/>
    <path ${L} d="M110 24c25 0 38-6 46-18M110 28c25 0 38 8 46 22"/>
    <ellipse ${L} cx="156" cy="28" rx="3" ry="22"/>
    <path ${L} d="M93 44h4c6 0 8 3 8 6s-2 6-8 6H52c-6 0-8-3-8-6s2-6 8-6h12"/>
  </g>
  <g fill="currentColor"><circle cx="67.5" cy="3.5" r="2"/><circle cx="78.5" cy="3.5" r="2"/><circle cx="89.5" cy="3.5" r="2"/></g>
</svg>`,

    /* Trompeta de mariachi para la fanfarria (CL.fanfarria): de lado, con la
       campana a la derecha. Las piezas que se mueven al "tocar" llevan clase:
       .tp-key (los tres pistones), .tp-bell (la campana, que se infla en cada
       nota), .tp-rim (la boca, de donde salen las notas) y .tp-blast (las
       rayitas del sonido). */
    trompetaMariachi: () => {
      const keys = [69.5, 80.5, 91.5]
        .map((x) => `<g class="tp-key"><path d="M${x} 11V5.5"/><circle cx="${x}" cy="4" r="2.4" fill="currentColor" stroke="none"/></g>`)
        .join('');
      return `
<svg viewBox="0 0 172 64" class="cl-svg cl-tp" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2 33.5 8 35.5h5v3H8l-6 2Z"/>
    <path d="M13 35.5h53M13 38.5h53"/>
    <path d="M95 45h4c6 0 8 3 8 6s-2 6-8 6H54c-6 0-8-3-8-6s2-6 8-6h12"/>
    <path d="M66 15h7v33h-7zM77 15h7v33h-7zM88 15h7v33h-7z"/>
    <path d="M65 11h9v4h-9zM76 11h9v4h-9zM87 11h9v4h-9z"/>
    <path d="M95 23.5h17M95 27.5h17"/>
    ${keys}
    <g class="tp-bell">
      <path d="M112 23.5C138 23.5 153 17 163 4V47C153 34 138 27.5 112 27.5Z" fill="currentColor" fill-opacity=".16" stroke="none"/>
      <path d="M112 23.5C138 23.5 153 17 163 4M112 27.5C138 27.5 153 34 163 47"/>
      <ellipse class="tp-rim" cx="163" cy="25.5" rx="3.2" ry="21.5" fill="currentColor" fill-opacity=".1"/>
    </g>
    <g class="tp-blast" opacity="0"><path d="M170 25.5h9M169 12.5l7-5M169 38.5l7 5"/></g>
  </g>
</svg>`;
    },

    guitarra: () => `
<svg viewBox="0 0 70 170" class="cl-svg cl-guitarra" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path ${L} d="M28 2h14l-1 20H29z"/>
    <path ${L} d="M28 7h-4M28 13h-4M28 19h-4M42 7h4M42 13h4M42 19h4"/>
    <path ${L} d="M30 22v48M40 22v48"/>
    <path ${L} d="M35 68c-15 0-22 6-22 20 0 10 6 14 6 20 0 4-13 10-13 28 0 18 14 30 29 30s29-12 29-30c0-18-13-24-13-28 0-6 6-10 6-20 0-14-7-20-22-20Z"/>
    <circle ${L} cx="35" cy="106" r="8"/>
    <circle ${L} cx="35" cy="106" r="11" stroke-dasharray=".02 .03" stroke-width=".9"/>
    <path ${L} d="M27 138h16v4H27z"/>
    <path ${L} d="M32 2v136M34 2v136M36 2v136M38 2v136" stroke-width=".6"/>
  </g>
</svg>`,

    guitarron: () => `
<svg viewBox="0 0 90 170" class="cl-svg cl-guitarron" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path ${L} d="M38 0h14l1 14H37z"/>
    <path ${L} d="M37 4h-4M37 10h-4M53 4h4M53 10h4"/>
    <path ${L} d="M40 14v28M50 14v28"/>
    <path ${L} d="M45 42C22 42 8 52 8 72c0 14 6 20 6 26S4 112 4 130c0 22 20 36 41 36s41-14 41-36c0-18-10-26-10-32s6-12 6-26c0-20-14-30-37-30Z"/>
    <circle ${L} cx="45" cy="96" r="12"/>
    <circle ${L} cx="45" cy="96" r="16" stroke-dasharray=".015 .025" stroke-width=".9"/>
    <path ${L} d="M33 132h24l-2 6H35z"/>
    <path ${L} d="M41 0v132M44 0v132M47 0v132M50 0v132" stroke-width=".6"/>
  </g>
</svg>`,

    /* ---------- Cielo ---------- */
    nube: () => `
<svg viewBox="0 0 120 64" class="cl-svg cl-nube" aria-hidden="true">
  <path d="M18 60C4 60 2 42 16 39c0-16 20-22 30-12 6-16 32-18 38 0 4-4 20-4 22 10 14 0 16 23 2 23Z"
        fill="var(--cl-cloud-fill, #fff)" stroke="var(--cl-cloud-line, currentColor)" stroke-width="1.2" stroke-linejoin="round"/>
</svg>`,

    /* Nube suave (sin contorno ni filtros): cada "bolita" es un círculo con
       degradado radial que se desvanece en la orilla, con una sombra crema
       abajo. Sin filtros de difuminado: así no pesan al animarse.
       data-cl-arg = semilla: cada nube sale con otra silueta (de 5 a 7
       bolitas, más altas al centro y base plana). */
    nubeSuave: (seed) => {
      let s = Number(seed) || 7;
      const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
      const n = 5 + Math.floor(rnd() * 3);
      const puffs = [];
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const r = 17 + Math.sin(t * Math.PI) * (13 + rnd() * 9) + rnd() * 5;
        puffs.push([30 + t * 160 + (rnd() - 0.5) * 10, 90 - r * 0.85, r]);
      }
      puffs.push([70 + rnd() * 20, 82, 20], [120 + rnd() * 20, 82, 22]);   // relleno de la base
      return softCloud('0 0 220 112', [puffs], 'xMidYMid meet');
    },

    paloma: () => `
<svg viewBox="0 0 120 80" class="cl-svg cl-paloma" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path ${L} d="M14 52c16 6 44 6 62-2 10-4 18-10 26-10 6 0 10 4 12 6l-6 1c-4 0-8 3-12 7-10 10-34 16-56 12-10-2-18-6-26-14Z"/>
    <path ${L} d="M60 52C52 36 56 18 74 6c-2 14 6 24 2 38"/>
    <path ${L} d="M50 54C38 40 34 26 40 12c6 14 18 22 22 38"/>
    <path ${L} d="M14 52 2 44M14 52 0 54M16 56 4 62"/>
  </g>
  <circle cx="104" cy="43" r="1.2" fill="currentColor"/>
</svg>`,

    luna: () => `
<svg viewBox="0 0 100 100" class="cl-svg cl-luna" aria-hidden="true">
  <!-- creciente: semicírculo exterior r40 + arco interior más plano (r50).
       Ojo: si el arco interior tiene radio menor a la mitad de la cuerda,
       el navegador lo agranda y coincide con el exterior (área cero). -->
  <path d="M60 10A40 40 0 1 0 60 90A50 50 0 0 1 60 10Z" fill="currentColor"/>
</svg>`,

    sol: () => {
      let rays = '';
      for (let i = 0; i < 16; i++) {
        const a = (i * 22.5 * Math.PI) / 180;
        const r1 = 30, r2 = i % 2 ? 40 : 47;
        rays += `<path ${L} d="M${50 + r1 * Math.cos(a)} ${50 + r1 * Math.sin(a)}L${50 + r2 * Math.cos(a)} ${50 + r2 * Math.sin(a)}"/>`;
      }
      return `
<svg viewBox="0 0 100 100" class="cl-svg cl-sol" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
    ${rays}
    <circle ${L} cx="50" cy="50" r="24"/>
    <path ${L} d="M40 47q3 3 6 0M54 47q3 3 6 0M42 58q8 6 16 0" stroke-width="1.3"/>
  </g>
</svg>`;
    },

    estrella: () => `
<svg viewBox="0 0 100 100" class="cl-svg cl-estrella" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
    <path ${L} d="M50 4 58 38 92 30 64 50 92 70 58 62 50 96 42 62 8 70 36 50 8 30 42 38Z"/>
    <path ${L} d="M50 22 54 44 72 40 58 50 72 60 54 56 50 78 46 56 28 60 42 50 28 40 46 44Z" stroke-width="1"/>
  </g>
  <circle cx="50" cy="50" r="3" fill="currentColor"/>
</svg>`,

    /* ---------- Toques mexicanos ---------- */
    /* Moño de charro: separador entre secciones */
    mono: () => `
<svg viewBox="0 0 120 40" class="cl-svg cl-mono" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round">
    <path d="M60 20C48 6 26 4 10 10c8 6 8 14 0 20 16 6 38 4 50-10ZM60 20c12-14 34-16 50-10-8 6-8 14 0 20-16 6-38 4-50-10Z"/>
    <path d="M58 20c-12-3-26-3-38 0M62 20c12-3 26-3 38 0" stroke-width=".8"/>
  </g>
  <ellipse cx="60" cy="20" rx="5.5" ry="8" fill="currentColor"/>
</svg>`,

    /* Greca charra: remate de bordado piteado, simétrico */
    greca: () => {
      const half = `
      <path d="M66 15c8 0 10-9 18-9s10 8 4 10c-5 2-7-4-2-5"/>
      <path d="M66 15c10 0 14 9 26 9 10 0 16-6 22-9"/>
      <path d="M96 10c3-3 8-3 10 0-3 2-7 2-10 0Z" fill="currentColor" stroke="none"/>
      <circle cx="116" cy="15" r="1.6" fill="currentColor" stroke="none"/>`;
      return `
<svg viewBox="0 0 132 30" class="cl-svg cl-greca" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
    ${half}
    <g transform="translate(132 0) scale(-1 1)">${half}</g>
  </g>
  <path d="M66 8l4 7-4 7-4-7Z" fill="currentColor"/>
</svg>`;
    },

    /* Sombrero de charro de línea, con bordado en el ala */
    sombrero: () => `
<svg viewBox="0 0 140 60" class="cl-svg cl-sombrero" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
    <path ${L} d="M6 40c0-10 24-6 64-6s64-4 64 6-24 14-64 14S6 50 6 40Z"/>
    <path ${L} d="M10 37c20 7 100 7 120 0"/>
    <path ${L} d="M48 36C46 14 56 4 70 4s24 10 22 32"/>
    <path ${L} d="M58 10c6 4 18 4 24 0"/>
    <path ${L} d="M49 29c11 4 31 4 42 0"/>
    <path d="M18 45c22 6 82 6 104 0" stroke-dasharray="1.5 3.5" stroke-width="1.6"/>
  </g>
</svg>`,

    /* Pentagrama con la frase del "¡Ay, ay, ay, ay!": cinco líneas, notas
       en pares con barra y una ligadura. Decorativo (no es partitura exacta). */
    pentagrama: () => {
      const notes = [[36, 42], [60, 35.5], [88, 32], [112, 28.5], [142, 32], [166, 35.5], [196, 39], [220, 32]];
      const lines = [0, 1, 2, 3, 4].map((i) => `<path d="M0 ${18 + i * 7}H260" stroke-width=".6" opacity=".55"/>`).join('');
      const heads = notes.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4.6" ry="3.3" transform="rotate(-22 ${x} ${y})" fill="currentColor" stroke="none"/>`).join('');
      const stems = notes.map(([x, y]) => `<path ${L} d="M${x + 4.2} ${y - 1}V${y - 23}"/>`).join('');
      let beams = '';
      for (let i = 0; i < notes.length; i += 2) {
        const [x1, y1] = notes[i], [x2, y2] = notes[i + 1];
        beams += `<path ${L} d="M${x1 + 4.2} ${y1 - 23}L${x2 + 4.2} ${y2 - 23}" stroke-width="2.6"/>`;
      }
      return `
<svg viewBox="0 -6 260 62" class="cl-svg cl-pentagrama" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round">
    ${lines}${stems}${beams}
    <path ${L} d="M30 54Q128 66 226 46" stroke-width=".9"/>
  </g>
  ${heads}
</svg>`;
    },

    /* Notas musicales para el botón de música */
    notas: () => `
<svg viewBox="0 0 24 24" class="cl-svg cl-notas" aria-hidden="true">
  <path d="M9 18V6l11-2v12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="6.5" cy="18" r="2.5" fill="currentColor"/><circle cx="17.5" cy="16" r="2.5" fill="currentColor"/>
</svg>`,

    /* Angelito músico (opción 2). `inst` = nombre de instrumento a cargar */
    angel: (inst) => `
<svg viewBox="0 0 90 100" class="cl-svg cl-angel" aria-hidden="true">
  <g fill="var(--cl-angel-fill, #fff)" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">
    <path class="cl-wing cl-wing-l" d="M36 44C22 32 8 36 5 50c6 0 8 6 3 12 10 1 20-4 28-10Z"/>
    <path class="cl-wing cl-wing-r" d="M54 44c14-12 28-8 31 6-6 0-8 6-3 12-10 1-20-4-28-10Z"/>
    <path d="M33 40q12-6 24 0l8 46q-20 8-40 0Z"/>
    <circle cx="45" cy="28" r="10"/>
  </g>
  <ellipse cx="45" cy="12" rx="10" ry="3" fill="none" stroke="currentColor" stroke-width="1.4"/>
  <g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round">
    <path d="M40 28q1.6 1.6 3.2 0M47 28q1.6 1.6 3.2 0M43 33q2 1.4 4 0"/>
    <path d="M38 21q2-4 6-3M46 18q4-1 6 3" stroke-width=".9"/>
  </g>
  ${inst ? `<g class="cl-angel-inst">${angelInstrument(inst)}</g>` : ''}
</svg>`,

    /* Siluetas lejanas del mariachi completo (relleno, para usar a baja opacidad) */
    banda: () => {
      const fig = (x, inst) => `
  <g transform="translate(${x} 0)">
    <ellipse cx="20" cy="19" rx="19" ry="4.2"/>
    <path d="M12 19q1-13 8-14 7 1 8 14Z"/>
    <circle cx="20" cy="25" r="5"/>
    <path d="M11 33q9-5 18 0l2 38-4 29h-4l-3-26-3 26h-4L9 71Z"/>
    ${inst}
  </g>`;
      const v = '<path d="M28 34l14-10 2 3-14 9Z"/><ellipse cx="31" cy="38" rx="6" ry="4" transform="rotate(-30 31 38)"/>';
      const g = '<ellipse cx="22" cy="58" rx="13" ry="11"/><path d="M30 50 46 34l2 2-15 16Z"/>';
      const gr = '<ellipse cx="20" cy="60" rx="17" ry="15"/><path d="M28 48 40 30l3 2-12 18Z"/>';
      const t = '<path d="M26 34h22l6-5v12l-6-5H26Z"/>';
      return `
<svg viewBox="0 0 330 100" class="cl-svg cl-banda" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
  <g fill="currentColor">
    ${fig(0, v)}${fig(46, t)}${fig(96, gr)}${fig(150, g)}${fig(200, v)}${fig(246, t)}${fig(290, g)}
  </g>
</svg>`;
    },

    /* Constelación de un instrumento: estrellas unidas por líneas */
    constelacion: (name) => {
      const c = CONSTELLATIONS[name];
      if (!c) return '';
      const lines = c.lines
        .map((pts) => `<polyline ${L} class="cl-c-line" points="${pts.map((p) => p.join(',')).join(' ')}"/>`)
        .join('');
      const seen = new Set();
      const stars = c.lines.flat().filter((p) => {
        const k = p.join(',');
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
      const starEls = stars
        .map((p, i) => `<circle class="cl-c-star" style="transition-delay:${i * 90}ms" cx="${p[0]}" cy="${p[1]}" r="${[1.6, 1.1, 2.1, 1.3][i % 4]}"/>`)
        .join('');
      return `
<svg viewBox="-4 -4 108 108" class="cl-svg cl-constelacion cl-c-${name}" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-width=".45" stroke-linejoin="round">${lines}</g>
  <g fill="currentColor">${starEls}</g>
</svg>`;
    },
  };

  /* Nube suave a partir de grupos de bolitas [cx, cy, r]. En cada grupo
     van primero las sombras y luego los cuerpos, así la sombra solo asoma
     por abajo del contorno del grupo (y cae sobre el grupo anterior). */
  let cloudId = 0;
  function softCloud(viewBox, groups, par) {
    const id = `cl-soft-${++cloudId}`;
    const c = (x, y, r, g) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="url(#${id}${g})"/>`;
    const body = groups.map((g) =>
      g.map(([x, y, r]) => c(x, y + r * 0.22, r, 's')).join('') + g.map(([x, y, r]) => c(x, y, r, 'w')).join('')).join('');
    return `
<svg viewBox="${viewBox}" preserveAspectRatio="${par}" class="cl-svg cl-nube-suave" aria-hidden="true">
  <defs>
    <radialGradient id="${id}w"><stop offset=".72" style="stop-color:var(--cl-cloud-fill, #fff)"/><stop offset="1" style="stop-color:var(--cl-cloud-fill, #fff);stop-opacity:0"/></radialGradient>
    <radialGradient id="${id}s"><stop offset=".6" style="stop-color:var(--cl-cloud-shade, #EADBB8);stop-opacity:.75"/><stop offset="1" style="stop-color:var(--cl-cloud-shade, #EADBB8);stop-opacity:0"/></radialGradient>
  </defs>
  ${body}
</svg>`;
  }

  /* Puntos de cada constelación en un espacio 100×100 */
  const CONSTELLATIONS = {
    violin: {
      lines: [
        [[50, 4], [50, 26], [38, 32], [36, 45], [43, 52], [34, 62], [36, 80], [50, 92], [64, 80], [66, 62], [57, 52], [64, 45], [62, 32], [50, 26]],
        [[14, 88], [86, 22]],
      ],
    },
    guitarron: {
      lines: [
        [[50, 2], [50, 22], [30, 26], [18, 40], [26, 54], [14, 68], [24, 88], [50, 98], [76, 88], [86, 68], [74, 54], [82, 40], [70, 26], [50, 22]],
        [[44, 52], [50, 46], [56, 52], [50, 58], [44, 52]],
      ],
    },
    trompeta: {
      lines: [
        [[4, 54], [40, 54], [62, 52], [80, 46], [96, 26]],
        [[62, 56], [80, 62], [96, 80]],
        [[96, 26], [99, 53], [96, 80]],
        [[42, 54], [42, 38]],
        [[50, 54], [50, 38]],
        [[58, 54], [58, 38]],
      ],
    },
    guitarra: {
      lines: [
        [[50, 2], [50, 30], [36, 34], [30, 46], [36, 56], [28, 68], [34, 86], [50, 96], [66, 86], [72, 68], [64, 56], [70, 46], [64, 34], [50, 30]],
        [[46, 60], [54, 60]],
      ],
    },
  };

  /* Instrumentos pequeños que sostienen los angelitos (opción 2) */
  function angelInstrument(name) {
    const g = 'fill="var(--cl-angel-fill, #fff)" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"';
    switch (name) {
      case 'violin':
        return `<g ${g} transform="rotate(-28 62 52)"><path d="M62 38c-6 0-8 3-8 7 0 3 3 4 3 6 0 2-4 3-4 8 0 6 4 9 9 9s9-3 9-9c0-5-4-6-4-8 0-2 3-3 3-6 0-4-2-7-8-7Z"/><path d="M61 38V24h2v14" /></g><path d="M30 70 86 34" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" class="cl-bow"/>`;
      case 'trompeta':
        return `<g ${g}><path d="M48 46h22M48 50h22"/><path d="M70 44c8 0 12-4 16-10v28c-4-6-8-10-16-10Z"/><path d="M54 42v12M60 42v12"/></g>`;
      case 'guitarron':
        return `<g ${g}><path d="M45 52c-10 0-16 5-16 13 0 6 3 8 3 11s-5 5-5 11c0 8 8 13 18 13s18-5 18-13c0-6-5-8-5-11s3-5 3-11c0-8-6-13-16-13Z"/><circle cx="45" cy="74" r="4.5"/><path d="M43 52V40h4v12" /></g>`;
      case 'guitarra':
      default:
        return `<g ${g} transform="rotate(30 50 66)"><path d="M50 54c-7 0-10 3-10 8 0 4 3 5 3 7s-5 4-5 9c0 6 5 9 12 9s12-3 12-9c0-5-5-7-5-9s3-3 3-7c0-5-3-8-10-8Z"/><circle cx="50" cy="70" r="3"/><path d="M48 54V36h4v18" /></g>`;
    }
  }

  /* Reemplaza cada [data-cl="nombre"] por su SVG. data-cl-arg pasa un argumento. */
  function mount(root = document) {
    root.querySelectorAll('[data-cl]').forEach((el) => {
      const fn = svg[el.dataset.cl];
      if (!fn) return;
      el.innerHTML = fn(el.dataset.clArg);
      /* Marca los trazos dibujables con una clase: Chrome no re-evalúa
         selectores con el atributo camelCase [pathLength] al cambiar una
         clase del ancestro, así que el CSS usa .cl-stroke en su lugar. */
      el.querySelectorAll('[pathLength]').forEach((n) => n.classList.add('cl-stroke'));
    });
  }

  /* ------------------------------------------------------------------------
     Peeks: un solo instrumento a la vez se asoma desde su escondite, "toca"
     un par de segundos y se vuelve a esconder.
     Cada .cl-peek lleva data-from="bottom|left|right|top" y vive dentro de un
     contenedor con overflow:hidden (el escondite: detrás de una nube, el
     borde de un arco, el canto de una carta…).
     ------------------------------------------------------------------------ */
  function peeks({ selector = '.cl-peek', every = [9000, 13000], hold = 2600 } = {}) {
    const els = [...document.querySelectorAll(selector)];
    if (!els.length || reduced || !window.gsap) return;

    const offset = { bottom: { yPercent: 105 }, top: { yPercent: -105 }, left: { xPercent: -105 }, right: { xPercent: 105 } };
    els.forEach((el) => gsap.set(el, offset[el.dataset.from || 'bottom']));

    const visible = new Set();
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target))),
      { threshold: 0.6 }
    );
    els.forEach((el) => io.observe(el.parentElement));

    let last = null;
    const tick = () => {
      const pool = els.filter((el) => visible.has(el.parentElement) && el !== last);
      const el = pool[Math.floor(Math.random() * pool.length)] || null;
      if (el) {
        last = el;
        const from = offset[el.dataset.from || 'bottom'];
        const playing = el.querySelector('.cl-bow, .cl-angel-inst, svg');
        const tl = gsap.timeline();
        tl.to(el, { xPercent: 0, yPercent: 0, duration: 0.9, ease: 'back.out(1.4)' })
          .to(playing, { rotation: 4, transformOrigin: '50% 80%', duration: 0.22, yoyo: true, repeat: Math.round(hold / 220), ease: 'sine.inOut' }, '<0.4')
          .to(el, { ...from, duration: 0.7, ease: 'power2.in' }, `>-0.1`);
      }
      setTimeout(tick, every[0] + Math.random() * (every[1] - every[0]));
    };
    setTimeout(tick, 2500);
  }

  /* ------------------------------------------------------------------------
     Fanfarria: dos trompetas salen de los lados, una de cada lado (en el
     mariachi casi siempre son dos), tocan dos compases y se esconden.
     Flanquean un elemento (`anchor`) sin taparlo: cuánto se asoman depende
     del espacio libre que hay a sus lados; si no caben, no salen.

       const f = CL.fanfarria(anchor, { stage, notes: ['#C9A44C', '#E0528A'] });
       f.play();          // ahora (devuelve false si no pudo)
       f.playOnView();    // la primera vez que el anchor se vea completo

     - stage: de dónde salen (sus orillas izquierda y derecha); por defecto
       el padre del anchor. Debe tener position relative o absolute.
     - notes: colores de las notas que salen de las campanas (por defecto,
       el color de las trompetas, que es el `color` de .cl-fan).
     - rise: cuánto suben las notas (1 = normal).
     - phrases: 1 o 2 frases de "ta-ta-ta-taaa" (por defecto 2).
     Sin GSAP o con movimiento reducido no hace nada.
     ------------------------------------------------------------------------ */
  const NOTE_GLYPHS = [
    // corchea
    '<svg viewBox="0 0 16 24"><ellipse cx="6" cy="19" rx="4.6" ry="3.4" transform="rotate(-22 6 19)" fill="currentColor"/><path d="M10.2 18.2V3c.8 3.8 5.6 5 4.3 10.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    // dos corcheas con barra
    '<svg viewBox="0 0 27 24"><g fill="currentColor"><ellipse cx="5.6" cy="19.5" rx="4.4" ry="3.3" transform="rotate(-22 5.6 19.5)"/><ellipse cx="20" cy="17" rx="4.4" ry="3.3" transform="rotate(-22 20 17)"/></g><g fill="none" stroke="currentColor" stroke-linecap="round"><path d="M9.7 18.6V5.4M24.1 16.1V2.9" stroke-width="1.7"/><path d="M9.7 5.4 24.1 2.9" stroke-width="3.4"/></g></svg>',
    // negra
    '<svg viewBox="0 0 12 24"><ellipse cx="5.6" cy="19" rx="4.6" ry="3.4" transform="rotate(-22 5.6 19)" fill="currentColor"/><path d="M9.8 18.2V3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  ];
  // "ta-ta-ta-taaa", dos veces: [segundo, ¿nota larga?, pistón que se aprieta]
  const FANFARE = [[0, 0, 0], [0.24, 0, 1], [0.48, 0, 2], [0.72, 1, 1], [1.5, 0, 0], [1.74, 0, 2], [1.98, 0, 1], [2.22, 1, 0]];

  function fanfarria(anchor, { stage = null, notes = null, gap = 14, rise = 1, phrases = 2 } = {}) {
    const none = { play: () => false, playOnView() {}, layer: null };
    if (!anchor || reduced || !window.gsap) return none;
    stage = stage || anchor.parentElement;

    const layer = document.createElement('div');
    layer.className = 'cl-fan';
    layer.setAttribute('aria-hidden', 'true');
    const side = (s) => `<div class="cl-fan-side cl-fan-${s}"><div class="cl-fan-tp">${svg.trompetaMariachi()}</div></div>`;
    layer.innerHTML = side('l') + side('r') + '<div class="cl-fan-notes"></div>';
    stage.appendChild(layer);

    // la de la derecha es la misma trompeta en espejo (scaleX(-1) en CSS),
    // así que las dos se animan con los mismos valores
    const tps = [...layer.querySelectorAll('.cl-fan-tp')];
    const bells = layer.querySelectorAll('.tp-bell');
    const blasts = layer.querySelectorAll('.tp-blast');
    const rims = [...layer.querySelectorAll('.tp-rim')];
    const keys = [0, 1, 2].map((k) => tps.map((t) => t.querySelectorAll('.tp-key')[k]));
    const notesEl = layer.querySelector('.cl-fan-notes');
    const HIDDEN = { xPercent: -112, x: 0, rotation: 6 };
    gsap.set(tps, { ...HIDDEN, transformOrigin: '0% 56%' });   // giran desde la boquilla
    let busy = false;

    // A la altura del centro del anchor, y lo más adentro posible sin taparlo
    function measure() {
      const sr = stage.getBoundingClientRect();
      const parts = anchor.querySelectorAll('svg');
      const rects = (parts.length ? [...parts] : [anchor]).map((el) => el.getBoundingClientRect());
      const left = Math.min(...rects.map((r) => r.left)), right = Math.max(...rects.map((r) => r.right));
      const top = Math.min(...rects.map((r) => r.top)), bottom = Math.max(...rects.map((r) => r.bottom));
      const w = tps[0].offsetWidth;
      const aw = right - left, cx = (left + right) / 2 - sr.left;
      const room = Math.min(cx, sr.width - cx);
      const free = room - aw / 2;                       // espacio libre de cada lado
      const reach = Math.min(w * 0.72, free - gap);     // cuánto se asoma cada trompeta
      if (reach < w * 0.45) return null;
      // En pantallas anchas no salen desde la orilla de la pantalla (quedarían
      // lejísimos) sino de más cerca, con la orilla difuminada.
      const fade = free - gap - reach > 80 ? 40 : 0;
      const half = fade ? aw / 2 + gap + reach + fade : room;
      return { left: cx - half, width: half * 2, top: (top + bottom) / 2 - sr.top, x: reach + fade, fade };
    }

    // Cada nota sale de la boca de la campana, sube meciéndose y se desvanece
    function emit(i) {
      const lr = layer.getBoundingClientRect();
      rims.forEach((rim, s) => {
        const r = rim.getBoundingClientRect();
        const dir = s ? -1 : 1;
        const n = document.createElement('span');
        n.className = 'cl-fan-note';
        n.innerHTML = NOTE_GLYPHS[(i + s) % NOTE_GLYPHS.length];
        if (notes) n.style.color = notes[(i + s * 2) % notes.length];
        notesEl.appendChild(n);
        const x = r.left + r.width / 2 - lr.left, y = r.top + r.height * 0.35 - lr.top;
        gsap.timeline({ onComplete: () => n.remove() })
          .set(n, { x, y, xPercent: -50, yPercent: -70, scale: 0.3, opacity: 0, rotation: -12 * dir })
          .to(n, { opacity: 1, duration: 0.12 }, 0)
          // salen un poco hacia adelante y luego suben hacia la orilla (lejos del texto)
          .to(n, { x: x + dir * 8, scale: gsap.utils.random(0.8, 1.05), duration: 0.35, ease: 'power2.out' }, 0)
          .to(n, { x: x - dir * gsap.utils.random(14, 28), duration: 1.1, ease: 'sine.inOut' }, 0.35)
          .to(n, { y: y - gsap.utils.random(34, 52) * rise, duration: 1.4, ease: 'sine.out' }, 0)
          .to(n, { rotation: 12 * dir, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 2 }, 0.05)
          .to(n, { opacity: 0, duration: 0.5, ease: 'sine.in' }, 0.8);
      });
    }

    function play() {
      if (busy) return false;
      const g = measure();
      if (!g) return false;
      busy = true;
      Object.assign(layer.style, { left: `${g.left}px`, width: `${g.width}px`, top: `${g.top}px` });
      layer.classList.toggle('is-inset', !!g.fade);

      const tl = gsap.timeline({ onComplete: () => { busy = false; } });
      // entran levantándose, como quien se lleva la trompeta a la boca
      tl.fromTo(tps, HIDDEN, { xPercent: -100, x: g.x, rotation: -8, duration: 0.75, ease: 'back.out(1.3)', stagger: 0.06 });
      const at = 0.85;
      FANFARE.slice(0, phrases === 1 ? 4 : FANFARE.length).forEach(([t, long, k], i) => {
        const T = at + t;
        tl.call(emit, [i], T)
          .to(keys[k], { y: 3, duration: 0.05 }, T)
          .to(keys[k], { y: 0, duration: 0.08 }, T + (long ? 0.6 : 0.12));
        if (!long) {
          // nota corta: empujoncito, la campana se infla y salen las rayitas
          tl.to(tps, { x: g.x + 4, rotation: -10.5, duration: 0.07, ease: 'power2.out', yoyo: true, repeat: 1 }, T)
            .to(bells, { scale: 1.07, transformOrigin: '0% 50%', duration: 0.07, yoyo: true, repeat: 1 }, T)
            .fromTo(blasts, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, transformOrigin: '0% 50%', duration: 0.09, immediateRender: false }, T)
            .to(blasts, { opacity: 0, duration: 0.16 }, T + 0.1);
        } else {
          // nota larga: la campana sube, sostiene con vibrato y vuelve
          tl.call(emit, [i + 1], T + 0.32)
            .to(tps, { x: g.x + 3, rotation: -13, duration: 0.16, ease: 'power2.out' }, T)
            .to(tps, { rotation: -12, duration: 0.07, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 0.16)
            .to(tps, { x: g.x, rotation: -8, duration: 0.2, ease: 'sine.inOut' }, T + 0.62)
            .to(bells, { scale: 1.1, transformOrigin: '0% 50%', duration: 0.14 }, T)
            .to(bells, { scale: 1, duration: 0.2 }, T + 0.6)
            .fromTo(blasts, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1.05, transformOrigin: '0% 50%', duration: 0.12, yoyo: true, repeat: 3, immediateRender: false }, T)
            .to(blasts, { opacity: 0, duration: 0.15 }, T + 0.5);
        }
      });
      tl.to(tps, { ...HIDDEN, duration: 0.6, ease: 'power2.in', stagger: 0.04 }, '+=0.2');
      return true;
    }

    function playOnView({ delay = 0.5, threshold = 0.8 } = {}) {
      if (!('IntersectionObserver' in window)) return;
      let timer = null;
      const io = new IntersectionObserver(([e]) => {
        clearTimeout(timer);
        if (e.isIntersecting) timer = setTimeout(() => { if (play()) io.disconnect(); }, delay * 1000);
      }, { threshold });
      io.observe(anchor);
    }

    return { play, playOnView, layer };
  }

  /* Cuenta regresiva sencilla. Escribe en [data-cd="d|h|m|s"] dentro de `el`. */
  function countdown(el, iso) {
    if (!el) return;
    const target = new Date(iso).getTime();
    const out = (k, v) => {
      const n = el.querySelector(`[data-cd="${k}"]`);
      if (n) n.textContent = String(v).padStart(2, '0');
    };
    const tick = () => {
      let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      out('d', Math.floor(s / 86400)); s %= 86400;
      out('h', Math.floor(s / 3600)); s %= 3600;
      out('m', Math.floor(s / 60));
      out('s', s % 60);
    };
    tick();
    setInterval(tick, 1000);
  }

  /* Agrega .is-drawn a cada .cl-draw cuando entra en pantalla (una sola vez):
     el CSS se encarga de "dibujar" los trazos y encender las estrellas. */
  function drawOnView(selector = '.cl-draw', threshold = 0.35) {
    const els = document.querySelectorAll(selector);
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-drawn'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-drawn');
          io.unobserve(e.target);
        }),
      { threshold }
    );
    els.forEach((el) => io.observe(el));
  }

  /* Rellena el cielo con estrellas pequeñas que titilan. */
  function starfield(el, count = 70, seed = 7) {
    if (!el) return;
    let s = seed;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    let html = '';
    for (let i = 0; i < count; i++) {
      const size = rnd() < 0.85 ? 1 + rnd() * 1.4 : 2.4 + rnd();
      html += `<i style="left:${(rnd() * 100).toFixed(2)}%;top:${(rnd() * 100).toFixed(2)}%;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;animation-delay:${(rnd() * 5).toFixed(2)}s;animation-duration:${(3 + rnd() * 4).toFixed(2)}s"></i>`;
    }
    el.innerHTML = html;
  }

  /* ------------------------------------------------------------------------
     Papel picado: una tira de banderitas colgadas de un hilo con caída.
     Cada banderita tiene un recorte distinto (flor, estrella, rombos,
     corazón) hecho con fill-rule="evenodd", y se mece un poco con CSS.
     Colores por defecto: festivos pero sin el verde-blanco-rojo patrio.
     ------------------------------------------------------------------------ */
  const PICADO_COLORS = ['#E0528A', '#2BA7A7', '#F2C14E', '#1B3B9A', '#FFFFFF', '#C9A44C'];

  const ring = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const CUTS = [
    // flor: centro + 6 pétalos
    () => ring(22, 28, 3.6) + [...Array(6)].map((_, i) => {
      const a = (i * Math.PI) / 3;
      return ring(22 + 9.5 * Math.cos(a), 28 + 9.5 * Math.sin(a), 3.2);
    }).join(''),
    // estrella de 8 puntas
    () => {
      let d = '';
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8 - Math.PI / 2, r = i % 2 ? 5 : 13;
        d += `${i ? 'L' : 'M'}${(22 + r * Math.cos(a)).toFixed(1)} ${(28 + r * Math.sin(a)).toFixed(1)}`;
      }
      return d + 'Z';
    },
    // tres rombos
    () => [16, 28, 40].map((y) => `M22 ${y - 5}l5 5-5 5-5-5Z`).join(''),
    // corazón
    () => 'M22 38c-9-6-12-11-12-15 0-4 3-6 6-6 2.6 0 4.6 1.6 6 4 1.4-2.4 3.4-4 6-4 3 0 6 2 6 6 0 4-3 9-12 15Z',
  ];

  /* offset rota colores y recortes, para que dos tiras juntas no se vean iguales.
     phase: true corre las banderitas media posición (para intercalar una
     segunda tira con la primera en lugar de alinearlas en columnas). */
  function papelPicado(el, { colors = PICADO_COLORS, gap = 16, flagW = 44, sag = 16, offset = 0, phase = false } = {}) {
    if (!el) return;
    const W = Math.max(280, el.clientWidth || 360);
    const n = Math.max(3, Math.floor((W - gap) / (flagW + gap)) - (phase ? 1 : 0));
    // con phase hay una banderita menos; al centrarlas caen justo entre las de la otra tira
    const startX = (W - (n * flagW + (n - 1) * gap)) / 2;
    const yAt = (x) => 6 + sag * 4 * (x / W) * (1 - x / W);   // caída del hilo (parábola)
    const dots = [...Array(6)].map((_, i) => ring(6 + i * 6.4, 8, 1.1)).join('');
    let zig = '';
    for (let x = 44; x > 0; x -= 4) zig += `L${x - 2} 58L${x - 4} 52`;
    let flags = '';
    for (let i = 0; i < n; i++) {
      const x = startX + i * (flagW + gap);
      const cx = x + flagW / 2;
      const tilt = ((yAt(cx + 1) - yAt(cx - 1)) / 2) * (180 / Math.PI) * 0.9;
      const color = colors[(i + offset) % colors.length];
      const light = color.toUpperCase() === '#FFFFFF';
      flags += `
    <g class="cl-flag" style="--d:${(i % 5) * -0.7}s" transform="translate(${x.toFixed(1)} ${yAt(cx).toFixed(1)}) rotate(${tilt.toFixed(2)} 22 0)">
      <path fill="${color}" fill-rule="evenodd" ${light ? 'stroke="#E6CE8A" stroke-width=".8"' : ''}
            d="M0 0H44V52${zig}Z${dots}${CUTS[(i + offset) % CUTS.length]()}"/>
    </g>`;
    }
    el.innerHTML = `
<svg class="cl-svg cl-picado" viewBox="0 0 ${W} ${sag + 70}" aria-hidden="true">
  <path d="M0 6Q${W / 2} ${6 + 2 * sag} ${W} 6" fill="none" stroke="#C9A44C" stroke-width="1"/>
  ${flags}
</svg>`;
  }

  window.CL = { svg, mount, peeks, fanfarria, countdown, drawOnView, starfield, papelPicado, reduced };
})();
