/* ============================================
   COSMOLOGY STUDY GUIDE - JAVASCRIPT
   Interactivity, Animations, and Navigation
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  initNavigation();
  initDerivations();
  initScrollAnimations();
  initBackToTop();
  initMobileMenu();
  initProgressTracker();
  initExpandingUniverse();
  initRedshiftAnimation();
  initCurvatureCanvas();
  initCMBCanvas();

  // Render KaTeX
  if (window.renderMathInElement) {
    renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\[', right: '\\]', display: true },
        { left: '\\(', right: '\\)', display: false }
      ],
      throwOnError: false
    });
  }
});

/* ---- Starfield Background ---- */
function initStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const stars = [];
  for (let i = 0; i < 200; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.0008 + 0.0002,
      phase: Math.random() * Math.PI * 2
    });
  }

  function draw(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      const twinkle = 0.5 + 0.5 * Math.sin(time * s.speed * 1000 + s.phase);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 200, 255, ${s.alpha * twinkle})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* ---- Sidebar Navigation ---- */
function initNavigation() {
  const sections = document.querySelectorAll('.topic-section');
  const navLinks = document.querySelectorAll('.nav-item a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  });

  sections.forEach(s => observer.observe(s));
}

/* ---- Collapsible Derivations ---- */
function initDerivations() {
  document.querySelectorAll('.derivation-header').forEach(header => {
    header.addEventListener('click', () => {
      const derivation = header.parentElement;
      derivation.classList.toggle('open');
    });
  });
}

/* ---- Scroll Reveal Animations ---- */
function initScrollAnimations() {
  const sections = document.querySelectorAll('.topic-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.05 });

  sections.forEach(s => observer.observe(s));
}

/* ---- Back to Top ---- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---- Mobile Menu ---- */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  if (!toggle || !sidebar) return;

  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    if (overlay) overlay.classList.toggle('active');
  });

  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });
  }

  // Close sidebar on nav click (mobile)
  document.querySelectorAll('.nav-item a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 1024) {
        sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
      }
    });
  });
}

/* ---- Progress Tracker ---- */
function initProgressTracker() {
  const fill = document.querySelector('.progress-fill');
  const percentText = document.getElementById('progressPercent');
  if (!fill) return;

  const sections = document.querySelectorAll('.topic-section');
  const total = sections.length;
  const seen = new Set();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        seen.add(entry.target.id);
        const pct = Math.round((seen.size / total) * 100);
        fill.style.width = pct + '%';
        if (percentText) percentText.textContent = pct + '%';
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
}

/* ---- Expanding Universe Animation ---- */
function initExpandingUniverse() {
  const canvas = document.getElementById('expandingCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let expanding = true;
  let scaleFactor = 1;
  let animId;

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = 300;
  }
  resize();
  window.addEventListener('resize', resize);

  const galaxies = [];
  const cx = () => canvas.width / 2;
  const cy = () => canvas.height / 2;

  for (let i = 0; i < 40; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 100 + 20;
    galaxies.push({
      baseX: Math.cos(angle) * dist,
      baseY: Math.sin(angle) * dist,
      size: Math.random() * 3 + 1.5,
      hue: Math.random() * 60 + 200,
      brightness: Math.random() * 0.5 + 0.5
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.08)';
    ctx.lineWidth = 1;
    const gridStep = 40 * scaleFactor;
    for (let x = cx() % gridStep; x < canvas.width; x += gridStep) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = cy() % gridStep; y < canvas.height; y += gridStep) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    // Draw center crosshair
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.3)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx() - 15, cy()); ctx.lineTo(cx() + 15, cy()); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx(), cy() - 15); ctx.lineTo(cx(), cy() + 15); ctx.stroke();
    ctx.setLineDash([]);

    // Draw galaxies
    galaxies.forEach(g => {
      const x = cx() + g.baseX * scaleFactor;
      const y = cy() + g.baseY * scaleFactor;

      // Glow
      const grad = ctx.createRadialGradient(x, y, 0, x, y, g.size * 4);
      grad.addColorStop(0, `hsla(${g.hue}, 80%, 70%, ${0.3 * g.brightness})`);
      grad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(x, y, g.size * 4, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Core
      ctx.beginPath();
      ctx.arc(x, y, g.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${g.hue}, 80%, 80%, ${g.brightness})`;
      ctx.fill();
    });

    // Scale factor label
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = '13px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`a(t) = ${scaleFactor.toFixed(2)}`, canvas.width - 16, 24);

    if (expanding) {
      scaleFactor += 0.003;
      if (scaleFactor > 2.5) scaleFactor = 2.5;
    }

    animId = requestAnimationFrame(draw);
  }

  // Buttons
  const resetBtn = document.getElementById('expandReset');
  const playBtn = document.getElementById('expandPlay');

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      scaleFactor = 1;
      expanding = false;
    });
  }
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (scaleFactor >= 2.5) scaleFactor = 1;
      expanding = !expanding;
      playBtn.textContent = expanding ? '⏸ Pause' : '▶ Play';
    });
  }

  // Start animation when visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        draw();
      } else {
        cancelAnimationFrame(animId);
      }
    });
  }, { threshold: 0.1 });
  observer.observe(canvas.parentElement);
}

/* ---- Redshift Wave Animation ---- */
function initRedshiftAnimation() {
  const canvas = document.getElementById('redshiftCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = 300;
  }
  resize();
  window.addEventListener('resize', resize);

  let time = 0;
  let animId;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const w = canvas.width;
    const h = canvas.height;

    // Original wave (top)
    const origY = h * 0.3;
    const origWavelength = 40;
    ctx.beginPath();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2.5;
    for (let x = 0; x < w; x++) {
      const y = origY + 30 * Math.sin((x / origWavelength) * Math.PI * 2 + time * 0.02);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Label
    ctx.fillStyle = '#3b82f6';
    ctx.font = '12px "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Emitted wavelength (λ₀)', 16, origY - 45);
    ctx.fillStyle = 'rgba(59,130,246,0.3)';
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillText(`λ₀ = ${origWavelength}`, 16, origY - 28);

    // Redshifted wave (bottom)
    const redY = h * 0.7;
    const stretch = 1.5 + 0.5 * Math.sin(time * 0.005);
    const redWavelength = origWavelength * stretch;
    ctx.beginPath();
    ctx.strokeStyle = `hsl(${0 + stretch * 15}, 80%, 55%)`;
    ctx.lineWidth = 2.5;
    for (let x = 0; x < w; x++) {
      const y = redY + 30 * Math.sin((x / redWavelength) * Math.PI * 2 + time * 0.015);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = `hsl(${0 + stretch * 15}, 80%, 55%)`;
    ctx.font = '12px "Inter", sans-serif';
    ctx.fillText('Observed wavelength (λ)', 16, redY - 45);
    ctx.fillStyle = 'rgba(239,68,68,0.4)';
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillText(`λ = ${redWavelength.toFixed(1)}  →  z = ${(stretch - 1).toFixed(2)}`, 16, redY - 28);

    // Arrow between
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(w / 2, origY + 35);
    ctx.lineTo(w / 2, redY - 50);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.font = '20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('↓', w / 2, (origY + redY) / 2 + 5);
    ctx.font = '11px "Inter", sans-serif';
    ctx.fillText('Space expands → wavelength stretches', w / 2, (origY + redY) / 2 + 22);

    time++;
    animId = requestAnimationFrame(draw);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) draw();
      else cancelAnimationFrame(animId);
    });
  }, { threshold: 0.1 });
  observer.observe(canvas.parentElement);
}

/* ---- Curvature Visualization ---- */
function initCurvatureCanvas() {
  const canvas = document.getElementById('curvatureCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let currentK = 0; // -1, 0, +1

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = 300;
  }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2 + 20;

    // Draw grid surface
    const rows = 12;
    const cols = 20;
    const cellW = w / (cols + 2);
    const cellH = 18;

    ctx.strokeStyle = 'rgba(139, 92, 246, 0.4)';
    ctx.lineWidth = 1;

    for (let i = 0; i <= rows; i++) {
      ctx.beginPath();
      for (let j = 0; j <= cols; j++) {
        const x = (j - cols / 2) * cellW + cx;
        const rawY = (i - rows / 2) * cellH + cy;
        let y = rawY;

        if (currentK === 1) {
          // Closed - sphere surface (saddle up)
          const dx = (j - cols / 2) / (cols / 2);
          const dy = (i - rows / 2) / (rows / 2);
          y = rawY - (1 - dx * dx - dy * dy) * 40;
        } else if (currentK === -1) {
          // Open - saddle
          const dx = (j - cols / 2) / (cols / 2);
          const dy = (i - rows / 2) / (rows / 2);
          y = rawY + (dx * dx - dy * dy) * 40;
        }

        if (j === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    for (let j = 0; j <= cols; j++) {
      ctx.beginPath();
      for (let i = 0; i <= rows; i++) {
        const x = (j - cols / 2) * cellW + cx;
        const rawY = (i - rows / 2) * cellH + cy;
        let y = rawY;

        if (currentK === 1) {
          const dx = (j - cols / 2) / (cols / 2);
          const dy = (i - rows / 2) / (rows / 2);
          y = rawY - (1 - dx * dx - dy * dy) * 40;
        } else if (currentK === -1) {
          const dx = (j - cols / 2) / (cols / 2);
          const dy = (i - rows / 2) / (rows / 2);
          y = rawY + (dx * dx - dy * dy) * 40;
        }

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Triangle on surface
    const triSize = 3;
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    const t1 = getPoint(cols / 2, rows / 2 - triSize);
    const t2 = getPoint(cols / 2 - triSize, rows / 2 + triSize);
    const t3 = getPoint(cols / 2 + triSize, rows / 2 + triSize);
    ctx.moveTo(t1.x, t1.y);
    ctx.lineTo(t2.x, t2.y);
    ctx.lineTo(t3.x, t3.y);
    ctx.closePath();
    ctx.stroke();

    function getPoint(j, i) {
      const x = (j - cols / 2) * cellW + cx;
      const rawY = (i - rows / 2) * cellH + cy;
      let y = rawY;
      if (currentK === 1) {
        const dx = (j - cols / 2) / (cols / 2);
        const dy = (i - rows / 2) / (rows / 2);
        y = rawY - (1 - dx * dx - dy * dy) * 40;
      } else if (currentK === -1) {
        const dx = (j - cols / 2) / (cols / 2);
        const dy = (i - rows / 2) / (rows / 2);
        y = rawY + (dx * dx - dy * dy) * 40;
      }
      return { x, y };
    }

    // Labels
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px "Inter", sans-serif';
    ctx.textAlign = 'center';
    const labels = { '-1': 'Open (k = −1, Ω < 1)', '0': 'Flat (k = 0, Ω = 1)', '1': 'Closed (k = +1, Ω > 1)' };
    const angleLabels = { '-1': 'Angles sum < 180°', '0': 'Angles sum = 180°', '1': 'Angles sum > 180°' };
    ctx.fillText(labels[currentK], cx, 28);
    ctx.fillStyle = '#f59e0b';
    ctx.font = '12px "Inter", sans-serif';
    ctx.fillText(angleLabels[currentK], cx, 48);
  }

  draw();

  // Buttons
  document.querySelectorAll('.curvature-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentK = parseInt(btn.dataset.k);
      document.querySelectorAll('.curvature-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      draw();
    });
  });

  window.addEventListener('resize', () => { resize(); draw(); });
}

/* ---- CMB Temperature Map ---- */
function initCMBCanvas() {
  const canvas = document.getElementById('cmbCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = 250;
  }
  resize();

  // Generate a simple CMB-like pattern
  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    const imgData = ctx.createImageData(w, h);

    // Create multi-scale noise
    function noise(x, y, scale) {
      const sx = Math.sin(x * scale * 0.01 + y * scale * 0.007) * 0.5;
      const sy = Math.cos(y * scale * 0.012 - x * scale * 0.005) * 0.5;
      const s2 = Math.sin((x + y) * scale * 0.008) * 0.3;
      return (sx + sy + s2) / 1.3;
    }

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const n = noise(x, y, 1) * 0.4 + noise(x, y, 3) * 0.3 + noise(x, y, 7) * 0.2 + noise(x, y, 15) * 0.1;
        const t = (n + 1) / 2; // normalize to [0,1]

        let r, g, b;
        if (t < 0.25) {
          r = 0; g = 0; b = Math.floor(100 + t * 4 * 155);
        } else if (t < 0.45) {
          const f = (t - 0.25) / 0.2;
          r = 0; g = Math.floor(f * 180); b = Math.floor(255 - f * 100);
        } else if (t < 0.55) {
          const f = (t - 0.45) / 0.1;
          r = Math.floor(f * 200); g = Math.floor(180 + f * 75); b = Math.floor(155 - f * 100);
        } else if (t < 0.75) {
          const f = (t - 0.55) / 0.2;
          r = Math.floor(200 + f * 55); g = Math.floor(255 - f * 120); b = Math.floor(55 - f * 55);
        } else {
          const f = (t - 0.75) / 0.25;
          r = 255; g = Math.floor(135 - f * 135); b = 0;
        }

        const idx = (y * w + x) * 4;
        imgData.data[idx] = r;
        imgData.data[idx + 1] = g;
        imgData.data[idx + 2] = b;
        imgData.data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);

    // Label
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = 'bold 13px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Simulated CMB Temperature Anisotropy Map (ΔT/T ~ 10⁻⁵)', canvas.width / 2, 22);

    // Color bar
    const barW = 200, barH = 12, barX = w / 2 - barW / 2, barY = h - 30;
    const barGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    barGrad.addColorStop(0, '#000088');
    barGrad.addColorStop(0.25, '#0088ff');
    barGrad.addColorStop(0.5, '#00ff88');
    barGrad.addColorStop(0.75, '#ffaa00');
    barGrad.addColorStop(1, '#ff0000');
    ctx.fillStyle = barGrad;
    ctx.fillRect(barX, barY, barW, barH);
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.strokeRect(barX, barY, barW, barH);

    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('Cold', barX, barY - 4);
    ctx.textAlign = 'right';
    ctx.fillText('Hot', barX + barW, barY - 4);
    ctx.textAlign = 'center';
    ctx.fillText('2.725 K', barX + barW / 2, barY + barH + 14);
  }

  draw();
  window.addEventListener('resize', () => { resize(); draw(); });
}
