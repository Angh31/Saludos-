(function () {
  function rand(min, max) { return Math.random() * (max - min) + min; }

  const btn = document.getElementById('btn-mensaje');
  const btnConf = document.getElementById('btn-confetti');
  const extra = document.getElementById('mensaje-extra');

  const mensajeTexto = "✨ El futuro les pertenece... ¡sigan soñando en grande y nunca se rindan! ✨";

  function mostrarMensaje() {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    if (!expanded) {
      extra.textContent = mensajeTexto;
      extra.classList.add('show');
      btn.setAttribute('aria-expanded', 'true');
      launchConfetti(2200, 140);
    } else {
      extra.classList.remove('show');
      btn.setAttribute('aria-expanded', 'false');
      setTimeout(() => extra.textContent = '', 500);
    }
  }

  btn.addEventListener('click', mostrarMensaje);
  btnConf.addEventListener('click', () => launchConfetti(2000, 120));

  // ---------------- Confetti simple en canvas ----------------
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, DPR = window.devicePixelRatio || 1;
  let particles = [];
  let animId = null;

  function resizeCanvas() {
    W = window.innerWidth;
    H = window.innerHeight;
    DPR = window.devicePixelRatio || 1;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const palette = ['#22c55e', '#3b82f6', '#60A5FA', '#86efac', '#a5b4fc'];

  function createParticles(count) {
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: rand(0, W),
        y: rand(-H * 0.5, 0),
        size: rand(6, 12),
        vx: rand(-1.8, 1.8),
        vy: rand(2, 6),
        color: palette[i % palette.length],
        rotation: rand(0, Math.PI * 2),
        spin: rand(-0.15, 0.15)
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, W, H);
    for (let p of particles) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    }
  }

  function updateParticles() {
    for (let p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;
      if (p.y > H + 20 || p.x < -50 || p.x > W + 50) {
        p.x = rand(0, W);
        p.y = rand(-H * 0.2, -10);
        p.vy = rand(2, 6);
        p.vx = rand(-1.8, 1.8);
      }
    }
  }

  function animate() {
    drawParticles();
    updateParticles();
    animId = requestAnimationFrame(animate);
  }

  function launchConfetti(duration = 2000, count = 120) {
    if (animId) cancelAnimationFrame(animId);
    resizeCanvas();
    createParticles(count);
    animate();
    setTimeout(() => {
      if (animId) cancelAnimationFrame(animId);
      animId = null;
      ctx.clearRect(0, 0, W, H);
    }, duration);
  }

  // ---------------- EFECTO DE ESCRITURA EN SALUDO DOCENTE ----------------
  const saludoTexto = "👨‍🏫 Docente: Angel Chub Cuc";
  const saludoElem = document.getElementById("saludo-docente");
  let i = 0;
  function escribirSaludo() {
    if (i < saludoTexto.length) {
      saludoElem.textContent += saludoTexto.charAt(i);
      i++;
      setTimeout(escribirSaludo, 100);
    }
  }
  document.addEventListener("DOMContentLoaded", escribirSaludo);
})();
