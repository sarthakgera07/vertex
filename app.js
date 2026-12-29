/**
 * Vertex Digital Agency - Main Application Logic (Crimson Red Theme Edition)
 */

document.addEventListener('DOMContentLoaded', () => {
  initCounters();
  initPortfolioFilter();
  initMobileMenu();
  initModals();
  initForms();
  initSmoothScroll();
  initAccordions();
  initLazyMaps();
});

/* Lazy-load Google Maps iframes only when approaching viewport */
function initLazyMaps() {
  const lazyIframes = document.querySelectorAll('iframe[data-src]');
  if (!lazyIframes.length) return;

  const loadIframe = (el) => {
    if (el.dataset.src && !el.src) {
      el.src = el.dataset.src;
      el.removeAttribute('data-src');
    }
  };

  if (!('IntersectionObserver' in window)) {
    lazyIframes.forEach(loadIframe);
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        loadIframe(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { rootMargin: '300px 0px' });

  lazyIframes.forEach((iframe) => observer.observe(iframe));
}

/* 0. Accordion Toggle Logic */
function initAccordions() {
  const accordionHeaderBtns = document.querySelectorAll('.faq-header');
  if (!accordionHeaderBtns.length) return;

  accordionHeaderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.parentElement;
      const content = parent.querySelector('.faq-content');
      const icon = btn.querySelector('.faq-icon');

      const isOpen = !content.classList.contains('hidden');

      // Close all other FAQs
      document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
      document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)');

      if (!isOpen) {
        content.classList.remove('hidden');
        if (icon) icon.style.transform = 'rotate(180deg)';
      }
    });
  });
}

/* 1. Animated Impact Counters */
function initCounters() {
  const counterElements = document.querySelectorAll('[data-counter-target]');
  if (!counterElements.length) return;

  const observerOptions = {
    threshold: 0.4
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-counter-target'));
        const suffix = el.getAttribute('data-counter-suffix') || '';
        const prefix = el.getAttribute('data-counter-prefix') || '';
        const duration = 1800; // ms
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const currentVal = Math.floor(eased * target);

          el.textContent = `${prefix}${currentVal}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = `${prefix}${target}${suffix}`;
          }
        }

        requestAnimationFrame(updateCounter);
        obs.unobserve(el);
      }
    });
  }, observerOptions);

  counterElements.forEach(el => observer.observe(el));
}

/* 2. Portfolio Category Filtering */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-pill');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterCategory = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterCategory === 'all' || itemCategory === filterCategory) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* 3. Mobile Navigation Menu */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  const mobileNavLinks = mobileMenu.querySelectorAll('a');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

/* 4. Modal System (Services & Case Studies) */
const servicesData = {
  social_media: {
    title: "Social Media Marketing",
    category: "Organic & Paid Growth",
    description: "Vertex manages your Facebook, Instagram, LinkedIn, and YouTube presence end-to-end. From content creation and scheduling to community management and paid promotions, we build engaged audiences that convert into real business leads.",
    features: [
      "End-to-End Content Creation & Carousel Design",
      "Instagram Reels & TikTok Short-form Video Management",
      "Community Growth & Engagement Automation",
      "Paid Social Campaign Scaling & Retargeting"
    ]
  },
  seo: {
    title: "Search Engine Optimization (SEO)",
    category: "Organic Search Dominance",
    description: "Vertex helps businesses rank on Page 1 of Google for high-intent keywords. Our SEO services include technical audits, keyword research, on-page optimization, content cluster strategy, and high-authority link building.",
    features: [
      "Technical Core Web Vitals Audit & Fixes",
      "High-Intent Buyer Keyword Research",
      "Semantic AI Content Cluster Strategy",
      "High-Authority Contextual Backlink Acquisition"
    ]
  },
  local_seo: {
    title: "Local SEO & Google Business Profile",
    category: "Hyper-Local Lead Generation",
    description: "Dominate your local market! We optimize your Google Business Profile (GMB), build local citations, manage customer reviews, and target hyper-local keywords so your business appears in Google's Local 3-Pack when nearby customers search.",
    features: [
      "Google Business Profile (GMB) Verification & Optimization",
      "Geo-Targeted Local Citation Building",
      "Review Management & Automated Review Generation",
      "Local 3-Pack Rank Tracking & Map Pin Dominance"
    ]
  },
  ppc: {
    title: "PPC & Performance Marketing",
    category: "Paid Search & Display",
    description: "Performance marketing built around maximum ROI for every dollar spent. We manage high-converting campaigns across Google Ads, Meta Ads, and YouTube combining precise audience targeting, compelling creatives, and real-time bid optimization.",
    features: [
      "Google Search & Shopping Ads Campaign Management",
      "Meta Ads (Facebook & Instagram) Scaling & Retargeting",
      "ROAS-Driven Automated Bid Strategies",
      "Continuous Dynamic Ad Creative Testing"
    ]
  },
  website: {
    title: "Website Design & Development",
    category: "High-Converting Web Architecture",
    description: "Vertex builds fast, mobile-friendly, and SEO-ready websites. From corporate websites and high-converting landing pages to eCommerce stores and custom web applications, we design with user experience and conversion optimization in mind.",
    features: [
      "Custom Mobile-First Glassmorphic & Modern UI/UX",
      "Lightning Fast Loading Speed & Core Web Vitals Compliance",
      "Built-In SEO Architecture & Analytics Setup",
      "High-Converting Landing Page Copy & CTAs"
    ]
  },
  video: {
    title: "Video Marketing & Production",
    category: "Visual Storytelling",
    description: "We produce high-impact videos that capture attention and drive real business results. From brand films, product showcase videos, and social media reels to YouTube ad creatives and corporate presentations.",
    features: [
      "Short-Form Reels, Shorts & TikTok Video Scripting & Editing",
      "High-Converting Direct Response Video Ads",
      "Corporate Brand Films & Product Demos",
      "YouTube Video SEO & Channel Monetization Setup"
    ]
  },
  animation: {
    title: "2D / 3D Animation & Motion Ads",
    category: "Next-Gen Visual Ads",
    description: "Capture user focus with stunning 2D and 3D motion graphics ads. We create animated product explainer videos, kinetic typography ads, 3D logo reveals, and visual effects that outperform static banner ads.",
    features: [
      "Custom 3D Product Renders & Motion Graphic Ads",
      "2D Animated Explainer Videos & Character Animation",
      "Kinetic Typography & Social Media Motion Hooks",
      "High-CTR Interactive Display Banners"
    ]
  },
  whatsapp_email: {
    title: "WhatsApp & Email Marketing",
    category: "Direct Customer Retention",
    description: "Build direct, high-ROI connections with your target audience through automated WhatsApp broadcast campaigns and personalized email drip sequences. Drive repeat purchases, customer retention, and instant lead follow-ups.",
    features: [
      "Automated WhatsApp Broadcasts & Chatbot Sequences",
      "High-Converting Email Lead Nurturing Drip Campaigns",
      "Customer Segmentation & Personalized Promotions",
      "Real-time Click & Conversion Attribution Analytics"
    ]
  },
  cro_ai: {
    title: "Conversion Rate Optimization (CRO) & AI Workflows",
    category: "Automation & CRO",
    description: "Getting traffic is only half the battle. Vertex optimizes your website experience to convert more visitors into paying leads through A/B testing, heatmap audits, and AI-powered automated follow-up workflows.",
    features: [
      "Heatmap & User Session Behavior Analysis",
      "A/B Split Testing for Landing Page Headlines & CTAs",
      "AI-Powered Chatbots & Automated Lead Follow-up Drip",
      "Funnel Friction Audit & Checkout Optimization"
    ]
  }
};

function initModals() {
  const modalOverlay = document.getElementById('modal-overlay');
  const modalBody = document.getElementById('modal-body');
  const closeModalBtn = document.getElementById('modal-close-btn');

  if (!modalOverlay || !modalBody) return;

  // Open Service Modal
  document.querySelectorAll('[data-service-key]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceKey = btn.getAttribute('data-service-key');
      const data = servicesData[serviceKey];

      if (!data) return;

      modalBody.innerHTML = `
        <div class="px-2 py-4 text-left">
          <span class="inline-block bg-primary/20 text-primary border border-primary/40 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider mb-3">
            ${data.category}
          </span>
          <h3 class="text-3xl font-display font-extrabold text-white mb-4">${data.title}</h3>
          <p class="text-on-surface-variant leading-relaxed mb-6 text-sm md:text-base">${data.description}</p>

          <h4 class="font-display font-bold text-white mb-3 text-base">Key Deliverables & Features</h4>
          <ul class="space-y-3 text-sm text-on-surface-variant mb-8">
            ${data.features.map(f => `<li class="flex items-center gap-3"><span class="material-symbols-outlined text-primary font-bold">check_circle</span> ${f}</li>`).join('')}
          </ul>

          <div class="flex flex-col sm:flex-row gap-3">
            <button onclick="closeModal(); document.getElementById('contact').scrollIntoView({behavior:'smooth'});" class="btn-red-filled py-3.5 text-center w-full">
              Get Free Consultation For This Service
            </button>
          </div>
        </div>
      `;

      modalOverlay.classList.add('active');
    });
  });

  window.closeModal = function() {
    modalOverlay.classList.remove('active');
  };

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.querySelectorAll('[data-open-booking]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const bookingSection = document.getElementById('contact');
      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* 5. Form Handling & Toast Notifications */
function initForms() {
  const forms = document.querySelectorAll('form');

  forms.forEach(form => {
    if (form.hasAttribute('onsubmit')) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const emailInput = form.querySelector('input[type="email"]');
      const email = emailInput ? emailInput.value : '';

      if (emailInput && (!email || !email.includes('@'))) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      showToast('🔥 Consultation Requested! Our team will reach out within 2 hours.', 'success');
      form.reset();
    });
  });
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  
  const icon = type === 'success' ? 'verified' : 'error';
  const iconColor = type === 'success' ? '#e60023' : '#ffb4ab';

  toast.innerHTML = `
    <span class="material-symbols-outlined" style="color: ${iconColor}">${icon}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

/* 6. Smooth Scrolling */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
}



