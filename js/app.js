/* ==========================================================================
   Dapur Praktis — app.js
   Public page logic: data seeding, product/blog render, filter, cart drawer,
   WhatsApp checkout, localStorage sync, microblog modal, toast, mobile nav.
   ========================================================================== */
(function () {
  'use strict';

  // ---------- Constants ----------
  const LS_KEYS = {
    products: 'dp_products',
    posts: 'dp_posts',
    cart: 'dp_cart',
    seeded: 'dp_seeded_v1'
  };
  const WHATSAPP_NUMBER = '6281234567890'; // demo number — international format, no +
  const CURRENCY = 'Rp';

  // ---------- Seed data (only when empty) ----------
  const SEED_PRODUCTS = [
    {
      id: 'p-dimsum-ayam',
      name: 'Dimsum Ayam',
      price: 28000,
      category: 'Siap Kukus',
      unit: '/ 10 pcs',
      description: 'Dimsum ayam rumahan dengan kulit lembut dan isi ayam juicy. Tinggal kukus 8 menit, siap dinikmati dengan saus sambal.',
      image: '',
      stock: 'Tersedia',
      badges: ['Terlaris']
    },
    {
      id: 'p-nugget-ayam',
      name: 'Nugget Ayam Homemade',
      price: 32000,
      category: 'Siap Goreng',
      unit: '/ 250 gram',
      description: 'Nugget ayam homemade dari daging ayam asli tanpa tepung berlebih. Renyah di luar, lembut di dalam. Cocok untuk bekal anak.',
      image: '',
      stock: 'Tersedia',
      badges: ['Terlaris']
    },
    {
      id: 'p-ayam-ungkep',
      name: 'Ayam Ungkep Bumbu Kuning',
      price: 45000,
      category: 'Siap Goreng',
      unit: '/ 4 potong',
      description: 'Ayam ungkep bumbu kuning, dimasak hingga bumbu meresap lalu dibekukan. Cukup goreng sebentar, langsung siap makan.',
      image: '',
      stock: 'Tersedia',
      badges: []
    },
    {
      id: 'p-tahu-bakso',
      name: 'Tahu Bakso',
      price: 25000,
      category: 'Siap Goreng',
      unit: '/ 15 pcs',
      description: 'Tahu bakso isi ayam udang, tekstur kenyal dan gurih. Favorit untuk goreng praktis sebagai lauk atau cemilan.',
      image: '',
      stock: 'Tersedia',
      badges: []
    },
    {
      id: 'p-sambal-frozen',
      name: 'Sambal Frozen Bawang',
      price: 22000,
      category: 'Sambal & Pelengkap',
      unit: '/ 200 gram',
      description: 'Sambal bawang dibuat segar lalu dibekukan. Tetap awet tanpa pengawet. Cukup cairkan atau tumis sebentar, pedasnya nagih.',
      image: '',
      stock: 'Stok Terbatas',
      badges: ['Stok Terbatas']
    },
    {
      id: 'p-risol-bakar',
      name: 'Risol Mayo Smoke Beef',
      price: 30000,
      category: 'Siap Goreng',
      unit: '/ 10 pcs',
      description: 'Risol isi smoked beef dan mayo creamy, kulit kriuk. Tinggal goreng 5 menit, jadi cemilan favorit keluarga.',
      image: '',
      stock: 'Tersedia',
      badges: ['New']
    }
  ];

  const SEED_POSTS = [
    {
      id: 'post-1',
      title: 'Cara Menggoreng Dimsum agar Kulit Tetap Lembut',
      date: '2026-11-28',
      category: 'Tips Masak',
      excerpt: 'Banyak yang mengeluhkan kulit dimsum menjadi keras atau sobek saat digoreng. Berikut tips sederhana agar dimsum tetap lembut dan matang sempurna.',
      content: 'Dimsum rumahan yang dibekukan sebenarnya cukup fleksibel: bisa dikukus atau digoreng. Namun banyak yang mengeluhkan kulit dimsum menjadi keras atau sobek saat digoreng.\n\nBerikut langkah yang sudah kami uji di dapur Dapur Praktis:\n\n1. Jangan langsung goreng dari freezer. Diamkan dimsum di suhu ru sekitar 5-10 menit agar kulit tidak terkejut suhu ekstrem.\n\n2. Gunakan minyak yang banyak dan panas sedang (sekitar 160 derajat Celcius). Minyak terlalu panas membuat kulit gosong sebelum isi matang.\n\n3. Untuk hasil kulit kriuk, lapiskan tipis tepung maizena sebelum menggoreng.\n\n4. Untuk hasil kulit lembut, kukus 8 menit dengan api kecil, lalu beri 1 menit tambahan setelah matang agar uap merata.\n\n5. Sajikan langsung selagi hangat bersama sambal atau kecap asin.\n\nDengan langkah ini, dimsum Dapur Praktis akan tetap lembut, isi juicy, dan kulit tidak robek.',
      image: ''
    },
    {
      id: 'post-2',
      title: 'Tips Menyimpan Frozen Food Hingga 3 Bulan Tanpa Freezer Burn',
      date: '2026-11-15',
      category: 'Penyimpanan',
      excerpt: 'Agar frozen food tetap segar dan tidak kehilangan rasa, cara penyimpanan sangat menentukan. Berikut panduan praktis dari dapur kami.',
      content: 'Frozen food rumahan yang baik tetap membutuhkan teknik penyimpanan yang benar agar rasa dan tekstur tetap terjaga hingga berbulan-bulan.\n\nPanduan penyimpanan dari Dapur Praktis:\n\n1. Selalu simpan di suhu freezer -18 derajat Celcius atau lebih rendah.\n\n2. Gunakan kemasan vacuum atau wadah kedap udara. Hindari menyimpan dalam kemasan yang sudah dibuka karena udara memicu freezer burn.\n\n3. Beri label tanggal produksi agar Anda tahu urutan konsumsi (first in, first out).\n\n4. Jangan beku-ulang (refreeze) produk yang sudah dicairkan. Cairkan hanya sesuai porsi yang akan dimasak.\n\n5. Untuk sambal frozen, pindahkan ke ice cube tray agar mudah ambil per porsi kecil.\n\n6. Cek suhu freezer secara berkala. Listrik mati lebih dari 4 jam sebaiknya produk segera dimasak.\n\nDengan langkah ini, produk Dapur Praktis aman dikonsumsi hingga 3 bulan dengan rasa seperti baru dibuat.',
      image: ''
    },
    {
      id: 'post-3',
      title: 'Menu Lauk Praktis Seminggu untuk Anak Kos',
      date: '2026-10-30',
      category: 'Cerita Dapur',
      excerpt: 'Hidup sendiri di kos tidak harus makan mie instan tiap hari. Berikut contoh menu lauk praktis dari frozen food rumahan satu minggu penuh.',
      content: 'Banyak anak kos yang beralih ke frozen food rumahan karena lebih sehat, lebih hemat, dan tetap punya rasa masakan rumah.\n\nContoh menu lauk satu minggu dengan stok Dapur Praktis:\n\nSenin - Nugget Ayam Homemade + nasi + sambal bawang.\n\nSelasa - Ayam Ungkep Bumbu Kuning digoreng + nasi + lalapan.\n\nRabu - Dimsum Ayam kukus sebagai sarapan, Tahu Bakso goreng sebagai lauk siang.\n\nKamis - Risol Mayo Smoke Beef sebagai cemilan sore, Nugget untuk malam.\n\nJumat - Ayam Ungkep + Sambal Frozen, hidangan praktis nan nikmat.\n\nSabtu - Dimsum kukus bareng teman kos.\n\nMinggu - Campur-campur sesuai sisa stok, bersihkan kulkas.\n\nDengan 1 set stok frozen food, Anda bisa berhemat hingga 40% dibanding beli lauk harian, dan tetap makan bergizi tiap hari.',
      image: ''
    }
  ];

  // ---------- Storage helpers ----------
  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn('Read failed for', key, e);
      return fallback;
    }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); }
    catch (e) { console.warn('Write failed for', key, e); }
  }

  function seedIfNeeded() {
    if (!localStorage.getItem(LS_KEYS.seeded)) {
      if (!localStorage.getItem(LS_KEYS.products)) write(LS_KEYS.products, SEED_PRODUCTS);
      if (!localStorage.getItem(LS_KEYS.posts)) write(LS_KEYS.posts, SEED_POSTS);
      write(LS_KEYS.seeded, '1');
    }
  }

  function getProducts() { return read(LS_KEYS.products, []); }
  function getPosts() { return read(LS_KEYS.posts, []); }
  function getCart() { return read(LS_KEYS.cart, []); }
  function saveCart(c) { write(LS_KEYS.cart, c); }

  // ---------- Utils ----------
  const $ = (s, ctx) => (ctx || document).querySelector(s);
  const $$ = (s, ctx) => Array.prototype.slice.call((ctx || document).querySelectorAll(s));

  function formatPrice(n) {
    return CURRENCY + ' ' + Number(n || 0).toLocaleString('id-ID');
  }
  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function formatDate(iso) {
    if (!iso) return '';
    const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }
  function placeholderImg(label) {
    // Inline SVG placeholder for products without image
    const initials = (label || 'DP').slice(0, 2).toUpperCase();
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
      '<rect width="100" height="100" fill="#EFECE1"/>' +
      '<circle cx="50" cy="50" r="34" fill="#D9D4C2"/>' +
      '<text x="50" y="58" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="26" fill="#8B865C">' + initials + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;base64,' + btoa(svg);
  }

  function toast(msg, type) {
    let container = $('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const t = document.createElement('div');
    t.className = 'toast ' + (type || '');
    const icon = type === 'success'
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
      : type === 'error'
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
    t.innerHTML = icon + '<span>' + escapeHtml(msg) + '</span>';
    container.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('show'); });
    setTimeout(function () {
      t.classList.remove('show');
      setTimeout(function () { t.remove(); }, 320);
    }, 2800);
  }

  // ---------- Rendering: products ----------
  let activeFilter = 'Semua';
  let searchQuery = '';

  function renderProducts() {
    const grid = $('#product-grid');
    if (!grid) return;
    const products = getProducts();

    // Loading skeletons briefly for perceived performance
    grid.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      const sk = document.createElement('div');
      sk.className = 'skeleton-card';
      sk.innerHTML = '<div class="skeleton-media"></div><div class="skeleton-line"></div><div class="skeleton-line short"></div><div class="skeleton-line"></div>';
      grid.appendChild(sk);
    }

    setTimeout(function () {
      const filtered = products.filter(function (p) {
        const matchCat = activeFilter === 'Semua' || p.category === activeFilter;
        const q = searchQuery.toLowerCase();
        const matchSearch = !q || (p.name + ' ' + p.description + ' ' + p.category).toLowerCase().indexOf(q) > -1;
        return matchCat && matchSearch;
      });

      if (filtered.length === 0) {
        grid.innerHTML =
          '<div class="empty-state">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>' +
          '<h3>Produk tidak ditemukan</h3>' +
          '<p>Coba kata kunci lain atau pilih kategori berbeda. Hubungi kami via WhatsApp untuk produk yang sedang kosong.</p>' +
          '</div>';
        return;
      }

      grid.innerHTML = filtered.map(function (p) {
        const isHabis = (p.stock || 'Tersedia') === 'Habis';
        const imgSrc = p.image ? escapeHtml(p.image) : placeholderImg(p.name);
        const badges = (p.badges || []).slice(0, 2).map(function (b) {
          const cls = b === 'Terlaris' ? 'badge-terlaris' : b === 'Stok Terbatas' ? 'badge-stok' : b === 'New' ? 'badge-new' : 'badge-new';
          return '<span class="badge ' + cls + '">' + escapeHtml(b) + '</span>';
        }).join('');
        const stockFlag = isHabis
          ? '<span class="product-stock-flag habis">Habis</span>'
          : '<span class="product-stock-flag">Tersedia</span>';
        const addDisabled = isHabis ? ' disabled' : '';
        const buyDisabled = isHabis ? ' disabled' : '';
        return '' +
          '<article class="product-card" data-reveal data-reveal-delay="' + (Math.min(filtered.indexOf(p), 6) * 60) + '">' +
            '<div class="product-media">' +
              (p.image
                ? '<img src="' + imgSrc + '" alt="' + escapeHtml(p.name) + '" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'grid\';"/>' +
                  '<div class="product-media-fallback" style="display:none;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg></div>'
                : '<img src="' + imgSrc + '" alt="' + escapeHtml(p.name) + '" loading="lazy"/>') +
              '<div class="product-badges">' + badges + '</div>' +
              stockFlag +
            '</div>' +
            '<div class="product-body">' +
              '<span class="product-cat">' + escapeHtml(p.category) + '</span>' +
              '<h3 class="product-title">' + escapeHtml(p.name) + '</h3>' +
              '<p class="product-desc">' + escapeHtml(p.description) + '</p>' +
              '<div class="product-price-row">' +
                '<span class="product-price">' + formatPrice(p.price) + '</span>' +
                '<span class="product-unit">' + escapeHtml(p.unit || '') + '</span>' +
              '</div>' +
              '<div class="product-actions">' +
                '<button class="btn btn-secondary btn-sm js-add-cart" data-id="' + escapeHtml(p.id) + '"' + addDisabled + ' aria-label="Tambah ' + escapeHtml(p.name) + ' ke keranjang">+ Keranjang</button>' +
                '<button class="btn btn-primary btn-sm js-buy-now" data-id="' + escapeHtml(p.id) + '"' + buyDisabled + ' aria-label="Beli ' + escapeHtml(p.name) + ' sekarang via WhatsApp">Beli Langsung</button>' +
              '</div>' +
            '</div>' +
          '</article>';
      }).join('');

      // Re-trigger reveal observer for new nodes
      if (window.RevealObserver && 'IntersectionObserver' in window) {
        $$('#product-grid [data-reveal]').forEach(function (el) { window.RevealObserver.observe(el); });
      } else {
        $$('#product-grid [data-reveal]').forEach(function (el) { el.classList.add('revealed'); });
      }

      // Wire buttons
      $$('#product-grid .js-add-cart').forEach(function (btn) {
        btn.addEventListener('click', function () { addToCart(btn.dataset.id); });
      });
      $$('#product-grid .js-buy-now').forEach(function (btn) {
        btn.addEventListener('click', function () { buyNow(btn.dataset.id); });
      });
    }, 280);
  }

  // ---------- Rendering: posts ----------
  function renderPosts() {
    const grid = $('#blog-grid');
    if (!grid) return;
    const posts = getPosts();
    if (posts.length === 0) {
      grid.innerHTML =
        '<div class="empty-state">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>' +
        '<h3>Belum ada artikel</h3>' +
        '<p>Kami sedang menyiapkan tips, resep, dan cerita dapur terbaru. Kunjungi kembali sebentar lagi.</p>' +
        '</div>';
      return;
    }
    grid.innerHTML = posts.slice(0, 3).map(function (post, i) {
      const imgSrc = post.image ? escapeHtml(post.image) : '';
      return '' +
        '<article class="blog-card" data-reveal data-reveal-delay="' + (i * 80) + '" tabindex="0" role="button" aria-label="Baca artikel ' + escapeHtml(post.title) + '" data-post-id="' + escapeHtml(post.id) + '">' +
          '<div class="blog-media">' +
            (imgSrc
              ? '<img src="' + imgSrc + '" alt="' + escapeHtml(post.title) + '" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'grid\';"/>' +
                '<div class="blog-media-fallback" style="display:none;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>'
              : '<div class="blog-media-fallback"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>') +
            '<span class="blog-cat">' + escapeHtml(post.category) + '</span>' +
          '</div>' +
          '<div class="blog-body">' +
            '<span class="blog-date">' + formatDate(post.date) + '</span>' +
            '<h3 class="blog-title">' + escapeHtml(post.title) + '</h3>' +
            '<p class="blog-excerpt">' + escapeHtml(post.excerpt) + '</p>' +
            '<span class="blog-readmore">Baca selengkapnya <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>' +
          '</div>' +
        '</article>';
    }).join('');

    $$('#blog-grid .blog-card').forEach(function (card) {
      card.addEventListener('click', function () { openPostModal(card.dataset.postId); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPostModal(card.dataset.postId); }
      });
    });

    if (window.RevealObserver && 'IntersectionObserver' in window) {
      $$('#blog-grid [data-reveal]').forEach(function (el) { window.RevealObserver.observe(el); });
    } else {
      $$('#blog-grid [data-reveal]').forEach(function (el) { el.classList.add('revealed'); });
    }
  }

  function openPostModal(id) {
    const posts = getPosts();
    const post = posts.filter(function (p) { return p.id === id; })[0];
    if (!post) return;
    const overlay = $('#article-modal');
    if (!overlay) return;
    const media = $('.modal-media', overlay);
    const title = $('.modal-title', overlay);
    const date = $('.modal-date', overlay);
    const cat = $('.modal-cat', overlay);
    const content = $('.modal-content', overlay);

    cat.textContent = post.category;
    title.textContent = post.title;
    date.textContent = formatDate(post.date);
    content.textContent = post.content;

    if (post.image) {
      media.innerHTML = '<img src="' + escapeHtml(post.image) + '" alt="' + escapeHtml(post.title) + '"/>';
    } else {
      media.innerHTML = '<div class="ph"><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>';
    }
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    $('.modal-close', overlay).focus();
  }

  function closeModal(overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // ---------- Cart ----------
  function addToCart(id) {
    const products = getProducts();
    const p = products.filter(function (x) { return x.id === id; })[0];
    if (!p) { toast('Produk tidak ditemukan', 'error'); return; }
    if ((p.stock || 'Tersedia') === 'Habis') { toast('Produk sedang habis', 'error'); return; }
    const cart = getCart();
    const existing = cart.filter(function (x) { return x.id === id; })[0];
    if (existing) existing.qty += 1;
    else cart.push({ id: id, name: p.name, price: p.price, unit: p.unit, image: p.image, qty: 1 });
    saveCart(cart);
    updateCartBadge(true);
    renderCart();
    toast(p.name + ' ditambah ke keranjang', 'success');
  }

  function changeQty(id, delta) {
    const cart = getCart();
    const item = cart.filter(function (x) { return x.id === id; })[0];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      const i = cart.indexOf(item);
      cart.splice(i, 1);
    }
    saveCart(cart);
    renderCart();
    updateCartBadge(false);
  }

  function removeItem(id) {
    let cart = getCart();
    cart = cart.filter(function (x) { return x.id !== id; });
    saveCart(cart);
    renderCart();
    updateCartBadge(false);
    toast('Item dihapus dari keranjang');
  }

  function clearCart() {
    saveCart([]);
    renderCart();
    updateCartBadge(false);
  }

  function cartCount() {
    return getCart().reduce(function (s, x) { return s + x.qty; }, 0);
  }
  function cartTotal() {
    return getCart().reduce(function (s, x) { return s + x.qty * x.price; }, 0);
  }

  function updateCartBadge(bump) {
    const badge = $('.cart-badge');
    if (!badge) return;
    const c = cartCount();
    if (c > 0) {
      badge.textContent = c > 99 ? '99+' : c;
      badge.classList.add('visible');
      if (bump) {
        badge.classList.remove('bump');
        void badge.offsetWidth;
        badge.classList.add('bump');
      }
    } else {
      badge.classList.remove('visible');
    }
  }

  function renderCart() {
    const body = $('#cart-body');
    const footer = $('#cart-footer');
    if (!body || !footer) return;
    const cart = getCart();
    const count = cartCount();
    const headerCount = $('.cart-header .count');
    if (headerCount) headerCount.textContent = count + ' item';

    if (cart.length === 0) {
      body.innerHTML =
        '<div class="cart-empty">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
        '<h3>Keranjang masih kosong</h3>' +
        '<p>Yuk pilih lauk beku favoritmu. Cukup goreng atau kukus, nikmati masakan rumah kapan saja.</p>' +
        '</div>';
      footer.style.display = 'none';
      return;
    }

    body.innerHTML = cart.map(function (item) {
      const imgSrc = item.image ? escapeHtml(item.image) : placeholderImg(item.name);
      return '' +
        '<div class="cart-item" data-id="' + escapeHtml(item.id) + '">' +
          '<div class="cart-item-media"><img src="' + imgSrc + '" alt="' + escapeHtml(item.name) + '"/></div>' +
          '<div class="cart-item-info">' +
            '<span class="cart-item-title">' + escapeHtml(item.name) + '</span>' +
            '<span class="cart-item-price">' + formatPrice(item.price) + ' ' + escapeHtml(item.unit || '') + '</span>' +
          '</div>' +
          '<div class="cart-item-controls">' +
            '<button class="qty-btn js-qty-dec" data-id="' + escapeHtml(item.id) + '" aria-label="Kurangi jumlah">−</button>' +
            '<span class="qty-val">' + item.qty + '</span>' +
            '<button class="qty-btn js-qty-inc" data-id="' + escapeHtml(item.id) + '" aria-label="Tambah jumlah">+</button>' +
            '<button class="cart-item-remove js-cart-remove" data-id="' + escapeHtml(item.id) + '" aria-label="Hapus ' + escapeHtml(item.name) + '">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>';
    }).join('');

    footer.style.display = 'flex';
    const total = cartTotal();
    $('.cart-summary .total', footer).textContent = formatPrice(total);

    $$('.js-qty-dec', body).forEach(function (b) { b.addEventListener('click', function () { changeQty(b.dataset.id, -1); }); });
    $$('.js-qty-inc', body).forEach(function (b) { b.addEventListener('click', function () { changeQty(b.dataset.id, 1); }); });
    $$('.js-cart-remove', body).forEach(function (b) { b.addEventListener('click', function () { removeItem(b.dataset.id); }); });
  }

  function openCart() {
    $('#cart-overlay').classList.add('open');
    $('#cart-drawer').classList.add('open');
    document.body.style.overflow = 'hidden';
    $('.cart-close').focus();
  }
  function closeCart() {
    $('#cart-overlay').classList.remove('open');
    $('#cart-drawer').classList.remove('open');
    document.body.style.overflow = '';
  }

  // ---------- WhatsApp checkout ----------
  function buildWhatsAppMessage(cart) {
    const lines = [];
    lines.push('Halo Dapur Praktis, saya ingin memesan:');
    lines.push('');
    cart.forEach(function (item, i) {
      lines.push((i + 1) + '. ' + item.name + ' — ' + item.qty + ' x ' + formatPrice(item.price) + ' (' + (item.unit || '') + ') = ' + formatPrice(item.qty * item.price));
    });
    lines.push('');
    lines.push('Total: ' + formatPrice(cartTotal()));
    lines.push('');
    lines.push('Mohon konfirmasi ketersediaan stok dan ongkos kirim. Terima kasih.');
    return lines.join('\n');
  }

  function checkoutWhatsApp() {
    const cart = getCart();
    if (cart.length === 0) { toast('Keranjang masih kosong', 'error'); return; }
    const msg = buildWhatsAppMessage(cart);
    const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank', 'noopener');
    toast('Mengarahkan ke WhatsApp...', 'success');
  }

  function buyNow(id) {
    const products = getProducts();
    const p = products.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    if ((p.stock || 'Tersedia') === 'Habis') { toast('Produk sedang habis', 'error'); return; }
    const oneOffCart = [{ id: p.id, name: p.name, price: p.price, unit: p.unit, image: p.image, qty: 1 }];
    const msg = buildWhatsAppMessage(oneOffCart);
    const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank', 'noopener');
    toast('Mengarahkan ke WhatsApp...', 'success');
  }

  function directWhatsApp() {
    const msg = 'Halo Dapur Praktis, saya ingin bertanya tentang produk frozen food rumahan Anda.';
    const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank', 'noopener');
  }

  // ---------- Filters ----------
  function initFilters() {
    $$('.filter-chips .chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        $$('.filter-chips .chip').forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        activeFilter = chip.dataset.filter;
        renderProducts();
      });
    });
    const search = $('#product-search');
    if (search) {
      let timer;
      search.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          searchQuery = search.value.trim();
          renderProducts();
        }, 200);
      });
    }
  }

  // ---------- Mobile nav ----------
  function initMobileNav() {
    const toggle = $('.menu-toggle');
    const nav = $('.main-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', function () {
      const open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('.nav-link, .main-nav .btn', nav).forEach(function (l) {
      l.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Header scroll spy ----------
  function initScrollSpy() {
    const links = $$('.main-nav .nav-link[data-target]');
    if (!links.length) return;
    const sections = links.map(function (l) { return $('#' + l.dataset.target); }).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          const id = e.target.id;
          links.forEach(function (l) {
            l.classList.toggle('active', l.dataset.target === id);
          });
        }
      });
    }, { threshold: 0.3, rootMargin: '-20% 0px -50% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  }

  // ---------- Boot ----------
  function boot() {
    seedIfNeeded();
    renderProducts();
    renderPosts();
    renderCart();
    updateCartBadge(false);
    initFilters();
    initMobileNav();
    initScrollSpy();

    // Cart open/close
    const cartBtn = $('.cart-btn');
    if (cartBtn) cartBtn.addEventListener('click', openCart);
    const cartClose = $('.cart-close');
    if (cartClose) cartClose.addEventListener('click', closeCart);
    const cartOverlay = $('#cart-overlay');
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    // Checkout / clear
    const checkout = $('#cart-checkout');
    if (checkout) checkout.addEventListener('click', checkoutWhatsApp);
    const clear = $('#cart-clear');
    if (clear) clear.addEventListener('click', function () {
      if (cartCount() === 0) return;
      if (confirm('Kosongkan keranjang?')) clearCart();
    });

    // Direct WhatsApp CTAs
    $$('.js-wa-direct').forEach(function (b) { b.addEventListener('click', directWhatsApp); });

    // Article modal close
    const articleModal = $('#article-modal');
    if (articleModal) {
      $('.modal-close', articleModal).addEventListener('click', function () { closeModal(articleModal); });
      articleModal.addEventListener('click', function (e) { if (e.target === articleModal) closeModal(articleModal); });
    }

    // Escape closes any open overlay/modal
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (articleModal && articleModal.classList.contains('open')) closeModal(articleModal);
        if ($('#cart-drawer') && $('#cart-drawer').classList.contains('open')) closeCart();
      }
    });

    // Sync across tabs
    window.addEventListener('storage', function (e) {
      if (e.key === LS_KEYS.products) renderProducts();
      if (e.key === LS_KEYS.posts) renderPosts();
    });

    // Smooth scroll for in-page anchors with offset
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        const href = a.getAttribute('href');
        if (href === '#' || href.length < 2) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const headerH = $('.site-header') ? $('.site-header').offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });

    // Update cart badge on qty changes from other components
    window.addEventListener('dp:cart-updated', function () { updateCartBadge(false); renderCart(); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // Expose minimal API for cross-page convenience
  window.DapurPraktis = {
    getProducts: getProducts,
    getPosts: getPosts,
    getCart: getCart,
    toast: toast,
    formatPrice: formatPrice,
    WHATSAPP_NUMBER: WHATSAPP_NUMBER
  };
})();
