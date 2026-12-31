// ====== FECHA DE INICIO (11 de enero de 2026) ======
const fechaInicio = new Date('2026-01-11T00:00:00');

// ====== CONTADOR JUNTOS ======
function actualizarContador() {
  const ahora = new Date();
  const diff = ahora - fechaInicio;
  if (diff < 0) {
    ['dias','horas','minutos','segundos'].forEach(id => document.getElementById(id).textContent = '0');
    return;
  }
  document.getElementById('dias').textContent = Math.floor(diff / (1000*60*60*24));
  document.getElementById('horas').textContent = Math.floor((diff / (1000*60*60)) % 24);
  document.getElementById('minutos').textContent = Math.floor((diff / (1000*60)) % 60);
  document.getElementById('segundos').textContent = Math.floor((diff / 1000) % 60);
}
actualizarContador();
setInterval(actualizarContador, 1000);

// ====== CUENTA REGRESIVA AL AÑO NUEVO ======
// Cambia aquí el año objetivo si quieres (por ejemplo 2027)
let anioNuevo = new Date('2026-12-31T23:59:59');

function actualizarRegresiva() {
  const ahora = new Date();
  let diff = anioNuevo - ahora;

  // Si ya pasó el año nuevo, saltamos al siguiente
  if (diff <= 0) {
    anioNuevo = new Date(anioNuevo.getFullYear() + 1, 11, 31, 23, 59, 59);
    diff = anioNuevo - ahora;
    document.getElementById('frase-regresiva').textContent = '¡Feliz Año Nuevo! Que este año esté lleno de nosotros. 🎆';
  }

  document.getElementById('r-dias').textContent = Math.floor(diff / (1000*60*60*24));
  document.getElementById('r-horas').textContent = Math.floor((diff / (1000*60*60)) % 24);
  document.getElementById('r-minutos').textContent = Math.floor((diff / (1000*60)) % 60);
  document.getElementById('r-segundos').textContent = Math.floor((diff / 1000) % 60);
}
actualizarRegresiva();
setInterval(actualizarRegresiva, 1000);

// ====== PARTÍCULAS ======
function crearParticula() {
  const p = document.createElement('div');
  p.classList.add('particula');
  p.style.left = Math.random() * 100 + 'vw';
  const size = 3 + Math.random() * 6;
  p.style.width = size + 'px';
  p.style.height = size + 'px';
  p.style.animationDuration = (10 + Math.random() * 12) + 's';
  document.getElementById('particulas').appendChild(p);
  setTimeout(() => p.remove(), 22000);
}
setInterval(crearParticula, 400);

// ====== BOTÓN SORPRESA ======
const mensajes = [
  'Eres mi persona favorita en el mundo entero.',
  'Gracias por llegar a mi vida y quedarte.',
  'Cada día contigo se vuelve mi día favorito.',
  'Tu sonrisa es mi lugar seguro.',
  'No cambiaría ni un segundo de nuestra historia.',
  'Me haces mejor persona sin darte cuenta.',
  'Contigo el tiempo pasa demasiado rápido.',
  'Eres mi casualidad más bonita.',
  'Mi corazón te elige a ti, siempre.',
  'Todo contigo es mi lugar favorito.',
  'Gracias por existir y por estar.',
  'Eres mi persona y mi hogar.',
  'Tres días de chat, un encuentro, y toda una vida por delante.',
  'Te amo más de lo que las palabras pueden decir.',
  'Feliz Año Nuevo, mi amor. 🥂',
  'Que este año nuevo nos traiga mil momentos más juntos.',
  'Mi propósito de año nuevo eres tú. 💙'
];
let idx = 0;
document.getElementById('btnSorpresa').addEventListener('click', () => {
  const m = document.getElementById('mensajeSorpresa');
  m.textContent = mensajes[idx];
  m.classList.add('visible');
  idx = (idx + 1) % mensajes.length;
  m.style.transform = 'scale(1.08)';
  setTimeout(() => m.style.transform = 'scale(1)', 300);
});

// ====== GALERÍA MODAL ======
const modal = document.getElementById('modal');
const imagenModal = document.getElementById('imagenModal');
const cerrar = document.getElementById('cerrar');
document.querySelectorAll('.item-galeria img').forEach(img => {
  img.addEventListener('click', () => {
    imagenModal.src = img.src;
    modal.classList.add('activo');
  });
});
cerrar.addEventListener('click', () => modal.classList.remove('activo'));
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('activo'); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.classList.remove('activo'); });

// ====== MÚSICA ======
const musica = document.getElementById('musica');
const btnMusica = document.getElementById('btnMusica');
btnMusica.addEventListener('click', () => {
  if (musica.paused) {
    musica.play().then(() => {
      btnMusica.classList.add('sonando');
      btnMusica.textContent = '❚❚';
    }).catch(() => {
      alert('♪ Agrega una canción en "img/cancion.mp3" y descomenta la línea del audio en el HTML.');
    });
  } else {
    musica.pause();
    btnMusica.classList.remove('sonando');
    btnMusica.textContent = '♪';
  }
});

// ====== BOTÓN ARRIBA ======
const btnArriba = document.getElementById('btnArriba');
window.addEventListener('scroll', () => {
  btnArriba.classList.toggle('visible', window.scrollY > 400);
});
btnArriba.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ====== ANIMACIÓN AL SCROLL ======
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.momento, .item-galeria, .carta, .razon, .unidad, .proposito').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  observer.observe(el);
});

// ====== FUEGOS ARTIFICIALES ======
function lanzarFuego(x, y) {
  const colores = ['#a8c8e8', '#3a6ea5', '#d4af37', '#ffffff', '#87ceeb', '#f0e68c'];
  const cantidad = 30;
  for (let i = 0; i < cantidad; i++) {
    const chispa = document.createElement('div');
    chispa.classList.add('chispa');
    chispa.style.left = x + 'px';
    chispa.style.top = y + 'px';
    chispa.style.background = colores[Math.floor(Math.random() * colores.length)];
    chispa.style.boxShadow = `0 0 8px ${chispa.style.background}`;
    const angulo = (Math.PI * 2 * i) / cantidad;
    const distancia = 80 + Math.random() * 150;
    chispa.style.setProperty('--tx', Math.cos(angulo) * distancia + 'px');
    chispa.style.setProperty('--ty', Math.sin(angulo) * distancia + 'px');
    document.getElementById('fuegos').appendChild(chispa);
    setTimeout(() => chispa.remove(), 1500);
  }
}

document.getElementById('btnFuegos').addEventListener('click', () => {
  // Lanza varios fuegos en distintos puntos
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const x = window.innerWidth * (0.2 + Math.random() * 0.6);
      const y = window.innerHeight * (0.2 + Math.random() * 0.4);
      lanzarFuego(x, y);
    }, i * 350);
  }
});

// ====== EFECTO SUAVE AL CLIC ======
document.addEventListener('click', (e) => {
  const c = document.createElement('div');
  c.textContent = ['💙','✨','🎆','🥂'][Math.floor(Math.random() * 4)];
  c.style.position = 'fixed';
  c.style.left = e.clientX + 'px';
  c.style.top = e.clientY + 'px';
  c.style.fontSize = '20px';
  c.style.pointerEvents = 'none';
  c.style.zIndex = '999';
  c.style.transition = 'all 1s ease';
  document.body.appendChild(c);
  setTimeout(() => {
    c.style.transform = 'translateY(-100px) scale(1.6)';
    c.style.opacity = '0';
  }, 10);
  setTimeout(() => c.remove(), 1100);
});