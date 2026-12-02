/* ══════════════════════════════════════════════════════════════
   Template "Cielito suave" · lógica de la invitación
   Portado de templates/bautizo-arcos/invitacion.js (que a su vez viene de
   mi-bautizo/miguel-sebastian/app.js): cuenta regresiva, calendario, contacto,
   galería y RSVP de 3 pasos, sin depender de la estética: lo visual vive en
   script.js, arte.js y style.css.

   EDITA AQUÍ los datos del evento.
   ══════════════════════════════════════════════════════════════ */
const INVITACION = {
  /* Id en Firebase (invitations/{id}/...): visitas y confirmaciones. null =
     template: NO escribe en Firebase, solo guarda la confirmación en este
     navegador. Al publicar, poner el id (para esta familia: '7ehgw') y
     descomentar los 4 <script> de Firebase en index.html. */
  id: null,
  /* Primer evento del día: lo usan la cuenta regresiva y el calendario */
  fecha: '2027-01-09T12:00:00-06:00',
  titulo: 'Bautizo de Iván Jesús y presentación de Aylin',
  lugar: 'Parroquia de Nuestra Señora del Rosario',
  /* Fotos de la galería (se apilan una sobre otra, en orden). `pos` es hacia
     dónde se encuadra la foto en el marco vertical (object-position: "x y"):
     sirve para que no se corten las caras en fotos altas. Las fotos van en WebP
     (un solo formato, ligero y compatible con todos los celulares actuales) y
     ya vienen del tamaño del marco: para cambiarlas, exporta a WebP ~675 px de ancho.
     Si un archivo no existe, se muestra una tarjeta con una nube. */
  galeria: [
    { url: 'resources/gallery/img1.webp', pos: '60% 25%' },
    { url: 'resources/gallery/img2.webp', pos: '50% 50%' },
    { url: 'resources/gallery/img3.webp', pos: '50% 30%' },
    { url: 'resources/gallery/img4.webp', pos: '50% 10%' },
    { url: 'resources/gallery/img5.webp', pos: '50% 50%' },
    { url: 'resources/gallery/img6.webp', pos: '50% 50%' },
    { url: 'resources/gallery/img7.webp', pos: '50% 50%' },
    { url: 'resources/gallery/img8.webp', pos: '50% 30%' },
  ],
};

(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const padN = (n) => String(n).padStart(2, '0');
  const EVENT_DATE = new Date(INVITACION.fecha);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Firebase (opcional) ---- */
  const db = INVITACION.id && window.SIFirebase ? window.SIFirebase.db : null;
  if (INVITACION.id && window.SIFirebase) window.SIFirebase.trackVisit(INVITACION.id);
  const RSVP_KEY = `rsvp_${INVITACION.id || 'plantilla-cielito-suave'}_data`;

  document.addEventListener('DOMContentLoaded', () => {
    /* ══════════ Cuenta regresiva ══════════ */
    const cd = $('countdown');
    const target = EVENT_DATE.getTime();
    const out = (k, v) => { const n = cd.querySelector(`[data-cd="${k}"]`); if (n) n.textContent = padN(v); };
    const tick = () => {
      let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      out('d', Math.floor(s / 86400)); s %= 86400;
      out('h', Math.floor(s / 3600)); s %= 3600;
      out('m', Math.floor(s / 60));
      out('s', s % 60);
    };
    tick();
    setInterval(tick, 1000);

    /* ══════════ Modales (calendario y contacto) ══════════ */
    let lastFocus = null;
    function openModal(id) {
      lastFocus = document.activeElement;
      const m = $(id);
      m.hidden = false;
      requestAnimationFrame(() => m.classList.add('is-visible'));
      document.body.style.overflow = 'hidden';
      m.querySelector('[data-close]').focus();
    }
    function closeModal(m) {
      if (m.hidden) return;
      m.classList.remove('is-visible');
      m.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    }
    document.querySelectorAll('.modal').forEach((m) => {
      m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-close]')) closeModal(m); });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') document.querySelectorAll('.modal').forEach(closeModal);
    });
    $('calOpen').addEventListener('click', () => openModal('calModal'));
    $('contactOpen').addEventListener('click', () => openModal('contactModal'));

    /* Calendario: recordatorio 7 días antes (Android → Google Calendar,
       iPhone/otros → archivo .ics), igual que en Miguel Sebastián */
    const toICSLocal = (d) => `${d.getFullYear()}${padN(d.getMonth() + 1)}${padN(d.getDate())}T${padN(d.getHours())}${padN(d.getMinutes())}00`;
    $('calConfirm').addEventListener('click', () => {
      const reminder = new Date(EVENT_DATE);
      reminder.setDate(reminder.getDate() - 7);
      reminder.setHours(9, 0, 0, 0);
      const end = new Date(reminder);
      end.setHours(end.getHours() + 1);
      if (/Android/i.test(navigator.userAgent)) {
        const url = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
          + '&text=' + encodeURIComponent(INVITACION.titulo)
          + '&dates=' + toICSLocal(reminder) + '/' + toICSLocal(end)
          + '&details=' + encodeURIComponent('Recordatorio: ' + INVITACION.titulo)
          + '&location=' + encodeURIComponent(INVITACION.lugar);
        window.open(url, '_blank', 'noopener');
      } else {
        const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SiempreInvitados//CielitoSuave//ES', 'BEGIN:VEVENT',
          `UID:recordatorio-${Date.now()}@siempreinvitados`, `SUMMARY:Recordatorio: ${INVITACION.titulo}`,
          `DTSTART:${toICSLocal(reminder)}`, `DTEND:${toICSLocal(end)}`,
          `DESCRIPTION:Recordatorio: ${INVITACION.titulo}`, `LOCATION:${INVITACION.lugar}`,
          'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
        a.download = 'bautizo-ivan-jesus-presentacion-aylin.ics';
        document.body.appendChild(a); a.click(); a.remove();
      }
      closeModal($('calModal'));
    });

    /* ══════════ Galería: fotos que se apilan ══════════ */
    const grid = $('galleryGrid');
    const replayBtn = $('galleryReplay');
    INVITACION.galeria.forEach((foto, i) => {
      const cell = document.createElement('div');
      cell.className = 'gal-cell';
      const img = document.createElement('img');
      img.src = foto.url;
      img.alt = `Foto ${i + 1} de la galería`;
      img.loading = 'lazy';
      img.draggable = false;
      if (foto.pos) img.style.objectPosition = foto.pos;
      img.onerror = () => {
        cell.innerHTML = '<div class="gal-placeholder"><svg viewBox="0 0 200 80" aria-hidden="true"><path d="M22 70C4 70 0 50 17 46C14 28 38 20 52 31C60 10 96 6 108 27C126 12 156 22 155 42C178 38 192 56 176 67C174 71 168 71 162 70Z" fill="#C9D9F0"/></svg></div>';
      };
      cell.appendChild(img);
      grid.appendChild(cell);
    });

    let galleryTl = null;
    function playGallery() {
      const cells = grid.querySelectorAll('.gal-cell');
      if (galleryTl) galleryTl.kill();
      replayBtn.classList.remove('is-visible');
      if (reduceMotion || !window.gsap) {
        cells.forEach((c) => { c.style.opacity = 1; });
        replayBtn.classList.add('is-visible');
        return;
      }
      // la rotación de cada foto vive en CSS; aquí solo opacidad y escala.
      // (Miguel Sebastián usa 2.2; aquí 1.4: más grande, la foto semitransparente
      // cubre todo el ancho mientras crece y "deslava" el fondo.)
      gsap.set(cells, { opacity: 0, scale: 1.4 });
      galleryTl = gsap.timeline({ onComplete: () => replayBtn.classList.add('is-visible') })
        .to(cells, { opacity: 1, scale: 1, duration: 1.2, stagger: 0.8, ease: 'power3.out' });
    }
    replayBtn.addEventListener('click', playGallery);
    // se reproduce cada vez que la galería vuelve a quedar a la vista
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) playGallery(); }), { threshold: 0.5 })
        .observe(grid);
    } else {
      playGallery();
    }

    /* ══════════ RSVP en 3 pasos ══════════ */
    let choice = null, guests = 1, step = 0, editingId = null, previous = null;
    const steps = [$('step0'), $('step1'), $('step2')];
    const dots = document.querySelectorAll('.step-dots i');

    function goStep(n) {
      if (n === 1 && step === 0 && !choice) return nudge(steps[0]);
      if (n === 2) buildSummary();
      steps[step].classList.remove('is-active');
      step = n;
      steps[step].classList.add('is-active');
      dots.forEach((d, i) => { d.classList.toggle('is-active', i === step); d.classList.toggle('is-done', i < step); });
    }
    function nudge(el) {
      if (window.gsap && !reduceMotion) gsap.fromTo(el, { x: -8 }, { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' });
    }
    function selectAttend(val) {
      choice = val;
      document.querySelectorAll('.attend-option').forEach((b) => {
        const on = b.dataset.attend === val;
        b.classList.toggle('is-selected', on);
        b.setAttribute('aria-pressed', String(on));
      });
      $('guestGroup').hidden = val === 'no';
      $('rsvpNext0').hidden = false;
    }
    function setGuests(n) { guests = Math.max(1, Math.min(20, n)); $('guestNum').textContent = guests; }
    function currentName() {
      const raw = $('rsvpName').value.trim();
      return $('rsvpAnon').checked || !raw ? 'Anónimo(a)' : raw;
    }
    function buildSummary() {
      const asiste = choice === 'si';
      const rows = [['Asistencia', asiste ? 'Sí asistiré' : 'No podré ir'], ['Nombre', currentName()]];
      if (asiste) rows.push(['Invitados', `${guests} ${guests === 1 ? 'persona' : 'personas'}`]);
      const summary = $('rsvpSummary');
      summary.textContent = '';
      rows.forEach(([k, v]) => {
        const row = document.createElement('div');
        const dt = document.createElement('dt'); dt.textContent = k;
        const dd = document.createElement('dd'); dd.textContent = v;   // textContent: el nombre lo escribe el invitado
        row.append(dt, dd);
        summary.appendChild(row);
      });
    }
    function renderAlready(data) {
      $('rsvpStepper').hidden = true;
      const asiste = Number(data.asiste) === 1;
      $('rsvpAlreadyDetail').textContent = asiste
        ? `${data.nombre} confirmó el ${data.date} que sí asistirá, con ${data.personas} ${data.personas === 1 ? 'persona' : 'personas'}.`
        : `${data.nombre} confirmó el ${data.date} que no podrá asistir.`;
      $('rsvpEdit').hidden = !data.id;
      $('rsvpAlready').hidden = false;
    }
    function startEdit() {
      let data;
      try { data = JSON.parse(localStorage.getItem(RSVP_KEY)); } catch (e) { return; }
      if (!data || !data.id) return;
      editingId = data.id;
      previous = { personas: data.personas, asiste: data.asiste };
      $('rsvpAlready').hidden = true;
      $('rsvpStepper').hidden = false;
      selectAttend(Number(data.asiste) === 1 ? 'si' : 'no');
      setGuests(Number(data.personas) || 1);
      const anon = data.nombre === 'Anónimo(a)';
      $('rsvpAnon').checked = anon;
      $('rsvpName').disabled = anon;
      $('rsvpName').value = anon ? '' : data.nombre;
      steps[step].classList.remove('is-active');
      step = 0;
      steps[0].classList.add('is-active');
      dots.forEach((d, i) => { d.classList.toggle('is-active', i === 0); d.classList.remove('is-done'); });
    }
    function submit() {
      const name = currentName();
      const asiste = choice === 'si';
      const isEdit = !!editingId;
      const now = new Date();
      const record = {
        nombre: name, personas: guests, asiste: asiste ? 1 : 0,
        date: `${padN(now.getDate())}/${padN(now.getMonth() + 1)}/${now.getFullYear()} ${padN(now.getHours())}:${padN(now.getMinutes())}`,
      };
      const id = isEdit ? editingId : Date.now().toString(36).slice(-5).padStart(5, '0');

      // Firebase: misma estructura y contadores que Miguel Sebastián
      if (db) {
        const base = db.ref(`invitations/${INVITACION.id}/contadores`);
        base.child('asistentes').child(id).set(record);
        if (isEdit) {
          const was = Number(previous.asiste) === 1, wasN = Number(previous.personas) || 0;
          if (was && asiste) base.child('confirmados').transaction((c) => (c || 0) + (guests - wasN));
          else if (was && !asiste) { base.child('confirmados').transaction((c) => (c || 0) - wasN); base.child('noConfirmados').transaction((c) => (c || 0) + 1); }
          else if (!was && asiste) { base.child('noConfirmados').transaction((c) => (c || 0) - 1); base.child('confirmados').transaction((c) => (c || 0) + guests); }
        } else if (asiste) base.child('confirmados').transaction((c) => (c || 0) + guests);
        else base.child('noConfirmados').transaction((c) => (c || 0) + 1);
      }
      try { localStorage.setItem(RSVP_KEY, JSON.stringify({ id, ...record })); } catch (e) { /* localStorage bloqueado */ }
      editingId = null; previous = null;

      $('rsvpStepper').hidden = true;
      $('rsvpSuccessName').textContent = name;
      $('rsvpSuccessSub').textContent = asiste
        ? (isEdit ? 'Tu confirmación fue actualizada. ' : 'Tu confirmación fue registrada. ') + 'Te esperamos para celebrar juntos este gran día.'
        : 'Lamentamos que no puedas acompañarnos. Gracias por avisarnos.';
      $('rsvpSuccess').hidden = false;
      if (window.gsap && !reduceMotion) gsap.fromTo('#rsvpSuccess', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' });
    }

    document.querySelectorAll('.attend-option').forEach((b) => b.addEventListener('click', () => selectAttend(b.dataset.attend)));
    document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => goStep(Number(b.dataset.go))));
    document.querySelectorAll('[data-guests]').forEach((b) => b.addEventListener('click', () => setGuests(guests + Number(b.dataset.guests))));
    $('rsvpAnon').addEventListener('change', (e) => {
      $('rsvpName').disabled = e.target.checked;
      if (e.target.checked) $('rsvpName').value = ''; else $('rsvpName').focus();
    });
    $('rsvpSubmit').addEventListener('click', submit);
    $('rsvpEdit').addEventListener('click', startEdit);

    try {
      const saved = JSON.parse(localStorage.getItem(RSVP_KEY));
      if (saved) renderAlready(saved);
    } catch (e) { /* dato corrupto: se deja ver el formulario */ }
  });
})();
