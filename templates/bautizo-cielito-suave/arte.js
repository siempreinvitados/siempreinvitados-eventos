/* Template "Cielito suave" · arte.
   Con imágenes (resources/arte/, ver herramientas/procesar-arte.py y PROMPTS.md):
   - papelPicado(): tiras de banderitas (pp-1..6.webp son moldes blancos que se pintan del color de la paleta)
   - íconos ([data-icono="parroquia"], etc.: ico-<nombre>.webp, también moldes)
   - esquinas de talavera en las tarjetas con borde de encaje (esquina.webp, molde)
   Dibujado en código (SVG/CSS):
   - nubes(): nubes suaves que derivan despacio
   - sobre(): sobre con solapa festoneada, sello de cera partido y dos polaroids
   Los arcos (arco-talavera.webp y arco-arabesco-2*.webp) van directo en el HTML. */
(function () {
  'use strict';

  const f = (n) => +n.toFixed(2);
  const RUTA = 'resources/arte/';

  /* ───────────────────────── Papel picado ─────────────────────────
     Seis banderitas distintas (cruz, paloma, concha, estrella, flor, Biblia). Cada una es un molde
     blanco con alfa: el color sale del background. El hilo es una curva en SVG y cada banderita
     se mece un poco (CSS, .pp-m). Cada tira completa va inclinada (se alterna el lado de una a otra). */
  const PP_N = 6;
  const PP_ASPECT = 350 / 360;    // alto / ancho de pp-N.webp
  const CAIDA = [15, 11, 17, 12, 16, 13];       // px que baja el extremo de cada tira al inclinarla entera (se alterna el lado)
  const PALETAS = {
    // sobre cielo (azul claro): marino y tonos blancos, sin celeste, que se perdería
    cielo: ['#1F40A3', '#FBF6EA', '#FFFFFF', '#F4F8FF', '#1F40A3', '#FBF6EA'],
    // sobre crema: marino, celestes y blanco (el contorno de .pp los separa del fondo); sin dorados
    crema: ['#1F40A3', '#FFFFFF', '#9DB9E3', '#1F40A3', '#7FA0D4', '#F4F8FF'],
  };

  function papelPicado(el, k = 0) {
    const W = Math.max(280, el.clientWidth || 360);
    const paleta = PALETAS[el.dataset.picado] || PALETAS.crema;
    const offset = +(el.dataset.offset || 0);
    const chico = W < 420;
    const fw = chico ? 56 : 64, fh = Math.round(fw * PP_ASPECT);
    const gap = chico ? 14 : 22, sag = 14;
    const n = Math.max(3, Math.floor((W - gap) / (fw + gap)));
    const startX = (W - (n * fw + (n - 1) * gap)) / 2;
    const yAt = (x) => 6 + sag * 4 * (x / W) * (1 - x / W);   // caída del hilo (parábola)
    let flags = '';
    for (let i = 0; i < n; i++) {
      const x = startX + i * (fw + gap);
      const cx = x + fw / 2;
      const tilt = ((yAt(cx + 1) - yAt(cx - 1)) / 2) * (180 / Math.PI) * 0.9;
      const color = paleta[(i + offset) % paleta.length];
      const molde = `url(${RUTA}pp-${((i + offset) % PP_N) + 1}.webp)`;
      flags += `<span class="pp-b" style="left:${f(x)}px;top:${f(yAt(cx))}px;width:${fw}px;height:${fh}px;transform:rotate(${f(tilt)}deg)">` +
        `<i class="pp-m" style="--d:${(i % 5) * -0.8}s;background:${color};-webkit-mask-image:${molde};mask-image:${molde}"></i></span>`;
    }
    const baja = CAIDA[k % CAIDA.length], signo = k % 2 ? -1 : 1;
    const giro = `transform-origin:${signo > 0 ? '0 0' : '100% 0'};transform:rotate(${f(signo * Math.atan(baja / W) * 180 / Math.PI)}deg)`;
    el.innerHTML = `<div class="pp" style="height:${sag + 8 + fh}px;${giro}">` +
      `<svg class="pp-hilo" viewBox="0 0 ${W} ${sag + 10}" width="${W}" height="${sag + 10}" aria-hidden="true" focusable="false">` +
      `<path d="M0 6Q${W / 2} ${6 + 2 * sag} ${W} 6" fill="none" stroke="#B8893F" stroke-width="1.1"/></svg>${flags}</div>`;
  }

  /* ───────────────────────── Nubes ───────────────────────── */
  const NUBE = 'M22 70C4 70 0 50 17 46C14 28 38 20 52 31C60 10 96 6 108 27C126 12 156 22 155 42C178 38 192 56 176 67C174 71 168 71 162 70Z';
  function nubes(el) {
    const n = +(el.dataset.nubes || 5);
    let h = '';
    for (let i = 0; i < n; i++) {
      const s = 0.55 + ((i * 37) % 10) / 10 * 0.9;          // tamaño: de chicas a grandes
      const x = ((i * 53) % 100) - 12;
      const y = 4 + ((i * 29) % 88);
      const t = 46 + ((i * 17) % 40);
      h += `<svg class="nube" viewBox="0 0 200 80" style="--x:${x}%;--y:${y}%;--s:${f(s)};--t:${t}s;--d:${-((i * 13) % 40)}s;--o:${f(0.55 + 0.4 * s / 1.45)}" aria-hidden="true" focusable="false"><path d="${NUBE}" fill="url(#gNube)"/></svg>`;
    }
    el.innerHTML = h;
  }

  /* ───────────────────────── Sello de cera ───────────────────────── */
  function lobulos() {
    const r = [41, 38.5, 42, 39, 43, 38, 41.5, 39.5, 42.5, 38.5, 41, 39, 43, 38.5, 42, 39.5, 41, 38.5];
    const pts = r.map((v, i) => { const a = (i / r.length) * Math.PI * 2; return [50 + v * Math.cos(a), 50 + v * Math.sin(a)]; });
    let d = '';
    pts.forEach((p, i) => {
      const p0 = pts[(i - 1 + pts.length) % pts.length], p1 = p, p2 = pts[(i + 1) % pts.length], p3 = pts[(i + 2) % pts.length];
      if (!i) d += `M${f(p1[0])} ${f(p1[1])}`;
      d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
    });
    return d + 'Z';
  }
  const SELLO = () => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <path d="${lobulos()}" fill="url(#gSello)" stroke="#8A6428" stroke-width="1"/>
  <circle cx="50" cy="50" r="31" fill="none" stroke="#8A6428" stroke-opacity=".55" stroke-width="1"/>
  <circle cx="50" cy="50" r="33.6" fill="none" stroke="#FFF1C9" stroke-opacity=".6" stroke-width=".8"/>
  <g transform="translate(.9 1)" fill="#8A6428" fill-opacity=".75"><path d="M46.5 24h7v14h12v7h-12v18h-7V45h-12v-7h12Z"/></g>
  <path d="M46.5 24h7v14h12v7h-12v18h-7V45h-12v-7h12Z" fill="#F6DFA2"/>
  <text x="50" y="78" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-weight="700" font-size="11" letter-spacing="1" fill="#6B4A14">L · V</text>
</svg>`;

  /* ───────────────────────── Sobre ───────────────────────── */
  function festonado(a, b, c, r) {
    // línea festoneada de a a b y de b a c (semicírculos hacia afuera)
    let d = `M${a[0]} ${a[1]}`;
    [[a, b], [b, c]].forEach(([p, q]) => {
      const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
      const n = Math.round(len / (r * 2));
      for (let i = 1; i <= n; i++) {
        const x = p[0] + ((q[0] - p[0]) * i) / n, y = p[1] + ((q[1] - p[1]) * i) / n;
        d += `A${r} ${r} 0 0 0 ${f(x)} ${f(y)}`;
      }
    });
    return d;
  }
  function sobre(el) {
    const flapD = festonado([0, 0], [160, 128], [320, 0], 7.5) + 'Z';
    el.innerHTML = `
  <div class="sobre-cartas">
    <figure class="polaroid p1"><img src="resources/profile/profile1.webp" alt="" width="200" height="204"></figure>
    <figure class="polaroid p2"><img src="resources/profile/profile2.webp" alt="" width="200" height="140"></figure>
  </div>
  <svg class="sobre-cuerpo" viewBox="0 0 320 214" aria-hidden="true" focusable="false">
    <path d="M0 8Q0 0 8 0H312Q320 0 320 8V206Q320 214 312 214H8Q0 214 0 206Z" fill="url(#gSobre)"/>
    <path d="M0 214L160 92 320 214" fill="none" stroke="#FFFFFF" stroke-opacity=".16"/>
    <path d="M10 204H310V10H10Z" fill="none" stroke="#E2C28A" stroke-opacity=".5" stroke-dasharray="1.2 4"/>
  </svg>
  <div class="solapa">
    <div class="cara cara-f">
      <svg viewBox="0 -2 320 140" aria-hidden="true" focusable="false">
        <path d="${flapD}" fill="url(#gSolapa)" stroke="#E2C28A" stroke-width="1.3"/>
        <path d="M18 8H302L160 106Z" fill="none" stroke="#FBF6EA" stroke-opacity=".7" stroke-width="1" stroke-dasharray="1.2 4"/>
      </svg>
      <span class="solapa-texto">Estás invitado</span>
    </div>
    <div class="cara cara-b">
      <svg viewBox="0 -2 320 140" aria-hidden="true" focusable="false">
        <path d="${flapD}" fill="#F3EBDA" stroke="#B8893F" stroke-width="1.3"/>
        <path d="M18 8H302L160 106Z" fill="none" stroke="#B8893F" stroke-opacity=".7" stroke-width="1" stroke-dasharray="1.2 4"/>
      </svg>
    </div>
  </div>
  <div class="sello"><span class="mitad izq">${SELLO()}</span><span class="mitad der">${SELLO()}</span></div>`;
  }

  /* ───────────────────────── Íconos y esquinas (imágenes como molde) ───────────────────────── */
  function iconos() {
    document.querySelectorAll('[data-icono]').forEach((e) => {
      e.style.setProperty('--ico', `url(${RUTA}ico-${e.dataset.icono}.webp)`);
    });
  }
  function esquinas() {
    document.querySelectorAll('.feston:not(.modal-box)').forEach((e) => {
      if (e.querySelector('.esq')) return;
      e.insertAdjacentHTML('afterbegin', '<i class="esq tl" aria-hidden="true"></i><i class="esq tr" aria-hidden="true"></i><i class="esq bl" aria-hidden="true"></i><i class="esq br" aria-hidden="true"></i>');
    });
  }

  function pinta() {
    document.querySelectorAll('[data-picado]').forEach(papelPicado);
    document.querySelectorAll('[data-nubes]').forEach((e) => { if (!e.firstChild) nubes(e); });
    document.querySelectorAll('[data-sobre]').forEach((e) => { if (!e.firstChild) sobre(e); });
    iconos();
    esquinas();
  }
  pinta();
  let t = 0, ancho = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === ancho) return;       // la barra del navegador en el celular también "redimensiona"
    ancho = innerWidth;
    clearTimeout(t);
    t = setTimeout(() => document.querySelectorAll('[data-picado]').forEach(papelPicado), 150);
  });
  window.Arte = { pinta };
})();
