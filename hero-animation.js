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
    this.particleCount = Math.min(Math.floor(window.innerWidth / 20), 75);
    
    this.mouse = {
      x: -1000,
      y: -1000,
      radius: 170,
      active: false
    };

    this.colors = [
      'rgba(230, 0, 35, ',    // Crimson Red
      'rgba(255, 26, 61, ',   // Bright Red
      'rgba(255, 77, 77, ',   // Ruby Light Red
      'rgba(255, 128, 0, '    // Orange Red Accent
    ];

    this.init();
  }

  init() {
    this.resize();
    this.createParticles();
    this.bindEvents();
    this.animate();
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
    window.addEventListener('resize', () => {
      this.resize();
      this.createParticles();
    });

    const parent = this.canvas.parentElement;

    parent.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
      this.mouse.active = true;
    });

    parent.addEventListener('mouseleave', () => {
      this.mouse.active = false;
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });

    parent.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      this.ripples.push({
        x: clickX,
        y: clickY,
        radius: 0,
        maxRadius: 220,
        alpha: 0.8,
        speed: 4
      });
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Draw dark textured gradient mesh background
    const bgGradient = this.ctx.createRadialGradient(
      this.width * 0.75, this.height * 0.4, 50,
      this.width / 2, this.height / 2, Math.max(this.width, this.height) * 0.8
    );
    bgGradient.addColorStop(0, 'rgba(40, 8, 16, 0.45)');
    bgGradient.addColorStop(1, 'rgba(7, 4, 6, 0.95)');
    this.ctx.fillStyle = bgGradient;
    this.ctx.fillRect(0, 0, this.width, this.height);

    // Update & draw ripples
    for (let r = this.ripples.length - 1; r >= 0; r--) {
      const rip = this.ripples[r];
      rip.radius += rip.speed;
      rip.alpha -= 0.015;

      if (rip.alpha <= 0 || rip.radius >= rip.maxRadius) {
        this.ripples.splice(r, 1);
        continue;
      }

      this.ctx.beginPath();
      this.ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
      this.ctx.strokeStyle = `rgba(255, 26, 61, ${rip.alpha})`;
      this.ctx.lineWidth = 2;
      this.ctx.stroke();
    }

    // Update & draw particles
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      p.pulseAngle += p.pulseSpeed;
      const currentAlpha = p.baseAlpha + Math.sin(p.pulseAngle) * 0.2;

      p.x += p.vx;
      p.y += p.vy;

      // Bounce off boundaries
      if (p.x < 0 || p.x > this.width) p.vx *= -1;
      if (p.y < 0 || p.y > this.height) p.vy *= -1;

      // Mouse attraction
      if (this.mouse.active) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < this.mouse.radius) {
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          p.x += (dx / dist) * force * 1.5;
          p.y += (dy / dist) * force * 1.5;
        }
      }

      // Draw particle core
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `${p.colorPrefix}${Math.max(0.1, currentAlpha)})`;
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = `${p.colorPrefix}0.9)`;
      this.ctx.fill();
      this.ctx.shadowBlur = 0;

      // Draw connections
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 120;

        if (dist < maxDist) {
          const lineAlpha = (1 - dist / maxDist) * 0.25;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `rgba(230, 0, 35, ${lineAlpha})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.stroke();
        }
      }
    }

    requestAnimationFrame(() => this.animate());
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
  });

  chartContainer.addEventListener('mouseleave', () => {
    chartContainer.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)';
  });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new HeroParticleCanvas('hero-canvas');
  initInteractiveGrowthChart();
});
