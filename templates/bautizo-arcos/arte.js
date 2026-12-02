/* ==========================================================================
   Template "Arcos" · ornamentos

   Cada adorno (paloma, cruz, olivo, esquina…) es un hueco en el HTML:
       <span class="orn orn-paloma" data-arte="paloma" data-tono="oro"></span>

   1. Mientras no exista la imagen, se dibuja una versión en código (SVG).
   2. Si existe resources/arte/<nombre>.webp (blanco sobre transparente; ver
      herramientas/procesar-arte.py), se usa la imagen como "molde" y se pinta
      del color del tono (oro con brillo o hueso). Así las imágenes de la IA
      cambian de color sin volver a generarlas.

   Nombres: paloma, olivo, esquina, floron, cruz, concha, nubes, rayos,
   arco-roseton, arco-encaje, angelito, espiritu, vela, biblia, manos,
   regalo, ropa, zapato, biblia-luz (estos ya tienen dibujo en código),
   paloma-vuelo (hoja de 30 cuadros de la paloma aleteando; sale de paloma.gif).
   Un hueco puede listar varias: data-arte="paloma-vuelo|paloma" usa la primera
   que exista (y, si ninguna, el dibujo en código de la que lo tenga).
   Texturas (a color): papel, foil.
   ========================================================================== */
(function () {
  'use strict';

  const TONOS = { oro: 'url(#gOro)', hueso: '#F4EEDF', azul: '#0C34B8', oscuro: '#8A5F08' };
  const T = (t) => TONOS[t] || t || TONOS.oro;
  const f = (n) => Number(n.toFixed(1));

  /* hoja: punta en (len, 0), rotada `ang` grados y puesta en (cx, cy) */
  const hoja = (cx, cy, len, ang) =>
    `<path transform="translate(${f(cx)} ${f(cy)}) rotate(${f(ang)})" d="M0 0C${f(len * 0.3)} ${f(-len * 0.3)} ${f(len * 0.75)} ${f(-len * 0.22)} ${f(len)} 0C${f(len * 0.75)} ${f(len * 0.22)} ${f(len * 0.3)} ${f(len * 0.3)} 0 0Z"/>`;
  const rad = (d) => (d * Math.PI) / 180;

  const ARTE = {
    /* ---------- chispa de cuatro puntas ---------- */
    /* tono "oroF": dorado con un contorno fino, para que se vea también sobre fondos claros */
    chispa: (t) => `
<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${T(t === 'oroF' ? 'oro' : t)}" ${t === 'oroF' ? 'stroke="#A8780F" stroke-width="1" stroke-linejoin="round"' : ''} d="M12 0C12.9 7.3 16.7 11.1 24 12C16.7 12.9 12.9 16.7 12 24C11.1 16.7 7.3 12.9 0 12C7.3 11.1 11.1 7.3 12 0Z"/></svg>`,

    /* ---------- cruz de brazos acampanados ---------- */
    cruz: (t) => `
<svg viewBox="0 0 80 130" aria-hidden="true">
  <path fill="${T(t)}" ${t === 'hueso' ? '' : 'stroke="#9A6A0C" stroke-width=".7" stroke-linejoin="round"'}
    d="M35 28L30 12Q40 4 50 12L45 28L45 36L62 36L72 30Q78 41 72 52L62 46L45 46L45 104L50 118Q40 126 30 118L35 104L35 46L18 46L8 52Q2 41 8 30L18 36L35 36Z"/>
  <path d="M40 16V112M16 41H64" fill="none" stroke="${t === 'hueso' ? '#D9CFB8' : '#FFF3C2'}" stroke-width=".7" stroke-linecap="round" opacity=".7"/>
  <path fill="${t === 'hueso' ? '#D9CFB8' : '#9A6A0C'}" d="M40 37L44 41L40 45L36 41Z"/>
</svg>`,

    /* ---------- paloma con ramita de olivo (mira a la izquierda) ---------- */
    paloma: (t) => {
      let ramita = '';
      [[13, 78, 11, 165], [10, 88, 11, 205], [8, 98, 10, 150], [7, 107, 10, 208], [12, 70, 9, 218]]
        .forEach(([x, y, l, a]) => { ramita += hoja(x, y, l, a); });
      const ala = 'M88 86C80 60 96 30 138 6Q156 12 164 26L154 30Q168 38 174 50L162 52Q172 62 172 74L160 74Q164 84 156 92L142 90C128 96 106 94 88 86Z';
      return `
<svg viewBox="0 0 230 160" aria-hidden="true">
  <g fill="${T(t)}" ${t === 'hueso' ? '' : 'stroke="#9A6A0C" stroke-width=".9" stroke-linejoin="round"'}>
    <path fill-opacity="${t === 'hueso' ? '.68' : '.55'}" transform="translate(-34 8) scale(.92)" d="${ala}"/>
    <path fill-rule="evenodd" d="M20 66C26 58 32 52 42 50C52 48 60 54 62 62C66 72 84 80 104 86C132 94 170 108 204 130L216 137L201 141L210 151L180 146C160 146 132 142 108 134C84 128 62 118 52 100C46 90 40 82 34 76C30 72 24 69 20 66ZM40 61a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0Z"/>
    <path d="${ala}"/>
    ${ramita}
  </g>
  <path d="M23 68C15 74 8 86 6 112" fill="none" stroke="${T(t)}" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;
    },

    /* ---------- arco de ramas de olivo (dos ramas simétricas) ---------- */
    olivo: (t) => {
      const R = 150, cx = 200, cy = 200, N = 15;
      let hojas = '', olivas = '';
      for (let i = 0; i <= N; i++) {
        const th = 178 - i * (82 / N);                 // grados (matemáticos), sube por la izquierda
        const px = cx + R * Math.cos(rad(th)), py = cy - R * Math.sin(rad(th));
        const tang = (Math.atan2(Math.cos(rad(th)), Math.sin(rad(th))) * 180) / Math.PI;
        const len = 30 - i * 0.9;
        hojas += hoja(px, py, len, tang - 38) + hoja(px, py, len * 0.92, tang + 38);
        if (i % 4 === 2) {
          const ox = px + 9 * Math.cos(rad(th)), oy = py - 9 * Math.sin(rad(th));
          olivas += `<ellipse cx="${f(ox)}" cy="${f(oy)}" rx="3.6" ry="5.2" transform="rotate(${f(tang + 90)} ${f(ox)} ${f(oy)})"/>`;
        }
      }
      const th0 = 178 - N * (82 / N), tx = cx + R * Math.cos(rad(th0)), ty = cy - R * Math.sin(rad(th0));
      const tang0 = (Math.atan2(Math.cos(rad(th0)), Math.sin(rad(th0))) * 180) / Math.PI;
      hojas += hoja(tx, ty, 18, tang0);
      const rama = `<path d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${f(tx)} ${f(ty)}" fill="none" stroke="${T(t)}" stroke-width="2.4" stroke-linecap="round"/><g fill="${T(t)}">${hojas}${olivas}</g>`;
      return `<svg viewBox="0 0 400 210" aria-hidden="true">${rama}<g transform="translate(400 0) scale(-1 1)">${rama}</g></svg>`;
    },

    /* ---------- florón: adorno chico, simétrico ---------- */
    floron: (t) => {
      const mitad = `
<path d="M138 22C154 22 160 11 176 11C192 11 196 26 184 28C174 30 170 18 180 17" fill="none" stroke="${T(t)}" stroke-width="1.7" stroke-linecap="round"/>
<path d="M190 25C206 34 222 14 254 22" fill="none" stroke="${T(t)}" stroke-width="1.4" stroke-linecap="round"/>
<g fill="${T(t)}">${hoja(148, 21, 13, -46)}${hoja(148, 23, 13, 46)}${hoja(204, 25, 11, -50)}${hoja(222, 22, 9, 50)}<circle cx="116" cy="22" r="1.7"/></g>`;
      return `
<svg viewBox="0 0 260 44" aria-hidden="true">
  <path fill="${T(t)}" d="M130 12L137 22L130 32L123 22Z"/>
  ${mitad}<g transform="translate(260 0) scale(-1 1)">${mitad}</g>
</svg>`;
    },

    /* ---------- esquina de encaje (ancla: abajo a la izquierda) ---------- */
    esquina: (t) => {
      const cx = 0, cy = 200, R = 150, N = 9;
      const pt = (a, r) => [cx + r * Math.cos(rad(a)), cy - r * Math.sin(rad(a))];
      let festón = '', puntos = '', hojas = '';
      for (let k = 0; k < N; k++) {
        const a1 = 90 - k * (90 / N), a2 = 90 - (k + 1) * (90 / N);
        const [x1, y1] = pt(a1, R), [x2, y2] = pt(a2, R);
        const ch = Math.hypot(x2 - x1, y2 - y1);
        festón += `${k === 0 ? `M${f(x1)} ${f(y1)}` : ''}A${f(ch * 0.56)} ${f(ch * 0.56)} 0 0 1 ${f(x2)} ${f(y2)}`;
        const am = (a1 + a2) / 2;
        const [mx, my] = pt(am, R - 24);
        puntos += `<circle cx="${f(mx)}" cy="${f(my)}" r="2.6"/>`;
        const [hx, hy] = pt(am, R - 8);
        hojas += hoja(hx, hy, 24, 180 - am + 180 - 90 + 90);   // apunta hacia la esquina
      }
      let pétalos = '';
      for (let p = 0; p < 8; p++) pétalos += hoja(0, 200, 30, -90 + p * 11.25 + 5);
      return `
<svg viewBox="0 0 200 200" aria-hidden="true">
  <path d="${festón}" fill="none" stroke="${T(t)}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M0 80A120 120 0 0 1 120 200" fill="none" stroke="${T(t)}" stroke-width="1.4"/>
  <path d="M0 98A102 102 0 0 1 102 200" fill="none" stroke="${T(t)}" stroke-width="1" stroke-dasharray="1.5 5" stroke-linecap="round"/>
  <path d="M0 140A60 60 0 0 1 60 200" fill="none" stroke="${T(t)}" stroke-width="1.6"/>
  <g fill="${T(t)}">${puntos}</g>
</svg>`;
    },

    /* ---------- rosetón: patrón de vitral de iglesia ---------- */
    roseton: (t) => {
      let petalos = '', puntos = '', rayos = '', cuadro = '';
      for (let i = 0; i < 12; i++) {
        const a = i * 30;
        petalos += hoja(150 + 52 * Math.cos(rad(a)), 150 + 52 * Math.sin(rad(a)), 40, a);
        rayos += `<path d="M${f(150 + 98 * Math.cos(rad(a + 15)))} ${f(150 + 98 * Math.sin(rad(a + 15)))}L${f(150 + 134 * Math.cos(rad(a + 15)))} ${f(150 + 134 * Math.sin(rad(a + 15)))}"/>`;
      }
      for (let i = 0; i < 36; i++) {
        const a = i * 10;
        puntos += `<circle cx="${f(150 + 116 * Math.cos(rad(a)))}" cy="${f(150 + 116 * Math.sin(rad(a)))}" r="${i % 3 === 0 ? 2.8 : 1.6}"/>`;
      }
      for (let i = 0; i < 4; i++) {
        cuadro += `<circle cx="150" cy="${f(150 - 18)}" r="11" transform="rotate(${i * 90} 150 150)"/>`;
      }
      return `
<svg viewBox="0 0 300 300" aria-hidden="true">
  <g fill="none" stroke="${T(t)}" stroke-width="1.3">
    <circle cx="150" cy="150" r="144"/><circle cx="150" cy="150" r="137"/>
    <circle cx="150" cy="150" r="98"/><circle cx="150" cy="150" r="92"/>
    <circle cx="150" cy="150" r="30"/>${petalos}${rayos}${cuadro}
  </g>
  <g fill="${T(t)}">${puntos}<circle cx="150" cy="150" r="7"/></g>
</svg>`;
    },

    /* ---------- concha bautismal con gotas ---------- */
    concha: (t) => {
      const cx = 50, cy = 72, R = 46, N = 7;
      const pt = (a) => [cx + R * Math.cos(rad(a)), cy - R * Math.sin(rad(a))];
      let d = `M${cx} ${cy}`, costillas = '';
      for (let k = 0; k <= N; k++) {
        const a = 20 + k * (140 / N), [x, y] = pt(a);
        if (k === 0) d += `L${f(x)} ${f(y)}`;
        else {
          const [px, py] = pt(20 + (k - 1) * (140 / N));
          const ch = Math.hypot(x - px, y - py);
          d += `A${f(ch * 0.6)} ${f(ch * 0.6)} 0 0 0 ${f(x)} ${f(y)}`;
          const [mx, my] = pt((a + 20 + (k - 1) * (140 / N)) / 2);
          costillas += `<path d="M${cx} ${cy - 4}L${f(cx + (mx - cx) * 0.9)} ${f(cy + (my - cy) * 0.9)}"/>`;
        }
      }
      d += 'Z';
      const gota = (x, y) => `<path transform="translate(${x} ${y})" d="M0 -5C3 -1 4 1 4 3A4 4 0 0 1 -4 3C-4 1 -3 -1 0 -5Z"/>`;
      return `
<svg viewBox="0 0 100 110" aria-hidden="true">
  <path d="${d}" fill="${T(t)}"/>
  <g fill="none" stroke="${t === 'hueso' ? '#B9AD92' : '#8A5F08'}" stroke-width=".9" opacity=".7">${costillas}</g>
  <path d="M41 74H59L55 83H45Z" fill="${T(t)}"/>
  <g fill="${T(t)}">${gota(50, 96)}${gota(37, 91)}${gota(63, 91)}</g>
</svg>`;
    },

    /* ---------- íconos de línea ---------- */
    iglesia: (t) => `
<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="${T(t)}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
  <path d="M9 41V23L24 13L39 23V41Z"/><path d="M19 41V33a5 5 0 0 1 10 0V41"/><path d="M24 13V4M20.5 7.5H27.5"/><path d="M6 41H42"/>
  <circle cx="24" cy="22.5" r="2.6"/></g></svg>`,
    brindis: (t) => `
<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="${T(t)}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="24" cy="25" r="9.5"/><circle cx="24" cy="25" r="5.5"/>
  <path d="M8 9V18M5 9V15.5a3 3 0 0 0 6 0V9M8 18V40"/><path d="M40 9V40M40 9C36 12 35.5 19 36 27H40"/></g></svg>`,
    /* ---------- Biblia abierta (portada de Camila). Nombre propio "biblia-luz": el hueco opcional
       "biblia" de la escena de Gracias sigue vacío hasta que exista su imagen ---------- */
    'biblia-luz': (t) => `
<svg viewBox="0 0 160 112" aria-hidden="true">
  <g stroke="#9A6A0C" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">
    <path fill="#E4B53C" d="M4 88C30 82 60 86 80 97C100 86 130 82 156 88V96C130 90 100 94 80 105C60 94 30 90 4 96Z"/>
    <path fill="#C99A1E" d="M80 97C60 86 30 82 4 88V21C30 15 62 19 80 31C98 19 130 15 156 21V88C130 82 100 86 80 97Z"/>
    <path fill="${T(t)}" d="M80 91C62 80 32 76 10 82V27C32 21 62 25 80 37Z"/>
    <path fill="${T(t)}" d="M80 91C98 80 128 76 150 82V27C128 21 98 25 80 37Z"/>
  </g>
  <path d="M80 37V91" fill="none" stroke="#9A6A0C" stroke-width="1.6" stroke-linecap="round"/>
  <g fill="none" stroke="#9A6A0C" stroke-width="1" stroke-linecap="round" opacity=".8">
    <path d="M21 39C38 34 54 37 69 45M21 49C38 44 54 47 69 55M21 59C38 54 54 57 69 65M21 69C38 64 54 67 69 75"/>
    <path d="M139 39C122 34 106 37 91 45M139 49C122 44 106 47 91 55M139 59C122 54 106 57 91 65M139 69C122 64 106 67 91 75"/>
  </g>
</svg>`,

    /* sugerencia de regalo: caja con moño, ropa de bebé (body) y zapatito */
    regalo: (t) => `
<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="${T(t)}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
  <path d="M9 23V42a2 2 0 0 0 2 2H37a2 2 0 0 0 2-2V23"/><rect x="6" y="16" width="36" height="7" rx="1.5"/><path d="M24 16V44"/>
  <path d="M24 16C18 16 12.5 13.5 13.5 9.5C14.5 5.5 21.5 6.5 24 16Z"/><path d="M24 16C30 16 35.5 13.5 34.5 9.5C33.5 5.5 26.5 6.5 24 16Z"/></g></svg>`,
    ropa: (t) => `
<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="${T(t)}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
  <path d="M17 6L6 11L3 20L11 23L12 40L19 43H29L36 40L37 23L45 20L42 11L31 6Q24 14 17 6Z"/><path d="M12 23H37" opacity=".55"/></g>
  <circle cx="21.5" cy="39.6" r="1.1" fill="${T(t)}"/><circle cx="26.5" cy="39.6" r="1.1" fill="${T(t)}"/></svg>`,
    zapato: (t) => `
<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="${T(t)}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
  <path d="M8 40V15Q8 12 11 12H20Q20.5 19 24 22Q28 26 36 27Q44 29 44 36V40Z"/><rect x="6" y="40" width="40" height="4.5" rx="2"/><path d="M8 22H21"/></g>
  <circle cx="14.5" cy="22" r="1.3" fill="${T(t)}"/></svg>`,
    nota: (t) => `
<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${T(t)}" d="M9 18.5a3.4 3.4 0 1 1-2-3.1V5l12-2.5v11.7a3.4 3.4 0 1 1-2-3.1V6.4L9 8.2Z"/></svg>`,
  };

  /* respaldo por nombre de imagen (las que no tienen dibujo en código quedan
     escondidas hasta que exista el archivo) */
  const RESPALDO = { 'arco-roseton': 'roseton', 'arco-encaje': 'roseton' };

  /* ---------- hueco → dibujo en código; si hay imagen, la usa ---------- */
  const hay = {};
  const probar = (nombre) => hay[nombre] || (hay[nombre] = new Promise((ok) => {
    const im = new Image();
    im.onload = () => ok(im.src);
    im.onerror = () => ok(null);
    im.src = `resources/arte/${nombre}.webp`;
  }));

  function montar(el) {
    const nombres = (el.dataset.arte || '').split('|');
    const tono = el.dataset.tono || 'oro';
    const dib = nombres.map((n) => ARTE[n] || ARTE[RESPALDO[n]]).find(Boolean);
    if (dib) el.innerHTML = dib(tono);
    else if (!('css' in el.dataset)) el.hidden = true;   // opcional sin imagen todavía: no se ve
    Promise.all(nombres.map(probar)).then((urls) => {
      const i = urls.findIndex(Boolean);                 // la primera imagen que exista de la lista
      if (i < 0) return;
      el.dataset.usa = nombres[i];                       // el CSS distingue, p. ej., la hoja animada paloma-vuelo
      el.style.setProperty('--img', `url("${urls[i]}")`);
      el.classList.add('con-imagen');
      el.innerHTML = '';
      el.hidden = false;
    });
  }

  /* texturas a color (opcionales): papel hueso y lámina dorada */
  function texturas() {
    probar('papel').then((u) => { if (u) document.documentElement.style.setProperty('--papel-img', `url("${u}")`); });
    probar('foil').then((u) => { if (u) document.documentElement.style.setProperty('--foil-img', `url("${u}")`); });
  }

  /* ---------- cuenta regresiva (la usa invitacion.js) ---------- */
  function countdown(el, iso) {
    if (!el) return;
    const target = new Date(iso).getTime();
    const out = (k, v) => { const n = el.querySelector(`[data-cd="${k}"]`); if (n) n.textContent = String(v).padStart(2, '0'); };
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

  /* ---------- chispas que titilan (posiciones fijas, sin azar entre cargas) ----------
     data-tono: hueso (por defecto) · oro · oroF (oro con contorno, para fondos claros)
     · mixto (oro y hueso, para fondos azules).  data-grandes: una de cada cuatro es un
     destello grande que titila más despacio. */
  function chispas(el, n, semilla) {
    if (!el) return;
    if (el.dataset.evita) return chispasLibres(el, n, semilla);
    let s = semilla || 3;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const tono = el.dataset.tono || 'hueso';
    const grandes = 'grandes' in el.dataset;
    let html = '';
    for (let i = 0; i < n; i++) {
      const g = grandes && i % 4 === 1;
      const w = g ? 18 + rnd() * 14 : 7 + rnd() * 13;
      const t = tono === 'mixto' ? (i % 2 ? 'hueso' : 'oro') : tono;
      html += `<i style="left:${f(rnd() * 100)}%;top:${f(rnd() * 100)}%;width:${f(w)}px;height:${f(w)}px;--d:${f(rnd() * 4)}s;--t:${f((g ? 3.8 : 2.6) + rnd() * 2.6)}s">${ARTE.chispa(t)}</i>`;
    }
    el.innerHTML = html;
  }

  /* ---------- chispas por toda una escena, sin caer sobre el texto ----------
     data-evita = selectores del texto a respetar (nombres, títulos, etiquetas…). Se miden las
     líneas de texto de verdad (no la caja del párrafo, que ocupa todo el ancho) y se descartan
     las posiciones que las tocan; se vuelve a calcular si cambia el tamaño de la escena. */
  function chispasLibres(el, n, semilla) {
    const seccion = el.parentElement;
    const tono = el.dataset.tono || 'hueso';
    const grandes = 'grandes' in el.dataset;
    const lineas = () => {
      const out = [];
      seccion.querySelectorAll(el.dataset.evita).forEach((e) => {
        let x = 0, y = 0, o = e;
        while (o && o !== seccion) { x += o.offsetLeft; y += o.offsetTop; o = o.offsetParent; }   // sin transformaciones (los .rev empiezan desplazados)
        const er = e.getBoundingClientRect();
        const r = document.createRange();
        r.selectNodeContents(e);
        [...r.getClientRects()].forEach((q) => out.push({ x: x + q.left - er.left, y: y + q.top - er.top, w: q.width, h: q.height }));
      });
      return out;
    };
    const pinta = () => {
      const W = seccion.clientWidth, H = seccion.clientHeight;
      if (!W || !H) return;
      const texto = lineas();
      let s = semilla || 3;
      const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
      let html = '', puestas = 0;
      for (let intento = 0; puestas < n && intento < n * 14; intento++) {
        const g = grandes && puestas % 4 === 1;
        const w = g ? 18 + rnd() * 14 : 7 + rnd() * 13;
        const x = rnd() * (W - w), y = rnd() * (H - w);
        const d = rnd() * 4, t = (g ? 3.8 : 2.6) + rnd() * 2.6;
        const m = 8 + w * 0.35;   // al titilar crece y gira: se deja aire alrededor
        if (texto.some((b) => x < b.x + b.w + m && x + w > b.x - m && y < b.y + b.h + m && y + w > b.y - m)) continue;
        const c = tono === 'mixto' ? (puestas % 2 ? 'hueso' : 'oro') : tono;
        html += `<i style="left:${f(x)}px;top:${f(y)}px;width:${f(w)}px;height:${f(w)}px;--d:${f(d)}s;--t:${f(t)}s">${ARTE.chispa(c)}</i>`;
        puestas++;
      }
      el.innerHTML = html;
    };
    pinta();
    let espera = 0;
    const repinta = () => { clearTimeout(espera); espera = setTimeout(pinta, 150); };
    if (window.ResizeObserver) new ResizeObserver(repinta).observe(seccion);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(repinta);
  }

  window.ARTE = ARTE;
  window.CL = { countdown, svg: { paloma: () => ARTE.paloma('oro'), estrella: () => ARTE.chispa('oro'), nube: () => '', sol: () => '', luna: () => '' } };
  window.Arte = { montar, texturas, chispas };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.orn[data-arte]').forEach(montar);
    document.querySelectorAll('.chispas').forEach((el, i) => chispas(el, Number(el.dataset.n) || 14, 7 + i * 13));
    texturas();
  });
})();
