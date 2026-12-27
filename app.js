/* ==========================================================================
   PRINT PALACE — E-Commerce Engine (Vanilla JS, Zero Dependencies)
   Authentic PKR rate card · Configurator · Cart · WhatsApp Order Dispatch
   ========================================================================== */

(() => {
  'use strict';

  const BUSINESS = {
    name: 'Print Palace',
    phoneDisplay: '0315-5661755',
    whatsappNumber: '923155661755',
    landline: '051-8737153',
    email: 'printpalace.pk@gmail.com',
    address: 'Basement 06, Al-Farooq Plaza, Jinnah Avenue, Chak Shahzad, Islamabad',
    mapsUrl: 'https://www.google.com/maps/place/Print+Palace/@33.6810824,73.1547953,17z',
  };

  /* ── Curated E-Commerce Catalog (Exact Rates from Print Palace Rate Card) ── */
  const PRODUCTS = [
    {
      id: 'doc-print',
      category: 'printing',
      catLabel: 'Document Printing',
      tag: 'Popular',
      title: 'A4 & A3 Document Printing',
      desc: 'Crisp laser B&W and vivid color printing for theses, handouts, reports, and office bulk runs.',
      image: 'assets/prod-documents.jpg',
      unitLabel: 'page',
      minQty: 1,
      defaultQty: 20,
      hasFile: true,
      variants: [
        { label: 'A4 B&W — Single Side', price: 4.5 },
        { label: 'A4 B&W — Double Side', price: 7 },
        { label: 'A4 Color — Single Side', price: 20 },
        { label: 'A4 Color — Double Side', price: 40 },
        { label: 'A3 B&W — Single Side', price: 20 },
        { label: 'A3 Color — Single Side', price: 50 },
        { label: 'A4 Inkjet 115gsm Color', price: 50 },
        { label: 'Ricoh Laser Color Single', price: 30 },
        { label: 'Ricoh Laser Color Double', price: 50 },
      ],
    },
    {
      id: 'large-format',
      category: 'large-format',
      catLabel: 'Large Format',
      tag: 'HP DesignJet 2300',
      title: 'Architectural Plotter & Blueprints',
      desc: 'High-precision CAD drawings, engineering plans, maps, and official CDA submissions (22"×28" & 30"×40").',
      image: 'assets/prod-blueprints.jpg',
      unitLabel: 'sq.ft / sheet',
      minQty: 1,
      defaultQty: 10,
      hasFile: true,
      variants: [
        { label: 'Normal 90gsm Plotter Print (per sq.ft)', price: 70 },
        { label: 'Matt / Non-Tear Paper (per sq.ft)', price: 90 },
        { label: 'Tracing Paper Print (per sq.ft)', price: 90 },
        { label: 'CDA Submission Sheet (complete)', price: 250 },
        { label: 'Plotter Copy — Normal (per sq.ft)', price: 70 },
        { label: 'Plotter Copy — Matt (per sq.ft)', price: 100 },
      ],
    },
    {
      id: 'binding-pack',
      category: 'binding',
      catLabel: 'Binding & Finishing',
      tag: 'Same Day',
      title: 'Thesis & Report Binding',
      desc: 'Clean, presentation-ready binding for university theses, contractor submissions, and client portfolios.',
      image: 'assets/prod-binding.jpg',
      unitLabel: 'book',
      minQty: 1,
      defaultQty: 1,
      hasFile: true,
      variants: [
        { label: 'Spiral Binding (A4)', price: 100 },
        { label: 'Spiral Binding (A3)', price: 150 },
        { label: 'Tape Binding', price: 80 },
        { label: 'X-Ray Binding', price: 80 },
        { label: 'Ring Binding', price: 150 },
      ],
    },
    {
      id: 'custom-stamps',
      category: 'stamps',
      catLabel: 'Stamps & Seals',
      tag: 'Custom Made',
      title: 'Automatic & Rubber Stamps',
      desc: 'Precision-cut corporate seals, doctor/architect stamps, and compact pocket stamps built for daily use.',
      image: 'assets/prod-stamps.jpg',
      unitLabel: 'stamp',
      minQty: 1,
      defaultQty: 1,
      hasCustomText: true,
      customTextPlaceholder: 'Enter exact text, designation, or company name for stamp…',
      variants: [
        { label: 'Automatic Machine — Rectangle', price: 1300 },
        { label: 'Automatic Machine — Round', price: 1300 },
        { label: 'Pocket Stamp (Self-Inking)', price: 1000 },
        { label: 'Rubber Handle Stamp — Black', price: 900 },
        { label: 'Rubber Handle Stamp — White', price: 600 },
      ],
    },
    {
      id: 'pvc-id-cards',
      category: 'id-photo',
      catLabel: 'ID & Badges',
      tag: 'Bulk Ready',
      title: 'PVC Employee & Student ID Cards',
      desc: 'Durable glossy PVC cards with sharp edge-to-edge printing for schools, offices, and contractors.',
      image: 'assets/prod-idcards.jpg',
      unitLabel: 'card',
      minQty: 1,
      defaultQty: 10,
      hasFile: true,
      variants: [
        { label: 'PVC Employee / Corporate ID Card', price: 300 },
        { label: 'Student ID Card (PVC)', price: 300 },
      ],
    },
    {
      id: 'photo-prints',
      category: 'id-photo',
      catLabel: 'Photo Studio',
      tag: 'Epson L8050',
      title: 'Photo, Passport & Sticker Prints',
      desc: 'Color-calibrated archival glossy, luster, and sticker photo printing plus instant passport sets.',
      image: 'assets/workshop-epson.webp',
      unitLabel: 'pack / sheet',
      minQty: 1,
      defaultQty: 1,
      hasFile: true,
      variants: [
        { label: 'Passport Size Photo Set', price: 100 },
        { label: 'Photo 4×6 Glossy', price: 40 },
        { label: 'Photo 5×7 Glossy', price: 60 },
        { label: 'A4 Glossy / Luster / Sticker', price: 100 },
        { label: 'A3 Photo Glossy', price: 250 },
        { label: 'Certificate Print (Heavy Stock)', price: 100 },
      ],
    },
    {
      id: 'business-stationery',
      category: 'printing',
      catLabel: 'Brand Stationery',
      tag: 'Office Kit',
      title: 'Business Cards & Letterhead Books',
      desc: 'Present your brand with sharp laser-printed business card sheets and official letterhead books.',
      image: 'assets/hero-atelier.jpg',
      unitLabel: 'sheet / book',
      minQty: 1,
      defaultQty: 1,
      hasFile: true,
      variants: [
        { label: 'Business Cards A4 Sheet (8 pcs)', price: 80 },
        { label: 'Official Letterhead Book (Ricoh)', price: 2000 },
        { label: 'Certificate Printing (per pc)', price: 100 },
      ],
    },
    {
      id: 'lamination-covering',
      category: 'lamination',
      catLabel: 'Lamination & Covers',
      tag: 'Ibico Hot Press',
      title: 'Hot Lamination & Loose Covers',
      desc: 'Crystal-clear protective pouches and loose covers to safeguard NICs, certificates, menus, and legal sheets.',
      image: 'assets/workshop-displays.webp',
      unitLabel: 'item',
      minQty: 1,
      defaultQty: 1,
      variants: [
        { label: 'NIC / Service Card Lamination', price: 40 },
        { label: 'A4 Hot Lamination', price: 50 },
        { label: 'A3 Hot Lamination', price: 80 },
        { label: 'A4 Loose Cover', price: 40 },
        { label: 'Legal Loose Cover', price: 60 },
        { label: 'A3 Loose Cover', price: 80 },
      ],
    },
    {
      id: 'photocopy-bulk',
      category: 'printing',
      catLabel: 'Photocopy & Scan',
      tag: 'Fast Turnaround',
      title: 'High-Speed Photocopy & Scanning',
      desc: 'Reliable Xerox 5875 copying and crisp PDF/JPEG scanning up to A3 and full-width plotter sheets.',
      image: 'assets/workshop-main.webp',
      unitLabel: 'page',
      minQty: 1,
      defaultQty: 50,
      variants: [
        { label: 'Photocopy A4 B&W — Single', price: 4 },
        { label: 'Photocopy A4 B&W — Double', price: 7 },
        { label: 'Photocopy A4 Color — Single', price: 20 },
        { label: 'Photocopy A4 Color — Double', price: 40 },
        { label: 'Photocopy A3 B&W — Single', price: 15 },
        { label: 'Photocopy A3 Color — Single', price: 50 },
        { label: 'Document Scan — A4 (PDF/JPEG)', price: 10 },
        { label: 'Document Scan — A3 (PDF/JPEG)', price: 30 },
        { label: 'Plotter Scanning (per sq.ft)', price: 100 },
      ],
    },
  ];

  /* ── Complete Authentic Rate Card (All 6 Original Tabs) ── */
  const RATE_TABS = {
    print: {
      label: 'Printing',
      image: 'assets/prod-documents.jpg',
      note: 'Bulk discounts available for schools, NGOs, and corporate tender packs.',
      rows: [
        { desc: 'A4 Single Side (B&W)', price: 4.5, unit: '' },
        { desc: 'A4 Double Side (B&W)', price: 7, unit: '' },
        { desc: 'A4 Colour Single Side', price: 20, unit: '' },
        { desc: 'A4 Colour Double Side', price: 40, unit: '' },
        { desc: 'A3 Print Black', price: 20, unit: '' },
        { desc: 'A3 Print Color', price: 50, unit: '' },
        { desc: 'Plotter Print Normal', price: 70, unit: '/sqft' },
        { desc: 'Plotter Print Matt Paper', price: 90, unit: '/sqft' },
        { desc: 'PVC Cards', price: 300, unit: '' },
        { desc: 'Passport Size Photo', price: 100, unit: '' },
        { desc: 'Scanning', price: 20, unit: '' },
        { desc: 'Photo Luster / Glossy / Sticker A4', price: 100, unit: '' },
        { desc: 'Photo 4×6', price: 40, unit: '' },
        { desc: 'Photo 5×7', price: 60, unit: '' },
        { desc: 'Print Inkjet 115gsm', price: 50, unit: '' },
        { desc: 'A3 Photo', price: 250, unit: '' },
        { desc: 'Student ID Card PVC', price: 300, unit: '' },
        { desc: 'Certificate', price: 100, unit: '' },
        { desc: 'Business Cards A4 (8 pcs)', price: 80, unit: '' },
      ],
    },
    photocopy: {
      label: 'Photocopy',
      image: 'assets/workshop-main.webp',
      note: 'High-speed Xerox 5875 production for books, exams, and office archives.',
      rows: [
        { desc: 'A4 Single Side Black', price: 4, unit: '' },
        { desc: 'A4 Double Side Black', price: 7, unit: '' },
        { desc: 'A4 Single Side Color', price: 20, unit: '' },
        { desc: 'A4 Double Side Color', price: 40, unit: '' },
        { desc: 'A3 Single Side Black', price: 15, unit: '' },
        { desc: 'A3 Single Side Color', price: 50, unit: '' },
        { desc: 'Plotter Copy Normal', price: 70, unit: '/sqft' },
        { desc: 'Plotter Copy Matt', price: 100, unit: '' },
      ],
    },
    scanning: {
      label: 'Scanning',
      image: 'assets/prod-blueprints.jpg',
      note: 'Delivered cleanly in PDF or high-resolution JPEG via WhatsApp or email.',
      rows: [
        { desc: 'A4 Page Scan (PDF / JPEG)', price: 10, unit: '' },
        { desc: 'A3 Page Scan (PDF / JPEG)', price: 30, unit: '' },
        { desc: 'Plotter Scanning (Large Format)', price: 100, unit: '/sqft' },
      ],
    },
    binding: {
      label: 'Binding',
      image: 'assets/prod-binding.jpg',
      note: '* Rate varies according to total page count and cover selection.',
      rows: [
        { desc: 'Spiral Binding (A4)', price: 100, unit: '' },
        { desc: 'Spiral Binding (A3)', price: 150, unit: '' },
        { desc: 'Tape Binding', price: 80, unit: '' },
        { desc: 'X-Ray Binding', price: 80, unit: '' },
        { desc: 'Ring Binding', price: 150, unit: '' },
      ],
    },
    stamps: {
      label: 'Stamps',
      image: 'assets/prod-stamps.jpg',
      note: 'Send stamp wording or logo on WhatsApp after checkout for quick proof approval.',
      rows: [
        { desc: 'Rubber Handle Stamp Black', price: 900, unit: '' },
        { desc: 'Rubber Handle Stamp White', price: 600, unit: '' },
        { desc: 'Pocket Stamp', price: 1000, unit: '' },
        { desc: 'Automatic Machine Rectangle', price: 1300, unit: '' },
        { desc: 'Automatic Machine Round', price: 1300, unit: '' },
      ],
    },
    covering: {
      label: 'Lamination & Covers',
      image: 'assets/workshop-displays.webp',
      note: 'Processed on Ibico Hot Laminator for bubble-free archival protection.',
      rows: [
        { desc: 'A4 Lamination', price: 50, unit: '' },
        { desc: 'NIC & Service Card Lamination', price: 40, unit: '' },
        { desc: 'A3 Lamination', price: 80, unit: '' },
        { desc: 'A4 Loose Cover', price: 40, unit: '' },
        { desc: 'A3 Loose Cover', price: 80, unit: '' },
        { desc: 'Legal Loose Cover', price: 60, unit: '' },
      ],
    },
  };

  /* ── Real Workshop Equipment Fleet ── */
  const MACHINES = [
    {
      id: 'Machine 01',
      name: 'Xerox WorkCentre 5875',
      role: 'Production B&W Print, Photocopy & Scan',
      specs: [
        ['A4 Single', 'PKR 4.5'],
        ['A4 Double', 'PKR 7'],
        ['A3 Single', 'PKR 20'],
        ['Scan', 'PKR 10'],
      ],
    },
    {
      id: 'Machine 02',
      name: 'Epson L8050',
      role: 'Color Inkjet Photo & PVC Card Printer',
      specs: [
        ['Passport Photo', 'PKR 100'],
        ['Photo 4×6', 'PKR 40'],
        ['A4 Glossy', 'PKR 100'],
        ['PVC Card', 'PKR 300'],
      ],
    },
    {
      id: 'Machine 03',
      name: 'HP OfficeJet Pro 7740',
      role: 'Wide-Format A3 Color Inkjet & Stickers',
      specs: [
        ['115gsm A4', 'PKR 50'],
        ['Photo 5×7', 'PKR 60'],
        ['A3 Glossy', 'PKR 200'],
        ['Sticker A4', 'PKR 100'],
      ],
    },
    {
      id: 'Machine 04',
      name: 'HP DesignJet 2300',
      role: 'Large Scale A0–A3 Plotter & Blueprints',
      specs: [
        ['Normal 90gsm', 'PKR 70 /sqft'],
        ['Non-Tear Matt', 'PKR 100'],
        ['Tracing Print', 'PKR 90 /sqft'],
        ['CDA Sheet', 'PKR 250'],
      ],
    },
    {
      id: 'Machine 05',
      name: 'Ricoh 2250',
      role: 'Laser Color MFP & Corporate Stationery',
      specs: [
        ['A4 Single', 'PKR 30'],
        ['A4 Double', 'PKR 50'],
        ['A3 Single', 'PKR 70'],
        ['Letterhead Bk', 'PKR 2,000'],
      ],
    },
    {
      id: 'Machine 06',
      name: 'Ibico Laminator',
      role: 'Commercial Hot Press Lamination',
      specs: [
        ['A4 Laminate', 'PKR 50'],
        ['A3 Laminate', 'PKR 80–100'],
        ['NIC / Card', 'PKR 40'],
        ['Legal Cover', 'PKR 60'],
      ],
    },
  ];

  const DELIVERY_OPTIONS = [
    { id: 'pickup', label: 'Store Pickup (Al-Farooq Plaza, Chak Shahzad)', fee: 0 },
    { id: 'islamabad', label: 'Islamabad Same-Day Rider Delivery', fee: 250 },
    { id: 'nationwide', label: 'Nationwide Courier (Pakistan)', fee: 450 },
  ];

  /* ── State ── */
  const CART_KEY = 'pp_cart_v2';
  let state = {
    category: 'all',
    search: '',
    rateTab: 'print',
    cart: loadCart(),
    drawerView: 'cart', // 'cart' | 'checkout' | 'confirmed'
    deliveryId: 'pickup',
    activeProduct: null,
    selectedFileName: '',
    lastOrder: null,
  };

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    } catch {
      // ignore storage quota errors
    }
  }

  /* ── Formatting Helpers ── */
  function formatPKR(n) {
    const val = Number(n) || 0;
    const isInt = Math.abs(val - Math.round(val)) < 0.001;
    return 'PKR ' + val.toLocaleString('en-PK', {
      minimumFractionDigits: isInt ? 0 : 1,
      maximumFractionDigits: isInt ? 0 : 1,
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ── DOM References ── */
  const el = {
    header: document.getElementById('siteHeader'),
    mobileNav: document.getElementById('mobileNav'),
    productGrid: document.getElementById('productGrid'),
    filterTabs: document.getElementById('filterTabs'),
    searchInput: document.getElementById('shopSearch'),
    rateTabs: document.getElementById('rateTabs'),
    rateTableBody: document.getElementById('rateTableBody'),
    rateNote: document.getElementById('rateNote'),
    fleetGrid: document.getElementById('fleetGrid'),
    cartCountBadge: document.getElementById('cartCountBadge'),
    cartDrawer: document.getElementById('cartDrawer'),
    drawerTitle: document.getElementById('drawerTitle'),
    drawerBody: document.getElementById('drawerBody'),
    drawerFoot: document.getElementById('drawerFoot'),
    modal: document.getElementById('productModal'),
    modalImg: document.getElementById('modalImg'),
    modalCat: document.getElementById('modalCat'),
    modalTitle: document.getElementById('modalTitle'),
    modalDesc: document.getElementById('modalDesc'),
    modalVariant: document.getElementById('modalVariant'),
    modalQty: document.getElementById('modalQty'),
    modalQtyLabel: document.getElementById('modalQtyLabel'),
    modalFileWrap: document.getElementById('modalFileWrap'),
    modalFileInput: document.getElementById('modalFileInput'),
    modalFileLabel: document.getElementById('modalFileLabel'),
    modalCustomWrap: document.getElementById('modalCustomWrap'),
    modalCustomText: document.getElementById('modalCustomText'),
    modalNotes: document.getElementById('modalNotes'),
    modalTotal: document.getElementById('modalTotal'),
    toast: document.getElementById('toast'),
    toastMsg: document.getElementById('toastMsg'),
  };

  let toastTimer;
  function showToast(msg) {
    el.toastMsg.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2600);
  }

  /* ── Render Products ── */
  function renderProducts() {
    const q = state.search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catOk = state.category === 'all' || p.category === state.category;
      const searchOk = !q
        || p.title.toLowerCase().includes(q)
        || p.desc.toLowerCase().includes(q)
        || p.catLabel.toLowerCase().includes(q)
        || p.variants.some((v) => v.label.toLowerCase().includes(q));
      return catOk && searchOk;
    });

    if (!list.length) {
      el.productGrid.innerHTML = `
        <div class="empty-state">
          <p class="serif" style="font-size:1.35rem;color:var(--ink);margin-bottom:0.4rem;">No matching services found</p>
          <p>Try another keyword or clear your search filter.</p>
        </div>`;
      return;
    }

    el.productGrid.innerHTML = list.map((p) => {
      const minPrice = Math.min(...p.variants.map((v) => v.price));
      return `
        <article class="product-card reveal in">
          <div class="product-card__media">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy">
            ${p.tag ? `<span class="product-card__tag">${escapeHtml(p.tag)}</span>` : ''}
          </div>
          <div class="product-card__body">
            <span class="product-card__cat">${escapeHtml(p.catLabel)}</span>
            <h3 class="product-card__title">${escapeHtml(p.title)}</h3>
            <p class="product-card__desc">${escapeHtml(p.desc)}</p>
            <div class="product-card__foot">
              <div class="product-card__price">
                <small>Starting from</small>
                <strong>${formatPKR(minPrice)}</strong>
              </div>
              <button class="btn btn--primary btn--sm" data-configure="${escapeHtml(p.id)}">
                Configure &amp; Add
              </button>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  /* ── Render Rate Card ── */
  function renderRateTabs() {
    el.rateTabs.innerHTML = Object.entries(RATE_TABS).map(([key, tab]) => `
      <button class="rate-tab ${state.rateTab === key ? 'active' : ''}" role="tab" aria-selected="${state.rateTab === key}" data-rate-tab="${key}">
        ${escapeHtml(tab.label)}
      </button>`).join('');
  }

  function renderRateTable() {
    const tab = RATE_TABS[state.rateTab];
    el.rateTableBody.innerHTML = tab.rows.map((r, i) => `
      <tr>
        <td class="idx">${String(i + 1).padStart(2, '0')}</td>
        <td>${escapeHtml(r.desc)}</td>
        <td class="price">${formatPKR(r.price)}${r.unit ? ` <small>${escapeHtml(r.unit)}</small>` : ''}</td>
        <td>
          <button class="btn btn--outline btn--sm" data-quick-add="${state.rateTab}:${i}">+ Add</button>
        </td>
      </tr>`).join('');
    el.rateNote.innerHTML = `
      <span>${escapeHtml(tab.note)}</span>
      <span class="mono" style="font-size:0.74rem;">All rates in PKR</span>`;
  }

  /* ── Render Equipment Fleet ── */
  function renderFleet() {
    el.fleetGrid.innerHTML = MACHINES.map((m) => `
      <article class="machine-card reveal">
        <div class="machine-card__head">
          <span class="machine-card__id">${escapeHtml(m.id)}</span>
        </div>
        <div>
          <h3 class="machine-card__name">${escapeHtml(m.name)}</h3>
          <p class="machine-card__role">${escapeHtml(m.role)}</p>
        </div>
        <div class="machine-specs">
          ${m.specs.map(([k, v]) => `<div><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`).join('')}
        </div>
      </article>`).join('');
  }

  /* ── Product Configurator Modal ── */
  function openConfigurator(productId) {
    const p = PRODUCTS.find((x) => x.id === productId);
    if (!p) return;
    state.activeProduct = p;
    state.selectedFileName = '';

    el.modalImg.src = p.image;
    el.modalImg.alt = p.title;
    el.modalCat.textContent = p.catLabel;
    el.modalTitle.textContent = p.title;
    el.modalDesc.textContent = p.desc;

    el.modalVariant.innerHTML = p.variants.map((v, i) => `
      <option value="${i}">${escapeHtml(v.label)} — ${formatPKR(v.price)}</option>`).join('');

    el.modalQty.min = p.minQty || 1;
    el.modalQty.value = p.defaultQty || 1;
    el.modalQtyLabel.textContent = `Quantity (${p.unitLabel})`;

    el.modalFileWrap.style.display = p.hasFile ? 'flex' : 'none';
    el.modalFileInput.value = '';
    el.modalFileLabel.innerHTML = '<strong>Attach artwork reference</strong> (PDF, JPG, PNG, CAD)';

    el.modalCustomWrap.style.display = p.hasCustomText ? 'flex' : 'none';
    el.modalCustomText.value = '';
    el.modalCustomText.placeholder = p.customTextPlaceholder || 'Enter custom details…';
    el.modalNotes.value = '';

    updateModalTotal();
    el.modal.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function closeConfigurator() {
    el.modal.classList.remove('open');
    if (!el.cartDrawer.classList.contains('open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  function updateModalTotal() {
    const p = state.activeProduct;
    if (!p) return;
    const vIdx = Number(el.modalVariant.value) || 0;
    const variant = p.variants[vIdx] || p.variants[0];
    const qty = Math.max(1, parseInt(el.modalQty.value, 10) || 1);
    el.modalTotal.textContent = formatPKR(variant.price * qty);
  }

  /* ── Cart Management ── */
  function addToCart(item) {
    // Merge identical line items without distinct custom notes/files
    const key = `${item.title}|${item.variant}|${item.note || ''}|${item.fileName || ''}`;
    const existing = state.cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += item.qty;
    } else {
      state.cart.push({ ...item, key, uid: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}` });
    }
    saveCart();
    updateCartBadge();
    showToast(`Added ${item.title} to bag`);
  }

  function updateCartBadge() {
    const count = state.cart.length;
    el.cartCountBadge.textContent = String(count);
  }

  function getSubtotal() {
    return state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  }

  function getDeliveryFee() {
    const opt = DELIVERY_OPTIONS.find((d) => d.id === state.deliveryId) || DELIVERY_OPTIONS[0];
    return opt.fee;
  }

  function openCartDrawer(view = 'cart') {
    state.drawerView = view;
    renderDrawer();
    el.cartDrawer.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function closeCartDrawer() {
    el.cartDrawer.classList.remove('open');
    if (!el.modal.classList.contains('open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  function renderDrawer() {
    if (state.drawerView === 'confirmed' && state.lastOrder) {
      renderConfirmedView();
      return;
    }
    if (state.drawerView === 'checkout' && state.cart.length > 0) {
      renderCheckoutView();
      return;
    }
    state.drawerView = 'cart';
    renderCartView();
  }

  function renderCartView() {
    el.drawerTitle.textContent = `Your Order (${state.cart.length})`;

    if (!state.cart.length) {
      el.drawerBody.innerHTML = `
        <div class="cart-empty">
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.45"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <p class="serif" style="font-size:1.25rem;color:var(--ink);">Your order bag is empty</p>
          <p style="font-size:0.86rem;max-width:28ch;">Browse services or tap <strong>+ Add</strong> on any row of the Rate Card to start building your print order.</p>
          <a href="#shop" class="btn btn--primary btn--sm" data-close-drawer>Explore Services</a>
        </div>`;
      el.drawerFoot.innerHTML = '';
      return;
    }

    el.drawerBody.innerHTML = state.cart.map((item) => `
      <div class="cart-item">
        <img class="cart-item__img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}">
        <div>
          <div class="cart-item__top">
            <div class="cart-item__title">${escapeHtml(item.title)}</div>
            <button class="cart-item__remove" aria-label="Remove item" data-remove-uid="${escapeHtml(item.uid)}">×</button>
          </div>
          <div class="cart-item__meta">
            ${escapeHtml(item.variant)} · ${formatPKR(item.unitPrice)} each
            ${item.fileName ? `<br>File: ${escapeHtml(item.fileName)}` : ''}
            ${item.note ? `<br>Note: ${escapeHtml(item.note)}` : ''}
          </div>
          <div class="cart-item__bottom">
            <div class="mini-qty">
              <button type="button" aria-label="Decrease quantity" data-qty-delta="-1" data-uid="${escapeHtml(item.uid)}">−</button>
              <span>${item.qty}</span>
              <button type="button" aria-label="Increase quantity" data-qty-delta="1" data-uid="${escapeHtml(item.uid)}">+</button>
            </div>
            <div class="cart-item__price">${formatPKR(item.unitPrice * item.qty)}</div>
          </div>
        </div>
      </div>`).join('');

    const subtotal = getSubtotal();
    el.drawerFoot.innerHTML = `
      <div class="totals">
        <div class="totals__row">
          <span>Subtotal</span>
          <strong>${formatPKR(subtotal)}</strong>
        </div>
        <div class="totals__row">
          <span>Delivery</span>
          <span>Selected at checkout</span>
        </div>
      </div>
      <button class="btn btn--primary btn--full" id="goToCheckoutBtn">Proceed to Checkout →</button>
      <button class="btn btn--outline btn--sm btn--full" id="clearCartBtn">Clear Bag</button>`;
  }

  function renderCheckoutView() {
    el.drawerTitle.textContent = 'Checkout';
    const subtotal = getSubtotal();
    const deliveryFee = getDeliveryFee();
    const total = subtotal + deliveryFee;

    el.drawerBody.innerHTML = `
      <form class="checkout-form" id="checkoutForm">
        <div class="field-row">
          <div class="field">
            <label for="custName">Full Name *</label>
            <input type="text" id="custName" required placeholder="e.g. Ahmed Raza">
          </div>
          <div class="field">
            <label for="custPhone">Phone / WhatsApp *</label>
            <input type="tel" id="custPhone" required placeholder="03xx-xxxxxxx">
          </div>
        </div>

        <div class="field">
          <label for="custEmail">Email (Optional)</label>
          <input type="email" id="custEmail" placeholder="you@example.com">
        </div>

        <div class="field">
          <label>Delivery Method</label>
          <div class="delivery-options">
            ${DELIVERY_OPTIONS.map((opt) => `
              <div class="delivery-opt">
                <label>
                  <input type="radio" name="delivery" value="${opt.id}" ${state.deliveryId === opt.id ? 'checked' : ''}>
                  ${escapeHtml(opt.label)}
                </label>
                <span>${opt.fee === 0 ? 'Free' : formatPKR(opt.fee)}</span>
              </div>`).join('')}
          </div>
        </div>

        <div class="field" id="addressWrap" style="${state.deliveryId === 'pickup' ? 'display:none;' : ''}">
          <label for="custAddress">Delivery Address &amp; City *</label>
          <textarea id="custAddress" placeholder="House / Office, Street, Sector, City"></textarea>
        </div>

        <div class="field">
          <label for="custPayment">Payment Preference</label>
          <select id="custPayment">
            <option value="Cash on Delivery / At Pickup">Cash on Delivery / At Pickup</option>
            <option value="JazzCash / EasyPaisa Transfer">JazzCash / EasyPaisa Transfer</option>
            <option value="Online Bank Transfer">Online Bank Transfer</option>
          </select>
        </div>

        <div class="field">
          <label for="custNotes">Artwork / Deadline Notes</label>
          <textarea id="custNotes" placeholder="Tell us when you need it or mention files you'll send via WhatsApp…"></textarea>
        </div>
      </form>`;

    el.drawerFoot.innerHTML = `
      <div class="totals">
        <div class="totals__row"><span>Subtotal (${state.cart.length} items)</span><strong>${formatPKR(subtotal)}</strong></div>
        <div class="totals__row"><span>Delivery</span><strong>${deliveryFee === 0 ? 'Free' : formatPKR(deliveryFee)}</strong></div>
        <div class="totals__row totals__row--grand"><span>Total Estimate</span><strong>${formatPKR(total)}</strong></div>
      </div>
      <button class="btn btn--whatsapp btn--full" type="submit" form="checkoutForm">Confirm Order &amp; Dispatch →</button>
      <button class="btn btn--outline btn--sm btn--full" id="backToCartBtn">← Back to Bag</button>`;
  }

  function renderConfirmedView() {
    el.drawerTitle.textContent = 'Order Ready';
    const order = state.lastOrder;
    const waText = encodeURIComponent(order.summaryText);
    const mailSubject = encodeURIComponent(`Print Palace Order ${order.id}`);
    const mailBody = encodeURIComponent(order.summaryText);

    el.drawerBody.innerHTML = `
      <div class="order-confirm">
        <div class="order-confirm__check">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3 class="serif" style="font-size:1.65rem;">Thank you, ${escapeHtml(order.customerName)}!</h3>
        <span class="order-confirm__id">Order Ref: ${escapeHtml(order.id)}</span>
        <p style="font-size:0.88rem;color:var(--ink-secondary);max-width:34ch;">
          Your print order is formatted and ready. Tap below to send it directly to our Islamabad workshop on WhatsApp — attach your PDF/CAD files right in the chat.
        </p>
        <div class="order-summary-box">${escapeHtml(order.summaryText)}</div>
      </div>`;

    el.drawerFoot.innerHTML = `
      <a class="btn btn--whatsapp btn--full" target="_blank" rel="noopener" href="https://wa.me/${BUSINESS.whatsappNumber}?text=${waText}">
        Send Order on WhatsApp →
      </a>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.6rem;">
        <button class="btn btn--outline btn--sm" id="copySummaryBtn">Copy Summary</button>
        <a class="btn btn--outline btn--sm" href="mailto:${BUSINESS.email}?subject=${mailSubject}&body=${mailBody}">Send via Email</a>
      </div>
      <button class="btn btn--primary btn--sm btn--full" id="doneOrderBtn">Done</button>`;
  }

  function buildOrderSummary(order) {
    const lines = [
      `PRINT PALACE ORDER — ${order.id}`,
      `Customer: ${order.customerName}`,
      `Phone: ${order.phone}`,
    ];
    if (order.email) lines.push(`Email: ${order.email}`);
    lines.push(`Delivery: ${order.deliveryLabel}`);
    if (order.address) lines.push(`Address: ${order.address}`);
    lines.push(`Payment: ${order.payment}`);
    lines.push('─────────────────────');
    order.items.forEach((item, idx) => {
      lines.push(`${idx + 1}. ${item.title} (${item.variant})`);
      lines.push(`   Qty: ${item.qty} × ${formatPKR(item.unitPrice)} = ${formatPKR(item.unitPrice * item.qty)}`);
      if (item.fileName) lines.push(`   File to attach: ${item.fileName}`);
      if (item.note) lines.push(`   Note: ${item.note}`);
    });
    lines.push('─────────────────────');
    lines.push(`Subtotal: ${formatPKR(order.subtotal)}`);
    lines.push(`Delivery: ${order.deliveryFee === 0 ? 'Free' : formatPKR(order.deliveryFee)}`);
    lines.push(`Total Estimate: ${formatPKR(order.total)}`);
    if (order.notes) lines.push(`Order Notes: ${order.notes}`);
    return lines.join('\n');
  }

  /* ── Event Binding ── */
  function bindEvents() {
    // Sticky header border on scroll
    window.addEventListener('scroll', () => {
      el.header.classList.toggle('scrolled', window.scrollY > 18);
    }, { passive: true });

    // Mobile menu
    document.getElementById('openMenuBtn').addEventListener('click', () => {
      el.mobileNav.classList.add('open');
      document.body.classList.add('no-scroll');
    });
    const closeMobile = () => {
      el.mobileNav.classList.remove('open');
      document.body.classList.remove('no-scroll');
    };
    document.getElementById('closeMenuBtn').addEventListener('click', closeMobile);
    el.mobileNav.querySelector('.mobile-nav__backdrop').addEventListener('click', closeMobile);
    el.mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobile));

    // Shop category filter tabs
    el.filterTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      state.category = btn.dataset.category;
      el.filterTabs.querySelectorAll('.filter-tab').forEach((t) => {
        t.classList.toggle('active', t === btn);
      });
      renderProducts();
    });

    // Live search
    el.searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderProducts();
    });

    // Product grid configure buttons
    el.productGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-configure]');
      if (btn) openConfigurator(btn.dataset.configure);
    });

    // Rate tabs & quick-add
    el.rateTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-rate-tab]');
      if (!btn) return;
      state.rateTab = btn.dataset.rateTab;
      renderRateTabs();
      renderRateTable();
    });

    el.rateTableBody.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-add]');
      if (!btn) return;
      const [tabKey, idxStr] = btn.dataset.quickAdd.split(':');
      const tab = RATE_TABS[tabKey];
      const row = tab.rows[Number(idxStr)];
      if (!row) return;
      addToCart({
        title: row.desc,
        variant: tab.label + (row.unit ? ` (${row.unit})` : ''),
        unitPrice: row.price,
        qty: 1,
        image: tab.image,
      });
    });

    // Configurator Modal events
    document.getElementById('closeModalBtn').addEventListener('click', closeConfigurator);
    el.modal.querySelector('.modal__backdrop').addEventListener('click', closeConfigurator);
    el.modalVariant.addEventListener('change', updateModalTotal);
    el.modalQty.addEventListener('input', updateModalTotal);

    document.getElementById('qtyMinus').addEventListener('click', () => {
      const cur = parseInt(el.modalQty.value, 10) || 1;
      el.modalQty.value = Math.max(1, cur - 1);
      updateModalTotal();
    });
    document.getElementById('qtyPlus').addEventListener('click', () => {
      const cur = parseInt(el.modalQty.value, 10) || 1;
      el.modalQty.value = cur + 1;
      updateModalTotal();
    });

    el.modalFileInput.addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) {
        const kb = Math.max(1, Math.round(f.size / 1024));
        state.selectedFileName = `${f.name} (${kb} KB)`;
        el.modalFileLabel.innerHTML = `<strong>${escapeHtml(f.name)}</strong> · send via WhatsApp on checkout`;
      } else {
        state.selectedFileName = '';
        el.modalFileLabel.innerHTML = '<strong>Attach artwork reference</strong> (PDF, JPG, PNG, CAD)';
      }
    });

    document.getElementById('addConfiguredBtn').addEventListener('click', () => {
      const p = state.activeProduct;
      if (!p) return;
      const vIdx = Number(el.modalVariant.value) || 0;
      const variant = p.variants[vIdx] || p.variants[0];
      const qty = Math.max(1, parseInt(el.modalQty.value, 10) || 1);
      const customText = el.modalCustomText.value.trim();
      const notes = el.modalNotes.value.trim();
      const combinedNote = [customText, notes].filter(Boolean).join(' | ');

      addToCart({
        title: p.title,
        variant: variant.label,
        unitPrice: variant.price,
        qty,
        image: p.image,
        fileName: state.selectedFileName,
        note: combinedNote,
      });
      closeConfigurator();
      openCartDrawer('cart');
    });

    // Cart Drawer events
    document.getElementById('openCartBtn').addEventListener('click', () => openCartDrawer('cart'));
    document.getElementById('closeDrawerBtn').addEventListener('click', closeCartDrawer);
    el.cartDrawer.querySelector('.drawer__backdrop').addEventListener('click', closeCartDrawer);

    el.cartDrawer.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-drawer]')) {
        closeCartDrawer();
        return;
      }
      const rm = e.target.closest('[data-remove-uid]');
      if (rm) {
        state.cart = state.cart.filter((i) => i.uid !== rm.dataset.removeUid);
        saveCart();
        updateCartBadge();
        renderDrawer();
        return;
      }
      const qBtn = e.target.closest('[data-qty-delta]');
      if (qBtn) {
        const delta = Number(qBtn.dataset.qtyDelta);
        const item = state.cart.find((i) => i.uid === qBtn.dataset.uid);
        if (item) {
          item.qty += delta;
          if (item.qty < 1) {
            state.cart = state.cart.filter((i) => i.uid !== item.uid);
          }
          saveCart();
          updateCartBadge();
          renderDrawer();
        }
        return;
      }
      if (e.target.id === 'goToCheckoutBtn') {
        state.drawerView = 'checkout';
        renderDrawer();
      } else if (e.target.id === 'backToCartBtn') {
        state.drawerView = 'cart';
        renderDrawer();
      } else if (e.target.id === 'clearCartBtn') {
        state.cart = [];
        saveCart();
        updateCartBadge();
        renderDrawer();
        showToast('Bag cleared');
      } else if (e.target.id === 'copySummaryBtn' && state.lastOrder) {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(state.lastOrder.summaryText).then(() => showToast('Order summary copied'));
        }
      } else if (e.target.id === 'doneOrderBtn') {
        state.drawerView = 'cart';
        closeCartDrawer();
      }
    });

    // Delivery option toggle in checkout
    el.cartDrawer.addEventListener('change', (e) => {
      if (e.target.name === 'delivery') {
        state.deliveryId = e.target.value;
        const addrWrap = document.getElementById('addressWrap');
        if (addrWrap) {
          addrWrap.style.display = state.deliveryId === 'pickup' ? 'none' : 'flex';
        }
        // Refresh totals footer live without wiping inputs
        const subtotal = getSubtotal();
        const fee = getDeliveryFee();
        const total = subtotal + fee;
        const rows = el.drawerFoot.querySelectorAll('.totals__row');
        if (rows.length >= 3) {
          rows[1].querySelector('strong').textContent = fee === 0 ? 'Free' : formatPKR(fee);
          rows[2].querySelector('strong').textContent = formatPKR(total);
        }
      }
    });

    // Checkout form submit
    el.cartDrawer.addEventListener('submit', (e) => {
      if (e.target.id !== 'checkoutForm') return;
      e.preventDefault();
      const name = document.getElementById('custName').value.trim();
      const phone = document.getElementById('custPhone').value.trim();
      const email = document.getElementById('custEmail').value.trim();
      const address = document.getElementById('custAddress').value.trim();
      const payment = document.getElementById('custPayment').value;
      const notes = document.getElementById('custNotes').value.trim();

      if (state.deliveryId !== 'pickup' && !address) {
        showToast('Please enter your delivery address');
        document.getElementById('custAddress').focus();
        return;
      }

      const delOpt = DELIVERY_OPTIONS.find((d) => d.id === state.deliveryId) || DELIVERY_OPTIONS[0];
      const subtotal = getSubtotal();
      const rand = Math.floor(1000 + Math.random() * 9000);
      const orderId = `PP-${new Date().getFullYear()}-${rand}`;

      const order = {
        id: orderId,
        customerName: name,
        phone,
        email,
        deliveryLabel: delOpt.label,
        deliveryFee: delOpt.fee,
        address,
        payment,
        notes,
        items: state.cart.map((c) => ({ ...c })),
        subtotal,
        total: subtotal + delOpt.fee,
      };
      order.summaryText = buildOrderSummary(order);
      state.lastOrder = order;
      state.cart = [];
      saveCart();
      updateCartBadge();
      state.drawerView = 'confirmed';
      renderDrawer();
    });

    // Keyboard Escape closes overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (el.modal.classList.contains('open')) closeConfigurator();
        else if (el.cartDrawer.classList.contains('open')) closeCartDrawer();
        else if (el.mobileNav.classList.contains('open')) closeMobile();
      }
    });
  }

  /* ── Subtle IntersectionObserver Reveals ── */
  function initReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((i) => i.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    items.forEach((i) => io.observe(i));
  }

  /* ── Init ── */
  renderProducts();
  renderRateTabs();
  renderRateTable();
  renderFleet();
  updateCartBadge();
  bindEvents();
  initReveals();
})();
