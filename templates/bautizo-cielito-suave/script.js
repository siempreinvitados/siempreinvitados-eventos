/* Template "Cielito suave" · parte visual: apertura del sobre, música y entradas de cada escena.
   El dibujo (papel picado, nubes, arcos, sobre) está en arte.js. */

/* Música: el template NO trae pista. Para ponerla, copia tu archivo a resources/music.m4a (AAC en M4A, suena en
   todos los celulares; se repite en bucle) y cambia la línea de abajo por MUSICA = 'resources/music.m4a'.
   Con MUSICA = null no hay aviso de sonido ni botón, y el sobre abre solo a 1 s. */
const MUSICA = null;
const INTRO_ESPERA = 4;   // segundos que espera el sobre antes de abrir solo
/* El día del evento (EVENT_DAY, en el <head> de index.html) no se muestra el sobre: la invitación abre directo y
   un botón al centro, abajo, dice "Ver ubicaciones" y lleva a las ubicaciones. ?hoy simula ese día. */

(function () {
  'use strict';

  const $ = (s) => document.querySelector(s);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gate = $('#gate');
  const btn = $('#musicBtn');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* ---- Modo "hoy es el día": sin sobre, y el botón flotante ("Ver ubicaciones") visible desde la portada ---- */
  const floatBtn = $('#floatBtn');
  const rsvp = $('#rsvp');
  const contacto = $('.promo');
  const portada = $('#portada');
  const hoy = document.documentElement.classList.contains('hoy');   // lo marca el <script> del <head>
  if (hoy) {
    floatBtn.textContent = 'Ver ubicaciones';
    floatBtn.href = '#ubicaciones';
  }

  /* ---- Botón flotante: aparece al pasar la cascada de arcos y se esconde desde la confirmación
     hacia abajo (ya no hace falta, y taparía el enlace "Contáctame" del final). El día del evento
     ("Ver ubicaciones") está visible desde la portada, salvo cuando el enlace de contacto entra en la pantalla. ---- */
  let raf = 0;
  const revisaFlotante = () => {
    raf = 0;
    const pasoPortada = portada.getBoundingClientRect().bottom < innerHeight * 0.5;
    const desdeRsvp = rsvp.getBoundingClientRect().top < innerHeight * 0.8;   // en la confirmación o más abajo
    const sobreContacto = !!contacto && contacto.getBoundingClientRect().top < innerHeight - 8;
    floatBtn.classList.toggle('is-visible', hoy ? !sobreContacto : (pasoPortada && !desdeRsvp));
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(revisaFlotante); }, { passive: true });

  /* ---- Música ----
     Botón en la esquina: sonando, las barras se mueven; tocarlo pausa; otra vez, continúa.
     Los navegadores solo dejan sonar audio tras un toque, así que startMusic() debe llamarse
     dentro del propio manejador del toque (iPhone y Chrome). */
  const audio = MUSICA ? new Audio() : null;
  let sonando = false;
  let hayAudio = true;   // false si el archivo no existe: modo demostración
  let fade = 0;
  if (audio) {
    audio.loop = true;
    audio.preload = 'auto';
    audio.addEventListener('error', () => { hayAudio = false; });
    audio.src = MUSICA;
  }
  const fadeTo = (vol, ms, fin) => {
    clearInterval(fade);
    const desde = audio.volume, t0 = performance.now();
    fade = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      audio.volume = desde + (vol - desde) * k;
      if (k === 1) { clearInterval(fade); if (fin) fin(); }
    }, 40);
  };
  function setSonando(on) {
    sonando = on;
    btn.classList.toggle('is-playing', on);
    btn.setAttribute('aria-label', on ? 'Pausar la música' : 'Reproducir la música');
  }
  function startMusic() {
    setSonando(true);
    if (!audio || !hayAudio) return;
    audio.volume = 0;
    const p = audio.play();
    fadeTo(0.7, 2500);   // entra poco a poco: nadie se asusta
    if (p) p.catch((err) => { if (err && err.name === 'NotAllowedError') setSonando(false); });
  }
  function stopMusic() {
    setSonando(false);
    if (!audio || !hayAudio) return;
    fadeTo(0, 350, () => audio.pause());
  }
  function muestraBoton() {
    if (!MUSICA || !btn.hidden) return;
    btn.hidden = false;
    if (window.gsap) gsap.fromTo(btn, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.6)' });
  }
  btn.addEventListener('click', () => (sonando ? stopMusic() : startMusic()));
  setSonando(false);
  // al salir de la pestaña (o apagar la pantalla) se pausa; al volver, continúa
  document.addEventListener('visibilitychange', () => {
    if (!audio || !hayAudio || !sonando) return;
    if (document.hidden) audio.pause(); else audio.play().catch(() => {});
  });

  /* ---- Dorado de los nombres: el destello solo corre mientras el nombre está en pantalla ---- */
  const oros = document.querySelectorAll('.oro, .oro-osc');
  if (oros.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('fuera', !e.isIntersecting)), { rootMargin: '80px 0px' });
    oros.forEach((o) => { o.classList.add('fuera'); io.observe(o); });
  }

  /* ---- Sin GSAP o con movimiento reducido: todo queda visible, sin sobre ---- */
  if (!window.gsap || !window.ScrollTrigger || reduced) {
    if (gate) gate.remove();
    muestraBoton();
    revisaFlotante();
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('anim');
  scrollTo(0, 0);

  /* ---- Entrada de la portada (arranca cuando abre el sobre) ----
     El papel picado cae y el primer arco entra deslizándose desde la derecha. */
  const entra = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
    .from('.portada .picado-top .pp-b', { yPercent: -130, opacity: 0, duration: 1.1, stagger: 0.07, ease: 'back.out(1.25)' }, 0)
    .from('.g1', { opacity: 0, x: 90, duration: 1.4 }, 0.55)
    .from('.g1 .arco-texto > *', { opacity: 0, y: 10, duration: 0.8, stagger: 0.12 }, 1.4);

  /* ---- El día del evento: sin sobre. La portada entra directo y el botón "Ver ubicaciones" aparece al poco rato ---- */
  if (hoy) {
    if (gate) gate.remove();
    entra.play();
    gsap.delayedCall(1.2, () => { muestraBoton(); revisaFlotante(); });
  } else {
    /* ---- Apertura del sobre ----
       El sello se parte, la solapa se voltea, las dos polaroids (escondidas dentro del sobre) suben y todo se desvanece. */
    let abierto = false;
    function abrir(conSonido) {
      if (abierto) return;
      abierto = true;
      if (conSonido) startMusic();   // dentro del gesto del toque
      document.body.style.overflow = '';
      gate.classList.add('is-opening');
      const solapa = $('.solapa');
      const alto = $('.sobre').getBoundingClientRect().height;
      gsap.timeline({ onComplete: () => { gate.remove(); ScrollTrigger.refresh(); } })
        .to('.gate-linea, .gate-cta', { opacity: 0, duration: 0.4 }, 0)
        .to('.sello .izq', { x: '-60%', y: '45%', rotation: -18, opacity: 0, duration: 0.55, ease: 'power2.in' }, 0)
        .to('.sello .der', { x: '60%', y: '45%', rotation: 18, opacity: 0, duration: 0.55, ease: 'power2.in' }, 0)
        .to(solapa, { scaleY: 0, duration: 0.32, ease: 'power2.in' }, 0.3)
        .call(() => { solapa.classList.add('abierta'); solapa.style.zIndex = 0; }, null, 0.62)
        .to(solapa, { scaleY: -1, duration: 0.4, ease: 'power2.out' }, 0.62)
        .to('.polaroid.p1', { y: -alto * 0.62, rotation: -8, duration: 1.05, ease: 'power3.out' }, 0.7)
        .to('.polaroid.p2', { y: -alto * 0.58, rotation: 7, duration: 1.05, ease: 'power3.out' }, 0.82)
        .to(gate, { opacity: 0, duration: 0.9, ease: 'power1.inOut' }, 1.8)
        .call(() => entra.play(), null, 1.95)
        .call(muestraBoton, null, 2.65);
    }
    if (!MUSICA) gate.classList.add('sin-musica');
    gate.style.setProperty('--espera', (MUSICA ? INTRO_ESPERA : 1) + 's');
    const cta = $('#gateCta');
    if (cta && window.matchMedia('(pointer: fine)').matches) cta.textContent = 'Haz clic para ver y escuchar la invitación';
    document.body.style.overflow = 'hidden';
    gate.addEventListener('click', () => abrir(!!MUSICA));
    gate.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(!!MUSICA); } });
    // desliza, rueda o flecha: abre en silencio
    const silencio = () => abrir(false);
    gate.addEventListener('wheel', silencio, { passive: true });
    addEventListener('keydown', (e) => { if (!abierto && ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(e.key)) silencio(); });
    let t0y = null;
    gate.addEventListener('touchstart', (e) => { t0y = e.touches[0].clientY; }, { passive: true });
    gate.addEventListener('touchmove', (e) => { if (t0y !== null && Math.abs(e.touches[0].clientY - t0y) > 24) silencio(); }, { passive: true });
    gsap.delayedCall(MUSICA ? INTRO_ESPERA : 1, silencio);
  }

  /* ---- Entradas por scroll ----
     El arco largo (2) entra deslizándose desde la izquierda y, ya dentro, cada bloque (Leonardo, la "y",
     Valeria, la familia) sube un poco al llegar a la pantalla, igual que el resto de la página. */
  ScrollTrigger.batch('.rev-x', {
    start: 'top 85%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, x: 0, duration: 1.2, ease: 'power3.out', stagger: 0.15 }),
  });
  ScrollTrigger.batch('.rev', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      stagger: { amount: Math.min(0.14 * (els.length - 1), 0.6) },
    }),
  });
})();
