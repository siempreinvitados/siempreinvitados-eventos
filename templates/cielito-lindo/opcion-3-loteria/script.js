/* Opción 3 · El Sol y La Estrella */
document.addEventListener('DOMContentLoaded', () => {
  CL.mount();
  CL.starfield(document.getElementById('starsPortada'), 40, 5);
  CL.starfield(document.getElementById('starsNight'), 60, 19);
  CL.drawOnView();
  CL.countdown(document.getElementById('countdown'), '2027-03-13T15:00:00-06:00');

  if (window.gsap && !CL.reduced) {
    /* Único momento orquestado: se reparten las dos cartas */
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.kicker', { opacity: 0, y: 8, duration: 0.8 }, 0.2)
      .from('.deal-1', { y: '60vh', x: -40, rotation: -30, duration: 1.2 }, 0.35)
      .from('.deal-2', { y: '60vh', x: 40, rotation: 28, duration: 1.2 }, 0.6)
      .from('.names, .portada-sub, .portada-date', { opacity: 0, y: 12, duration: 0.9, stagger: 0.15 }, 1.3);
  }

  CL.peeks();
});
