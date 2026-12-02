/* Opción 2 · Retablo de ángeles */
document.addEventListener('DOMContentLoaded', () => {
  CL.mount();
  CL.starfield(document.getElementById('starsPortada'), 34, 3);
  CL.starfield(document.getElementById('starsNight'), 46, 11);
  CL.countdown(document.getElementById('countdown'), '2027-03-13T15:00:00-06:00');

  const doors = document.getElementById('doors');
  const start = () => {
    document.body.classList.remove('is-closed');
    CL.drawOnView();
    CL.peeks({ every: [7000, 10000] });
  };

  // ?abierta en la URL salta las puertas (útil para revisar el diseño)
  if (new URLSearchParams(location.search).has('abierta')) {
    doors.remove();
    start();
    return;
  }

  document.getElementById('doorsOpen').addEventListener('click', () => {
    if (!window.gsap || CL.reduced) {
      doors.remove();
      start();
      return;
    }
    gsap.timeline({ onComplete: () => { doors.remove(); start(); } })
      .to('.doors-open', { opacity: 0, scale: 0.94, duration: 0.35, ease: 'power2.in' })
      .to('.door-l', { rotationY: -100, duration: 1.4, ease: 'power3.inOut' }, 0.2)
      .to('.door-r', { rotationY: 100, duration: 1.4, ease: 'power3.inOut' }, 0.2)
      .to('.door', { opacity: 0, duration: 0.4 }, 1.25)
      .from('.angel-sit', { y: 30, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out' }, 0.9)
      .from('.names, .portada-sub, .portada-date', { opacity: 0, y: 14, duration: 0.9, stagger: 0.15, ease: 'power2.out' }, 1.1);
  });
});
