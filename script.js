/* ==========================================================
   Daun & Seduh — script.js (Vanilla JavaScript ES6)
   ========================================================== */
(() => {
  'use strict';

  /* ---------- Utilitas ---------- */

  /** Sanitasi input pengguna sebelum dirender via innerHTML (anti-XSS). */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/`/g, '&#96;');
  }

  const rupiahFmt = new Intl.NumberFormat('id-ID');
  const formatRupiah = (n) => 'Rp' + rupiahFmt.format(n);

  const FALLBACK_SVG =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">' +
      '<rect width="800" height="600" fill="#E6ECE3"/>' +
      '<g fill="none" stroke="#6B8E5E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".55" transform="translate(372 210) scale(2.2)">' +
      '<path d="M20 4C10 4 4 9 4 15a5 5 0 0 0 5 5c6 0 11-6 11-16z"/><path d="M4 20c2-5 5-8 9-10"/></g>' +
      '<text x="400" y="360" text-anchor="middle" font-family="Georgia, serif" font-size="40" font-weight="600" fill="#2F4834">Daun &amp; Seduh</text>' +
      '</svg>'
    );

  /** Handler onerror global untuk semua <img>. */
  window.imgFallback = function (img) {
    if (!img || img.dataset.fallback === '1') return;
    img.dataset.fallback = '1';
    img.removeAttribute('srcset');
    img.src = FALLBACK_SVG;
  };

  const pex = (id, w, h) =>
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Data produk (10 item) ---------- */
  const PRODUCTS = [
    {
      id: 1, nama: 'Ceremonial Usucha Matcha', kategori: 'Matcha Series', harga: 32000, favorit: true,
      deskripsi: 'Matcha murni tanpa pemanis berlebih dengan aroma rumput laut segar dan busa halus.',
      catatan: '', opsiSuhu: ['Panas', 'Dingin'], dukungGula: true,
      profilRasa: { manis: 1, umami: 5, segar: 2 },
      foto: pex(5976078, 700, 525), alt: 'Chasen bambu di dalam mangkuk keramik berisi matcha'
    },
    {
      id: 2, nama: 'Oat Matcha Latte', kategori: 'Matcha Series', harga: 34000, favorit: true,
      deskripsi: 'Perpaduan matcha pekat dan susu oat lembut yang creamy serta seimbang.',
      catatan: '', opsiSuhu: ['Dingin', 'Panas'], dukungGula: true,
      profilRasa: { manis: 3, umami: 4, segar: 2 },
      foto: pex(41788183, 700, 525), alt: 'Matcha latte dingin dengan susu di atas meja kayu kafe'
    },
    {
      id: 3, nama: 'Yuzu Matcha Tonic', kategori: 'Matcha Series', harga: 35000, favorit: false,
      deskripsi: 'Lapisan matcha segar di atas air tonik ringan dengan aroma jeruk yuzu.',
      catatan: '', opsiSuhu: ['Dingin'], dukungGula: true,
      profilRasa: { manis: 3, umami: 2, segar: 5 },
      foto: pex(8004558, 700, 525), alt: 'Segelas matcha dingin dengan chasen di sampingnya'
    },
    {
      id: 4, nama: 'Hojicha Latte Panggang', kategori: 'Artisan Tea', harga: 30000, favorit: true,
      deskripsi: 'Teh hijau panggang beraroma kacang karamel dengan karakter hangat menenangkan.',
      catatan: '', opsiSuhu: ['Panas', 'Dingin'], dukungGula: true,
      profilRasa: { manis: 3, umami: 4, segar: 1 },
      foto: pex(38705037, 700, 525), alt: 'Segelas latte hojicha berbusa di atas permukaan kayu'
    },
    {
      id: 5, nama: 'Oolong Melati Dingin', kategori: 'Artisan Tea', harga: 24000, favorit: false,
      deskripsi: 'Seduhan dingin daun oolong dan bunga melati yang ringan serta menyegarkan tenggorokan.',
      catatan: '', opsiSuhu: ['Dingin'], dukungGula: true,
      profilRasa: { manis: 1, umami: 2, segar: 5 },
      foto: pex(33526960, 700, 525), alt: 'Segelas teh oolong dingin dengan es batu dan dedaunan hijau'
    },
    {
      id: 6, nama: 'Genmaicha Beras Panggang', kategori: 'Artisan Tea', harga: 26000, favorit: false,
      deskripsi: 'Teh hijau klasik dipadu beras panggang harum yang nyaman dinikmati hangat.',
      catatan: '', opsiSuhu: ['Panas'], dukungGula: false,
      profilRasa: { manis: 2, umami: 3, segar: 2 },
      foto: pex(6569021, 700, 525), alt: 'Teko batu dan teh genmaicha di meja bergaya Jepang'
    },
    {
      id: 7, nama: 'Strawberry Daifuku Mochi', kategori: 'Mochi & Dessert', harga: 22000, favorit: true,
      deskripsi: 'Mochi lembut berisi pasta kacang merah halus dan stroberi segar.',
      catatan: 'Disajikan dingin', opsiSuhu: [], dukungGula: false,
      profilRasa: { manis: 4, umami: 1, segar: 3 },
      foto: pex(31051802, 700, 525), alt: 'Mochi dengan irisan stroberi segar di atas piring'
    },
    {
      id: 8, nama: 'Matcha Burnt Cheesecake', kategori: 'Mochi & Dessert', harga: 36000, favorit: false,
      deskripsi: 'Cheesecake panggang lembut dengan lapisan pahit-manis matcha yang lumer.',
      catatan: 'Potong siap saji', opsiSuhu: [], dukungGula: false,
      profilRasa: { manis: 3, umami: 4, segar: 1 },
      foto: pex(29300017, 700, 525), alt: 'Sepotong cheesecake matcha dengan garpu di atas piring putih'
    },
    {
      id: 9, nama: 'Paket Tenang (Usucha + Daifuku)', kategori: 'Bundle & Tin', harga: 50000, favorit: true,
      deskripsi: 'Pasangan favorit untuk waktu santai — hemat Rp4.000 dari harga satuan.',
      catatan: '', opsiSuhu: ['Panas', 'Dingin'], dukungGula: true,
      profilRasa: { manis: 3, umami: 4, segar: 3 },
      foto: pex(10676685, 700, 525), alt: 'Mochi stroberi di piring biru bersama secangkir teh'
    },
    {
      id: 10, nama: 'Ceremonial Matcha Tin 30g', kategori: 'Bundle & Tin', harga: 125000, favorit: false,
      deskripsi: 'Kaleng bubuk matcha siap seduh di rumah untuk sekitar 15 cangkir.',
      catatan: 'Bubuk seduh rumahan', opsiSuhu: [], dukungGula: false,
      profilRasa: { manis: 1, umami: 5, segar: 1 },
      foto: pex(29821014, 700, 525), alt: 'Kaleng berisi bubuk matcha hijau dengan sendok bambu'
    }
  ];

  const TASTE_LABELS = [['manis', 'Manis'], ['umami', 'Umami'], ['segar', 'Segar']];

  /* ---------- Katalog menu ---------- */
  const grid = $('#productGrid');
  const filtersEl = $('#filters');
  const countEl = $('#resultCount');
  let activeCategory = 'Semua';

  /** State varian per kartu: { [id]: { suhu, gula } } */
  const variantState = {};
  PRODUCTS.forEach((p) => {
    variantState[p.id] = {
      suhu: p.opsiSuhu.length ? p.opsiSuhu[0] : null,
      gula: p.dukungGula ? 'Normal' : null
    };
  });

  const leafIcon =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 4C10 4 4 9 4 15a5 5 0 0 0 5 5c6 0 11-6 11-16z"/><path d="M4 20c2-5 5-8 9-10"/></svg>';

  function renderTaste(profil) {
    return `<div class="taste" role="list">${TASTE_LABELS.map(([key, label]) => {
      const val = profil[key];
      const dots = [1, 2, 3, 4, 5].map((i) => `<span class="dot${i <= val ? ' on' : ''}"></span>`).join('');
      return `<div class="taste-item" role="listitem" aria-label="${label}: ${val} dari 5">
        <span class="taste-label">${label}</span><span class="dots" aria-hidden="true">${dots}</span></div>`;
    }).join('')}</div>`;
  }

  function renderChips(group, options, selected, label) {
    const single = options.length === 1;
    const chips = options.map((opt) => {
      const active = opt === selected;
      if (single) return `<span class="chip is-active">${escapeHtml(opt)}</span>`;
      return `<button type="button" class="chip${active ? ' is-active' : ''}" data-group="${group}" data-value="${escapeHtml(opt)}" aria-pressed="${active}">${escapeHtml(opt)}</button>`;
    }).join('');
    return `<div class="chip-group" role="group" aria-label="${label}">${chips}</div>`;
  }

  function renderVariants(p) {
    const st = variantState[p.id];
    const hasSuhu = p.opsiSuhu.length > 0;
    const hasGula = p.dukungGula === true;
    if (!hasSuhu && !hasGula) {
      return `<div class="variants"><p class="serve-note">${leafIcon}<span>${escapeHtml(p.catatan || 'Siap dinikmati')}</span></p></div>`;
    }
    const parts = [];
    if (hasSuhu) parts.push(renderChips('suhu', p.opsiSuhu, st.suhu, 'Pilihan suhu'));
    if (hasGula) parts.push(renderChips('gula', ['Normal', 'Less Sugar'], st.gula, 'Tingkat gula'));
    return `<div class="variants">${parts.join('')}</div>`;
  }

  function renderCard(p, index) {
    return `<article class="product-card" data-id="${p.id}" style="animation-delay:${Math.min(index * 45, 360)}ms">
      <div class="product-media">
        <img src="${escapeHtml(p.foto)}" alt="${escapeHtml(p.alt)}" width="700" height="525" loading="lazy" onerror="window.imgFallback &amp;&amp; imgFallback(this)">
        ${p.favorit ? '<span class="badge-fav">Favorit</span>' : ''}
      </div>
      <div class="product-body">
        <div class="product-top">
          <h3 class="product-name">${escapeHtml(p.nama)}</h3>
          <span class="product-price">${formatRupiah(p.harga)}</span>
        </div>
        <p class="product-desc">${escapeHtml(p.deskripsi)}</p>
        ${renderTaste(p.profilRasa)}
        ${renderVariants(p)}
        <button type="button" class="btn btn-primary btn-pilih" data-action="pilih">Pilih Menu</button>
      </div>
    </article>`;
  }

  function renderProducts() {
    const list = activeCategory === 'Semua' ? PRODUCTS : PRODUCTS.filter((p) => p.kategori === activeCategory);
    grid.innerHTML = list.map(renderCard).join('');
    countEl.textContent = `Menampilkan ${list.length} menu${activeCategory === 'Semua' ? '' : ' • ' + activeCategory}`;
  }

  filtersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab');
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    $$('.tab', filtersEl).forEach((t) => {
      const on = t === btn;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-pressed', String(on));
    });
    renderProducts();
  });

  function variantText(p) {
    const st = variantState[p.id];
    const parts = [];
    if (p.opsiSuhu.length) parts.push(st.suhu);
    if (p.dukungGula) parts.push(st.gula);
    return parts.join(', ');
  }

  const namaInput = $('#nama');
  const pesanInput = $('#pesan');

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    if (!card) return;
    const p = PRODUCTS.find((x) => x.id === Number(card.dataset.id));
    if (!p) return;

    const chip = e.target.closest('button.chip');
    if (chip) {
      variantState[p.id][chip.dataset.group] = chip.dataset.value;
      $$(`button.chip[data-group="${chip.dataset.group}"]`, card).forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      return;
    }

    if (e.target.closest('[data-action="pilih"]')) {
      const varian = variantText(p);
      pesanInput.value =
        `Halo Daun & Seduh, saya ingin memesan ${p.nama} (${varian ? varian + ' — ' : ''}${formatRupiah(p.harga)}).`;
      setError(pesanInput, '');
      document.getElementById('kontak').scrollIntoView({ behavior: 'smooth', block: 'start' });
      const target = namaInput.value.trim() ? pesanInput : namaInput;
      setTimeout(() => target.focus({ preventScroll: true }), 650);
    }
  });

  /* ---------- Navbar: drawer mobile ---------- */
  const navToggle = $('#navToggle');
  const nav = $('#primaryNav');

  function setNav(open) {
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  }
  const isNavOpen = () => navToggle.getAttribute('aria-expanded') === 'true';

  navToggle.addEventListener('click', () => setNav(!isNavOpen()));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('click', (e) => {
    if (isNavOpen() && !e.target.closest('#primaryNav') && !e.target.closest('#navToggle')) setNav(false);
  });
  window.addEventListener('resize', () => { if (window.innerWidth >= 900 && isNavOpen()) setNav(false); });

  /* ---------- Scroll spy ---------- */
  const spyLinks = $$('[data-spy]');
  const spySections = spyLinks.map((a) => document.getElementById(a.dataset.spy)).filter(Boolean);
  let spyTicking = false;

  function updateSpy() {
    spyTicking = false;
    const headerH = $('#siteHeader').offsetHeight;
    const y = window.scrollY + headerH + window.innerHeight * 0.25;
    let current = spySections[0];
    spySections.forEach((s) => { if (s.offsetTop <= y) current = s; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = spySections[spySections.length - 1];
    }
    spyLinks.forEach((a) => {
      const on = a.dataset.spy === current.id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', () => {
    if (!spyTicking) { spyTicking = true; requestAnimationFrame(updateSpy); }
  }, { passive: true });
  window.addEventListener('resize', updateSpy);

  /* ---------- Lightbox galeri ---------- */
  const lightbox = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbCaption = $('#lbCaption');
  const lbCount = $('#lbCount');
  const galleryItems = $$('.bento-item');
  let lbIndex = 0;
  let lastFocused = null;

  function showPhoto(i) {
    lbIndex = (i + galleryItems.length) % galleryItems.length;
    const item = galleryItems[lbIndex];
    const thumb = $('img', item);
    lbImg.removeAttribute('data-fallback');
    lbImg.src = item.dataset.full;
    lbImg.alt = thumb.alt;
    lbCaption.textContent = item.dataset.caption;
    lbCount.textContent = `${lbIndex + 1} / ${galleryItems.length}`;
  }
  function openLightbox(i) {
    lastFocused = document.activeElement;
    showPhoto(i);
    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    $('#lbClose').focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove('no-scroll');
    lbImg.removeAttribute('src');
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  galleryItems.forEach((item, i) => item.addEventListener('click', () => openLightbox(i)));
  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', () => showPhoto(lbIndex - 1));
  $('#lbNext').addEventListener('click', () => showPhoto(lbIndex + 1));
  lightbox.addEventListener('click', (e) => {
    // klik pada area gelap (di luar foto & tombol) menutup lightbox
    if (e.target === lightbox || e.target.classList.contains('lb-figure')) closeLightbox();
  });

  /* ---------- Keyboard global ---------- */
  document.addEventListener('keydown', (e) => {
    if (!lightbox.hidden) {
      if (e.key === 'Escape') { closeLightbox(); }
      else if (e.key === 'ArrowLeft') { showPhoto(lbIndex - 1); }
      else if (e.key === 'ArrowRight') { showPhoto(lbIndex + 1); }
      else if (e.key === 'Tab') {
        const f = $$('button', lightbox);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    if (e.key === 'Escape' && isNavOpen()) {
      setNav(false);
      navToggle.focus();
    }
  });

  /* ---------- Form: validasi & konfirmasi ---------- */
  const form = $('#orderForm');
  const result = $('#formResult');

  function setError(field, message) {
    const err = document.getElementById(field.id + 'Error');
    if (err) err.textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  [namaInput, pesanInput].forEach((f) => f.addEventListener('input', () => {
    if (f.value.trim()) setError(f, '');
  }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = namaInput.value.trim();
    const tipe = $('#tipe').value;
    const pesan = pesanInput.value.trim();
    let firstInvalid = null;

    if (!nama) {
      setError(namaInput, 'Mohon isi nama Anda agar kami tahu siapa yang memesan.');
      firstInvalid = firstInvalid || namaInput;
    } else setError(namaInput, '');

    if (!pesan) {
      setError(pesanInput, 'Mohon tulis rincian menu atau pilih menu dari daftar di atas.');
      firstInvalid = firstInvalid || pesanInput;
    } else setError(pesanInput, '');

    if (firstInvalid) {
      result.innerHTML = '';
      firstInvalid.focus();
      return;
    }

    // Semua masukan pengguna disanitasi sebelum masuk ke innerHTML
    result.innerHTML = `
      <div class="success-box" role="status">
        <h3>Terima kasih, ${escapeHtml(nama)}!</h3>
        <p>Draf pesanan untuk <strong>${escapeHtml(tipe)}</strong> sudah kami catat. Tim Daun &amp; Seduh akan menyiapkannya dengan tenang.</p>
        <blockquote>“${escapeHtml(pesan).replace(/\n/g, '<br>')}”</blockquote>
      </div>`;
    form.reset();
  });

  /* ---------- Inisialisasi ---------- */
  renderProducts();
  updateSpy();

  // Tangani gambar non-lazy yang sudah terlanjur gagal sebelum script ini berjalan
  $$('img').forEach((img) => {
    if (img.loading !== 'lazy' && img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
      window.imgFallback(img);
    }
  });
})();

// Fallback gambar terpusat (pengganti atribut inline onerror di index.html)
document.addEventListener(
  'error',
  (event) => {
    const img = event.target;
    if (
      img instanceof HTMLImageElement &&
      !img.dataset.fallbackDone &&
      typeof window.imgFallback === 'function'
    ) {
      img.dataset.fallbackDone = '1';
      window.imgFallback(img);
    }
  },
  true
);

// Tangani gambar yang mungkin sudah gagal sebelum script.js selesai dieksekusi
document.querySelectorAll('img').forEach((img) => {
  if (
    img.id !== 'lbImg' &&
    img.complete &&
    img.naturalWidth === 0 &&
    !img.dataset.fallbackDone &&
    typeof window.imgFallback === 'function'
  ) {
    img.dataset.fallbackDone = '1';
    window.imgFallback(img);
  }
});