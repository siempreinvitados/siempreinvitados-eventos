/* Opción 1 · Dos cielitos lindos (v5) — parte visual.
   La lógica de la invitación (RSVP, calendario, galería…) está en invitacion.js. */
const EVENT_DAY = '2027-03-13';

/* Música. La pista va en resources/cielito-lindo.mp3 (una versión instrumental
   con licencia; aún no existe). Sin el archivo la plantilla funciona en modo
   demostración: toda la animación y el control, pero sin sonido.
   Con MUSICA = null no hay aviso de sonido ni control, y las nubes abren solas
   a 1 s (una invitación sin música). */
const MUSICA = 'resources/cielito-lindo.mp3';
const INTRO_ESPERA = 4;   // segundos que espera el aviso antes de abrir solo

/* Papel picado. En la portada (Mateo y Valentina) va una sola tira, un poco
   más abajo de las trompetas. En las secciones, una tira abre cada una como
   separador. Sobre crema caben banderitas azules (el azul de
   Valentina); sobre azul no (no se verían), ahí van blanco, celeste y dorado
   (los colores de Mateo) junto con rosa, turquesa y amarillo. */
const SOBRE_CREMA = ['#1B3B9A', '#E0528A', '#F2C14E', '#2BA7A7', '#C9A44C', '#FFFFFF'];
const SOBRE_AZUL = ['#FFFFFF', '#F2C14E', '#E0528A', '#8FB4FF', '#2BA7A7', '#E6CE8A'];
const PICADO = {
  picadoMateoA: { colors: ['#E0528A', '#FFFFFF', '#F2C14E', '#2BA7A7', '#1B3B9A', '#C9A44C'] },
  picadoValentinaA: { colors: ['#FFFFFF', '#E0528A', '#8FB4FF', '#F2C14E', '#2BA7A7', '#E6CE8A'] },
  // cada tira cuelga sobre el color de arriba de su sección: la dedicatoria
  // empieza en el azul de Valentina (amanece) y la galería en crema (anochece)
  sepDedicatoria: { colors: SOBRE_AZUL },
  sepEvento: { colors: SOBRE_CREMA, offset: 1 },
  sepCuenta: { colors: SOBRE_CREMA, offset: 3 },
  sepGaleria: { colors: SOBRE_CREMA, offset: 5 },
  sepRsvp: { colors: SOBRE_AZUL, offset: 2 },
  sepDespedida: { colors: SOBRE_AZUL, offset: 4 },
};
const STARS = { starsValentina: 50, starsGaleria: 55, starsRsvp: 50, starsDespedida: 70 };

document.addEventListener('DOMContentLoaded', () => {
  const $ = (s) => document.querySelector(s);
  CL.mount();
  Object.entries(STARS).forEach(([id, n], i) => CL.starfield(document.getElementById(id), n, 7 + i * 11));
  Object.entries(PICADO).forEach(([id, opts]) => CL.papelPicado(document.getElementById(id), opts));

  /* ---- Modo "hoy es el día" (?hoy lo simula): lleva a horarios y ubicaciones ---- */
  const isToday = new URLSearchParams(location.search).has('hoy') ||
    new Date().toLocaleDateString('en-CA') === EVENT_DAY;
  const floatBtn = document.getElementById('floatBtn');
  if (isToday) {
    document.getElementById('todayPill').hidden = false;
    floatBtn.textContent = 'Ver horarios y ubicaciones';
    floatBtn.href = '#evento';
  }

  /* ---- Música ----
     El control son las trompetas del inicio, fijas arriba, una en cada
     esquina. Aparecen cuando abre la invitación: mientras suena la música
     tocan sin parar (se mueven y salen notitas); tocar cualquiera pausa la
     música y se quedan quietas, sin notas; otra vez, y vuelven a tocar. Si el
     invitado no tocó el aviso del inicio, también están, quietas: tocarlas
     activa la música. Los navegadores solo dejan sonar audio tras un toque, así
     que startMusic() debe llamarse dentro del propio manejador del toque
     (iPhone y Chrome). */
  const docks = document.getElementById('tpDocks');
  const dockBtns = [...docks.querySelectorAll('.tp-dock')];
  const audio = MUSICA ? new Audio() : null;
  let sonando = false;    // estado de la interfaz: animación del control
  let hayAudio = true;    // false si el archivo no existe: modo demostración
  let fade = 0;
  if (audio) {
    audio.loop = true;
    audio.preload = 'auto';
    audio.addEventListener('error', () => { hayAudio = false; });
    audio.src = MUSICA;
  }
  const fadeTo = (vol, ms, done) => {
    clearInterval(fade);
    const from = audio.volume, t0 = performance.now();
    fade = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      audio.volume = from + (vol - from) * k;
      if (k === 1) { clearInterval(fade); if (done) done(); }
    }, 40);
  };
  function setSonando(on) {
    sonando = on;
    docks.classList.toggle('is-playing', on);
    dockBtns[0].setAttribute('aria-label', on ? 'Pausar la música' : 'Reproducir la música');
  }
  function startMusic() {
    setSonando(true);
    if (!audio || !hayAudio) return;
    audio.volume = 0;
    const p = audio.play();
    fadeTo(0.7, 2500);   // entra poco a poco: nadie se asusta
    if (p) p.catch((err) => {
      // NotAllowedError: el navegador no dejó sonar, el control queda en pausa.
      // Cualquier otro error (p. ej. sin archivo) deja la interfaz en modo demostración.
      if (err && err.name === 'NotAllowedError') setSonando(false);
    });
  }
  function stopMusic() {
    setSonando(false);
    if (!audio || !hayAudio) return;
    fadeTo(0, 350, () => audio.pause());
  }
  // Las trompetas emergen de los bordes de arriba (como las del inicio) y se quedan
  function salenTrompetas() {
    if (!MUSICA || !docks.hidden) return;
    docks.hidden = false;
    if (window.gsap) {
      gsap.fromTo(docks.querySelectorAll('.tp-dock-in'),
        { xPercent: -118, rotation: 6, transformOrigin: '0% 56%' },
        { xPercent: 0, rotation: 0, duration: 0.9, ease: 'back.out(1.3)', stagger: 0.08 });
    }
  }
  dockBtns.forEach((btn) => btn.addEventListener('click', () => (sonando ? stopMusic() : startMusic())));
  setSonando(false);   // arrancan quietas; el toque del aviso las pone a tocar
  // al salir de la pestaña (o apagar la pantalla) se pausa; al volver, continúa
  document.addEventListener('visibilitychange', () => {
    if (!audio || !hayAudio || !sonando) return;
    if (document.hidden) audio.pause(); else audio.play().catch(() => {});
  });

  /* ---- Cuenta regresiva: los instrumentos tocan mientras se ven, cuando ya
     terminaron de dibujarse (el dibujo tarda ~3.3 s la primera vez) ---- */
  const fila = $('.mariachi-row');
  if (fila && 'IntersectionObserver' in window && !CL.reduced) {
    let vivo = 0, dibujada = false;
    new IntersectionObserver(([e]) => {
      clearTimeout(vivo);
      if (e.isIntersecting) {
        vivo = setTimeout(() => { fila.classList.add('is-live'); dibujada = true; }, dibujada ? 0 : 3300);
      } else {
        fila.classList.remove('is-live');   // fuera de pantalla no gasta nada
      }
    }, { threshold: 0.35 }).observe(fila);
  }

  if (!window.gsap || !window.ScrollTrigger) {
    // Sin GSAP: las dos escenas quedan apiladas, todo se dibuja al verse y no
    // hay con qué abrir las nubes: se quitan (y sin aviso no hay música)
    CL.drawOnView();
    floatBtn.classList.add('is-visible');
    const sinGsap = document.getElementById('introClouds');
    if (sinGsap) sinGsap.remove();
    salenTrompetas();
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  const duo = document.getElementById('duo');
  const mm = gsap.matchMedia();

  /* ---- Con movimiento: apertura, pin y transición de abajo hacia arriba ---- */
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    duo.classList.add('is-pinned');

    // La entrada de Mateo queda lista (y escondida) desde ya; arranca cuando
    // las nubes empiezan a abrirse.
    const entraMateo = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
      .from('.scene-mateo .picado', { yPercent: -110, duration: 1.3, stagger: 0.18, ease: 'back.out(1.2)' }, 0)
      .from('.scene-mateo .scene-content > *', { opacity: 0, y: 16, duration: 0.9, stagger: 0.09 }, 0.3);

    // Transición: la pantalla se queda fija y el azul de Valentina sube suave
    // desde abajo con un borde difuminado. Valentina ya está completa detrás
    // de la máscara, así que su información se ve mientras sube. La máscara
    // depende de --p (ver style.css): basta animar esa variable.
    const duoTl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: duo,
        start: 'top top',
        end: '+=120%',
        pin: true,
        scrub: 0.3,
        snap: { snapTo: [0, 1], duration: { min: 0.3, max: 0.8 }, delay: 0.08, ease: 'power1.inOut' },
      },
    })
      .fromTo('.duo-stage', { '--p': 0 }, { '--p': 1, duration: 0.85, ease: 'sine.inOut' }, 0.05)
      // el texto de Mateo se desvanece justo antes de que llegue el borde
      // difuminado, para que en esa franja no se encimen los dos textos
      .to('.scene-mateo .scene-content', { opacity: 0, duration: 0.36, ease: 'sine.inOut' }, 0.1)
      .to({}, { duration: 0.1 });   // un respiro con Valentina completa antes de soltar el pin

    /* Un solo scroll entre Mateo y Valentina: un gesto hacia abajo (rueda,
       deslizar hacia arriba, ↓ o AvPág) basta para llegar a Valentina, y uno
       hacia arriba regresa a Mateo. Se anima la posición de scroll de punta a
       punta y el timeline de arriba la sigue. Fuera de ese rango (de Valentina
       hacia abajo) el scroll es normal. El snap del ScrollTrigger se queda de
       respaldo: inercia del iPhone, barra de scroll, etc. */
    const st = duoTl.scrollTrigger;
    const html = document.documentElement;
    const pos = { y: 0 };
    let volando = false;   // hay un cambio de pantalla en curso
    let silencio = 0;      // se ignoran los gestos hasta este instante (cola de inercia)
    const puedeBajar = () => scrollY < st.end - 2;
    const puedeSubir = () => scrollY > st.start + 2 && scrollY <= st.end + 2;
    function irA(y) {
      volando = true;
      pos.y = scrollY;
      html.style.scrollBehavior = 'auto';   // el CSS lo tiene en smooth y pelearía con cada scrollTo
      gsap.to(pos, {
        y, duration: 1.2, ease: 'none',     // el timeline ya suaviza con sine.inOut
        onUpdate: () => scrollTo(0, pos.y),
        onComplete: () => { html.style.scrollBehavior = ''; volando = false; silencio = performance.now() + 150; },
      });
    }
    // Rueda: mientras vuela, y mientras siga llegando la cola de inercia del
    // trackpad (eventos a menos de 150 ms uno de otro), no se deja pasar nada.
    const onWheel = (e) => {
      if (e.ctrlKey) return;                 // zoom con el trackpad
      const t = performance.now();
      if (volando || t < silencio) { e.preventDefault(); silencio = t + 150; return; }
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;   // Firefox manda líneas
      if (Math.abs(dy) < 4) return;
      if (dy > 0 && puedeBajar()) { e.preventDefault(); irA(st.end); }
      else if (dy < 0 && puedeSubir()) { e.preventDefault(); irA(st.start); }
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
      if (d > 0 && puedeBajar()) { if (e.cancelable) e.preventDefault(); atendido = true; irA(st.end); }
      else if (d < 0 && puedeSubir()) { if (e.cancelable) e.preventDefault(); atendido = true; irA(st.start); }
    };
    const onTouchEnd = () => { ty = null; };
    const onKeyPage = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const baja = e.key === 'ArrowDown' || e.key === 'PageDown';
      const sube = e.key === 'ArrowUp' || e.key === 'PageUp';
      if (!baja && !sube) return;
      if (volando) { e.preventDefault(); return; }
      if (baja && puedeBajar()) { e.preventDefault(); irA(st.end); }
      else if (sube && puedeSubir()) { e.preventDefault(); irA(st.start); }
    };
    const habilitaPaginado = () => {
      window.addEventListener('wheel', onWheel, { passive: false });
      window.addEventListener('touchstart', onTouchStart, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('touchend', onTouchEnd, { passive: true });
      window.addEventListener('keydown', onKeyPage);
    };
    const quitaPaginado = () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyPage);
    };

    /* Apertura: las nubes cubren la pantalla con un aviso. Un toque las abre y
       arranca la música; si nadie toca, a los INTRO_ESPERA s abren solas, en
       silencio. Deslizar o girar la rueda también abre (sin sonido), para que
       nadie sienta que lo detienen. Mientras tanto no se puede hacer scroll. */
    const intro = document.getElementById('introClouds');
    if (!intro) {
      entraMateo.play();
      salenTrompetas();
      habilitaPaginado();
    } else {
      const espera = MUSICA ? INTRO_ESPERA : 1;
      let abierta = false;
      let auto = 0;
      intro.classList.toggle('no-music', !MUSICA);
      intro.style.setProperty('--espera', `${espera}s`);
      intro.style.animation = 'none';              // ya no hace falta el respaldo CSS
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.getElementById('introCta').textContent = 'Haz clic para ver y escuchar la invitación';
      }

      // Bloquea el scroll ignorando rueda, toque y teclas. (No con
      // overflow:hidden: eso cambia el layout, obliga a recalcular el pin y
      // reinicia las animaciones de dibujo.) Enter o Espacio abren con sonido
      // (una tecla también cuenta como interacción); un deslizamiento de más
      // de 24 px abre sin sonido, y un toque con un poco de temblor no cuenta.
      let y0 = null;
      const onWheel = (e) => { e.preventDefault(); if (Math.abs(e.deltaY) > 4) abrir(false); };
      const onTouchStart = (e) => { y0 = e.touches[0].clientY; };
      const onTouchMove = (e) => {
        e.preventDefault();
        if (y0 !== null && Math.abs(e.touches[0].clientY - y0) > 24) abrir(false);
      };
      const onKey = (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(true); }   // una tecla también cuenta para el sonido
        else if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.key)) { e.preventDefault(); abrir(false); }
      };
      window.addEventListener('wheel', onWheel, { passive: false });
      window.addEventListener('touchstart', onTouchStart, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('keydown', onKey);
      const quitaBloqueo = () => {
        window.removeEventListener('wheel', onWheel);
        window.removeEventListener('touchstart', onTouchStart);
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('keydown', onKey);
      };

      // Profundidad: las de enfrente (z 2) recorren más y salen más rápido;
      // las de atrás (z 0) casi no se mueven y tardan más en desaparecer.
      const clouds = gsap.utils.toArray('.ic');
      const DEPTH = [{ dx: 24, dur: 1.5 }, { dx: 46, dur: 1.2 }, { dx: 74, dur: 0.95 }];
      const T_TROMPETAS = 0.9;   // segundos después del toque: salen mientras se van las últimas nubes

      function abrir(conSonido) {
        if (abierta) return;
        abierta = true;
        clearTimeout(auto);
        intro.classList.add('is-opening');
        if (conSonido) startMusic();               // dentro del toque, como exigen los navegadores

        // el aviso se desvanece primero (desde la opacidad en que lo agarre)
        const gate = intro.querySelector('.ic-gate');
        const o = +getComputedStyle(gate).opacity;
        gate.style.animation = 'none';
        gsap.fromTo(gate, { opacity: o }, { opacity: 0, duration: 0.3, ease: 'sine.in' });

        const tl = gsap.timeline({
          onComplete: () => {
            intro.remove();
            quitaBloqueo();
            habilitaPaginado();                    // ahora sí: un gesto basta para pasar a Valentina
          },
        });
        // el vaivén CSS taparía el transform de GSAP: se apaga primero
        tl.call(() => clouds.forEach((c) => { c.style.animation = 'none'; }), null, 0);
        clouds.forEach((c, i) => {
          const { dx, dur } = DEPTH[+c.dataset.z];
          const r = c.getBoundingClientRect();
          const dir = r.left + r.width / 2 < innerWidth / 2 ? -1 : 1;   // se va hacia el lado donde está
          const t = +c.dataset.t;
          tl.to(c, { x: `${dir * dx}vw`, y: (i % 2 ? -1 : 1) * 14, scale: 1.12, duration: dur, ease: 'power2.inOut' }, t)
            .to(c, { opacity: 0, duration: dur * 0.5, ease: 'sine.in' }, t + dur * 0.5);
        });
        tl.to('.ic-veil', { opacity: 0, duration: 0.9, ease: 'sine.inOut' }, 0.45);

        gsap.delayedCall(0.75, () => entraMateo.play());   // Mateo entra cuando ya casi no quedan nubes

        // Las trompetas emergen arriba, una en cada esquina, y se quedan: tocando
        // si el invitado activó el sonido, quietas si dejó que abriera sola.
        gsap.delayedCall(T_TROMPETAS, salenTrompetas);
      }

      intro.addEventListener('click', () => abrir(true));
      auto = setTimeout(() => abrir(false), espera * 1000);
    }

    return () => { duo.classList.remove('is-pinned'); quitaPaginado(); };
  });

  /* ---- Con movimiento reducido no hay apertura: las trompetas están desde
     el principio, quietas, y tocarlas activa la música ---- */
  mm.add('(prefers-reduced-motion: reduce)', () => { salenTrompetas(); });

  // Dibujos al entrar en pantalla (la estrella la dibuja el timeline cuando hay pin)
  CL.drawOnView(duo.classList.contains('is-pinned') ? '.cl-draw:not(.draw-manual)' : '.cl-draw');

  /* ---- Botón flotante: aparece después de los festejados y se esconde al
     llegar a la confirmación (o a los horarios, el día del evento) ---- */
  ScrollTrigger.create({
    trigger: '#dedicatoria',
    start: 'top 85%',
    endTrigger: isToday ? '#evento' : '#rsvp',
    end: 'top 75%',
    toggleClass: { targets: floatBtn, className: 'is-visible' },
  });

  /* ---- Las trompetas se van volviendo transparentes (hasta 30%) cuando el
     contenido baja: desde que termina la portada hasta que la dedicatoria
     sube a la mitad de la pantalla. Al regresar arriba, vuelven a 100%. ---- */
  gsap.fromTo(docks, { opacity: 1 }, {
    opacity: 0.3, ease: 'none',
    scrollTrigger: { trigger: '#dedicatoria', start: 'top bottom', end: 'top 60%', scrub: true },
  });

  CL.peeks();
});
