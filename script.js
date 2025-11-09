const canvas = document.getElementById('galaxia');
const ctx = canvas.getContext('2d');
let w, h, stars = [];

function resize() {
  w = canvas.width = innerWidth;
  h = canvas.height = innerHeight;
  stars = Array.from({ length: 400 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2.5,
    twinkle: Math.random() * 100
  }));
}
resize();
window.addEventListener('resize', resize);

function drawNebula() {
  const gradient = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  gradient.addColorStop(0, 'rgba(80,20,120,0.1)');
  gradient.addColorStop(0.5, 'rgba(40,10,80,0.05)');
  gradient.addColorStop(1, 'rgba(10,5,30,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
}

function animateStars() {
  ctx.fillStyle = 'rgba(5,0,20,0.2)';
  ctx.fillRect(0, 0, w, h);
  drawNebula();
  for (let s of stars) {
    s.twinkle += 0.05;
    const alpha = 0.5 + Math.sin(s.twinkle) * 0.5;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(animateStars);
}
requestAnimationFrame(animateStars);

/* --- FOTOS FLOTANDO EN 3D --- */
const photos = document.querySelectorAll('.photo');
let start = performance.now();

function float3D(t) {
  const time = (t - start) / 2500; // velocidad moderada
  const cx = innerWidth / 2;
  const cy = innerHeight / 2;
  const scale = Math.min(innerWidth, innerHeight) / 900;

  photos.forEach((p, i) => {
    const baseRadius = parseFloat(p.dataset.radius);
    const radius = baseRadius * scale;
    const speed = parseFloat(p.dataset.speed);
    const angle = time * speed + i;

    // Movimiento y profundidad suaves
    const depth = Math.sin(angle * 0.8) * 80; // menos fuerte para mantener estabilidad
    const perspective = 1 + depth / 1000;

    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle * 0.8) * radius * 0.6;

    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.transform = `
      translate(-50%, -50%)
      scale(${perspective})
      rotateY(${Math.sin(angle) * 10}deg)
      rotateX(${Math.cos(angle * 1.3) * 8}deg)
    `;

    // zIndex bajo para que NO tapen nada
    p.style.zIndex = Math.round(2 + depth / 100);
  });

  requestAnimationFrame(float3D);
}
requestAnimationFrame(float3D);

/* --- CARTA --- */
const letter = document.getElementById('letter');
const card = document.getElementById('card');
const letterPaper = document.getElementById('letterPaper');
const letterMessage = document.getElementById('letterMessage');
const closeLetter = document.getElementById('closeLetter');
let currentPhrase = "";

photos.forEach(p => {
  p.addEventListener('click', () => {
    currentPhrase = p.querySelector('img').dataset.phrase;
    letter.classList.add('open');
  });
});

card.addEventListener('click', () => {
  letterMessage.textContent = currentPhrase;
  letterPaper.classList.add('open');
});

closeLetter.addEventListener('click', () => {
  letterPaper.classList.remove('open');
  letter.classList.remove('open');
});
