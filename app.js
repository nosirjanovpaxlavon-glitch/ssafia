/* ===================================================
   CAFE SAFIA — Interaktiv Skript (QR-Menyu & Savat)
   =================================================== */

// Menyu taomlari ma'lumotlar bazasi (Boshlang'ich default qiymatlar)
const DEFAULT_MENU_DATA = [
  // --- MEVALI SALATLAR ---
  {
    id: 'fruit-1',
    name: "Qulupnayli Mevali Salat",
    category: "fruit-salads",
    categoryName: "Mevali Salat",
    price: 38000,
    prepTime: "8-10 daq",
    badge: "Eng ko'p tanlangan",
    badgeType: "fruit",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=700&q=80",
    desc: "Yangi terilgan xushbo'y qulupnay, banan bo'laklari, mayin qaymoqli vanil sousi va barra yalpiz bilan.",
    varieties: ["Qulupnay", "Banan", "Qaymoq", "Yalpiz"],
    options: [
      { name: "Standart (250g)", priceModifier: 0 },
      { name: "Katta porsiya (400g)", priceModifier: 14000 }
    ],
    calories: "180 kkal"
  },
  {
    id: 'fruit-2',
    name: "Mix Mevali Salat",
    category: "fruit-salads",
    categoryName: "Mevali Salat",
    price: 45000,
    prepTime: "10 daq",
    badge: "Vitamin Bombasi",
    badgeType: "fruit",
    image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=700&q=80",
    desc: "Qulupnay, kivi, apelsin, anor donalari, uzum va asal-limonli tabiiy sirop bilan boyitilgan barra salat.",
    varieties: ["Qulupnay", "Mix mevalar", "Kivi", "Anor"],
    options: [
      { name: "Standart (300g)", priceModifier: 0 },
      { name: "Oilaviy Mix (500g)", priceModifier: 22000 }
    ],
    calories: "210 kkal"
  },
  {
    id: 'fruit-3',
    name: "Malina & Qulupnay Salat",
    category: "fruit-salads",
    categoryName: "Mevali Salat",
    price: 49000,
    prepTime: "8-10 daq",
    badge: "Oshpaz tavsiyasi",
    badgeType: "chef",
    image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=700&q=80",
    desc: "O'rmon malinasi, yangi shirin qulupnay, ko'k mevalar (cherlika), yong'oq qirindisi va asal sousi.",
    varieties: ["Malina", "Qulupnay", "Chernika", "Asal"],
    options: [
      { name: "Klassik (280g)", priceModifier: 0 },
      { name: "Qaymoq va Muzqaymoq bilan", priceModifier: 12000 }
    ],
    calories: "195 kkal"
  },
  {
    id: 'fruit-4',
    name: "Tropik Ekzotik Salat",
    category: "fruit-salads",
    categoryName: "Mevali Salat",
    price: 42000,
    prepTime: "10 daq",
    badge: "Ekzotik",
    badgeType: "popular",
    image: "https://images.unsplash.com/photo-1519996529931-28324d5a630e?auto=format&fit=crop&w=700&q=80",
    desc: "Yetilgan mango, ananas, qulupnay, banan va chia urug'lari bilan tropik kayfiyat bag'ishlovchi salat.",
    varieties: ["Mango", "Ananas", "Chia", "Qulupnay"],
    options: [
      { name: "Standart (300g)", priceModifier: 0 },
      { name: "Katta tropik (450g)", priceModifier: 15000 }
    ],
    calories: "220 kkal"
  },

  // --- FAST FOOD & SNEKLAR ---
  {
    id: 'fast-1',
    name: "Safia Grand Burger",
    category: "fast-food",
    categoryName: "Fast Food",
    price: 46000,
    prepTime: "10-12 daq",
    badge: "Xit Burger",
    badgeType: "popular",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",
    desc: "100% sara mol go'shti kotleti, erigan cheddor pishlog'i, karamellangan piyoz, qarsildoq salat bargi va maxsus Safia sousi.",
    varieties: ["Mol go'shti", "Cheddor", "Maxsus sous"],
    options: [
      { name: "Faqat Burger", priceModifier: 0 },
      { name: "Fri + Ichimlik bilan Combo", priceModifier: 15000 }
    ],
    calories: "620 kkal"
  },
  {
    id: 'fast-2',
    name: "Double Cheese Burger",
    category: "fast-food",
    categoryName: "Fast Food",
    price: 55000,
    prepTime: "12 daq",
    badge: "Pishloqli Lazzat",
    badgeType: "chef",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=700&q=80",
    desc: "Ikki qavatli go'sht kotleti, ikki karra pishloq, tuzlangan bodring va tutunli BBQ sous.",
    varieties: ["2x Go'sht", "2x Cheddor", "BBQ"],
    options: [
      { name: "Standart porsiya", priceModifier: 0 },
      { name: "Combo (Fri + Kola)", priceModifier: 15000 }
    ],
    calories: "740 kkal"
  },
  {
    id: 'fast-3',
    name: "Club Sendvich Safia",
    category: "fast-food",
    categoryName: "Fast Food",
    price: 42000,
    prepTime: "10 daq",
    badge: "Eng Ko'p Sotilgan",
    badgeType: "popular",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80",
    desc: "Tosterda qovurilgan non orasida tovuq filesi, tuxum, yangi pomidor, pishloq va yonida barra fri kartoshkasi.",
    varieties: ["Tovuq", "Pishloq", "Tuxum", "Fri"],
    options: [
      { name: "Standart porsiya", priceModifier: 0 }
    ],
    calories: "490 kkal"
  },
  {
    id: 'fast-4',
    name: "Qarsildoq Tovuq Qanotchalari",
    category: "fast-food",
    categoryName: "Fast Food",
    price: 39000,
    prepTime: "10-12 daq",
    badge: "Qarsildoq",
    badgeType: "popular",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=700&q=80",
    desc: "Maxsus qarsildoq qobiqda qovurilgan tovuq qanotchalari, sarimsoqli oq sous va BBQ sous bilan.",
    varieties: ["6 dona qanotcha", "Oq sous", "BBQ"],
    options: [
      { name: "6 dona qanotcha", priceModifier: 0 },
      { name: "10 dona qanotcha (Katta)", priceModifier: 16000 }
    ],
    calories: "430 kkal"
  },
  {
    id: 'fast-5',
    name: "Oltin Fri Kartoshkasi & Pishloq",
    category: "fast-food",
    categoryName: "Fast Food",
    price: 24000,
    prepTime: "7 daq",
    badge: "Snek",
    badgeType: "popular",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80",
    desc: "Qarsildoq qilib qovurilgan kartoshka fri, ustidan eritilgan issiq pishloqli sous yoki ketchup bilan.",
    varieties: ["Fri", "Pishloq sous", "Ketchup"],
    options: [
      { name: "Standart porsiya (180g)", priceModifier: 0 },
      { name: "Katta porsiya (300g)", priceModifier: 10000 }
    ],
    calories: "320 kkal"
  },

  // --- ICHIMLIKLAR & KOFE ---
  {
    id: 'drink-1',
    name: "Qulupnayli Yangi Mojito",
    category: "drinks",
    categoryName: "Ichimlik",
    price: 26000,
    prepTime: "5 daq",
    badge: "Tetiklashtiruvchi",
    badgeType: "fruit",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=700&q=80",
    desc: "Yangi ezilgan qulupnay, barra yalpiz, laym bo'laklari, shakar siropi va muzdek gazlangan suv.",
    varieties: ["Qulupnay", "Yalpiz", "Laym", "Muz"],
    options: [
      { name: "Katta stakan (450ml)", priceModifier: 0 }
    ],
    calories: "110 kkal"
  },
  {
    id: 'drink-2',
    name: "Muzdek Malinali Limonad",
    category: "drinks",
    categoryName: "Ichimlik",
    price: 28000,
    prepTime: "5 daq",
    badge: "Muzdek",
    badgeType: "fruit",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80",
    desc: "Tabiiy malina pyuresi, limon sharbati, yalpiz va muz bo'laklari bilan tayyorlangan lazzatli ichimlik.",
    varieties: ["Malina", "Limon", "Yalpiz"],
    options: [
      { name: "Katta stakan (450ml)", priceModifier: 0 },
      { name: "Grafin (1 Litr)", priceModifier: 32000 }
    ],
    calories: "125 kkal"
  },
  {
    id: 'drink-3',
    name: "Klassik Kapuchino / Latte",
    category: "drinks",
    categoryName: "Kofe",
    price: 22000,
    prepTime: "4 daq",
    badge: "Premium Arabica",
    badgeType: "popular",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=700&q=80",
    desc: "Yangi maydalangan sara arabica donalari va ipakdek ko'pirtirilgan issiq sut uyg'unligi.",
    varieties: ["Espresso", "Ko'pirtirilgan sut", "Latte art"],
    options: [
      { name: "Kapuchino (250ml)", priceModifier: 0 },
      { name: "Katta Latte (350ml)", priceModifier: 4000 }
    ],
    calories: "90 kkal"
  },
  {
    id: 'drink-4',
    name: "Ays Karamel Makkiato",
    category: "drinks",
    categoryName: "Kofe",
    price: 26000,
    prepTime: "5 daq",
    badge: "Sovuq Kofe",
    badgeType: "popular",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=80",
    desc: "Muz, sovuq sut, kuchli espresso va xushbo'y karamel siropining ajoyib qatlamli uyg'unligi.",
    varieties: ["Espresso", "Karamel", "Muz", "Sut"],
    options: [
      { name: "Standart (350ml)", priceModifier: 0 }
    ],
    calories: "160 kkal"
  },
  {
    id: 'drink-5',
    name: "Qulupnayli & Shokoladli Milkshake",
    category: "drinks",
    categoryName: "Ichimlik",
    price: 29000,
    prepTime: "5 daq",
    badge: "Bolalar Sevimlisi",
    badgeType: "fruit",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=80",
    desc: "Muzqaymoq, tabiiy sut, qulupnay yoki Belgiya shokoladi bilan ko'pirtirilgan quyuq sutli kokteyl.",
    varieties: ["Muzqaymoq", "Qulupnay", "Qaymoq"],
    options: [
      { name: "Qulupnayli Milkshake", priceModifier: 0 },
      { name: "Shokoladli Milkshake", priceModifier: 0 }
    ],
    calories: "280 kkal"
  },
  {
    id: 'drink-6',
    name: "Safia Mevali Damlama Choy",
    category: "drinks",
    categoryName: "Choy",
    price: 24000,
    prepTime: "6 daq",
    badge: "Choynakda",
    badgeType: "chef",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=700&q=80",
    desc: "Qora va ko'k choy aralashmasi, olma, qulupnay bo'laklari, dolchin va tog' yalpizi bilan qaynatilgan maxsus choy.",
    varieties: ["Choynakda", "Qulupnay & Olma", "Dolchin"],
    options: [
      { name: "Choynak (800ml)", priceModifier: 0 }
    ],
    calories: "45 kkal"
  },

  // --- SHIRINLIKLAR & DESERTLAR ---
  {
    id: 'sweet-1',
    name: "San-Sebastian Chizkeyk",
    category: "desserts",
    categoryName: "Shirinlik",
    price: 36000,
    prepTime: "5 daq",
    badge: "Oshpaz tavsiyasi",
    badgeType: "chef",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80",
    desc: "Ispancha kuydirilgan yumshoq pishloqli nozik pirog, ustidan quyiladigan issiq Belgiya shokoladi bilan.",
    varieties: ["Pishloqli krem", "Belgiya shokoladi"],
    options: [
      { name: "Standart bo'lak", priceModifier: 0 },
      { name: "Yangi Qulupnay bilan", priceModifier: 8000 }
    ],
    calories: "380 kkal"
  },
  {
    id: 'sweet-2',
    name: "Qulupnayli Tiramisu",
    category: "desserts",
    categoryName: "Shirinlik",
    price: 34000,
    prepTime: "5 daq",
    badge: "Xit Desert",
    badgeType: "fruit",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=700&q=80",
    desc: "Italiya klassikasi: maskarpone kremi, qahvali savoyardi pechenyesi va yangi qulupnay bo'laklari bilan yangicha ta'm.",
    varieties: ["Maskarpone", "Qulupnay", "Savoyardi"],
    options: [
      { name: "Klassik stakanda", priceModifier: 0 }
    ],
    calories: "320 kkal"
  },
  {
    id: 'sweet-3',
    name: "Shokoladli Issiq Fondan",
    category: "desserts",
    categoryName: "Shirinlik",
    price: 38000,
    prepTime: "10-12 daq",
    badge: "Issiq shokolad",
    badgeType: "popular",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80",
    desc: "Ichidan issiq shokolad oqib chiqadigan nafis keks va yonida muzdek vanilli muzqaymoq koptogi.",
    varieties: ["Qora shokolad", "Vanil muzqaymoq"],
    options: [
      { name: "Standart porsiya", priceModifier: 0 }
    ],
    calories: "410 kkal"
  },
  {
    id: 'sweet-4',
    name: "Belgiya Vaflisi Mevalar Bilan",
    category: "desserts",
    categoryName: "Shirinlik",
    price: 35000,
    prepTime: "8-10 daq",
    badge: "Eng sara",
    badgeType: "popular",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=700&q=80",
    desc: "Issiq qarsildoq vafli, ustida yangi qulupnay, banan bo'laklari, Nutella shokoladi va shakar kukuni.",
    varieties: ["Vafli", "Qulupnay", "Nutella", "Banan"],
    options: [
      { name: "Nutella va Qulupnay bilan", priceModifier: 0 },
      { name: "Muzqaymoq qo'shilgan", priceModifier: 6000 }
    ],
    calories: "390 kkal"
  },
  {
    id: 'sweet-5',
    name: "Qulupnayli Yangi Kruassan",
    category: "desserts",
    categoryName: "Shirinlik",
    price: 32000,
    prepTime: "5 daq",
    badge: "Fransuzcha",
    badgeType: "chef",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80",
    desc: "Fransuzcha qarsildoq sariyog'li kruassan, vanilli maskarpone kremi va barra qulupnay bo'laklari bilan.",
    varieties: ["Kruassan", "Qulupnay", "Maskarpone"],
    options: [
      { name: "Standart", priceModifier: 0 }
    ],
    calories: "340 kkal"
  },
  {
    id: 'sweet-6',
    name: "Malinali Pista Eyler",
    category: "desserts",
    categoryName: "Shirinlik",
    price: 29000,
    prepTime: "5 daq",
    badge: "Nafis lazzat",
    badgeType: "popular",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80",
    desc: "Nafis pishgan eyler xamiri, tabiiy pista kremi va ustida yangi o'rmon malinasi donalari.",
    varieties: ["Pista kremi", "Malina", "Eyler"],
    options: [
      { name: "Standart dona", priceModifier: 0 }
    ],
    calories: "290 kkal"
  }
];

// LocalStorage'dan menyuni yuklash funksiyasi
function loadMenuData() {
  try {
    const saved = localStorage.getItem('safi_menu_data');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error("Menyuni yuklashda xatolik:", e);
  }
  return JSON.parse(JSON.stringify(DEFAULT_MENU_DATA));
}

// Hozirgi faol menyu ma'lumotlari
let MENU_DATA = loadMenuData();

// O'zgarishlarni saqlash funksiyasi
function saveMenuData() {
  localStorage.setItem('safi_menu_data', JSON.stringify(MENU_DATA));
  renderCategories();
  renderMenu();
  renderAdminFoodTable();
}

// Kategoriyalar ro'yxati
const CATEGORIES = [
  { id: 'all', name: "Barchasi", icon: "fa-utensils" },
  { id: 'fruit-salads', name: "Mevali Salatlar", icon: "fa-strawberry" },
  { id: 'fast-food', name: "Fast Food & Burger", icon: "fa-burger" },
  { id: 'drinks', name: "Ichimlik & Kofe", icon: "fa-mug-hot" },
  { id: 'desserts', name: "Shirinliklar", icon: "fa-cake-candles" }
];

// Dastur holati (State)
let currentCategory = 'all';
let searchQuery = '';
let viewMode = 'grid'; // 'grid' yoki 'compact'
let cart = []; // { id, menuItem, option, qty, total }

// QRCode ob'ekti
let qrcodeInstance = null;

// ===================================================
// DASTURNI BOSHLASH (INIT)
// ===================================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. LocalStorage'dan savatni yuklash
  loadCartFromStorage();

  // 2. Kategoriyalarni chizish
  renderCategories();

  // 3. Menyu kartalarini chizish
  renderMenu();

  // 4. Qidiruv hodisasini ulash
  setupSearch();

  // 5. Savat interfeysini yangilash
  updateCartUI();

  // 6. Tushgan buyurtmalar soni nishonini yangilash
  updateOrdersBadge();

  // 7. Saqlangan rejimni yuklash (Kuzgi / Tungi / Kunduzgi)
  initTheme();

  // 8. Birinchi kirganda QR kod darchasini ko'rsatish
  checkInitialQrModal();
});

// Saytga birinchi kirganda QR kodni chiqarish funksiyasi
function checkInitialQrModal() {
  setTimeout(() => {
    openQrModal();
  }, 350);
}

// Qidiruv maydoniga fokus qilish
function focusSearch() {
  const input = document.getElementById('searchInput');
  if (input) {
    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => input.focus(), 300);
  }
}

// ===================================================
// KATEGORIYALARNI CHIZISH
// ===================================================
function renderCategories() {
  const container = document.getElementById('categoryTabs');
  if (!container) return;

  container.innerHTML = CATEGORIES.map(cat => {
    const count = cat.id === 'all' 
      ? MENU_DATA.length 
      : MENU_DATA.filter(item => item.category === cat.id).length;

    const isActive = cat.id === currentCategory ? 'active' : '';

    return `
      <button class="cat-btn ${isActive}" onclick="filterByCategory('${cat.id}')">
        <i class="fa-solid ${cat.icon}"></i>
        <span>${cat.name}</span>
        <span class="badge-pill">${count}</span>
      </button>
    `;
  }).join('');
}

function filterByCategory(catId) {
  currentCategory = catId;
  renderCategories();
  renderMenu();

  // Scroll smoothly to menu section if scrolled far
  const menuSec = document.querySelector('.menu-section');
  if (menuSec) {
    const yOffset = -120;
    const y = menuSec.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

// ===================================================
// QIDIRUV FUNKSIYASI
// ===================================================
function setupSearch() {
  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearSearch');

  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    if (searchQuery.length > 0) {
      clearBtn.classList.add('visible');
    } else {
      clearBtn.classList.remove('visible');
    }
    renderMenu();
  });
}

function clearSearch() {
  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearSearch');
  if (searchInput) searchInput.value = '';
  if (clearBtn) clearBtn.classList.remove('visible');
  searchQuery = '';
  renderMenu();
}

function resetFilters() {
  clearSearch();
  filterByCategory('all');
}

// ===================================================
// KO'RINISh REJIMI (GRID / COMPACT)
// ===================================================
function setViewMode(mode) {
  viewMode = mode;
  const gridBtn = document.getElementById('gridViewBtn');
  const compactBtn = document.getElementById('compactViewBtn');
  const menuGrid = document.getElementById('menuGrid');

  if (mode === 'grid') {
    gridBtn.classList.add('active');
    compactBtn.classList.remove('active');
    menuGrid.classList.remove('compact-mode');
  } else {
    compactBtn.classList.add('active');
    gridBtn.classList.remove('active');
    menuGrid.classList.add('compact-mode');
  }
}

// ===================================================
// MENYU RO'YXATINI CHIZISH
// ===================================================
function renderMenu() {
  const grid = document.getElementById('menuGrid');
  const emptyState = document.getElementById('emptyState');
  const sectionHeading = document.getElementById('sectionHeading');
  const sectionCount = document.getElementById('sectionCount');

  if (!grid) return;

  // Filtrlash
  let filtered = MENU_DATA.filter(item => {
    const matchesCat = (currentCategory === 'all') || (item.category === currentCategory);
    const matchesSearch = !searchQuery || 
      item.name.toLowerCase().includes(searchQuery) ||
      item.desc.toLowerCase().includes(searchQuery) ||
      item.varieties.some(v => v.toLowerCase().includes(searchQuery));
    return matchesCat && matchesSearch;
  });

  // Sarlavhani yangilash
  const currentCatObj = CATEGORIES.find(c => c.id === currentCategory);
  if (sectionHeading) {
    sectionHeading.textContent = searchQuery ? `Qidiruv natijalari: "${searchQuery}"` : currentCatObj.name;
  }
  if (sectionCount) {
    sectionCount.textContent = `${filtered.length} ta ajoyib tanlov topildi`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';

  grid.innerHTML = filtered.map(item => {
    // Xillari pills
    const varietyPills = item.varieties.map(v => {
      let extraClass = '';
      if (v.toLowerCase().includes('qulupnay')) extraClass = 'strawberry';
      if (v.toLowerCase().includes('mix')) extraClass = 'mix';
      return `<span class="v-pill ${extraClass}">${v}</span>`;
    }).join('');

    return `
      <div class="menu-card" data-id="${item.id}">
        <div class="card-img-wrap" onclick="openProductDetail('${item.id}')">
          <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=700&q=80';">
          <span class="badge-tag ${item.badgeType}">
            <i class="fa-solid fa-sparkles"></i> ${item.badge}
          </span>
          <span class="prep-time">
            <i class="fa-regular fa-clock"></i> ${item.prepTime}
          </span>
        </div>

        <div class="card-body">
          <div class="card-header-line">
            <h4 class="card-title" onclick="openProductDetail('${item.id}')">${item.name}</h4>
          </div>

          <p class="card-desc">${item.desc}</p>

          <div class="variety-pills">
            ${varietyPills}
          </div>

          <div class="card-footer-row">
            <div class="card-price">
              ${formatPrice(item.price)} <span>so'm</span>
            </div>
            <button class="btn-add-cart" onclick="quickAddToCart('${item.id}', event)">
              <i class="fa-solid fa-plus"></i> Qo'shish
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Narxni chiroyli formatlash: 38000 -> 38 000
function formatPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// ===================================================
// TAOM TAFSILOTLARI MODALI
// ===================================================
let currentModalItem = null;
let currentModalOptionIndex = 0;
let currentModalQty = 1;

function openProductDetail(id) {
  const item = MENU_DATA.find(i => i.id === id);
  if (!item) return;

  currentModalItem = item;
  currentModalOptionIndex = 0;
  currentModalQty = 1;

  const modalBody = document.getElementById('productModalBody');

  const optionsHtml = item.options.map((opt, idx) => `
    <label class="pm-option-item ${idx === 0 ? 'selected' : ''}" onclick="selectModalOption(${idx})">
      <div>
        <input type="radio" name="productOption" value="${idx}" ${idx === 0 ? 'checked' : ''}>
        <strong>${opt.name}</strong>
      </div>
      <span>${opt.priceModifier > 0 ? `+${formatPrice(opt.priceModifier)} so'm` : 'Asosiy narx'}</span>
    </label>
  `).join('');

  modalBody.innerHTML = `
    <div class="product-modal-hero">
      <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=700&q=80';">
      <span class="badge-tag ${item.badgeType}" style="position: absolute; bottom: 12px; left: 16px;">
        ${item.badge}
      </span>
    </div>
    
    <div class="product-modal-content">
      <div class="pm-header">
        <div>
          <h3 class="pm-title">${item.name}</h3>
          <span style="font-size: 12px; color: var(--text-muted);"><i class="fa-solid fa-fire"></i> ${item.calories} | <i class="fa-regular fa-clock"></i> ${item.prepTime}</span>
        </div>
        <div class="pm-price" id="modalPriceDisplay">
          ${formatPrice(item.price)} so'm
        </div>
      </div>

      <p class="pm-desc">${item.desc}</p>

      <div class="pm-section-title">Variant / Porsiya tanlang:</div>
      <div class="pm-options-group">
        ${optionsHtml}
      </div>

      <div class="pm-qty-row">
        <div>
          <span style="font-size: 13px; font-weight: 600; display: block;">Miqdor:</span>
          <div class="qty-counter">
            <button class="qty-btn" onclick="changeModalQty(-1)"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-display" id="modalQtyDisplay">1</span>
            <button class="qty-btn" onclick="changeModalQty(1)"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>

        <button class="btn btn-primary" onclick="addModalItemToCart()" style="min-width: 170px;">
          <i class="fa-solid fa-cart-plus"></i> Savatga qo'shish
        </button>
      </div>
    </div>
  `;

  openModal('productModal');
}

function selectModalOption(index) {
  currentModalOptionIndex = index;
  document.querySelectorAll('.pm-option-item').forEach((el, idx) => {
    if (idx === index) {
      el.classList.add('selected');
      el.querySelector('input').checked = true;
    } else {
      el.classList.remove('selected');
    }
  });
  updateModalPrice();
}

function changeModalQty(delta) {
  currentModalQty = Math.max(1, currentModalQty + delta);
  const qtyDisplay = document.getElementById('modalQtyDisplay');
  if (qtyDisplay) qtyDisplay.textContent = currentModalQty;
  updateModalPrice();
}

function updateModalPrice() {
  if (!currentModalItem) return;
  const opt = currentModalItem.options[currentModalOptionIndex];
  const unitPrice = currentModalItem.price + opt.priceModifier;
  const total = unitPrice * currentModalQty;

  const priceDisplay = document.getElementById('modalPriceDisplay');
  if (priceDisplay) {
    priceDisplay.textContent = `${formatPrice(total)} so'm`;
  }
}

function addModalItemToCart() {
  if (!currentModalItem) return;

  const opt = currentModalItem.options[currentModalOptionIndex];
  const unitPrice = currentModalItem.price + opt.priceModifier;

  addToCart(currentModalItem, opt.name, unitPrice, currentModalQty);
  closeModal('productModal');
  showToast(`"${currentModalItem.name}" savatga qo'shildi!`, "success");
}

function quickAddToCart(id, event) {
  if (event) event.stopPropagation();
  const item = MENU_DATA.find(i => i.id === id);
  if (!item) return;

  const defaultOpt = item.options[0];
  const unitPrice = item.price + defaultOpt.priceModifier;

  addToCart(item, defaultOpt.name, unitPrice, 1);
  showToast(`"${item.name}" savatga qo'shildi!`, "success");
}

// ===================================================
// SAVAT BOSHQARUVI (CART)
// ===================================================
function addToCart(item, optionName, unitPrice, qty) {
  const existingIndex = cart.findIndex(c => c.menuItem.id === item.id && c.optionName === optionName);

  if (existingIndex > -1) {
    cart[existingIndex].qty += qty;
  } else {
    cart.push({
      menuItem: item,
      optionName: optionName,
      unitPrice: unitPrice,
      qty: qty
    });
  }

  saveCartToStorage();
  updateCartUI();
}

function changeCartItemQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCartToStorage();
  updateCartUI();
  renderCartModal();
}

function removeCartItem(index) {
  if (!cart[index]) return;
  cart.splice(index, 1);
  saveCartToStorage();
  updateCartUI();
  renderCartModal();
}

function saveCartToStorage() {
  localStorage.setItem('safi_cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem('safi_cart');
    if (saved) cart = JSON.parse(saved);
  } catch (e) {
    cart = [];
  }
}

function getCartTotals() {
  let count = 0;
  let total = 0;
  cart.forEach(item => {
    count += item.qty;
    total += item.unitPrice * item.qty;
  });
  return { count, total };
}

function updateCartUI() {
  const { count, total } = getCartTotals();

  // Header cart badge
  const cartCount = document.getElementById('cartCount');
  const cartHeaderTotal = document.getElementById('cartHeaderTotal');
  if (cartCount) cartCount.textContent = count;
  if (cartHeaderTotal) cartHeaderTotal.textContent = `${formatPrice(total)} so'm`;

  // Mobile bottom nav cart badge
  const mNavCartBadge = document.getElementById('mNavCartBadge');
  if (mNavCartBadge) {
    mNavCartBadge.textContent = count;
    mNavCartBadge.style.display = count > 0 ? 'flex' : 'none';
  }

  // Mobile floating cart bar
  const mobileBar = document.getElementById('mobileCartFloat');
  const mCartCount = document.getElementById('mCartCount');
  const mCartSum = document.getElementById('mCartSum');

  if (mobileBar) {
    if (count > 0) {
      mobileBar.style.display = 'flex';
      if (mCartCount) mCartCount.textContent = `${count} taom`;
      if (mCartSum) mCartSum.textContent = `${formatPrice(total)} so'm`;
    } else {
      mobileBar.style.display = 'none';
    }
  }
}

function openCartModal() {
  renderCartModal();
  openModal('cartModal');
}

function renderCartModal() {
  const body = document.getElementById('cartModalBody');
  const footer = document.getElementById('cartModalFooter');
  const subtitle = document.getElementById('cartItemsSubtitle');
  const { count, total } = getCartTotals();

  if (subtitle) subtitle.textContent = `${count} ta taom tanlangan`;

  if (cart.length === 0) {
    body.innerHTML = `
      <div style="text-align: center; padding: 40px 10px;">
        <i class="fa-solid fa-basket-shopping" style="font-size: 45px; color: #D5CBC2; margin-bottom: 12px; display: block;"></i>
        <h4 style="font-size: 17px; margin-bottom: 6px;">Savatingiz hozircha bo'sh</h4>
        <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px;">Menyudan lazzatli taomlar yoki mevali salatlarni qo'shing.</p>
        <button class="btn btn-primary" onclick="closeModal('cartModal')">Menyuni ko'rish</button>
      </div>
    `;
    footer.innerHTML = '';
    return;
  }

  // Ro'yxat
  body.innerHTML = cart.map((item, idx) => `
    <div class="cart-item-row">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.menuItem.name}</div>
        <div class="cart-item-variant">${item.optionName}</div>
        <div class="cart-item-price">${formatPrice(item.unitPrice * item.qty)} so'm</div>
      </div>

      <div class="cart-item-controls">
        <div class="qty-counter">
          <button class="qty-btn" onclick="changeCartItemQty(${idx}, -1)"><i class="fa-solid fa-minus"></i></button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="changeCartItemQty(${idx}, 1)"><i class="fa-solid fa-plus"></i></button>
        </div>
        <button class="cart-remove-btn" onclick="removeCartItem(${idx})" title="O'chirish">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  `).join('');

  // Xizmat haqi va yakuniy summa (10% xizmat haqi)
  const serviceFee = Math.round(total * 0.10);
  const grandTotal = total + serviceFee;

  footer.innerHTML = `
    <input type="text" id="orderComment" class="order-comment-input" placeholder="Oshpazga izoh (masalan: piyozsiz, kam tuzli...)">

    <div class="cart-summary-line">
      <span>Taomlar summasi:</span>
      <span>${formatPrice(total)} so'm</span>
    </div>
    <div class="cart-summary-line">
      <span>Xizmat ko'rsatish (10%):</span>
      <span>${formatPrice(serviceFee)} so'm</span>
    </div>
    <div class="cart-total-line">
      <span>Jami to'lov:</span>
      <span class="total-val">${formatPrice(grandTotal)} so'm</span>
    </div>

    <button class="btn btn-primary" style="width: 100%; font-size: 15px; padding: 14px;" onclick="submitOrder()">
      <i class="fa-solid fa-check"></i> Buyurtmani Tasdiqlash
    </button>
  `;
}

// ===================================================
// BUYURTMANI RASMIYLAShTIRISh
// ===================================================
function submitOrder() {
  if (cart.length === 0) return;

  const commentInput = document.getElementById('orderComment');
  const comment = commentInput ? commentInput.value.trim() : '';

  const { total } = getCartTotals();
  const serviceFee = Math.round(total * 0.10);
  const grandTotal = total + serviceFee;

  // Chek ma'lumotlarini tayyorlash
  const orderNumber = Math.floor(1000 + Math.random() * 9000);
  const now = new Date();
  const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

  const receiptBox = document.getElementById('receiptBox');
  if (receiptBox) {
    receiptBox.innerHTML = `
      <div class="receipt-line">
        <span>Chek raqami:</span>
        <strong style="color: var(--primary);">#CS-${orderNumber}</strong>
      </div>
      <div class="receipt-line">
        <span>Vaqt:</span>
        <span>${timeString}</span>
      </div>
      <div style="border-top: 1px solid var(--border-color); margin: 8px 0;"></div>
      ${cart.map(c => `
        <div class="receipt-line">
          <span>${c.menuItem.name} x${c.qty}</span>
          <span>${formatPrice(c.unitPrice * c.qty)} so'm</span>
        </div>
      `).join('')}
      ${comment ? `<div class="receipt-line" style="color: var(--text-muted); font-style: italic;"><span>Izoh:</span> <span>${comment}</span></div>` : ''}
      <div class="receipt-line total">
        <span>Jami summa (10% xizmat bilan):</span>
        <span>${formatPrice(grandTotal)} so'm</span>
      </div>
    `;
  }

  // Confetti animatsiyasi
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  }

  // Buyurtmalar sonini oshirish (Admin statistika uchun)
  let orderCount = parseInt(localStorage.getItem('safi_orders_count') || '0', 10) + 1;
  localStorage.setItem('safi_orders_count', orderCount.toString());

  // To'liq buyurtma ma'lumotlarini saqlash (Admin buyurtmalar doskasi uchun)
  const newOrder = {
    id: `CS-${orderNumber}`,
    items: cart.map(c => ({
      name: c.menuItem.name,
      option: c.optionName,
      qty: c.qty,
      price: c.unitPrice * c.qty
    })),
    comment: comment,
    total: grandTotal,
    time: timeString,
    date: now.toLocaleDateString(),
    timestamp: Date.now(),
    status: 'new' // 'new', 'preparing', 'completed'
  };

  let orders = loadOrders();
  orders.unshift(newOrder);
  saveOrders(orders);
  updateOrdersBadge();

  // Savatni tozalash
  cart = [];
  saveCartToStorage();
  updateCartUI();

  closeModal('cartModal');
  openModal('successModal');
}

// ===================================================
// OFITSIANTNI CHAQIRISH (CALL WAITER)
// ===================================================
function callWaiterPrompt() {
  openModal('waiterModal');
}

function sendWaiterCall(reason) {
  closeModal('waiterModal');
  showToast(`Xodimlarga "${reason}" xabari yuborildi! Tez orada sizga xizmat ko'rsatiladi.`, "success");
}

// ===================================================
// QR KOD GENERATORI
// ===================================================
function getMenuBaseUrl() {
  if (window.location.hostname && window.location.hostname.includes('.') && !window.location.hostname.includes('192.168.')) {
    return window.location.origin + window.location.pathname;
  }
  return 'https://cafe-safia.surge.sh';
}

function openQrModal() {
  updateQrCode();
  openModal('qrModal');
}

function updateQrCode() {
  const qrContainer = document.getElementById('qrcodeCanvas');
  const qrTitle = document.getElementById('qrCardTableTitle');
  if (!qrContainer) return;

  if (qrTitle) qrTitle.textContent = `Cafe Safia Menyu`;

  const menuUrl = getMenuBaseUrl();

  qrContainer.innerHTML = '';
  
  if (typeof QRCode !== 'undefined') {
    qrcodeInstance = new QRCode(qrContainer, {
      text: menuUrl,
      width: 190,
      height: 190,
      colorDark : "#2D1E17",
      colorLight : "#FFFFFF",
      correctLevel : QRCode.CorrectLevel.H
    });
  } else {
    qrContainer.innerHTML = `<p style="font-size:12px; color:red;">QR kutubxonasi yuklanmoqda...</p>`;
  }
}

function printQrCard() {
  window.print();
}

function copyMenuLink() {
  const menuUrl = getMenuBaseUrl();

  navigator.clipboard.writeText(menuUrl).then(() => {
    showToast("Menyu havolasi nusxalandi: " + menuUrl, "success");
  }).catch(() => {
    showToast("Havola: " + menuUrl, "info");
  });
}

// ===================================================
// MODAL VA TOAST YORDAMCHI FUNKSIYALARI
// ===================================================
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function closeOnOutside(event, id) {
  if (event.target.id === id) {
    closeModal(id);
  }
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-info';
  toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ===================================================
// ADMIN PANEL BOSHQARUVI & TAOMLARNI TAHRIRLASH
// ===================================================
let isAdminLoggedIn = false;

// Admin panel tugmasi bosilganda
function openAdminPrompt() {
  if (isAdminLoggedIn) {
    openAdminDashboard();
  } else {
    const pwdInput = document.getElementById('adminPasswordInput');
    if (pwdInput) pwdInput.value = '';
    openModal('adminLoginModal');
  }
}

// Parolni tekshirish
function submitAdminLogin() {
  const pwdInput = document.getElementById('adminPasswordInput');
  const val = pwdInput ? pwdInput.value.trim() : '';

  if (val === 'safia2026' || val === 'safi2026' || val === 'admin123') {
    isAdminLoggedIn = true;
    closeModal('adminLoginModal');
    openAdminDashboard();
    showToast("Admin panelga muvaffaqiyatli kirdingiz!", "success");
  } else {
    showToast("Noto'g'ri parol! Qaytadan urinib ko'ring (standart: safia2026)", "info");
  }
}

// Admin dashboardini ochish
function openAdminDashboard() {
  renderAdminStats();
  renderAdminFoodTable();
  renderAdminOrders();
  updateOrdersBadge();
  switchAdminTab('foods');
  openModal('adminModal');
}

// Statistikani yangilash
function renderAdminStats() {
  const totalFoodsEl = document.getElementById('adminTotalFoods');
  const activeCatsEl = document.getElementById('adminActiveCats');
  const totalOrdersEl = document.getElementById('adminTotalOrders');

  if (totalFoodsEl) totalFoodsEl.textContent = MENU_DATA.length;
  if (activeCatsEl) activeCatsEl.textContent = '4 ta';
  if (totalOrdersEl) {
    const ordersCount = localStorage.getItem('safi_orders_count') || '0';
    totalOrdersEl.textContent = ordersCount;
  }
}

// Admin jadvalini chizish
function renderAdminFoodTable() {
  const tbody = document.getElementById('adminFoodTableBody');
  if (!tbody) return;

  const searchInput = document.getElementById('adminSearchInput');
  const catFilter = document.getElementById('adminCategoryFilter');

  const q = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const selectedCat = catFilter ? catFilter.value : 'all';

  let list = MENU_DATA.filter(item => {
    const matchesCat = (selectedCat === 'all') || (item.category === selectedCat);
    const matchesSearch = !q || 
      item.name.toLowerCase().includes(q) || 
      item.desc.toLowerCase().includes(q) ||
      item.varieties.some(v => v.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 24px; color: var(--text-muted);">
          Hech qanday taom topilmadi.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = list.map(item => `
    <tr>
      <td>
        <img src="${item.image}" alt="${item.name}" class="admin-food-thumb" onerror="this.src='https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=700&q=80'">
      </td>
      <td>
        <strong>${item.name}</strong>
        ${item.badge ? `<span style="font-size: 10px; background: #FFF3CD; padding: 2px 6px; border-radius: 4px; margin-left: 6px;">${item.badge}</span>` : ''}
      </td>
      <td><span class="v-pill">${item.categoryName || item.category}</span></td>
      <td><strong style="color: var(--primary);">${formatPrice(item.price)} so'm</strong></td>
      <td>${item.prepTime}</td>
      <td style="text-align: right; white-space: nowrap;">
        <button class="admin-action-btn btn-edit-food" onclick="openEditFoodForm('${item.id}')" title="Tahrirlash">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button class="admin-action-btn btn-del-food" onclick="deleteFood('${item.id}')" title="O'chirish">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </td>
    </tr>
  `).join('');
}

function filterAdminFoods() {
  renderAdminFoodTable();
}

// Yangi taom qo'shish formasini ochish
function openNewFoodForm() {
  document.getElementById('editFoodModalTitle').innerHTML = `<i class="fa-solid fa-plus"></i> Yangi Taom Qo'shish`;
  document.getElementById('formFoodId').value = '';
  document.getElementById('formFoodName').value = '';
  document.getElementById('formFoodCategory').value = 'fruit-salads';
  document.getElementById('formFoodPrice').value = '';
  document.getElementById('formFoodPrepTime').value = '8-10 daq';
  document.getElementById('formFoodImage').value = 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=700&q=80';
  document.getElementById('formFoodDesc').value = '';
  document.getElementById('formFoodVarieties').value = '';
  document.getElementById('formFoodBadge').value = 'Yangi';

  openModal('editFoodModal');
}

// Taomni tahrirlash formasini ochish
function openEditFoodForm(id) {
  const item = MENU_DATA.find(f => f.id === id);
  if (!item) return;

  document.getElementById('editFoodModalTitle').innerHTML = `<i class="fa-solid fa-pen-to-square"></i> "${item.name}"ni Tahrirlash`;
  document.getElementById('formFoodId').value = item.id;
  document.getElementById('formFoodName').value = item.name;
  document.getElementById('formFoodCategory').value = item.category;
  document.getElementById('formFoodPrice').value = item.price;
  document.getElementById('formFoodPrepTime').value = item.prepTime || '10 daq';
  document.getElementById('formFoodImage').value = item.image;
  document.getElementById('formFoodDesc').value = item.desc;
  document.getElementById('formFoodVarieties').value = item.varieties ? item.varieties.join(', ') : '';
  document.getElementById('formFoodBadge').value = item.badge || '';

  openModal('editFoodModal');
}

// Formani saqlash (Yangi yoki Tahrirlash)
function saveFoodForm(event) {
  event.preventDefault();

  const id = document.getElementById('formFoodId').value;
  const name = document.getElementById('formFoodName').value.trim();
  const category = document.getElementById('formFoodCategory').value;
  const price = parseInt(document.getElementById('formFoodPrice').value, 10);
  const prepTime = document.getElementById('formFoodPrepTime').value.trim() || '10 daq';
  let image = document.getElementById('formFoodImage').value.trim();
  if (!image) {
    image = 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=700&q=80';
  }
  const desc = document.getElementById('formFoodDesc').value.trim();
  const varietiesRaw = document.getElementById('formFoodVarieties').value.trim();
  const varieties = varietiesRaw ? varietiesRaw.split(',').map(s => s.trim()).filter(Boolean) : [name];
  const badge = document.getElementById('formFoodBadge').value.trim();

  // Kategoriya nomini aniqlash
  const catNames = {
    'fruit-salads': 'Mevali Salat',
    'fast-food': 'Fast Food',
    'drinks': 'Ichimlik',
    'desserts': 'Shirinlik'
  };

  if (id) {
    // Tahrirlash (Edit)
    const index = MENU_DATA.findIndex(f => f.id === id);
    if (index > -1) {
      MENU_DATA[index].name = name;
      MENU_DATA[index].category = category;
      MENU_DATA[index].categoryName = catNames[category] || 'Taom';
      MENU_DATA[index].price = price;
      MENU_DATA[index].prepTime = prepTime;
      MENU_DATA[index].image = image;
      MENU_DATA[index].desc = desc;
      MENU_DATA[index].varieties = varieties;
      MENU_DATA[index].badge = badge;
    }
  } else {
    // Yangi qo'shish (Add New)
    const newFood = {
      id: 'food-' + Date.now(),
      name: name,
      category: category,
      categoryName: catNames[category] || 'Taom',
      price: price,
      prepTime: prepTime,
      badge: badge || 'Yangi',
      badgeType: category === 'fruit-salads' ? 'fruit' : 'popular',
      image: image,
      desc: desc,
      varieties: varieties,
      options: [
        { name: "Standart porsiya", priceModifier: 0 }
      ],
      calories: "200 kkal"
    };
    MENU_DATA.unshift(newFood);
  }

  saveMenuData();
  renderAdminStats();
  closeModal('editFoodModal');
  showToast(`"${name}" muvaffaqiyatli saqlandi!`, "success");
}

// Taomni o'chirish
function deleteFood(id) {
  const item = MENU_DATA.find(f => f.id === id);
  if (!item) return;

  const confirmDelete = confirm(`Haqiqatan ham "${item.name}" taomini menyudan butunlay o'chirmoqchimisiz?`);
  if (!confirmDelete) return;

  MENU_DATA = MENU_DATA.filter(f => f.id !== id);
  saveMenuData();
  renderAdminStats();
  showToast(`"${item.name}" menyudan o'chirildi!`, "info");
}

// Boshlang'ich menyuni tiklash
function resetMenuToDefault() {
  const confirmReset = confirm("Hamma taomlar boshlang'ich standart menyuga qaytarilsinmi? Barcha kiritilgan o'zgarishlar bekor bo'ladi.");
  if (!confirmReset) return;

  MENU_DATA = JSON.parse(JSON.stringify(DEFAULT_MENU_DATA));
  saveMenuData();
  renderAdminStats();
  showToast("Standart menyu tiklandi!", "success");
}

// ===================================================
// ADMIN BUYURTMALAR BOSHQARUVI (ORDERS BOARD)
// ===================================================

// Buyurtmalarni yuklash
function loadOrders() {
  try {
    const saved = localStorage.getItem('safi_orders_list');
    if (saved) return JSON.parse(saved);
  } catch(e) {
    console.error("Buyurtmalarni yuklashda xato:", e);
  }
  return [];
}

// Buyurtmalarni saqlash
function saveOrders(orders) {
  localStorage.setItem('safi_orders_list', JSON.stringify(orders));
  updateOrdersBadge();
}

// Admin tablar orasida o'tish
function switchAdminTab(tabName) {
  const tabFoodsBtn = document.getElementById('tabFoodsBtn');
  const tabOrdersBtn = document.getElementById('tabOrdersBtn');
  const paneFoods = document.getElementById('paneFoods');
  const paneOrders = document.getElementById('paneOrders');
  const btnNewFood = document.getElementById('btnAdminNewFood');

  if (tabName === 'foods') {
    if (tabFoodsBtn) tabFoodsBtn.classList.add('active');
    if (tabOrdersBtn) tabOrdersBtn.classList.remove('active');
    if (paneFoods) paneFoods.style.display = 'block';
    if (paneOrders) paneOrders.style.display = 'none';
    if (btnNewFood) btnNewFood.style.display = 'inline-flex';
    renderAdminFoodTable();
  } else {
    if (tabOrdersBtn) tabOrdersBtn.classList.add('active');
    if (tabFoodsBtn) tabFoodsBtn.classList.remove('active');
    if (paneOrders) paneOrders.style.display = 'block';
    if (paneFoods) paneFoods.style.display = 'none';
    if (btnNewFood) btnNewFood.style.display = 'none';
    renderAdminOrders();
  }
}

// Badge raqamini yangilash (yangi buyurtmalar)
function updateOrdersBadge() {
  const badge = document.getElementById('adminOrdersTabBadge');
  const orders = loadOrders();
  const newOrdersCount = orders.filter(o => o.status === 'new').length;
  if (badge) {
    badge.textContent = newOrdersCount;
    badge.style.display = newOrdersCount > 0 ? 'inline-block' : 'none';
  }
}

// Tushgan buyurtmalar ro'yxatini chiqarish
function renderAdminOrders() {
  const container = document.getElementById('adminOrdersContainer');
  if (!container) return;

  const orders = loadOrders();

  if (orders.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 50px 20px; background: #FAF7F2; border-radius: var(--radius-md); border: 1.5px dashed var(--border-color);">
        <i class="fa-solid fa-receipt" style="font-size: 42px; color: #D5CBC2; margin-bottom: 12px; display: block;"></i>
        <h4 style="font-size: 16px; font-weight: 700; color: var(--dark); margin-bottom: 4px;">Hozircha hech qanday buyurtma yo'q</h4>
        <p style="font-size: 13px; color: var(--text-muted);">Mijozlar stoldan yoki telefondan buyurtma berganda bu yerda bir zumda ko'rinadi.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = orders.map(order => {
    // Status ma'lumotlari
    let statusClass = 'status-new';
    let badgeClass = 'status-badge-new';
    let statusText = '🟡 Yangi / Kutilmoqda';

    if (order.status === 'preparing') {
      statusClass = 'status-preparing';
      badgeClass = 'status-badge-preparing';
      statusText = '🔵 Tayyorlanmoqda';
    } else if (order.status === 'completed') {
      statusClass = 'status-completed';
      badgeClass = 'status-badge-completed';
      statusText = '🟢 Yetkazildi / Tayyor';
    }

    // Taomlar ro'yxati
    const itemsHtml = order.items.map(it => `
      <tr>
        <td><strong>${it.name}</strong> <span style="font-size: 11px; color: var(--text-muted);">(${it.option || 'Standart'})</span></td>
        <td style="color: var(--text-muted); text-align: center;">x${it.qty}</td>
        <td>${formatPrice(it.price)} so'm</td>
      </tr>
    `).join('');

    return `
      <div class="admin-order-card ${statusClass}">
        <div class="order-card-header">
          <div class="order-card-table">
            <i class="fa-solid fa-receipt"></i> Buyurtma #${order.id}
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span class="order-card-time"><i class="fa-regular fa-clock"></i> ${order.time}</span>
            <span class="order-status-badge ${badgeClass}">${statusText}</span>
          </div>
        </div>

        <table class="order-items-table">
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>

        ${order.comment ? `
          <div class="order-comment-tag">
            <i class="fa-solid fa-circle-exclamation"></i>
            <span><strong>Mijoz izohi:</strong> "${order.comment}"</span>
          </div>
        ` : ''}

        <div class="order-card-footer">
          <div class="order-total-amount">
            Jami: <span>${formatPrice(order.total)} so'm</span>
          </div>
          
          <div class="order-status-actions">
            ${order.status === 'new' ? `
              <button class="btn-status-act act-prep" onclick="updateOrderStatus('${order.id}', 'preparing')">
                <i class="fa-solid fa-fire-burner"></i> Tayyorlash
              </button>
            ` : ''}

            ${order.status !== 'completed' ? `
              <button class="btn-status-act act-done" onclick="updateOrderStatus('${order.id}', 'completed')">
                <i class="fa-solid fa-check"></i> Yetkazildi
              </button>
            ` : ''}

            <button class="btn-status-act act-del" onclick="deleteOrder('${order.id}')" title="Buyurtmani o'chirish">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Buyurtma holatini yangilash
function updateOrderStatus(orderId, newStatus) {
  let orders = loadOrders();
  const index = orders.findIndex(o => o.id === orderId);
  if (index > -1) {
    orders[index].status = newStatus;
    saveOrders(orders);
    renderAdminOrders();
    const statusMsg = newStatus === 'preparing' ? 'Tayyorlanmoqda deb belgilandi' : 'Yetkazildi deb belgilandi';
    showToast(`Buyurtma #${orderId}: ${statusMsg}`, "success");
  }
}

// Bitta buyurtmani o'chirish
function deleteOrder(orderId) {
  if (!confirm(`Haqiqatan ham #${orderId} raqamli buyurtmani o'chirmoqchimisiz?`)) return;
  let orders = loadOrders();
  orders = orders.filter(o => o.id !== orderId);
  saveOrders(orders);
  renderAdminOrders();
  showToast("Buyurtma o'chirildi", "info");
}

// Barcha buyurtmalar tarixini tozalash
function clearOrdersHistory() {
  const orders = loadOrders();
  if (orders.length === 0) {
    showToast("Buyurtmalar tarixi allaqachon bo'sh", "info");
    return;
  }

  if (!confirm("Barcha tushgan buyurtmalar tarixini tozalashni xohlaysizmi?")) return;
  saveOrders([]);
  renderAdminOrders();
  showToast("Buyurtmalar tarixi tozalandi!", "success");
}

// ===================================================
// MAVZULAR BOSHQARUVI: KUZGI, TUNGI, KUNDUZGI REJIMLAR
// ===================================================
let currentTheme = 'day'; // 'day', 'autumn', 'night'
let autumnLeavesInterval = null;

function initTheme() {
  const saved = localStorage.getItem('safi_theme') || 'day';
  setTheme(saved, false);
}

function cycleTheme() {
  let nextTheme = 'day';
  if (currentTheme === 'day') nextTheme = 'autumn';
  else if (currentTheme === 'autumn') nextTheme = 'night';
  else if (currentTheme === 'night') nextTheme = 'day';

  setTheme(nextTheme, true);
}

function setTheme(theme, showNotice = false) {
  currentTheme = theme;
  localStorage.setItem('safi_theme', theme);

  const body = document.body;
  const themeIcon = document.getElementById('themeIcon');
  const themeText = document.getElementById('themeText');

  // Sinflarni tozalash
  body.classList.remove('theme-autumn', 'theme-night');

  // Barglar idishini tozalash
  const leavesContainer = document.getElementById('autumnLeavesContainer');
  if (leavesContainer) leavesContainer.innerHTML = '';
  if (autumnLeavesInterval) {
    clearInterval(autumnLeavesInterval);
    autumnLeavesInterval = null;
  }

  if (theme === 'autumn') {
    body.classList.add('theme-autumn');
    if (themeIcon) themeIcon.className = 'fa-solid fa-leaf';
    if (themeText) themeText.textContent = 'Kuzgi';
    startAutumnLeaves();
    if (showNotice) showToast("🍂 Shinam Kuzgi Rejim yoqildi!", "info");
  } else if (theme === 'night') {
    body.classList.add('theme-night');
    if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
    if (themeText) themeText.textContent = 'Tungi';
    if (showNotice) showToast("🌙 Tungi Shinam Rejim yoqildi!", "info");
  } else {
    // Kunduzgi (Standart)
    if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
    if (themeText) themeText.textContent = 'Kunduzgi';
    if (showNotice) showToast("☀️ Kunduzgi Rejim yoqildi!", "info");
  }
}

// Kuzgi tushuvchi barglar effekti
function startAutumnLeaves() {
  const container = document.getElementById('autumnLeavesContainer');
  if (!container) return;

  const leafIcons = ['🍂', '🍁', '🍃'];

  // Dastlabki 6 ta barg
  for (let i = 0; i < 6; i++) {
    spawnSingleLeaf(container, leafIcons, true);
  }

  // Har 2.5 soniyada yangi tushuvchi barg
  autumnLeavesInterval = setInterval(() => {
    if (currentTheme !== 'autumn') {
      clearInterval(autumnLeavesInterval);
      return;
    }
    spawnSingleLeaf(container, leafIcons, false);
  }, 2200);
}

function spawnSingleLeaf(container, icons, isInitial = false) {
  const leaf = document.createElement('div');
  leaf.className = 'autumn-leaf';
  leaf.textContent = icons[Math.floor(Math.random() * icons.length)];

  const startX = Math.random() * window.innerWidth;
  const duration = 6 + Math.random() * 6; // 6s..12s
  const size = 16 + Math.random() * 14; // 16px..30px

  leaf.style.left = `${startX}px`;
  leaf.style.fontSize = `${size}px`;
  leaf.style.animationDuration = `${duration}s`;

  if (isInitial) {
    leaf.style.top = `${Math.random() * 60}vh`;
  }

  container.appendChild(leaf);

  setTimeout(() => {
    if (leaf && leaf.parentNode) leaf.remove();
  }, duration * 1000);
}


// Mobile pastki navigatsiya bo'yicha bo'limga o'tish
function navToSection(sectionId, btnEl) {
  const el = document.getElementById(sectionId);
  if (el) {
    const yOffset = -80;
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }

  // Active tugmani almashtirish
  document.querySelectorAll('.m-nav-item').forEach(btn => btn.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
}
