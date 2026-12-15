/* ==========================================================================
   Dapur Praktis — admin.js
   Demo admin dashboard: localStorage auth, product CRUD, blog CRUD,
   image preview (URL or Base64), modal forms, confirm dialogs, toasts.
   WARNING: Demo only. NOT for production. No real authentication.
   ========================================================================== */
(function () {
  'use strict';

  // ---------- Constants ----------
  const LS_KEYS = {
    products: 'dp_products',
    posts: 'dp_posts',
    auth: 'dp_admin_auth'
  };
  const DEMO_USER = 'admin';
  const DEMO_PASS = 'admin123';
  const CURRENCY = 'Rp';
  const CATEGORIES = ['Siap Goreng', 'Siap Kukus', 'Sambal & Pelengkap'];
  const STOCK_OPTIONS = ['Tersedia', 'Stok Terbatas', 'Habis'];
  const BADGE_OPTIONS = ['Terlaris', 'Stok Terbatas', 'New'];
  const POST_CATEGORIES = ['Tips Masak', 'Penyimpanan', 'Resep', 'Cerita Dapur'];

  // Seed (mirrors app.js) so admin can manage even on first open
  const SEED_PRODUCTS = [
    { id: 'p-dimsum-ayam', name: 'Dimsum Ayam', price: 28000, category: 'Siap Kukus', unit: '/ 10 pcs', description: 'Dimsum ayam rumahan dengan kulit lembut dan isi ayam juicy. Tinggal kukus 8 menit, siap dinikmati dengan saus sambal.', image: '', stock: 'Tersedia', badges: ['Terlaris'] },
    { id: 'p-nugget-ayam', name: 'Nugget Ayam Homemade', price: 32000, category: 'Siap Goreng', unit: '/ 250 gram', description: 'Nugget ayam homemade dari daging ayam asli tanpa tepung berlebih. Renyah di luar, lembut di dalam. Cocok untuk bekal anak.', image: '', stock: 'Tersedia', badges: ['Terlaris'] },
    { id: 'p-ayam-ungkep', name: 'Ayam Ungkep Bumbu Kuning', price: 45000, category: 'Siap Goreng', unit: '/ 4 potong', description: 'Ayam ungkep bumbu kuning, dimasak hingga bumbu meresap lalu dibekukan. Cukup goreng sebentar, langsung siap makan.', image: '', stock: 'Tersedia', badges: [] },
    { id: 'p-tahu-bakso', name: 'Tahu Bakso', price: 25000, category: 'Siap Goreng', unit: '/ 15 pcs', description: 'Tahu bakso isi ayam udang, tekstur kenyal dan gurih. Favorit untuk goreng praktis sebagai lauk atau cemilan.', image: '', stock: 'Tersedia', badges: [] },
    { id: 'p-sambal-frozen', name: 'Sambal Frozen Bawang', price: 22000, category: 'Sambal & Pelengkap', unit: '/ 200 gram', description: 'Sambal bawang dibuat segar lalu dibekukan. Tetap awet tanpa pengawet. Cukup cairkan atau tumis sebentar, pedasnya nagih.', image: '', stock: 'Stok Terbatas', badges: ['Stok Terbatas'] }
  ];
  const SEED_POSTS = [
    { id: 'post-1', title: 'Cara Menggoreng Dimsum agar Kulit Tetap Lembut', date: '2026-11-28', category: 'Tips Masak', excerpt: 'Banyak yang mengeluhkan kulit dimsum menjadi keras atau sobek saat digoreng. Berikut tips sederhana agar dimsum tetap lembut dan matang sempurna.', content: 'Dimsum rumahan yang dibekukan sebenarnya cukup fleksibel: bisa dikukus atau digoreng. Namun banyak yang mengeluhkan kulit dimsum menjadi keras atau sobek saat digoreng.\n\nBerikut langkah yang sudah kami uji di dapur Dapur Praktis:\n\n1. Jangan langsung goreng dari freezer. Diamkan dimsum di suhu ru sekitar 5-10 menit agar kulit tidak terkejut suhu ekstrem.\n\n2. Gunakan minyak yang banyak dan panas sedang (sekitar 160 derajat Celcius). Minyak terlalu panas membuat kulit gosong sebelum isi matang.\n\n3. Untuk hasil kulit kriuk, lapiskan tipis tepung maizena sebelum menggoreng.\n\n4. Untuk hasil kulit lembut, kukus 8 menit dengan api kecil, lalu beri 1 menit tambahan setelah matang agar uap merata.\n\n5. Sajikan langsung selagi hangat bersama sambal atau kecap asin.\n\nDengan langkah ini, dimsum Dapur Praktis akan tetap lembut, isi juicy, dan kulit tidak robek.', image: '' },
    { id: 'post-2', title: 'Tips Menyimpan Frozen Food Hingga 3 Bulan Tanpa Freezer Burn', date: '2026-11-15', category: 'Penyimpanan', excerpt: 'Agar frozen food tetap segar dan tidak kehilangan rasa, cara penyimpanan sangat menentukan. Berikut panduan praktis dari dapur kami.', content: 'Frozen food rumahan yang baik tetap membutuhkan teknik penyimpanan yang benar agar rasa dan tekstur tetap terjaga hingga berbulan-bulan.\n\nPanduan penyimpanan dari Dapur Praktis:\n\n1. Selalu simpan di suhu freezer -18 derajat Celcius atau lebih rendah.\n\n2. Gunakan kemasan vacuum atau wadah kedap udara. Hindari menyimpan dalam kemasan yang sudah dibuka karena udara memicu freezer burn.\n\n3. Beri label tanggal produksi agar Anda tahu urutan konsumsi (first in, first out).\n\n4. Jangan beku-ulang (refreeze) produk yang sudah dicairkan. Cairkan hanya sesuai porsi yang akan dimasak.\n\n5. Untuk sambal frozen, pindahkan ke ice cube tray agar mudah ambil per porsi kecil.\n\n6. Cek suhu freezer secara berkala. Listrik mati lebih dari 4 jam sebaiknya produk segera dimasak.\n\nDengan langkah ini, produk Dapur Praktis aman dikonsumsi hingga 3 bulan dengan rasa seperti baru dibuat.', image: '' },
    { id: 'post-3', title: 'Menu Lauk Praktis Seminggu untuk Anak Kos', date: '2026-10-30', category: 'Cerita Dapur', excerpt: 'Hidup sendiri di kos tidak harus makan mie instan tiap hari. Berikut contoh menu lauk praktis dari frozen food rumahan satu minggu penuh.', content: 'Banyak anak kos yang beralih ke frozen food rumahan karena lebih sehat, lebih hemat, dan tetap punya rasa masakan rumah.\n\nContoh menu lauk satu minggu dengan stok Dapur Praktis:\n\nSenin - Nugget Ayam Homemade + nasi + sambal bawang.\n\nSelasa - Ayam Ungkep Bumbu Kuning digoreng + nasi + lalapan.\n\nRabu - Dimsum Ayam kukus sebagai sarapan, Tahu Bakso goreng sebagai lauk siang.\n\nKamis - Risol Mayo Smoke Beef sebagai cemilan sore, Nugget untuk malam.\n\nJumat - Ayam Ungkep + Sambal Frozen, hidangan praktis nan nikmat.\n\nSabtu - Dimsum kukus bareng teman kos.\n\nMinggu - Campur-campur sesuai sisa stok, bersihkan kulkas.\n\nDengan 1 set stok frozen food, Anda bisa berhemat hingga 40% dibanding beli lauk harian, dan tetap makan bergizi tiap hari.', image: '' }
  ];

  // ---------- Storage ----------
  function read(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch (e) { return fallback; }
  }
  function write(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  function seedIfNeeded() {
    if (!localStorage.getItem('dp_seeded_admin_v1')) {
      if (!localStorage.getItem(LS_KEYS.products)) write(LS_KEYS.products, SEED_PRODUCTS);
      if (!localStorage.getItem(LS_KEYS.posts)) write(LS_KEYS.posts, SEED_POSTS);
      write('dp_seeded_admin_v1', '1');
      // Also flag the public-side seed key so both stay consistent
      write('dp_seeded_v1', '1');
    }
  }

  function getProducts() { return read(LS_KEYS.products, []); }
  function setProducts(arr) { write(LS_KEYS.products, arr); }
  function getPosts() { return read(LS_KEYS.posts, []); }
  function setPosts(arr) { write(LS_KEYS.posts, arr); }

  // ---------- Utils ----------
  const $ = (s, ctx) => (ctx || document).querySelector(s);
  const $$ = (s, ctx) => Array.prototype.slice.call((ctx || document).querySelectorAll(s));
  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  function formatPrice(n) { return CURRENCY + ' ' + Number(n || 0).toLocaleString('id-ID'); }
  function formatDate(iso) {
    if (!iso) return '';
    const m = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    const d = new Date(iso); if (isNaN(d)) return iso;
    return d.getDate() + ' ' + m[d.getMonth()] + ' ' + d.getFullYear();
  }
  function uid(prefix) { return (prefix || 'id') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function placeholderImg(label) {
    const initials = (label || 'DP').slice(0, 2).toUpperCase();
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#EFECE1"/><circle cx="50" cy="50" r="34" fill="#D9D4C2"/><text x="50" y="58" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="26" fill="#8B865C">' + initials + '</text></svg>';
    return 'data:image/svg+xml;base64,' + btoa(svg);
  }

  function toast(msg, type) {
    let container = $('.toast-container');
    if (!container) { container = document.createElement('div'); container.className = 'toast-container'; document.body.appendChild(container); }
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
    setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 320); }, 2600);
  }

  // ---------- Auth ----------
  function isAuthed() {
    const a = read(LS_KEYS.auth, null);
    if (!a || !a.exp) return false;
    return Date.now() < a.exp;
  }
  function login(user, pass) {
    if (user === DEMO_USER && pass === DEMO_PASS) {
      write(LS_KEYS.auth, { user: user, exp: Date.now() + 1000 * 60 * 60 * 8 });
      return true;
    }
    return false;
  }
  function logout() {
    localStorage.removeItem(LS_KEYS.auth);
    showLogin();
  }

  function showLogin() {
    $('#login-view').style.display = 'block';
    $('#dashboard-view').style.display = 'none';
    const u = $('#login-user'); if (u) u.focus();
  }
  function showDashboard() {
    $('#login-view').style.display = 'none';
    $('#dashboard-view').style.display = 'block';
    renderAll();
  }

  function handleLoginSubmit(e) {
    e.preventDefault();
    const user = $('#login-user').value.trim();
    const pass = $('#login-pass').value;
    const err = $('#login-error');
    if (login(user, pass)) {
      err.classList.remove('show');
      $('#login-form').reset();
      showDashboard();
      toast('Selamat datang, Admin!', 'success');
    } else {
      err.textContent = 'Username atau password salah. Coba admin / admin123.';
      err.classList.add('show');
    }
  }

  // ---------- Navigation / panels ----------
  let currentPanel = 'overview';
  function switchPanel(name) {
    currentPanel = name;
    $$('.admin-nav-link').forEach(function (l) { l.classList.toggle('active', l.dataset.panel === name); });
    $$('.admin-panel').forEach(function (p) { p.classList.toggle('active', p.id === 'panel-' + name); });
    const title = $('#panel-title');
    const sub = $('#panel-sub');
    const map = {
      overview: ['Overview', 'Ringkasan toko dan aktivitas terbaru'],
      products: ['Kelola Produk', 'Tambah, ubah, dan hapus produk frozen food'],
      blog: ['Kelola Artikel / Blog', 'Tulis dan kelola tips, resep, serta cerita dapur']
    };
    if (title && map[name]) { title.textContent = map[name][0]; sub.textContent = map[name][1]; }
    closeAdminSidebar();
  }

  // ---------- Overview ----------
  function renderOverview() {
    const products = getProducts();
    const posts = getPosts();
    const cats = {};
    products.forEach(function (p) { cats[p.category] = (cats[p.category] || 0) + 1; });
    $('#metric-products').textContent = products.length;
    $('#metric-posts').textContent = posts.length;
    $('#metric-categories').textContent = Object.keys(cats).length;
    const available = products.filter(function (p) { return (p.stock || 'Tersedia') !== 'Habis'; }).length;
    $('#metric-available').textContent = available + '/' + products.length;
    const opStatus = $('#op-status');
    if (opStatus) {
      const allHabis = products.length > 0 && available === 0;
      opStatus.textContent = allHabis ? 'Tutup Sementara' : 'Buka';
      opStatus.className = 'status-pill ' + (allHabis ? 'out' : 'available');
    }

    // Recent products list
    const recentWrap = $('#recent-products');
    if (recentWrap) {
      const recent = products.slice(-5).reverse();
      if (recent.length === 0) {
        recentWrap.innerHTML = '<p class="form-hint">Belum ada produk. Tambahkan dari menu Kelola Produk.</p>';
      } else {
        recentWrap.innerHTML = recent.map(function (p) {
          const img = p.image ? escapeHtml(p.image) : placeholderImg(p.name);
          return '<div class="cart-item">' +
            '<div class="cart-item-media"><img src="' + img + '" alt=""/></div>' +
            '<div class="cart-item-info"><span class="cart-item-title">' + escapeHtml(p.name) + '</span>' +
            '<span class="cart-item-price">' + formatPrice(p.price) + '</span></div>' +
            '<span class="status-pill ' + ((p.stock||'Tersedia')==='Habis'?'out':'available') + '">' + escapeHtml(p.stock || 'Tersedia') + '</span>' +
            '</div>';
        }).join('');
      }
    }
  }

  // ---------- Products ----------
  let productSearch = '';

  function renderProductsTable() {
    const tbody = $('#product-tbody');
    const emptyState = $('#product-empty');
    if (!tbody) return;
    const products = getProducts();
    const q = productSearch.toLowerCase();
    const filtered = products.filter(function (p) {
      return !q || (p.name + ' ' + p.category + ' ' + (p.description||'')).toLowerCase().indexOf(q) > -1;
    });
    if (filtered.length === 0) {
      tbody.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }
    if (emptyState) emptyState.style.display = 'none';
    tbody.innerHTML = filtered.map(function (p) {
      const img = p.image ? escapeHtml(p.image) : placeholderImg(p.name);
      const isHabis = (p.stock || 'Tersedia') === 'Habis';
      return '<tr data-id="' + escapeHtml(p.id) + '">' +
        '<td><div class="product-cell">' +
          '<div class="product-thumb"><img src="' + img + '" alt=""/></div>' +
          '<div class="product-cell-info"><span class="product-cell-name">' + escapeHtml(p.name) + '</span>' +
          '<span class="product-cell-cat">' + escapeHtml(p.category) + '</span></div>' +
        '</div></td>' +
        '<td>' + formatPrice(p.price) + '</td>' +
        '<td>' + escapeHtml(p.unit || '-') + '</td>' +
        '<td><span class="status-pill ' + (isHabis?'out':'available') + '">' + escapeHtml(p.stock || 'Tersedia') + '</span></td>' +
        '<td>' + ((p.badges||[]).map(function(b){return '<span class="badge-chip">' + escapeHtml(b) + '</span>';}).join(' ') || '-') + '</td>' +
        '<td><div class="table-action">' +
          '<button class="btn btn-secondary btn-sm js-edit-product" data-id="' + escapeHtml(p.id) + '">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg> Edit</button>' +
          '<button class="btn btn-danger btn-sm js-del-product" data-id="' + escapeHtml(p.id) + '">' +
            '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6"/></svg> Hapus</button>' +
        '</div></td>' +
      '</tr>';
    }).join('');

    $$('.js-edit-product', tbody).forEach(function (b) { b.addEventListener('click', function () { openProductModal(b.dataset.id); }); });
    $$('.js-del-product', tbody).forEach(function (b) { b.addEventListener('click', function () { confirmDeleteProduct(b.dataset.id); }); });
  }

  // ---------- Product modal ----------
  let editingProductId = null;
  let currentBadges = [];

  function openProductModal(id) {
    editingProductId = id || null;
    currentBadges = [];
    const modal = $('#product-modal');
    const title = $('#product-modal-title');
    const form = $('#product-form');
    form.reset();
    $('#product-image-preview').innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';

    // Populate category + stock selects
    const catSel = $('#product-category');
    catSel.innerHTML = CATEGORIES.map(function (c) { return '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</option>'; }).join('');
    const stockSel = $('#product-stock');
    stockSel.innerHTML = STOCK_OPTIONS.map(function (s) { return '<option value="' + escapeHtml(s) + '">' + escapeHtml(s) + '</option>'; }).join('');
    // Badge select options
    const badgeSel = $('#product-badge-select');
    badgeSel.innerHTML = '<option value="">+ Tambah badge…</option>' +
      BADGE_OPTIONS.map(function (b) { return '<option value="' + escapeHtml(b) + '">' + escapeHtml(b) + '</option>'; }).join('');

    if (id) {
      const p = getProducts().filter(function (x) { return x.id === id; })[0];
      if (!p) { toast('Produk tidak ditemukan', 'error'); return; }
      title.textContent = 'Edit Produk';
      $('#product-name').value = p.name || '';
      $('#product-price').value = p.price || '';
      $('#product-unit').value = p.unit || '';
      $('#product-category').value = p.category || CATEGORIES[0];
      $('#product-stock').value = p.stock || 'Tersedia';
      $('#product-description').value = p.description || '';
      $('#product-image-url').value = p.image || '';
      currentBadges = (p.badges || []).slice();
      if (p.image) setProductImagePreview(p.image);
    } else {
      title.textContent = 'Tambah Produk';
      $('#product-category').value = CATEGORIES[0];
      $('#product-stock').value = 'Tersedia';
    }
    renderBadgeChips();
    openModal(modal);
    setTimeout(function () { $('#product-name').focus(); }, 100);
  }

  function renderBadgeChips() {
    const wrap = $('#product-badge-chips');
    wrap.innerHTML = currentBadges.map(function (b) {
      return '<span class="badge-chip">' + escapeHtml(b) +
        '<button type="button" class="remove js-remove-badge" data-badge="' + escapeHtml(b) + '" aria-label="Hapus badge ' + escapeHtml(b) + '">×</button></span>';
    }).join('');
    $$('.js-remove-badge', wrap).forEach(function (b) {
      b.addEventListener('click', function () {
        currentBadges = currentBadges.filter(function (x) { return x !== b.dataset.badge; });
        renderBadgeChips();
      });
    });
  }

  function setProductImagePreview(src) {
    const prev = $('#product-image-preview');
    prev.innerHTML = '<img src="' + escapeHtml(src) + '" alt="Preview"/>';
  }

  function handleProductImageFile(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      toast('Ukuran gambar maks 1.5MB (Base64)', 'error');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = function (ev) {
      $('#product-image-url').value = ev.target.result;
      setProductImagePreview(ev.target.result);
    };
    reader.readAsDataURL(file);
  }

  function handleProductImageUrl(e) {
    const v = e.target.value.trim();
    if (v) setProductImagePreview(v);
    else $('#product-image-preview').innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';
  }

  function handleProductSubmit(e) {
    e.preventDefault();
    const name = $('#product-name').value.trim();
    const priceRaw = $('#product-price').value;
    const price = parseInt(priceRaw, 10);
    const unit = $('#product-unit').value.trim();
    const category = $('#product-category').value;
    const stock = $('#product-stock').value;
    const description = $('#product-description').value.trim();
    const image = $('#product-image-url').value.trim();

    if (!name) { toast('Nama produk wajib diisi', 'error'); return; }
    if (isNaN(price) || price < 0) { toast('Harga tidak valid', 'error'); return; }
    if (!category) { toast('Kategori wajib dipilih', 'error'); return; }

    const products = getProducts();
    if (editingProductId) {
      const p = products.filter(function (x) { return x.id === editingProductId; })[0];
      if (p) {
        p.name = name; p.price = price; p.unit = unit; p.category = category;
        p.stock = stock; p.description = description; p.image = image;
        p.badges = currentBadges.slice();
      }
      toast('Produk diperbarui', 'success');
    } else {
      products.push({
        id: uid('p'), name: name, price: price, unit: unit, category: category,
        stock: stock, description: description, image: image, badges: currentBadges.slice()
      });
      toast('Produk ditambahkan', 'success');
    }
    setProducts(products);
    closeModal($('#product-modal'));
    renderProductsTable();
    renderOverview();
  }

  function confirmDeleteProduct(id) {
    const p = getProducts().filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    openConfirm('Hapus produk "' + p.name + '"?', 'Produk akan dihapus permanen dari daftar. Tindakan ini tidak bisa dibatalkan.', function () {
      setProducts(getProducts().filter(function (x) { return x.id !== id; }));
      renderProductsTable();
      renderOverview();
      toast('Produk dihapus', 'success');
    });
  }

  // ---------- Blog ----------
  let postSearch = '';

  function renderPostsGrid() {
    const grid = $('#admin-blog-grid');
    const emptyState = $('#blog-empty');
    if (!grid) return;
    const posts = getPosts();
    const q = postSearch.toLowerCase();
    const filtered = posts.filter(function (p) {
      return !q || (p.title + ' ' + p.category).toLowerCase().indexOf(q) > -1;
    });
    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }
    if (emptyState) emptyState.style.display = 'none';
    grid.innerHTML = filtered.map(function (p) {
      const img = p.image ? escapeHtml(p.image) : '';
      return '<article class="admin-blog-card">' +
        '<div class="blog-media">' +
          (img
            ? '<img src="' + img + '" alt="' + escapeHtml(p.title) + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'grid\';"/><div class="blog-media-fallback" style="display:none;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>'
            : '<div class="blog-media-fallback"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>') +
          '<span class="blog-cat">' + escapeHtml(p.category) + '</span>' +
        '</div>' +
        '<div class="blog-body">' +
          '<span class="blog-date">' + formatDate(p.date) + '</span>' +
          '<h3 class="blog-title">' + escapeHtml(p.title) + '</h3>' +
          '<p class="blog-excerpt">' + escapeHtml(p.excerpt) + '</p>' +
          '<div class="actions">' +
            '<button class="btn btn-secondary btn-sm js-edit-post" data-id="' + escapeHtml(p.id) + '">Edit</button>' +
            '<button class="btn btn-danger btn-sm js-del-post" data-id="' + escapeHtml(p.id) + '">Hapus</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');

    $$('.js-edit-post', grid).forEach(function (b) { b.addEventListener('click', function () { openPostModal(b.dataset.id); }); });
    $$('.js-del-post', grid).forEach(function (b) { b.addEventListener('click', function () { confirmDeletePost(b.dataset.id); }); });
  }

  let editingPostId = null;

  function openPostModal(id) {
    editingPostId = id || null;
    const modal = $('#post-modal');
    const title = $('#post-modal-title');
    const form = $('#post-form');
    form.reset();
    $('#post-image-preview').innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';

    const catSel = $('#post-category');
    catSel.innerHTML = POST_CATEGORIES.map(function (c) { return '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</option>'; }).join('');

    if (id) {
      const p = getPosts().filter(function (x) { return x.id === id; })[0];
      if (!p) { toast('Artikel tidak ditemukan', 'error'); return; }
      title.textContent = 'Edit Artikel';
      $('#post-title').value = p.title || '';
      $('#post-date').value = p.date || '';
      $('#post-category').value = p.category || POST_CATEGORIES[0];
      $('#post-excerpt').value = p.excerpt || '';
      $('#post-content').value = p.content || '';
      $('#post-image-url').value = p.image || '';
      if (p.image) setPostImagePreview(p.image);
    } else {
      title.textContent = 'Tambah Artikel';
      // Default today
      const d = new Date();
      const today = d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
      $('#post-date').value = today;
      $('#post-category').value = POST_CATEGORIES[0];
    }
    openModal(modal);
    setTimeout(function () { $('#post-title').focus(); }, 100);
  }

  function setPostImagePreview(src) {
    $('#post-image-preview').innerHTML = '<img src="' + escapeHtml(src) + '" alt="Preview"/>';
  }
  function handlePostImageFile(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) { toast('Ukuran gambar maks 1.5MB (Base64)', 'error'); e.target.value = ''; return; }
    const reader = new FileReader();
    reader.onload = function (ev) {
      $('#post-image-url').value = ev.target.result;
      setPostImagePreview(ev.target.result);
    };
    reader.readAsDataURL(file);
  }
  function handlePostImageUrl(e) {
    const v = e.target.value.trim();
    if (v) setPostImagePreview(v);
    else $('#post-image-preview').innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';
  }

  function handlePostSubmit(e) {
    e.preventDefault();
    const title = $('#post-title').value.trim();
    const date = $('#post-date').value;
    const category = $('#post-category').value;
    const excerpt = $('#post-excerpt').value.trim();
    const content = $('#post-content').value.trim();
    const image = $('#post-image-url').value.trim();

    if (!title) { toast('Judul artikel wajib diisi', 'error'); return; }
    if (!date) { toast('Tanggal wajib diisi', 'error'); return; }
    if (!excerpt) { toast('Ringkasan wajib diisi', 'error'); return; }
    if (!content) { toast('Konten artikel wajib diisi', 'error'); return; }

    const posts = getPosts();
    if (editingPostId) {
      const p = posts.filter(function (x) { return x.id === editingPostId; })[0];
      if (p) { p.title = title; p.date = date; p.category = category; p.excerpt = excerpt; p.content = content; p.image = image; }
      toast('Artikel diperbarui', 'success');
    } else {
      posts.push({ id: uid('post'), title: title, date: date, category: category, excerpt: excerpt, content: content, image: image });
      toast('Artikel ditambahkan', 'success');
    }
    setPosts(posts);
    closeModal($('#post-modal'));
    renderPostsGrid();
    renderOverview();
  }

  function confirmDeletePost(id) {
    const p = getPosts().filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    openConfirm('Hapus artikel "' + p.title + '"?', 'Artikel akan dihapus permanen. Tindakan ini tidak bisa dibatalkan.', function () {
      setPosts(getPosts().filter(function (x) { return x.id !== id; }));
      renderPostsGrid();
      renderOverview();
      toast('Artikel dihapus', 'success');
    });
  }

  // ---------- Modal helpers ----------
  function openModal(overlay) {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Focus trap lightweight
    overlay._lastFocus = document.activeElement;
  }
  function closeModal(overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    if (overlay._lastFocus) try { overlay._lastFocus.focus(); } catch (e) {}
  }

  // Confirm dialog
  let confirmCallback = null;
  function openConfirm(title, msg, onConfirm) {
    const modal = $('#confirm-modal');
    $('#confirm-title').textContent = title;
    $('#confirm-msg').textContent = msg;
    confirmCallback = onConfirm;
    openModal(modal);
    setTimeout(function () { $('#confirm-ok').focus(); }, 100);
  }

  // ---------- Mobile sidebar ----------
  function openAdminSidebar() {
    $('#admin-sidebar').classList.add('open');
    $('#admin-sidebar-overlay').classList.add('open');
  }
  function closeAdminSidebar() {
    $('#admin-sidebar').classList.remove('open');
    $('#admin-sidebar-overlay').classList.remove('open');
  }

  // ---------- Render all ----------
  function renderAll() {
    renderOverview();
    renderProductsTable();
    renderPostsGrid();
  }

  // ---------- Boot ----------
  function boot() {
    seedIfNeeded();

    // Login
    const loginForm = $('#login-form');
    if (loginForm) loginForm.addEventListener('submit', handleLoginSubmit);
    const fillDemo = $('#fill-demo');
    if (fillDemo) fillDemo.addEventListener('click', function () {
      $('#login-user').value = DEMO_USER;
      $('#login-pass').value = DEMO_PASS;
    });

    // Logout
    const logoutBtns = $$('.js-logout');
    logoutBtns.forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); logout(); }); });

    // Nav switching
    $$('.admin-nav-link').forEach(function (l) {
      l.addEventListener('click', function () {
        const panel = l.dataset.panel;
        if (panel) switchPanel(panel);
      });
    });

    // Mobile sidebar
    const sidebarToggle = $('#admin-sidebar-toggle');
    if (sidebarToggle) sidebarToggle.addEventListener('click', openAdminSidebar);
    const overlay = $('#admin-sidebar-overlay');
    if (overlay) overlay.addEventListener('click', closeAdminSidebar);

    // Products
    const addProductBtn = $('#add-product-btn');
    if (addProductBtn) addProductBtn.addEventListener('click', function () { openProductModal(null); });
    const productSearchEl = $('#product-search');
    if (productSearchEl) {
      let t;
      productSearchEl.addEventListener('input', function () {
        clearTimeout(t);
        t = setTimeout(function () { productSearch = productSearchEl.value.trim(); renderProductsTable(); }, 180);
      });
    }
    const productForm = $('#product-form');
    if (productForm) productForm.addEventListener('submit', handleProductSubmit);
    const productImageFile = $('#product-image-file');
    if (productImageFile) productImageFile.addEventListener('change', handleProductImageFile);
    const productImageUrl = $('#product-image-url');
    if (productImageUrl) productImageUrl.addEventListener('input', handleProductImageUrl);
    const badgeSelect = $('#product-badge-select');
    if (badgeSelect) badgeSelect.addEventListener('change', function () {
      const v = badgeSelect.value;
      if (v && currentBadges.indexOf(v) === -1) currentBadges.push(v);
      badgeSelect.value = '';
      renderBadgeChips();
    });

    // Posts
    const addPostBtn = $('#add-post-btn');
    if (addPostBtn) addPostBtn.addEventListener('click', function () { openPostModal(null); });
    const postSearchEl = $('#post-search');
    if (postSearchEl) {
      let t2;
      postSearchEl.addEventListener('input', function () {
        clearTimeout(t2);
        t2 = setTimeout(function () { postSearch = postSearchEl.value.trim(); renderPostsGrid(); }, 180);
      });
    }
    const postForm = $('#post-form');
    if (postForm) postForm.addEventListener('submit', handlePostSubmit);
    const postImageFile = $('#post-image-file');
    if (postImageFile) postImageFile.addEventListener('change', handlePostImageFile);
    const postImageUrl = $('#post-image-url');
    if (postImageUrl) postImageUrl.addEventListener('input', handlePostImageUrl);

    // Modal close buttons
    $$('.admin-modal-close, .js-modal-cancel').forEach(function (b) {
      b.addEventListener('click', function () {
        const overlay = b.closest('.admin-modal-overlay');
        if (overlay) closeModal(overlay);
      });
    });
    $$('.admin-modal-overlay').forEach(function (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeModal(overlay);
      });
    });

    // Confirm dialog
    const confirmOk = $('#confirm-ok');
    if (confirmOk) confirmOk.addEventListener('click', function () {
      if (typeof confirmCallback === 'function') confirmCallback();
      confirmCallback = null;
      closeModal($('#confirm-modal'));
    });
    const confirmCancel = $('#confirm-cancel');
    if (confirmCancel) confirmCancel.addEventListener('click', function () {
      confirmCallback = null;
      closeModal($('#confirm-modal'));
    });

    // Escape closes top-most modal
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        const open = $$('.admin-modal-overlay.open');
        if (open.length) closeModal(open[open.length - 1]);
      }
    });

    // View public site link(s) — bind to all matching elements
    $$('.js-view-site').forEach(function (b) {
      b.addEventListener('click', function () { window.location.href = 'index.html'; });
    });

    // Overview "Kelola Produk" shortcut
    const gotoProducts = $('#goto-products');
    if (gotoProducts) gotoProducts.addEventListener('click', function () { switchPanel('products'); });

    // Auto-login if session valid
    if (isAuthed()) showDashboard(); else showLogin();

    // Sync across tabs
    window.addEventListener('storage', function (e) {
      if (e.key === LS_KEYS.products || e.key === LS_KEYS.posts) renderAll();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
