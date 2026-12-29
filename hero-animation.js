/**
 * Vertex Digital Agency - Hero Canvas & Dynamic Growth Graph Animation (Crimson Red Theme Edition)
 */

class HeroParticleCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.particles = [];
    this.ripples = [];
    this.particleCount = Math.min(Math.floor(window.innerWidth / 24), 60);
    this.isVisible = true;
    this.rafId = null;

    this.mouse = {
      x: -1000,
      y: -1000,
      radius: 170,
      active: false
    };

    this.colors = [
      'rgba(230, 0, 35, ',
      'rgba(255, 26, 61, ',
      'rgba(255, 77, 77, ',
      'rgba(255, 128, 0, '
    ];

    this.init();
  }

  init() {
    this.resize();
    this.createParticles();
    this.bindEvents();
    this.observeVisibility();
    this.start();
  }

  resize() {
    const parent = this.canvas.parentElement;
    this.width = this.canvas.width = parent.offsetWidth || window.innerWidth;
    this.height = this.canvas.height = parent.offsetHeight || window.innerHeight;
  }

  createParticles() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2.5 + 1,
        baseAlpha: Math.random() * 0.4 + 0.25,
        colorPrefix: this.colors[Math.floor(Math.random() * this.colors.length)],
        pulseSpeed: Math.random() * 0.03 + 0.01,
        pulseAngle: Math.random() * Math.PI * 2
      });
    }
  }

  bindEvents() {
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        this.resize();
        this.createParticles();
      }, 150);
    }, { passive: true });

    const parent = this.canvas.parentElement;

    parent.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
      this.mouse.active = true;
    }, { passive: true });

    parent.addEventListener('mouseleave', () => {
      this.mouse.active = false;
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    }, { passive: true });

    parent.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 0,
        maxRadius: 220,
        alpha: 0.8,
        speed: 4
      });
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stop();
      } else if (this.isVisible) {
        this.start();
      }
    });
  }

  observeVisibility() {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        this.isVisible = entry.isIntersecting;
        if (this.isVisible && !document.hidden) {
          this.start();
        } else {
          this.stop();
        }
      });
    }, { threshold: 0.05 });
    observer.observe(this.canvas.parentElement || this.canvas);
  }

  start() {
    if (this.rafId !== null) return;
    const tick = () => {
      if (!this.isVisible || document.hidden) {
        this.rafId = null;
        return;
      }
      this.drawFrame();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  drawFrame() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Draw dark textured gradient mesh background
    const bgGradient = ctx.createRadialGradient(
      this.width * 0.75, this.height * 0.4, 50,
      this.width / 2, this.height / 2, Math.max(this.width, this.height) * 0.8
    );
    bgGradient.addColorStop(0, 'rgba(40, 8, 16, 0.45)');
    bgGradient.addColorStop(1, 'rgba(7, 4, 6, 0.95)');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, this.width, this.height);

    // Update & draw ripples
    for (let r = this.ripples.length - 1; r >= 0; r--) {
      const rip = this.ripples[r];
      rip.radius += rip.speed;
      rip.alpha -= 0.015;

      if (rip.alpha <= 0 || rip.radius >= rip.maxRadius) {
        this.ripples.splice(r, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 26, 61, ${rip.alpha})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    const maxDist = 120;
    const maxDistSq = maxDist * maxDist;
    const mouseRadiusSq = this.mouse.radius * this.mouse.radius;
    const count = this.particles.length;

    // Update & draw particles (lightweight soft halo instead of expensive shadowBlur)
    for (let i = 0; i < count; i++) {
      const p = this.particles[i];

      p.pulseAngle += p.pulseSpeed;
      const currentAlpha = Math.max(0.1, p.baseAlpha + Math.sin(p.pulseAngle) * 0.2);

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > this.width) p.vx *= -1;
      if (p.y < 0 || p.y > this.height) p.vy *= -1;

      if (this.mouse.active) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const distSq = dx * dx + dy * dy;

        if (distSq > 0 && distSq < mouseRadiusSq) {
          const dist = Math.sqrt(distSq);
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          p.x += (dx / dist) * force * 1.5;
          p.y += (dy / dist) * force * 1.5;
        }
      }

      // Soft outer glow
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
      ctx.fillStyle = `${p.colorPrefix}${(currentAlpha * 0.22).toFixed(3)})`;
      ctx.fill();

      // Particle core
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${p.colorPrefix}${currentAlpha.toFixed(3)})`;
      ctx.fill();

      // Connections (squared distance pre-check avoids unnecessary sqrt)
      for (let j = i + 1; j < count; j++) {
        const p2 = this.particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < maxDistSq) {
          const lineAlpha = (1 - Math.sqrt(distSq) / maxDist) * 0.25;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(230, 0, 35, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }
}

// Interactive 3D Growth Chart Animation
function initInteractiveGrowthChart() {
  const chartContainer = document.getElementById('hero-graphic');
  if (!chartContainer) return;

  chartContainer.addEventListener('mousemove', (e) => {
    const rect = chartContainer.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    chartContainer.style.transform = `perspective(1000px) rotateY(${x * 0.03}deg) rotateX(${-y * 0.03}deg) translateY(-8px)`;
  }, { passive: true });

  chartContainer.addEventListener('mouseleave', () => {
    chartContainer.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)';
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  new HeroParticleCanvas('hero-canvas');
  initInteractiveGrowthChart();
});
