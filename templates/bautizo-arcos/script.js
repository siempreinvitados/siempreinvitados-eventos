/* Template "Arcos" — parte visual: apertura, música y animaciones de cada escena.
   La lógica de la invitación (RSVP, calendario, galería…) está en invitacion.js
   y los ornamentos en arte.js. */
const EVENT_DAY = '2027-01-09';

/* Música: el template NO trae pista. Para ponerla, copia tu archivo a resources/music.m4a (AAC en
   M4A, suena en todos los celulares; se repite en bucle) y cambia la línea de abajo por
   MUSICA = 'resources/music.m4a'. Con MUSICA = null no hay aviso de sonido ni botón, y la apertura
   pasa sola a 1 s. */
const MUSICA = null;
const INTRO_ESPERA = 4;   // segundos que espera el aviso antes de abrir solo

(function () {
  'use strict';

  const $ = (s) => document.querySelector(s);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gate = $('#gate');
  const btn = $('#musicBtn');
  const floatBtn = $('#floatBtn');
  const rsvp = $('#rsvp');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* ---- Modo "hoy es el día" (?hoy lo simula): lleva a horarios y ubicaciones ---- */
  const hoy = new URLSearchParams(location.search).has('hoy') ||
    new Date().toLocaleDateString('en-CA') === EVENT_DAY;
  if (hoy) {
    floatBtn.textContent = 'Ver horarios y ubicaciones';
    floatBtn.href = '#evento';
  }

  /* ---- Botón flotante: aparece al salir de la portada y se esconde desde la confirmación
     hacia abajo (ya no hace falta, y taparía el enlace "Contáctame" del final).
     El día del evento ("ver horarios") sigue visible, salvo cuando el enlace de contacto
     entra en la pantalla. ---- */
  const contacto = $('.promo');
  let raf = 0;
  let umbral = innerHeight * 1.1;   // con la portada fija se recalcula: no aparece sobre la portada de Camila
  const revisaFlotante = () => {
    raf = 0;
    const desdeRsvp = rsvp.getBoundingClientRect().top < innerHeight * 0.8;   // en la confirmación o más abajo
    const sobreContacto = !!contacto && contacto.getBoundingClientRect().top < innerHeight - 8;
    floatBtn.classList.toggle('is-visible', scrollY > umbral && (hoy ? !sobreContacto : !desdeRsvp));
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(revisaFlotante); }, { passive: true });

  /* ---- Música ----
     Botón dorado en la esquina. Sonando, las barras se mueven; tocarlo pausa;
     otra vez, continúa. Si el invitado no tocó el aviso del inicio, el botón
     está igual (en pausa): tocarlo activa la música. Los navegadores solo dejan
     sonar audio tras un toque, así que startMusic() debe llamarse dentro del
     propio manejador del toque (iPhone y Chrome). */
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

  /* ---- Sin GSAP o con movimiento reducido: todo queda visible, sin apertura ---- */
  if (!window.gsap || !window.ScrollTrigger || reduced) {
    if (gate) gate.remove();
    muestraBoton();
    revisaFlotante();
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('anim');
  scrollTo(0, 0);

  const FIN = 'inset(-12% -2% -12% -2%)';
  const escribe = (el, retraso) => {
    const n = Math.max(4, el.textContent.trim().length);
    gsap.to(el, { clipPath: FIN, duration: 0.085 * n, delay: retraso || 0, ease: `steps(${n})`, onComplete: () => { el.style.clipPath = 'none'; } });
  };

  /* ---- Entrada de la portada (arranca cuando abre la apertura) ---- */
  const entraA = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
    .from('.hero-a .a-fondo', { y: 90, opacity: 0, duration: 1.2 }, 0)
    .from('.hero-a .a-medio', { y: 150, opacity: 0, duration: 1.3 }, 0.28)
    .from('.hero-a .rayos', { opacity: 0, duration: 1.8 }, 0.3)
    .from('.hero-a .kicker, .hero-a .rol', { opacity: 0, y: 14, duration: 0.8, stagger: 0.18 }, 0.8)
    .call(() => escribe($('.hero-a .nombre')), null, 1.1)
    .from('.hero-a .apellido', { opacity: 0, y: 10, duration: 0.9 }, 2.2)
    .from('.hero-a .foto', { opacity: 0, y: 46, duration: 1.2 }, 1.5)
    .from('.hero-a .hero-biblia', { opacity: 0, scale: 0.6, duration: 1.3 }, 2.0)
    .from('.hero-a .esquina', { opacity: 0, duration: 1.2 }, 1.8);

  /* ---- Apertura ---- */
  let abierto = false;
  function abrir(conSonido) {
    if (abierto) return;
    abierto = true;
    if (conSonido) startMusic();   // dentro del gesto del toque
    document.body.style.overflow = '';
    gate.classList.add('is-opening');
    gsap.timeline({ onComplete: () => { gate.remove(); habilitaPaginado(); ScrollTrigger.refresh(); } })
      .to('.gate-cuerpo', { opacity: 0, y: -16, duration: 0.5, ease: 'power2.in' }, 0)
      .to(gate, { opacity: 0, duration: 0.9, ease: 'power1.inOut' }, 0.25)
      .call(() => entraA.play(), null, 0.55)
      .call(muestraBoton, null, 1.0);
  }
  if (!MUSICA) gate.classList.add('sin-musica');
  gate.style.setProperty('--espera', (MUSICA ? INTRO_ESPERA : 1) + 's');
  const cta = $('#gateCta');
  if (cta && window.matchMedia('(pointer: fine)').matches) cta.textContent = 'Haz clic para ver y escuchar la invitación';
  document.body.style.overflow = 'hidden';
  gate.addEventListener('click', () => abrir(!!MUSICA));
  // desliza, rueda o flecha: abre en silencio
  const silencio = () => abrir(false);
  gate.addEventListener('wheel', silencio, { passive: true });
  addEventListener('keydown', (e) => { if (!abierto && ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(e.key)) silencio(); });
  let t0y = null;
  gate.addEventListener('touchstart', (e) => { t0y = e.touches[0].clientY; }, { passive: true });
  gate.addEventListener('touchmove', (e) => { if (t0y !== null && Math.abs(e.touches[0].clientY - t0y) > 24) silencio(); }, { passive: true });
  gsap.delayedCall(MUSICA ? INTRO_ESPERA : 1, silencio);

  /* ---- Entrada de Camila: arranca cuando empieza a subir su azul ---- */
  const entraB = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
    .from('.hero-b .a-fondo', { y: 100, opacity: 0, duration: 1.1 }, 0)
    .from('.hero-b .a-medio', { y: 160, opacity: 0, duration: 1.2 }, 0.25)
    .from('.hero-b .kicker, .hero-b .rol', { opacity: 0, y: 14, duration: 0.8, stagger: 0.18 }, 0.5)
    .call(() => escribe($('.hero-b .nombre')), null, 0.8)
    .from('.hero-b .apellido', { opacity: 0, y: 10, duration: 0.9 }, 1.7)
    .from('.hero-b .foto', { opacity: 0, y: 46, duration: 1.2 }, 1.0)
    .from('.hero-b .hero-paloma', { opacity: 0, duration: 1.2 }, 1.6)
    .from('.hero-b .esquina', { opacity: 0, duration: 1.2 }, 1.4);

  /* ---- Transición de la portada: la pantalla se queda fija y el azul de Camila
     sube suave desde abajo con un borde difuminado. Camila ya está completa
     detrás de la máscara, así que se ve mientras sube. La máscara depende de
     --p (ver style.css): basta animar esa variable. ---- */
  const portada = $('#portada');
  portada.classList.add('is-pinned');
  const duoTl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: portada, start: 'top top', end: '+=120%', pin: true, scrub: 0.3,
      snap: { snapTo: [0, 1], duration: { min: 0.3, max: 0.8 }, delay: 0.08, ease: 'power1.inOut' },
    },
  })
    .call(() => entraB.play(), null, 0.05)
    .fromTo('.portada-stage', { '--p': 0 }, { '--p': 1, duration: 0.85, ease: 'sine.inOut' }, 0.05)
    // lo de Santiago se desvanece justo antes de que llegue el borde difuminado,
    // para que en esa franja no se encimen los dos
    .to('.hero-a .comp', { opacity: 0, duration: 0.36, ease: 'sine.inOut' }, 0.1)
    .to({}, { duration: 0.1 });   // un respiro con Camila completa antes de soltar el pin

  /* Un solo gesto para cambiar de pantalla, en DOS lugares (el resto del scroll es normal):
       1) de la portada de Camila a la de Santiago (la máscara que sube),
       2) de la portada de Santiago a la invitación ("Acompáñanos a celebrar").
     Un gesto hacia abajo (rueda, deslizar hacia arriba, ↓ o AvPág) lleva a la siguiente
     pantalla, y uno hacia arriba regresa. Se anima la posición de scroll de punta a punta
     (en 1 el timeline la sigue y suaviza). Dentro de la invitación y de ahí hacia abajo el
     scroll es normal; al subir pasando su inicio, un gesto regresa a la portada. El snap del
     ScrollTrigger queda de respaldo (inercia del iPhone, barra de scroll, etc.). */
  const st = duoTl.scrollTrigger;
  const inv = $('#invitacion');
  const TOL = 6;   // px de tolerancia para decir "ya estoy en esa pantalla"
  const topInv = () => Math.round(inv.getBoundingClientRect().top + scrollY);
  const fijaUmbral = () => { umbral = st.end + innerHeight * 0.6; revisaFlotante(); };
  fijaUmbral();
  ScrollTrigger.addEventListener('refresh', fijaUmbral);
  // los brillos y el aleteo de las portadas solo se pausan cuando la portada ya salió de la pantalla
  const revisaPortada = () => portada.classList.toggle('fuera', scrollY > st.end + innerHeight * 0.95);
  addEventListener('scroll', revisaPortada, { passive: true });
  ScrollTrigger.addEventListener('refresh', revisaPortada);
  revisaPortada();
  const html = document.documentElement;
  const pos = { y: 0 };
  let volando = false;   // hay un cambio de pantalla en curso
  let silenciado = 0;    // se ignoran los gestos hasta este instante (cola de inercia)
  // a dónde lleva un gesto hacia abajo / hacia arriba (null = el scroll es normal)
  const siguiente = () => {
    if (scrollY < st.end - TOL) return st.end;
    const y3 = topInv();
    return scrollY < y3 - TOL ? y3 : null;
  };
  const anterior = () => {
    if (scrollY <= st.start + TOL || scrollY > topInv() + TOL) return null;
    return scrollY > st.end + TOL ? st.end : st.start;
  };
  function irA(y) {
    volando = true;
    pos.y = scrollY;
    const hastaInvitacion = Math.max(y, scrollY) > st.end + TOL;   // en la primera, el timeline ya suaviza
    html.style.scrollBehavior = 'auto';   // el CSS lo tiene en smooth y pelearía con cada scrollTo
    gsap.to(pos, {
      y, duration: hastaInvitacion ? 1.1 : 1.2, ease: hastaInvitacion ? 'sine.inOut' : 'none',
      onUpdate: () => scrollTo(0, pos.y),
      onComplete: () => { html.style.scrollBehavior = ''; volando = false; silenciado = performance.now() + 150; },
    });
  }
  // Rueda: mientras vuela, y mientras siga llegando la cola de inercia del
  // trackpad (eventos a menos de 150 ms uno de otro), no se deja pasar nada.
  const onWheel = (e) => {
    if (e.ctrlKey) return;                 // zoom con el trackpad
    const t = performance.now();
    if (volando || t < silenciado) { e.preventDefault(); silenciado = t + 150; return; }
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;   // Firefox manda líneas
    if (Math.abs(dy) < 4) return;
    const y = dy > 0 ? siguiente() : anterior();
    if (y !== null) { e.preventDefault(); irA(y); }
  };
  // Toque: la decisión se toma en el primer touchmove, porque después el
  // navegador ya no deja cancelar el scroll nativo.
  let ty = null, atendido = false;
  const onTouchStart = (e) => { ty = e.touches[0].clientY; atendido = false; };
  const onTouchMove = (e) => {
    if (volando || atendido) { if (e.cancelable) e.preventDefault(); return; }
    if (ty === null) return;
    const d = ty - e.touches[0].clientY;   // > 0: el dedo sube y la página baja
    if (Math.abs(d) < 4) return;
    const y = d > 0 ? siguiente() : anterior();
    if (y !== null) { if (e.cancelable) e.preventDefault(); atendido = true; irA(y); }
  };
  const onTouchEnd = () => { ty = null; };
  const onKeyPage = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const baja = e.key === 'ArrowDown' || e.key === 'PageDown';
    const sube = e.key === 'ArrowUp' || e.key === 'PageUp';
    if (!baja && !sube) return;
    if (volando) { e.preventDefault(); return; }
    const y = baja ? siguiente() : anterior();
    if (y !== null) { e.preventDefault(); irA(y); }
  };
  function habilitaPaginado() {
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyPage);
  }

  /* ---- El resto de las escenas: cada cosa aparece al llegar ---- */
  ScrollTrigger.batch('.rev', {
    start: 'top 92%', once: true,
    // el escalonado total tiene tope: si alguien salta de golpe (arrastra la barra de scroll) entran
    // decenas a la vez y, a 0.12 s cada una, las últimas tardarían segundos en aparecer
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: { amount: Math.min(0.12 * (els.length - 1), 0.8) }, ease: 'power2.out', overwrite: true }),
  });
  gsap.utils.toArray('.tipea').forEach((el) => {
    if (el.closest('.hero-a') || el.closest('.hero-b')) return;   // los escribe su propia entrada
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => escribe(el, 0.2) });
  });
  revisaFlotante();
})();
