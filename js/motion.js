/* ==========================================================================
   Dapur Praktis — motion.js
   Three.js interactive 3D hero background + scroll-linked effects.
   Graceful CSS/Canvas fallback if WebGL/Three.js unavailable or reduced motion.
   ========================================================================== */
(function () {
  'use strict';

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroCanvas = document.getElementById('hero-3d');
  const fallbackEl = document.querySelector('.hero-visual-fallback');

  // ---------- Scroll-linked subtle effects (always available, cheap) ----------
  function initScrollEffects() {
    if (reduced) return;
    const header = document.querySelector('.site-header');
    let ticking = false;
    const onScroll = function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          const y = window.scrollY || window.pageYOffset;
          if (header) header.classList.toggle('scrolled', y > 20);
          // Parallax on hero float cards
          const cards = document.querySelectorAll('.hero-float-card');
          cards.forEach(function (c, i) {
            const depth = (i % 2 === 0 ? -1 : 1) * (y * 0.04);
            c.style.transform = 'translateY(' + depth + 'px)';
          });
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- Reveal-on-scroll for bento/product/blog cards ----------
  function initRevealOnScroll() {
    if (reduced || !('IntersectionObserver' in window)) {
      document.querySelectorAll('[data-reveal]').forEach(function (el) {
        el.style.opacity = '1'; el.style.transform = 'none';
      });
      return;
    }
    const style = document.createElement('style');
    style.textContent =
      '[data-reveal]{opacity:0;transform:translateY(24px);transition:opacity .7s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1);}'
      + '[data-reveal].revealed{opacity:1;transform:none}';
    document.head.appendChild(style);

    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          const delay = e.target.dataset.revealDelay || 0;
          setTimeout(function () { e.target.classList.add('revealed'); }, delay);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
  }

  // ---------- 3D Hero Scene ----------
  function initHero3D() {
    if (!heroCanvas) return;
    if (reduced) { showFallback(); return; }
    if (typeof THREE === 'undefined') { showFallback(); return; }

    let renderer, scene, camera, group, particles, clock;
    let mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollDepth = 0;
    let rafId = null;
    let running = true;

    try {
      renderer = new THREE.WebGLRenderer({ canvas: heroCanvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      showFallback();
      return;
    }

    function setSize() {
      const w = heroCanvas.clientWidth;
      const h = heroCanvas.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      if (camera) {
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
      }
    }

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(50, heroCanvas.clientWidth / Math.max(heroCanvas.clientHeight, 1), 0.1, 100);
    camera.position.set(0, 0, 7);

    // Lighting — warm directional + soft ambient
    const amb = new THREE.AmbientLight(0xfff4e6, 0.85);
    scene.add(amb);
    const key = new THREE.DirectionalLight(0xffd9a8, 1.1);
    key.position.set(5, 6, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xd87355, 0.6);
    rim.position.set(-6, -2, -3);
    scene.add(rim);
    const fill = new THREE.PointLight(0xe59850, 0.7, 14);
    fill.position.set(-2, 3, 4);
    scene.add(fill);

    group = new THREE.Group();
    scene.add(group);

    // Palette mirrors the brand
    const palette = [0xD87355, 0xE59850, 0x8B865C, 0x2E6F40, 0xF4D9CF, 0x0F1B36];

    // Floating rounded geometric "freshness particles"
    const shapes = [];
    const SHAPE_COUNT = 16;
    for (let i = 0; i < SHAPE_COUNT; i++) {
      let geo, kind = i % 4;
      if (kind === 0) {
        geo = new THREE.SphereGeometry(0.5 + Math.random() * 0.4, 32, 32);
      } else if (kind === 1) {
        // Rounded cube approximation: scaled box with beveled look via material
        const s = 0.4 + Math.random() * 0.35;
        geo = new THREE.BoxGeometry(s, s, s, 4, 4, 4);
      } else if (kind === 2) {
        // Icosahedron for crystal/ice feel
        geo = new THREE.IcosahedronGeometry(0.45 + Math.random() * 0.3, 0);
      } else {
        // Torus — ring of "steam"
        geo = new THREE.TorusGeometry(0.4 + Math.random() * 0.2, 0.12, 12, 24);
      }
      const color = palette[Math.floor(Math.random() * palette.length)];
      const mat = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.35,
        metalness: 0.18,
        flatShading: kind === 2,
        transparent: true,
        opacity: 0.92
      });
      const mesh = new THREE.Mesh(geo, mat);
      // Distribute in a soft sphere volume
      const r = 3 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      mesh.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta) * 0.6,
        r * Math.cos(phi) * 0.5
      );
      mesh.userData = {
        rotSpeed: { x: (Math.random() - 0.5) * 0.5, y: (Math.random() - 0.5) * 0.5, z: (Math.random() - 0.5) * 0.3 },
        floatPhase: Math.random() * Math.PI * 2,
        floatAmp: 0.15 + Math.random() * 0.25,
        baseY: mesh.position.y,
        scale: 0.6 + Math.random() * 0.6
      };
      mesh.scale.setScalar(mesh.userData.scale);
      shapes.push(mesh);
      group.add(mesh);
    }

    // Soft "steam" particle field — small dots drifting upward
    const PARTICLE_COUNT = 120;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(PARTICLE_COUNT * 3);
    const pSpd = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 9;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 4;
      pSpd[i] = 0.005 + Math.random() * 0.012;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xfff4e6,
      size: 0.06,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    clock = new THREE.Clock();

    // Interaction
    heroCanvas.addEventListener('pointermove', function (e) {
      const rect = heroCanvas.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });
    heroCanvas.addEventListener('pointerleave', function () { mouse.tx = 0; mouse.ty = 0; });

    window.addEventListener('scroll', function () {
      scrollDepth = Math.min((window.scrollY || 0) / window.innerHeight, 1);
    }, { passive: true });

    // Pause when offscreen / tab hidden to save battery
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running && !rafId) animate();
    });

    function animate() {
      if (!running) { rafId = null; return; }
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const dt = clock.getDelta();

      // Smooth mouse follow
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      // Rotate whole group gently with mouse + scroll
      group.rotation.y = mouse.x * 0.6 + scrollDepth * 0.8;
      group.rotation.x = mouse.y * 0.35 + scrollDepth * 0.3;

      // Per-shape float + spin
      for (let i = 0; i < shapes.length; i++) {
        const m = shapes[i];
        const d = m.userData;
        m.position.y = d.baseY + Math.sin(t * 0.8 + d.floatPhase) * d.floatAmp;
        m.rotation.x += d.rotSpeed.x * dt;
        m.rotation.y += d.rotSpeed.y * dt;
        m.rotation.z += d.rotSpeed.z * dt;
      }

      // Steam drift
      const arr = particles.geometry.attributes.position.array;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        arr[i * 3 + 1] += pSpd[i];
        if (arr[i * 3 + 1] > 3.2) {
          arr[i * 3 + 1] = -3.2;
          arr[i * 3] = (Math.random() - 0.5) * 9;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;
      particles.rotation.y = mouse.x * 0.2;

      camera.position.x += (mouse.x * 0.4 - camera.position.x) * 0.04;
      camera.position.y += (-mouse.y * 0.3 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }

    setSize();
    animate();
    window.addEventListener('resize', setSize);

    // Safety: if renderer never produced a context properly, fall back
    if (!renderer.context) showFallback();
  }

  function showFallback() {
    if (!heroCanvas) return;
    heroCanvas.style.display = 'none';
    if (fallbackEl) {
      fallbackEl.classList.add('show');
      // Animated CSS orbs already defined in style.css
    }
  }

  // ---------- Boot ----------
  function boot() {
    initScrollEffects();
    initRevealOnScroll();
    // Wait a tick for layout, then try 3D
    setTimeout(initHero3D, 60);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
