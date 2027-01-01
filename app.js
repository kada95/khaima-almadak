/**
 * خيمة المذاق للأكل التقليدي — التطبيق التفاعلي
 *
 * ملاحظة لصاحب المطعم:
 * عدّل بيانات التواصل أدناه وسيتم تحديث الموقع وزر إرسال الطلبات عبر واتساب تلقائياً.
 */
const RESTAURANT_CONFIG = {
  name: 'خيمة المذاق للأكل التقليدي',
  whatsappNumber: '213662549332',
  phoneDisplay: '0662 54 93 32',
  addressDisplay: 'عرض موقع المطعم على خرائط Google',
  mapUrl: 'https://maps.app.goo.gl/JT4SpN2RnQRfA4YVA',
  hoursDisplay: 'يومياً من 12:00 ظهراً إلى 23:00 ليلاً',
  deliveryFee: null,  // ضع رقماً بالدينار إن أردت احتساب رسوم توصيل ثابتة، أو null لعرض "تُحدَّد عند التأكيد"
  currency: 'د.ج',
};

const CATEGORIES = [
  { id: 'all', label: 'الكل' },
  { id: 'starters', label: 'مقبلات وشوربات' },
  { id: 'heritage', label: 'أطباق شعبية وتقليدية' },
  { id: 'mains', label: 'طواجن ولحوم' },
];

/**
 * جميع الأطباق الـ 16 المطابقة تماماً لقائمة خيمة المذاق الأصلية
 */
const MENU_ITEMS = [
  // Row 1 — starters & sides
  {
    id: 'harira',
    name: 'حريرة',
    price: 200,
    category: 'starters',
    image: 'assets/harira.webp',
    description: 'حساء تقليدي غني بالتوابل والأعشاب الطازجة، يُقدّم ساخناً مع شرائح الليمون والبقدونس.',
    ingredients: ['خضار طازجة', 'بقوليات', 'توابل تقليدية', 'كزبرة وبقدونس', 'ليمون'],
    tags: ['popular'],
    options: [
      { id: 'std', label: 'حجم عادي', delta: 0 },
      { id: 'lrg', label: 'وعاء عائلي', delta: 300 },
    ],
  },
  {
    id: 'bourek',
    name: 'بوراك',
    price: 150,
    category: 'starters',
    image: 'assets/bourek.webp',
    description: 'رقائق ذهبية مقرمشة محشوة بعناية ومقلية حتى الكمال، مثالية كمقبّل دافئ.',
    ingredients: ['أوراق الديول', 'حشوة تقليدية', 'بقدونس', 'ليمون'],
    tags: ['popular'],
    options: [
      { id: 'std', label: 'حصة عادية', delta: 0 },
      { id: 'dbl', label: 'حصة مزدوجة', delta: 150 },
    ],
  },
  {
    id: 'salata',
    name: 'سلاطة',
    price: 200,
    category: 'starters',
    image: 'assets/salata.webp',
    description: 'سلطة مشكلة منعشة من الطماطم والخيار والجزر المبشور والبصل والزيتون الأسود.',
    ingredients: ['طماطم', 'خيار', 'جزر', 'بصل أحمر', 'زيتون أسود', 'ليمون'],
    tags: ['veg'],
    options: [
      { id: 'std', label: 'حجم عادي', delta: 0 },
      { id: 'lrg', label: 'صحن عائلي', delta: 200 },
    ],
  },
  {
    id: 'hmiss',
    name: 'حميص',
    price: 200,
    category: 'starters',
    image: 'assets/hmiss.webp',
    description: 'فلفل وطماطم مشوية على الطريقة التقليدية وممزوجة بزيت الزيتون والأعشاب.',
    ingredients: ['فلفل مشوي', 'طماطم مشوية', 'ثوم', 'زيت زيتون', 'أعشاب'],
    tags: ['spicy', 'veg'],
    options: [
      { id: 'mild', label: 'حرارة خفيفة', delta: 0 },
      { id: 'hot', label: 'حار تقليدي', delta: 0 },
    ],
  },

  // Row 2 — heritage dishes
  {
    id: 'zfiti',
    name: 'زفيطي',
    price: 500,
    category: 'heritage',
    image: 'assets/zfiti.webp',
    description: 'طبق تراثي أصيل يُحضّر ويُقدّم في المهراس الخشبي التقليدي مع الفلفل والكزبرة والنعناع.',
    ingredients: ['كسرة تقليدية', 'فلفل حار', 'طماطم', 'ثوم', 'كزبرة ونعناع'],
    tags: ['popular', 'spicy', 'veg'],
    options: [
      { id: 'med', label: 'متوسط الحرارة', delta: 0 },
      { id: 'hot', label: 'حار أصيل', delta: 0 },
    ],
  },
  {
    id: 'chakhchoukha',
    name: 'شخشوخة',
    price: 500,
    category: 'heritage',
    image: 'assets/chakhchoukha.webp',
    description: 'رقائق خبز تقليدي مشربة بمرق أحمر غني بالتوابل ومزينة بالبصل والأعشاب والفلفل.',
    ingredients: ['رقائق الشخشوخة', 'مرق أحمر متبّل', 'خضار', 'بصل', 'أعشاب'],
    tags: ['popular', 'spicy'],
    options: [
      { id: 'std', label: 'حجم عادي', delta: 0 },
      { id: 'hot', label: 'مع إضافة هريسة', delta: 0 },
    ],
  },
  {
    id: 'doubara',
    name: 'دوبارة',
    price: 400,
    category: 'heritage',
    image: 'assets/doubara.webp',
    description: 'حمص وفول في مرق أحمر حار غني بالكمون وزيت الزيتون، يُقدّم مع الليمون والفلفل.',
    ingredients: ['حمص', 'فول', 'صلصة طماطم متبلة', 'فلفل حار', 'ليمون', 'زيت زيتون'],
    tags: ['spicy', 'veg'],
    options: [
      { id: 'med', label: 'حرارة متوسطة', delta: 0 },
      { id: 'hot', label: 'حار جداً', delta: 0 },
    ],
  },
  {
    id: 'rechta',
    name: 'رشتة',
    price: 650,
    category: 'heritage',
    image: 'assets/rechta.webp',
    description: 'شعيرية تقليدية مبخّرة بنكهة القرفة، مُقدّمة مع الحمص والخضار وقطعة دجاج محمّرة.',
    ingredients: ['عجينة الرشتة', 'حمص', 'خضار موسمية', 'دجاج محمر', 'بهارات تقليدية'],
    tags: ['popular'],
    options: [
      { id: 'std', label: 'طبق فردي', delta: 0 },
      { id: 'lrg', label: 'طبق عائلي', delta: 650 },
    ],
  },

  // Row 3 — mains & couscous
  {
    id: 'mthawem',
    name: 'مثوم',
    price: 650,
    category: 'mains',
    image: 'assets/mthawem.webp',
    description: 'كرات لحم متبّلة بالثوم والكمون في صلصة غنية، تُقدّم مع البطاطا المقلية وشريحة ليمون.',
    ingredients: ['كرات لحم', 'مرق متبل بالثوم', 'بطاطا مقلية', 'ليمون', 'بقدونس'],
    tags: [],
    options: [
      { id: 'std', label: 'طبق فردي', delta: 0 },
      { id: 'lrg', label: 'طبق عائلي', delta: 600 },
    ],
  },
  {
    id: 'zitoune',
    name: 'زيتون',
    price: 800,
    category: 'mains',
    image: 'assets/zitoune.webp',
    description: 'طاجين دجاج مطهو على نار هادئة مع الزيتون الأخضر والحمص وشرائح الليمون.',
    ingredients: ['دجاج محمر', 'زيتون أخضر', 'حمص', 'صلصة تقليدية', 'ليمون'],
    tags: [],
    options: [
      { id: 'std', label: 'طبق فردي', delta: 0 },
      { id: 'lrg', label: 'طبق عائلي', delta: 700 },
    ],
  },
  {
    id: 'couscous',
    name: 'كسكس',
    price: 750,
    category: 'heritage',
    image: 'assets/couscous.webp',
    description: 'كسكس مفتول ومبخّر مع الحمص والخضار المطهوة في مرق أحمر تقليدي شهي.',
    ingredients: ['سميد كسكس', 'حمص', 'كوسة وجزر وفلفل', 'مرق أحمر تقليدي'],
    tags: ['popular'],
    options: [
      { id: 'std', label: 'طبق فردي', delta: 0 },
      { id: 'lrg', label: 'قصعة عائلية', delta: 750 },
    ],
  },
  {
    id: 'cuisse',
    name: 'كويس',
    price: 400,
    category: 'mains',
    image: 'assets/cuisse.webp',
    description: 'فخذ دجاج متبّل بتتبيلة الخيمة الخاصة ومحمّر حتى يصبح ذهبياً وطرياً من الداخل.',
    ingredients: ['فخذ دجاج', 'تتبيلة أعشاب وبهارات', 'بقدونس طازج'],
    tags: [],
    options: [
      { id: 'std', label: 'قطعة واحدة', delta: 0 },
      { id: 'frt', label: 'مع طبق فريت', delta: 200 },
    ],
  },

  // Row 4 — royal meats & sides
  {
    id: 'lhem_mfawar',
    name: 'لحم مفور',
    price: 1800,
    category: 'mains',
    image: 'assets/lhem_mfawar.webp',
    description: 'لحم غنم مبخّر على الطريقة التقليدية حتى يذوب طراوةً، يُقدّم مع البطاطا المقلية والخضار الطازجة.',
    ingredients: ['لحم غنم مبخّر', 'كمون وتوابل', 'بطاطا مقلية', 'خيار وطماطم وبصل'],
    tags: ['popular'],
    options: [
      { id: 'std', label: 'حصة فردية', delta: 0 },
      { id: 'fam', label: 'حصة مزدوجة', delta: 1600 },
    ],
  },
  {
    id: 'tanjia',
    name: 'طنجية',
    price: 1500,
    category: 'mains',
    image: 'assets/tanjia.webp',
    description: 'لحم مطهو ببطء في قدر الطنجية الفخاري التقليدي بتتبيلة غنية، مع لمسة ليمون ونعناع.',
    ingredients: ['لحم طري', 'ثوم وتوابل أصيلة', 'سمن بلدي', 'ليمون', 'نعناع'],
    tags: ['popular'],
    options: [
      { id: 'std', label: 'طنجية فردية', delta: 0 },
      { id: 'fam', label: 'طنجية كبيرة', delta: 1400 },
    ],
  },
  {
    id: 'djelbana',
    name: 'جلبانة',
    price: 650,
    category: 'mains',
    image: 'assets/djelbana.webp',
    description: 'مرق بازلاء وجزر مطهو على مهل مع كرات لحم محمّرة ومتبّلة بنكهة منزلية دافئة.',
    ingredients: ['جلبانة (بازلاء)', 'جزر', 'كرات لحم', 'مرق متبّل'],
    tags: [],
    options: [
      { id: 'std', label: 'طبق فردي', delta: 0 },
      { id: 'lrg', label: 'طبق عائلي', delta: 600 },
    ],
  },
  {
    id: 'frites',
    name: 'فريت',
    price: 200,
    category: 'starters',
    image: 'assets/frites.webp',
    description: 'بطاطا مقلية ذهبية ومقرمشة، مزيّنة برشة بقدونس طازج وتُقدّم ساخنة.',
    ingredients: ['بطاطا طازجة', 'ملح', 'بقدونس'],
    tags: ['veg'],
    options: [
      { id: 'std', label: 'حجم عادي', delta: 0 },
      { id: 'lrg', label: 'حجم كبير', delta: 100 },
    ],
  },
];

/* ==========================================================================
   State
   ========================================================================== */
const CART_STORAGE_KEY = 'khaima_almadak_cart_v1';

const state = {
  category: 'all',
  search: '',
  tags: new Set(),
  sort: 'default',
  orderType: 'pickup', // 'pickup' | 'delivery' | 'dinein'
  cart: loadCart(),
  activeDish: null,
  modalOptionId: null,
  modalQty: 1,
  resSeating: 'خيمة تقليدية',
  resTime: '13:30',
  resGuests: 4,
};

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota errors
  }
}

function formatPrice(amount) {
  return `${Number(amount).toLocaleString('en-US')} ${RESTAURANT_CONFIG.currency}`;
}

function getCategoryLabel(catId) {
  const found = CATEGORIES.find((c) => c.id === catId);
  return found ? found.label : '';
}

/* ==========================================================================
   DOM Elements
   ========================================================================== */
const els = {
  navLinks: document.getElementById('nav-links'),
  menuToggle: document.getElementById('menu-toggle-btn'),
  categoryTabs: document.getElementById('category-tabs'),
  quickTags: document.getElementById('quick-tags'),
  menuSearch: document.getElementById('menu-search'),
  menuSort: document.getElementById('menu-sort'),
  resultsCount: document.getElementById('results-count'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  menuGrid: document.getElementById('menu-grid'),
  backdrop: document.getElementById('backdrop'),
  dishModal: document.getElementById('dish-modal'),
  dishModalContent: document.getElementById('dish-modal-content'),
  modalCloseBtn: document.getElementById('modal-close-btn'),
  cartDrawer: document.getElementById('cart-drawer'),
  openCartBtn: document.getElementById('open-cart-btn'),
  cartCloseBtn: document.getElementById('cart-close-btn'),
  cartBody: document.getElementById('cart-body'),
  cartFooter: document.getElementById('cart-footer'),
  navCartCount: document.getElementById('nav-cart-count'),
  cartSubtotal: document.getElementById('cart-subtotal'),
  cartFeeRow: document.getElementById('cart-fee-row'),
  cartFee: document.getElementById('cart-fee'),
  cartTotal: document.getElementById('cart-total'),
  checkoutBtn: document.getElementById('checkout-btn'),
  mobileCartBar: document.getElementById('mobile-cart-bar'),
  mobileCartSummary: document.getElementById('mobile-cart-summary'),
  mobileCartTotal: document.getElementById('mobile-cart-total'),
  toast: document.getElementById('toast'),
  resForm: document.getElementById('reservation-form'),
  resConfirmation: document.getElementById('reservation-confirmation'),
  resDate: document.getElementById('res-date'),
  resName: document.getElementById('res-name'),
  resPhone: document.getElementById('res-phone'),
  resNotes: document.getElementById('res-notes'),
  resError: document.getElementById('res-error'),
  guestMinus: document.getElementById('guest-minus'),
  guestPlus: document.getElementById('guest-plus'),
  guestDisplay: document.getElementById('guest-display'),
  seatingOptions: document.getElementById('seating-options'),
  timeSlots: document.getElementById('time-slots'),
};

/* ==========================================================================
   Toast Notification
   ========================================================================== */
let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove('show');
  }, 2600);
}

/* ==========================================================================
   Initialize Config Info
   ========================================================================== */
function hydrateRestaurantInfo() {
  document.getElementById('current-year').textContent = new Date().getFullYear();
  const addressEl = document.getElementById('info-address');
  if (addressEl) {
    const addrItem = addressEl.closest('li');
    if (RESTAURANT_CONFIG.addressDisplay) {
      if (RESTAURANT_CONFIG.mapUrl) {
        addressEl.innerHTML = `<a href="${RESTAURANT_CONFIG.mapUrl}" target="_blank" rel="noopener" style="font-weight:700; color:var(--burgundy);">📍 ${RESTAURANT_CONFIG.addressDisplay}</a>`;
      } else {
        addressEl.textContent = RESTAURANT_CONFIG.addressDisplay;
      }
      if (addrItem) addrItem.hidden = false;
    } else if (addrItem) {
      addrItem.hidden = true;
    }
  }
  const phoneEl = document.getElementById('info-phone');
  if (phoneEl && RESTAURANT_CONFIG.phoneDisplay) {
    const telNum = RESTAURANT_CONFIG.whatsappNumber ? `+${RESTAURANT_CONFIG.whatsappNumber}` : RESTAURANT_CONFIG.phoneDisplay.replace(/\s+/g, '');
    phoneEl.innerHTML = `<a href="tel:${telNum}" dir="ltr" style="font-weight:700; color:var(--burgundy); display:inline-block;">${RESTAURANT_CONFIG.phoneDisplay}</a>`;
  }
  const waBtn = document.getElementById('info-whatsapp-btn');
  if (waBtn) {
    if (RESTAURANT_CONFIG.whatsappNumber) {
      waBtn.href = `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}`;
      waBtn.hidden = false;
    } else {
      waBtn.hidden = true;
    }
  }
  const callBtn = document.getElementById('info-call-btn');
  if (callBtn) {
    if (RESTAURANT_CONFIG.phoneDisplay) {
      const telNum = RESTAURANT_CONFIG.whatsappNumber ? `+${RESTAURANT_CONFIG.whatsappNumber}` : RESTAURANT_CONFIG.phoneDisplay.replace(/\s+/g, '');
      callBtn.href = `tel:${telNum}`;
      callBtn.hidden = false;
    } else {
      callBtn.hidden = true;
    }
  }
  if (RESTAURANT_CONFIG.hoursDisplay) {
    document.getElementById('info-hours').textContent = RESTAURANT_CONFIG.hoursDisplay;
  }
  const footerPhone = document.getElementById('footer-phone');
  if (footerPhone && RESTAURANT_CONFIG.phoneDisplay) {
    const telNum = RESTAURANT_CONFIG.whatsappNumber ? `+${RESTAURANT_CONFIG.whatsappNumber}` : RESTAURANT_CONFIG.phoneDisplay.replace(/\s+/g, '');
    footerPhone.href = `tel:${telNum}`;
    footerPhone.textContent = RESTAURANT_CONFIG.phoneDisplay;
    footerPhone.hidden = false;
  }
  const ownerNote = document.querySelector('.owner-note');
  if (ownerNote && RESTAURANT_CONFIG.phoneDisplay && RESTAURANT_CONFIG.hoursDisplay) {
    ownerNote.hidden = true;
  }
  const today = new Date();
  const isoToday = today.toISOString().split('T')[0];
  els.resDate.value = isoToday;
  els.resDate.min = isoToday;
}

/* ==========================================================================
   Menu Rendering & Filtering
   ========================================================================== */
function renderCategories() {
  els.categoryTabs.innerHTML = CATEGORIES.map((cat) => {
    const count = cat.id === 'all'
      ? MENU_ITEMS.length
      : MENU_ITEMS.filter((item) => item.category === cat.id).length;
    const active = state.category === cat.id;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${active}"
        class="cat-tab ${active ? 'active' : ''}"
        data-category="${cat.id}"
      >
        <span>${cat.label}</span>
        <span class="cat-count">${count}</span>
      </button>
    `;
  }).join('');
}

function getFilteredDishes() {
  const q = state.search.trim().toLowerCase();
  let list = MENU_ITEMS.filter((item) => {
    if (state.category !== 'all' && item.category !== state.category) return false;
    if (q) {
      const hay = `${item.name} ${item.description} ${item.ingredients.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    for (const tag of state.tags) {
      if (!item.tags.includes(tag)) return false;
    }
    return true;
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function getSimpleCartQty(dishId) {
  return state.cart
    .filter((entry) => entry.dishId === dishId)
    .reduce((sum, entry) => sum + entry.qty, 0);
}

function renderMenu() {
  const dishes = getFilteredDishes();
  const hasFilter = state.category !== 'all' || state.search.trim() !== '' || state.tags.size > 0 || state.sort !== 'default';
  els.resultsCount.textContent = dishes.length === 1
    ? 'عرض طبق واحد'
    : `عرض ${dishes.length} ${dishes.length >= 3 && dishes.length <= 10 ? 'أطباق' : 'طبقاً'}`;
  els.resetFiltersBtn.hidden = !hasFilter;

  if (dishes.length === 0) {
    els.menuGrid.innerHTML = `
      <div class="empty-state">
        <h3>لم نجد طبقاً مطابقاً</h3>
        <p>جرّب البحث بكلمة أخرى أو إعادة ضبط خيارات التصفية.</p>
        <button type="button" class="btn btn-outline-dark" id="empty-reset-btn">عرض جميع الأطباق</button>
      </div>
    `;
    const btn = document.getElementById('empty-reset-btn');
    if (btn) btn.addEventListener('click', resetFilters);
    return;
  }

  els.menuGrid.innerHTML = dishes.map((item) => {
    const qty = getSimpleCartQty(item.id);
    const leftBadge = item.tags.includes('spicy')
      ? `<span class="badge badge-spicy">حار</span>`
      : item.tags.includes('veg')
        ? `<span class="badge badge-veg">نباتي</span>`
        : '<span></span>';
    const rightBadge = item.tags.includes('popular')
      ? `<span class="badge badge-popular">الأكثر طلباً</span>`
      : '<span></span>';

    const actionHtml = qty > 0
      ? `
        <div class="qty-control" aria-label="كمية ${item.name} في السلة">
          <button type="button" data-action="dec" data-id="${item.id}" aria-label="إنقاص ${item.name}">−</button>
          <span>${qty}</span>
          <button type="button" data-action="inc" data-id="${item.id}" aria-label="زيادة ${item.name}">+</button>
        </div>
      `
      : `
        <button type="button" class="btn-add" data-action="add" data-id="${item.id}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          أضف للسلة
        </button>
      `;

    return `
      <article class="dish-card" id="dish-${item.id}">
        <div class="dish-badges">
          ${rightBadge}
          ${leftBadge}
        </div>

        <button type="button" class="dish-photo-btn" data-action="detail" data-id="${item.id}" aria-label="عرض تفاصيل طبق ${item.name}">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
        </button>

        <div class="dish-plate" data-action="detail" data-id="${item.id}" role="button" tabindex="0" aria-label="تفاصيل ${item.name} بسعر ${formatPrice(item.price)}">
          <span class="dish-plate-name">${item.name}</span>
          <span class="dish-plate-price">${formatPrice(item.price)}</span>
        </div>

        <p class="dish-desc">${item.description}</p>

        <div class="dish-actions">
          ${actionHtml}
          <button type="button" class="btn-info" data-action="detail" data-id="${item.id}" aria-label="تفاصيل وخيارات ${item.name}" title="التفاصيل والخيارات">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function resetFilters() {
  state.category = 'all';
  state.search = '';
  state.tags.clear();
  state.sort = 'default';
  els.menuSearch.value = '';
  els.menuSort.value = 'default';
  els.quickTags.querySelectorAll('.tag-toggle').forEach((btn) => {
    btn.classList.remove('active');
    btn.setAttribute('aria-pressed', 'false');
  });
  renderCategories();
  renderMenu();
}

/* ==========================================================================
   Cart Logic
   ========================================================================== */
function bumpCartBadge() {
  els.openCartBtn.classList.remove('bump');
  void els.openCartBtn.offsetWidth;
  els.openCartBtn.classList.add('bump');
}

function addToCart(dishId, optionId = null, qty = 1, note = '') {
  const dish = MENU_ITEMS.find((d) => d.id === dishId);
  if (!dish) return;
  const chosenOption = (dish.options && dish.options.find((o) => o.id === optionId)) || dish.options[0];
  const unitPrice = dish.price + (chosenOption ? chosenOption.delta : 0);
  const cleanNote = note.trim();
  const key = `${dish.id}__${chosenOption ? chosenOption.id : 'std'}__${cleanNote}`;

  const existing = state.cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key,
      dishId: dish.id,
      name: dish.name,
      image: dish.image,
      optionLabel: chosenOption ? chosenOption.label : '',
      note: cleanNote,
      unitPrice,
      qty,
    });
  }
  saveCart();
  updateCartUI();
  renderMenu();
  bumpCartBadge();
  showToast(`تمت إضافة «${dish.name}» إلى سلة الطلبات`);
}

function decrementDishQuick(dishId) {
  for (let i = state.cart.length - 1; i >= 0; i -= 1) {
    if (state.cart[i].dishId === dishId) {
      state.cart[i].qty -= 1;
      if (state.cart[i].qty <= 0) {
        state.cart.splice(i, 1);
      }
      break;
    }
  }
  saveCart();
  updateCartUI();
  renderMenu();
}

function updateCartItemQty(key, delta) {
  const idx = state.cart.findIndex((c) => c.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveCart();
  updateCartUI();
  renderMenu();
}

function removeCartItem(key) {
  state.cart = state.cart.filter((c) => c.key !== key);
  saveCart();
  updateCartUI();
  renderMenu();
}

function getCartTotals() {
  const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const deliveryCost = state.orderType === 'delivery' && typeof RESTAURANT_CONFIG.deliveryFee === 'number'
    ? RESTAURANT_CONFIG.deliveryFee
    : 0;
  return { itemCount, subtotal, deliveryCost, total: subtotal + deliveryCost };
}

function updateCartUI() {
  const { itemCount, subtotal, deliveryCost, total } = getCartTotals();
  els.navCartCount.textContent = itemCount;

  // Mobile floating cart bar
  if (itemCount > 0) {
    els.mobileCartBar.classList.add('has-items');
    document.body.classList.add('has-mobile-bar');
    els.mobileCartSummary.textContent = itemCount === 1 ? 'طبق واحد في السلة' : `${itemCount} أطباق في السلة`;
    els.mobileCartTotal.textContent = `${formatPrice(total)} — عرض السلة`;
  } else {
    els.mobileCartBar.classList.remove('has-items');
    document.body.classList.remove('has-mobile-bar');
  }

  if (state.cart.length === 0) {
    els.cartFooter.hidden = true;
    els.cartBody.innerHTML = `
      <div class="cart-empty">
        <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <h3>سلتك فارغة حالياً</h3>
        <p>أضف أطباقك التقليدية المفضّلة من القائمة لتجهيز طلبك.</p>
        <button type="button" class="btn btn-outline-dark" id="empty-browse-btn">تصفّح القائمة</button>
      </div>
    `;
    const btn = document.getElementById('empty-browse-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        closeOverlays();
        document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
      });
    }
    return;
  }

  els.cartFooter.hidden = false;
  els.cartSubtotal.textContent = formatPrice(subtotal);
  if (state.orderType === 'delivery') {
    els.cartFeeRow.hidden = false;
    els.cartFee.textContent = typeof RESTAURANT_CONFIG.deliveryFee === 'number'
      ? formatPrice(deliveryCost)
      : 'تُحدَّد عند التأكيد';
  } else {
    els.cartFeeRow.hidden = true;
  }
  els.cartTotal.textContent = formatPrice(total);

  const itemsHtml = state.cart.map((item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <p class="cart-item-title">${item.name}</p>
        <p class="cart-item-meta">${item.optionLabel}${item.note ? ` • ${item.note}` : ''}</p>
        <div class="cart-item-price">${formatPrice(item.unitPrice * item.qty)}</div>
      </div>
      <div class="cart-item-controls">
        <div class="mini-qty">
          <button type="button" data-cart-action="dec" data-key="${encodeURIComponent(item.key)}" aria-label="إنقاص">−</button>
          <span>${item.qty}</span>
          <button type="button" data-cart-action="inc" data-key="${encodeURIComponent(item.key)}" aria-label="زيادة">+</button>
        </div>
        <button type="button" class="remove-btn" data-cart-action="remove" data-key="${encodeURIComponent(item.key)}">حذف</button>
      </div>
    </div>
  `).join('');

  const extraField = state.orderType === 'delivery'
    ? `<div class="form-group"><label class="form-label" for="co-address">عنوان التوصيل</label><input type="text" id="co-address" class="form-input" placeholder="الحي، الشارع، رقم العمارة..." /></div>`
    : state.orderType === 'dinein'
      ? `<div class="form-group"><label class="form-label" for="co-address">رقم الطاولة أو وقت الوصول</label><input type="text" id="co-address" class="form-input" placeholder="مثال: طاولة 4 أو الوصول 13:30" /></div>`
      : '';

  const preservedName = document.getElementById('co-name')?.value || '';
  const preservedPhone = document.getElementById('co-phone')?.value || '';
  const preservedAddr = document.getElementById('co-address')?.value || '';

  els.cartBody.innerHTML = `
    ${itemsHtml}
    <div class="cart-checkout-form">
      <div class="form-label">طريقة الاستلام</div>
      <div class="order-type-tabs" role="tablist">
        <button type="button" class="order-type-btn ${state.orderType === 'pickup' ? 'active' : ''}" data-order-type="pickup">استلام من المطعم</button>
        <button type="button" class="order-type-btn ${state.orderType === 'delivery' ? 'active' : ''}" data-order-type="delivery">توصيل للمنزل</button>
        <button type="button" class="order-type-btn ${state.orderType === 'dinein' ? 'active' : ''}" data-order-type="dinein">داخل المطعم</button>
      </div>

      <div class="form-group">
        <label class="form-label" for="co-name">الاسم</label>
        <input type="text" id="co-name" class="form-input" placeholder="اسم صاحب الطلب" value="${escapeAttr(preservedName)}" />
      </div>
      <div class="form-group">
        <label class="form-label" for="co-phone">رقم الهاتف</label>
        <input type="tel" id="co-phone" class="form-input" placeholder="05XX XX XX XX" dir="ltr" value="${escapeAttr(preservedPhone)}" />
      </div>
      ${extraField}
      <div class="form-error" id="co-error" role="alert"></div>
    </div>
  `;

  if (preservedAddr && document.getElementById('co-address')) {
    document.getElementById('co-address').value = preservedAddr;
  }
}

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function handleCheckout() {
  if (state.cart.length === 0) return;
  const name = (document.getElementById('co-name')?.value || '').trim();
  const phone = (document.getElementById('co-phone')?.value || '').trim();
  const address = (document.getElementById('co-address')?.value || '').trim();
  const errEl = document.getElementById('co-error');

  if (!name) {
    errEl.textContent = 'يرجى إدخال اسم صاحب الطلب.';
    document.getElementById('co-name').focus();
    return;
  }
  if (!phone || phone.replace(/\D/g, '').length < 8) {
    errEl.textContent = 'يرجى إدخال رقم هاتف صحيح.';
    document.getElementById('co-phone').focus();
    return;
  }
  if (state.orderType === 'delivery' && !address) {
    errEl.textContent = 'يرجى إدخال عنوان التوصيل.';
    document.getElementById('co-address').focus();
    return;
  }

  errEl.textContent = '';
  const { total } = getCartTotals();
  const orderCode = `KM-${Math.floor(1000 + Math.random() * 9000)}`;
  const typeLabel = state.orderType === 'delivery'
    ? 'توصيل للمنزل'
    : state.orderType === 'dinein'
      ? 'تناول داخل المطعم'
      : 'استلام من المطعم';

  const summaryLines = [
    `طلب جديد من ${RESTAURANT_CONFIG.name}`,
    `رقم الطلب: \u2066#${orderCode}\u2069`,
    `الاسم: ${name}`,
    `الهاتف: \u2066${phone}\u2069`,
    `الطريقة: ${typeLabel}`,
    address ? `العنوان/الطاولة: ${address}` : null,
    '------------------',
    ...state.cart.map((i) => `• ${i.name} (${i.optionLabel}) × ${i.qty} = ${formatPrice(i.unitPrice * i.qty)}${i.note ? ` [${i.note}]` : ''}`),
    '------------------',
    `الإجمالي: ${formatPrice(total)}`,
  ].filter(Boolean).join('\n');

  const waUrl = RESTAURANT_CONFIG.whatsappNumber
    ? `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(summaryLines)}`
    : null;

  els.cartFooter.hidden = true;
  els.cartBody.innerHTML = `
    <div class="confirmation-box">
      <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#1f6b3d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <h3>تم تجهيز طلبك بنجاح!</h3>
      <div class="conf-code">#${orderCode}</div>
      <div class="conf-summary" style="white-space: pre-line;">${escapeAttr(summaryLines)}</div>
      <div style="display: grid; gap: 8px;">
        ${waUrl ? `<a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-primary">إرسال عبر واتساب</a>` : ''}
        <button type="button" class="btn btn-gold" id="copy-order-btn">نسخ تفاصيل الطلب</button>
        <button type="button" class="btn btn-outline-dark" id="new-order-btn">بدء طلب جديد</button>
      </div>
    </div>
  `;
  els.cartBody.scrollTop = 0;

  document.getElementById('copy-order-btn').addEventListener('click', () => copyText(summaryLines, 'تم نسخ تفاصيل الطلب بنجاح!'));
  document.getElementById('new-order-btn').addEventListener('click', () => {
    state.cart = [];
    saveCart();
    updateCartUI();
    renderMenu();
    closeOverlays();
  });

  showToast(`تم تسجيل الطلب \u2066#${orderCode}\u2069`);
}

/* ==========================================================================
   Dish Detail Modal
   ========================================================================== */
function openDishModal(dishId) {
  const dish = MENU_ITEMS.find((d) => d.id === dishId);
  if (!dish) return;
  state.activeDish = dish;
  state.modalOptionId = dish.options[0].id;
  state.modalQty = 1;

  renderDishModalBody();
  els.dishModal.hidden = false;
  requestAnimationFrame(() => {
    els.backdrop.classList.add('open');
    els.dishModal.classList.add('open');
  });
  document.body.style.overflow = 'hidden';
}

function renderDishModalBody() {
  const dish = state.activeDish;
  if (!dish) return;
  const opt = dish.options.find((o) => o.id === state.modalOptionId) || dish.options[0];
  const unitPrice = dish.price + opt.delta;
  const totalPrice = unitPrice * state.modalQty;

  els.dishModalContent.innerHTML = `
    <div class="modal-header-art">
      <div class="modal-img-wrap">
        <img src="${dish.image}" alt="${dish.name}" />
      </div>
      <h2 class="modal-title" id="modal-dish-title">${dish.name}</h2>
      <span class="modal-cat">${getCategoryLabel(dish.category)}</span>
    </div>

    <div class="modal-body">
      <p class="modal-desc">${dish.description}</p>

      <div class="ingredients-wrap">
        <p class="ingredients-title">المكوّنات الأساسية</p>
        <div class="ingredients-list">
          ${dish.ingredients.map((ing) => `<span class="ingredient-chip">${ing}</span>`).join('')}
        </div>
      </div>

      <div class="ingredients-wrap">
        <p class="ingredients-title">اختر الحجم / طريقة التحضير</p>
        <div class="option-pills" id="modal-options">
          ${dish.options.map((o) => `
            <button type="button" class="option-pill ${o.id === opt.id ? 'active' : ''}" data-opt-id="${o.id}">
              ${o.label} ${o.delta > 0 ? `(+${formatPrice(o.delta)})` : ''}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="modal-note">ملاحظة خاصة للمطبخ (اختياري)</label>
        <input type="text" id="modal-note" class="form-input" placeholder="مثال: بدون بصل، إضافة ليمون..." />
      </div>

      <div class="modal-footer">
        <div class="guest-stepper">
          <button type="button" id="modal-qty-minus" aria-label="إنقاص الكمية">−</button>
          <span id="modal-qty-val">${state.modalQty}</span>
          <button type="button" id="modal-qty-plus" aria-label="زيادة الكمية">+</button>
        </div>
        <button type="button" class="btn btn-primary" style="flex: 1;" id="modal-add-btn">
          أضف للسلة — ${formatPrice(totalPrice)}
        </button>
      </div>
    </div>
  `;

  document.getElementById('modal-options').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-opt-id]');
    if (!btn) return;
    state.modalOptionId = btn.dataset.optId;
    const savedNote = document.getElementById('modal-note')?.value || '';
    renderDishModalBody();
    const noteEl = document.getElementById('modal-note');
    if (noteEl) noteEl.value = savedNote;
  });

  document.getElementById('modal-qty-minus').addEventListener('click', () => {
    if (state.modalQty > 1) {
      state.modalQty -= 1;
      updateModalTotalButton();
    }
  });

  document.getElementById('modal-qty-plus').addEventListener('click', () => {
    if (state.modalQty < 20) {
      state.modalQty += 1;
      updateModalTotalButton();
    }
  });

  document.getElementById('modal-add-btn').addEventListener('click', () => {
    const note = document.getElementById('modal-note')?.value || '';
    addToCart(dish.id, state.modalOptionId, state.modalQty, note);
    closeOverlays();
  });
}

function updateModalTotalButton() {
  const dish = state.activeDish;
  if (!dish) return;
  const opt = dish.options.find((o) => o.id === state.modalOptionId) || dish.options[0];
  document.getElementById('modal-qty-val').textContent = state.modalQty;
  document.getElementById('modal-add-btn').textContent = `أضف للسلة — ${formatPrice((dish.price + opt.delta) * state.modalQty)}`;
}

/* ==========================================================================
   Overlays Control
   ========================================================================== */
function openCartDrawer() {
  updateCartUI();
  els.backdrop.classList.add('open');
  els.cartDrawer.classList.add('open');
  els.cartDrawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeOverlays() {
  els.backdrop.classList.remove('open');
  els.dishModal.classList.remove('open');
  els.cartDrawer.classList.remove('open');
  els.cartDrawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  setTimeout(() => {
    if (!els.dishModal.classList.contains('open')) {
      els.dishModal.hidden = true;
    }
  }, 260);
}

/* ==========================================================================
   Clipboard Helper
   ========================================================================== */
function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch {
    showToast('تعذّر النسخ التلقائي');
  }
  ta.remove();
}

/* ==========================================================================
   Table Reservation Logic
   ========================================================================== */
function updateGuestText() {
  const g = state.resGuests;
  els.guestDisplay.textContent = g === 1 ? 'شخص واحد' : g === 2 ? 'شخصان' : g <= 10 ? `${g} أشخاص` : `${g} شخصاً`;
}

function initReservation() {
  els.seatingOptions.addEventListener('click', (e) => {
    const btn = e.target.closest('.seating-btn');
    if (!btn) return;
    state.resSeating = btn.dataset.seating;
    els.seatingOptions.querySelectorAll('.seating-btn').forEach((b) => b.classList.toggle('active', b === btn));
  });

  els.timeSlots.addEventListener('click', (e) => {
    const btn = e.target.closest('.time-btn');
    if (!btn) return;
    state.resTime = btn.dataset.time;
    els.timeSlots.querySelectorAll('.time-btn').forEach((b) => b.classList.toggle('active', b === btn));
  });

  els.guestMinus.addEventListener('click', () => {
    if (state.resGuests > 1) {
      state.resGuests -= 1;
      updateGuestText();
    }
  });

  els.guestPlus.addEventListener('click', () => {
    if (state.resGuests < 16) {
      state.resGuests += 1;
      updateGuestText();
    }
  });

  els.resForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const date = els.resDate.value;
    const name = els.resName.value.trim();
    const phone = els.resPhone.value.trim();
    const notes = els.resNotes.value.trim();

    if (!date) {
      els.resError.textContent = 'يرجى اختيار تاريخ الحجز.';
      els.resDate.focus();
      return;
    }
    if (!name) {
      els.resError.textContent = 'يرجى إدخال الاسم الكامل.';
      els.resName.focus();
      return;
    }
    if (!phone || phone.replace(/\D/g, '').length < 8) {
      els.resError.textContent = 'يرجى إدخال رقم هاتف صحيح.';
      els.resPhone.focus();
      return;
    }

    els.resError.textContent = '';
    const refCode = `RES-${Math.floor(1000 + Math.random() * 9000)}`;
    const summaryText = [
      `طلب حجز طاولة — ${RESTAURANT_CONFIG.name}`,
      `رقم الحجز: \u2066#${refCode}\u2069`,
      `الاسم: ${name}`,
      `الهاتف: \u2066${phone}\u2069`,
      `نوع الجلسة: ${state.resSeating}`,
      `التاريخ: \u2066${date}\u2069 | الساعة: \u2066${state.resTime}\u2069`,
      `عدد الأشخاص: ${state.resGuests}`,
      notes ? `ملاحظات: ${notes}` : null,
    ].filter(Boolean).join('\n');

    const waUrl = RESTAURANT_CONFIG.whatsappNumber
      ? `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(summaryText)}`
      : null;

    els.resForm.hidden = true;
    els.resConfirmation.hidden = false;
    els.resConfirmation.innerHTML = `
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#1f6b3d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <h3>تم استلام طلب حجزك!</h3>
      <div class="conf-code">#${refCode}</div>
      <div class="conf-summary" style="white-space: pre-line;">${escapeAttr(summaryText)}</div>
      <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px;">
        ${waUrl ? `<a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-primary">تأكيد عبر واتساب</a>` : ''}
        <button type="button" class="btn btn-gold" id="copy-res-btn">نسخ تفاصيل الحجز</button>
        <button type="button" class="btn btn-outline-dark" id="new-res-btn">حجز آخر</button>
      </div>
    `;

    document.getElementById('copy-res-btn').addEventListener('click', () => copyText(summaryText, 'تم نسخ تفاصيل الحجز!'));
    document.getElementById('new-res-btn').addEventListener('click', () => {
      els.resForm.reset();
      els.resDate.value = new Date().toISOString().split('T')[0];
      state.resGuests = 4;
      updateGuestText();
      els.resConfirmation.hidden = true;
      els.resForm.hidden = false;
    });
    showToast(`تم تسجيل طلب الحجز \u2066#${refCode}\u2069`);
  });
}

/* ==========================================================================
   Scroll Reveal & Active Nav Spy
   ========================================================================== */
function initScrollEffects() {
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => revObs.observe(el));

    const sections = document.querySelectorAll('main section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');
    const spyObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((s) => spyObs.observe(s));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
}

/* ==========================================================================
   Event Listeners
   ========================================================================== */
function bindEvents() {
  // Mobile nav toggle
  els.menuToggle.addEventListener('click', () => {
    const open = els.navLinks.classList.toggle('open');
    els.menuToggle.setAttribute('aria-expanded', String(open));
  });
  els.navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      els.navLinks.classList.remove('open');
      els.menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Categories
  els.categoryTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.dataset.category;
    renderCategories();
    renderMenu();
  });

  // Quick tags
  els.quickTags.addEventListener('click', (e) => {
    const btn = e.target.closest('.tag-toggle');
    if (!btn) return;
    const tag = btn.dataset.tag;
    if (state.tags.has(tag)) {
      state.tags.delete(tag);
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    } else {
      state.tags.add(tag);
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
    }
    renderMenu();
  });

  // Search & Sort & Reset
  els.menuSearch.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderMenu();
  });
  els.menuSort.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderMenu();
  });
  els.resetFiltersBtn.addEventListener('click', resetFilters);

  // Menu Grid delegation
  els.menuGrid.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-action]');
    if (!trigger) return;
    const { action, id } = trigger.dataset;
    if (action === 'detail') openDishModal(id);
    if (action === 'add' || action === 'inc') addToCart(id);
    if (action === 'dec') decrementDishQuick(id);
  });
  els.menuGrid.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.dish-plate')) {
      e.preventDefault();
      openDishModal(e.target.dataset.id);
    }
  });

  // Cart drawer & body delegation
  els.openCartBtn.addEventListener('click', openCartDrawer);
  els.mobileCartBar.addEventListener('click', openCartDrawer);
  els.cartCloseBtn.addEventListener('click', closeOverlays);
  els.modalCloseBtn.addEventListener('click', closeOverlays);
  els.backdrop.addEventListener('click', closeOverlays);
  els.checkoutBtn.addEventListener('click', handleCheckout);

  els.cartBody.addEventListener('click', (e) => {
    const orderTypeBtn = e.target.closest('[data-order-type]');
    if (orderTypeBtn) {
      state.orderType = orderTypeBtn.dataset.orderType;
      updateCartUI();
      return;
    }
    const cartBtn = e.target.closest('[data-cart-action]');
    if (!cartBtn) return;
    const key = decodeURIComponent(cartBtn.dataset.key);
    const act = cartBtn.dataset.cartAction;
    if (act === 'inc') updateCartItemQty(key, 1);
    if (act === 'dec') updateCartItemQty(key, -1);
    if (act === 'remove') removeCartItem(key);
  });

  // Escape closes modals/drawers
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOverlays();
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */
hydrateRestaurantInfo();
renderCategories();
renderMenu();
updateCartUI();
initReservation();
initScrollEffects();
bindEvents();
