const STORAGE_KEY = 'fitstock_pwa_v3';
const LEGACY_KEYS = ['fitstock_pwa_v2', 'fitstock_pwa_v1'];
const IDB_NAME = 'FitStockSafeDB';
const IDB_STORE = 'state';

// Unified Food & Grocery Library (macros per baseQty + default grocery unit/target)
const BUILTIN_FOODS = [
  // Protein
  { id: 'f_chk', name: 'Chicken Breast', cat: 'Protein', baseQty: 100, unit: 'g', cal: 165, pro: 31, carb: 0, fat: 3.6, gUnit: 'kg', gTarget: 2 },
  { id: 'f_egg', name: 'Whole Eggs', cat: 'Protein', baseQty: 1, unit: 'pcs', cal: 72, pro: 6.3, carb: 0.4, fat: 4.8, gUnit: 'pcs', gTarget: 24 },
  { id: 'f_eggw', name: 'Liquid Egg Whites', cat: 'Protein', baseQty: 100, unit: 'g', cal: 52, pro: 11, carb: 0.7, fat: 0.2, gUnit: 'cartons', gTarget: 2 },
  { id: 'f_whey', name: 'Whey Protein', cat: 'Protein', baseQty: 1, unit: 'scoop', cal: 120, pro: 24, carb: 3, fat: 1.5, gUnit: 'scoops', gTarget: 14 },
  { id: 'f_gyog', name: 'Greek Yogurt (0% Fat)', cat: 'Protein', baseQty: 100, unit: 'g', cal: 59, pro: 10, carb: 3.6, fat: 0.4, gUnit: 'tubs', gTarget: 3 },
  { id: 'f_cott', name: 'Cottage Cheese (Low Fat)', cat: 'Protein', baseQty: 100, unit: 'g', cal: 82, pro: 11, carb: 4.3, fat: 2.3, gUnit: 'tubs', gTarget: 3 },
  { id: 'f_pan', name: 'Paneer', cat: 'Protein', baseQty: 100, unit: 'g', cal: 265, pro: 18, carb: 1.2, fat: 21, gUnit: 'packs', gTarget: 2 },
  { id: 'f_tuna', name: 'Canned Tuna (in Water)', cat: 'Protein', baseQty: 100, unit: 'g', cal: 116, pro: 26, carb: 0, fat: 0.8, gUnit: 'cans', gTarget: 4 },
  { id: 'f_salm', name: 'Salmon Fillet', cat: 'Protein', baseQty: 100, unit: 'g', cal: 208, pro: 20, carb: 0, fat: 13, gUnit: 'packs', gTarget: 2 },
  { id: 'f_beef', name: 'Lean Ground Beef (90/10)', cat: 'Protein', baseQty: 100, unit: 'g', cal: 176, pro: 20, carb: 0, fat: 10, gUnit: 'kg', gTarget: 1 },
  { id: 'f_turk', name: 'Turkey Breast', cat: 'Protein', baseQty: 100, unit: 'g', cal: 135, pro: 30, carb: 0, fat: 1, gUnit: 'kg', gTarget: 1 },
  { id: 'f_tofu', name: 'Firm Tofu', cat: 'Protein', baseQty: 100, unit: 'g', cal: 144, pro: 17, carb: 3, fat: 8.7, gUnit: 'blocks', gTarget: 2 },
  { id: 'f_skyr', name: 'Skyr (Plain)', cat: 'Protein', baseQty: 100, unit: 'g', cal: 63, pro: 11, carb: 4, fat: 0.2, gUnit: 'tubs', gTarget: 4 },
  // Carbs
  { id: 'f_oats', name: 'Rolled Oats', cat: 'Carbs', baseQty: 100, unit: 'g', cal: 389, pro: 16.9, carb: 66, fat: 6.9, gUnit: 'kg', gTarget: 1 },
  { id: 'f_ricec', name: 'White Rice', cat: 'Carbs', baseQty: 100, unit: 'g', cal: 130, pro: 2.7, carb: 28, fat: 0.3, gUnit: 'kg', gTarget: 2 },
  { id: 'f_pastac', name: 'Pasta', cat: 'Carbs', baseQty: 100, unit: 'g', cal: 158, pro: 5.8, carb: 31, fat: 0.9, gUnit: 'packs', gTarget: 2 },
  { id: 'f_pot', name: 'Potatoes', cat: 'Carbs', baseQty: 100, unit: 'g', cal: 87, pro: 1.9, carb: 20, fat: 0.1, gUnit: 'kg', gTarget: 2 },
  { id: 'f_spot', name: 'Sweet Potatoes', cat: 'Carbs', baseQty: 100, unit: 'g', cal: 86, pro: 1.6, carb: 20, fat: 0.1, gUnit: 'kg', gTarget: 1 },
  { id: 'f_bread', name: 'Whole Wheat Bread', cat: 'Carbs', baseQty: 1, unit: 'slice', cal: 80, pro: 4, carb: 14, fat: 1, gUnit: 'loaves', gTarget: 1 },
  { id: 'f_tort', name: 'Flour Tortillas', cat: 'Carbs', baseQty: 1, unit: 'pcs', cal: 190, pro: 5, carb: 32, fat: 4.5, gUnit: 'packs', gTarget: 1 },
  { id: 'f_ricek', name: 'Rice Cakes', cat: 'Carbs', baseQty: 1, unit: 'pcs', cal: 35, pro: 0.7, carb: 7.3, fat: 0.3, gUnit: 'packs', gTarget: 2 },
  { id: 'f_honey', name: 'Honey', cat: 'Carbs', baseQty: 1, unit: 'tbsp', cal: 64, pro: 0, carb: 17, fat: 0, gUnit: 'jars', gTarget: 1 },
  { id: 'f_roti', name: 'Whole Wheat Roti', cat: 'Carbs', baseQty: 1, unit: 'pcs', cal: 105, pro: 3.5, carb: 20, fat: 1.2, gUnit: 'pcs', gTarget: 14 },
  // Produce
  { id: 'f_ban', name: 'Bananas', cat: 'Produce', baseQty: 1, unit: 'pcs', cal: 105, pro: 1.3, carb: 27, fat: 0.4, gUnit: 'pcs', gTarget: 7 },
  { id: 'f_app', name: 'Apples', cat: 'Produce', baseQty: 1, unit: 'pcs', cal: 95, pro: 0.5, carb: 25, fat: 0.3, gUnit: 'pcs', gTarget: 6 },
  { id: 'f_berr', name: 'Mixed Berries', cat: 'Produce', baseQty: 100, unit: 'g', cal: 57, pro: 0.7, carb: 14, fat: 0.3, gUnit: 'packs', gTarget: 2 },
  { id: 'f_broc', name: 'Broccoli', cat: 'Produce', baseQty: 100, unit: 'g', cal: 34, pro: 2.8, carb: 7, fat: 0.4, gUnit: 'heads', gTarget: 2 },
  { id: 'f_spin', name: 'Spinach', cat: 'Produce', baseQty: 100, unit: 'g', cal: 23, pro: 2.9, carb: 3.6, fat: 0.4, gUnit: 'bags', gTarget: 2 },
  // Fats & Dairy
  { id: 'f_pb', name: 'Peanut Butter', cat: 'Fats', baseQty: 1, unit: 'tbsp', cal: 95, pro: 4, carb: 3, fat: 8, gUnit: 'jars', gTarget: 1 },
  { id: 'f_oil', name: 'Olive Oil', cat: 'Fats', baseQty: 1, unit: 'tbsp', cal: 119, pro: 0, carb: 0, fat: 13.5, gUnit: 'bottles', gTarget: 1 },
  { id: 'f_avo', name: 'Avocados', cat: 'Fats', baseQty: 100, unit: 'g', cal: 160, pro: 2, carb: 9, fat: 15, gUnit: 'pcs', gTarget: 4 },
  { id: 'f_alm', name: 'Almonds', cat: 'Fats', baseQty: 30, unit: 'g', cal: 173, pro: 6, carb: 6, fat: 15, gUnit: 'bags', gTarget: 1 },
  { id: 'f_milk', name: 'Milk (2%)', cat: 'Dairy', baseQty: 250, unit: 'ml', cal: 122, pro: 8, carb: 12, fat: 4.8, gUnit: 'L', gTarget: 3 },
  { id: 'f_ched', name: 'Cheddar Cheese', cat: 'Dairy', baseQty: 30, unit: 'g', cal: 120, pro: 7, carb: 0.4, fat: 10, gUnit: 'packs', gTarget: 1 },
  // Drinks & Snacks
  { id: 'f_coff', name: 'Coffee Beans / Ground', cat: 'Drinks', baseQty: 1, unit: 'cup', cal: 2, pro: 0.3, carb: 0, fat: 0, gUnit: 'packs', gTarget: 1 },
  { id: 'f_bar', name: 'Protein Bars', cat: 'Snacks', baseQty: 1, unit: 'bar', cal: 210, pro: 20, carb: 22, fat: 7, gUnit: 'bars', gTarget: 7 },
  { id: 'f_dark', name: 'Dark Chocolate (70%)', cat: 'Snacks', baseQty: 30, unit: 'g', cal: 170, pro: 2.2, carb: 13, fat: 12, gUnit: 'bars', gTarget: 1 }
];

const BUILTIN_EXERCISES = [
  { name: 'Barbell Bench Press', muscle: 'Chest' },
  { name: 'Incline Dumbbell Press', muscle: 'Chest' },
  { name: 'Incline Smith Machine Press', muscle: 'Chest' },
  { name: 'Cable Chest Fly', muscle: 'Chest' },
  { name: 'Dips (Chest)', muscle: 'Chest' },
  { name: 'Push-Ups', muscle: 'Chest' },
  { name: 'Lat Pulldown', muscle: 'Back' },
  { name: 'Pull-Ups', muscle: 'Back' },
  { name: 'Barbell Row', muscle: 'Back' },
  { name: 'Seated Cable Row', muscle: 'Back' },
  { name: 'Single-Arm Dumbbell Row', muscle: 'Back' },
  { name: 'Face Pulls', muscle: 'Back' },
  { name: 'Deadlift', muscle: 'Back' },
  { name: 'Barbell Squat', muscle: 'Legs' },
  { name: 'Romanian Deadlift (RDL)', muscle: 'Legs' },
  { name: 'Leg Press', muscle: 'Legs' },
  { name: 'Bulgarian Split Squat', muscle: 'Legs' },
  { name: 'Leg Extension', muscle: 'Legs' },
  { name: 'Lying Leg Curl', muscle: 'Legs' },
  { name: 'Standing Calf Raise', muscle: 'Legs' },
  { name: 'Overhead Press (OHP)', muscle: 'Shoulders' },
  { name: 'Dumbbell Shoulder Press', muscle: 'Shoulders' },
  { name: 'Lateral Raises', muscle: 'Shoulders' },
  { name: 'Cable Lateral Raise', muscle: 'Shoulders' },
  { name: 'Rear Delt Fly', muscle: 'Shoulders' },
  { name: 'Barbell Bicep Curl', muscle: 'Arms' },
  { name: 'Incline Dumbbell Curl', muscle: 'Arms' },
  { name: 'Hammer Curl', muscle: 'Arms' },
  { name: 'Preacher Curl', muscle: 'Arms' },
  { name: 'Tricep Rope Pushdown', muscle: 'Arms' },
  { name: 'Overhead Tricep Extension', muscle: 'Arms' },
  { name: 'Skull Crushers', muscle: 'Arms' },
  { name: 'Hanging Leg Raise', muscle: 'Core' },
  { name: 'Cable Crunch', muscle: 'Core' },
  { name: 'Plank', muscle: 'Core' }
];

const defaultState = {
  goals: { cal: 2500, pro: 160, carb: 280, fat: 70 },
  groceries: [
    { id: 'g1', foodId: 'f_egg', name: 'Whole Eggs', category: 'Protein', currentStock: 6, weeklyTarget: 24, unit: 'pcs', cal: 72, pro: 6.3, carb: 0.4, fat: 4.8 },
    { id: 'g2', foodId: 'f_chk', name: 'Chicken Breast', category: 'Protein', currentStock: 1.5, weeklyTarget: 2, unit: 'kg', cal: 165, pro: 31, carb: 0, fat: 3.6 },
    { id: 'g3', foodId: 'f_oats', name: 'Rolled Oats', category: 'Carbs', currentStock: 0.5, weeklyTarget: 1, unit: 'kg', cal: 389, pro: 16.9, carb: 66, fat: 6.9 },
    { id: 'g4', foodId: 'f_ban', name: 'Bananas', category: 'Produce', currentStock: 2, weeklyTarget: 7, unit: 'pcs', cal: 105, pro: 1.3, carb: 27, fat: 0.4 }
  ],
  meals: [],
  savedMeals: [
    { id: 'sm1', name: 'Pre-Workout Coffee & Banana', cal: 107, pro: 1.6, carb: 27, fat: 0.4 },
    { id: 'sm2', name: 'Oats & Whey Shake', cal: 315, pro: 32, carb: 36, fat: 5 }
  ],
  customFoods: [],
  customExercises: [],
  routines: [
    { id: 'r1', title: 'Push Day', exercises: ['Barbell Bench Press', 'Incline Smith Machine Press', 'Lateral Raises', 'Tricep Rope Pushdown'] },
    { id: 'r2', title: 'Pull Day', exercises: ['Lat Pulldown', 'Seated Cable Row', 'Face Pulls', 'Incline Dumbbell Curl', 'Hammer Curl'] },
    { id: 'r3', title: 'Leg Day', exercises: ['Barbell Squat', 'Romanian Deadlift (RDL)', 'Leg Press', 'Lying Leg Curl', 'Standing Calf Raise'] }
  ],
  workouts: [],
  reminder: { enabled: false, time: '18:00', lastFiredDate: '' }
};

// --- Dual-Layer Safe Storage (IndexedDB + localStorage) ---
function openIDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) return reject();
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(IDB_STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbSave(data) {
  try {
    const db = await openIDB();
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(data, 'appState');
  } catch {}
}

async function idbLoad() {
  try {
    const db = await openIDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get('appState');
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch { return null; }
}

if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persist().catch(() => {});
}

let state = loadStateSync();
let activeTab = 'dashboard';
let groceryTab = 'all';
let groceryCatFilter = 'All';
let glibCatFilter = 'All';
let selectedDate = todayISO();
let foodMode = 'library';
let foodCatFilter = 'All';
let selectedFoodObj = null;
let exMuscleFilter = 'All';
let swRegistration = null;

let activeWorkout = null;
let workoutTimerInt = null;
let restRemaining = 0;
let restTimerInt = null;

function loadStateSync() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    for (const k of LEGACY_KEYS) {
      const old = localStorage.getItem(k);
      if (old) {
        const parsed = JSON.parse(old);
        return { ...structuredClone(defaultState), ...parsed };
      }
    }
  } catch {}
  return structuredClone(defaultState);
}

// Auto-recover from IndexedDB if localStorage was ever wiped
idbLoad().then((idbData) => {
  if (idbData && !localStorage.getItem(STORAGE_KEY)) {
    state = { ...structuredClone(defaultState), ...idbData };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    renderAll();
    showToast('Restored data from safe backup');
  }
});

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
  idbSave(state);
  renderAll();
}

function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function shiftISO(iso, delta) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d + delta);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function formatDateFriendly(iso) {
  if (iso === todayISO(0)) return 'Today';
  if (iso === todayISO(-1)) return 'Yesterday';
  if (iso === todayISO(1)) return 'Tomorrow';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function round1(n) { return Math.round((Number(n) || 0) * 10) / 10; }
function roundQty(n) { return Math.max(0, Math.round((Number(n) || 0) * 100) / 100); }

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
}

// --- Service Worker & Notifications ---
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').then((reg) => { swRegistration = reg; }).catch(() => {});
}

async function sendNotification(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  if (swRegistration?.showNotification) {
    await swRegistration.showNotification(title, { body, tag: 'fitstock-reminder' });
  } else {
    new Notification(title, { body });
  }
}

setInterval(() => {
  if (!state.reminder.enabled) return;
  const now = new Date();
  const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const today = todayISO();
  if (hhmm === state.reminder.time && state.reminder.lastFiredDate !== today) {
    const low = state.groceries.filter((g) => g.currentStock < g.weeklyTarget).length;
    sendNotification('FitStock Grocery Check', low > 0 ? `${low} item(s) below weekly target.` : 'All groceries stocked!');
    state.reminder.lastFiredDate = today;
    saveState();
  }
}, 30000);

// --- Navigation & Modals ---
const tabTitles = { dashboard: 'Dashboard', groceries: 'Groceries', food: 'Macros', workouts: 'Workouts' };

function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  document.getElementById(`view-${tab}`).classList.add('active');
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
  document.getElementById('page-title').textContent = tabTitles[tab];
  renderHeaderAction();
  window.scrollTo(0, 0);
}

function renderHeaderAction() {
  const box = document.getElementById('header-actions');
  if (activeTab === 'groceries') {
    box.innerHTML = `<button class="btn primary small-btn" onclick="openGroceryModal()">+ Add Item</button>`;
  } else if (activeTab === 'food') {
    box.innerHTML = `<button class="btn primary small-btn" onclick="openFoodModal()">+ Log Food</button>`;
  } else {
    box.innerHTML = '';
  }
}

function openModal(id) { document.getElementById(id).classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

document.querySelectorAll('[data-close]').forEach((b) => {
  b.addEventListener('click', () => closeModal(b.dataset.close));
});

document.querySelectorAll('.sheet-backdrop').forEach((bg) => {
  bg.addEventListener('click', (e) => {
    if (e.target === bg) bg.classList.add('hidden');
  });
});

document.querySelectorAll('.tab-btn').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
document.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.nav)));

// --- Dashboard Quick Buttons & Goals ---
document.getElementById('dash-quick-meal').addEventListener('click', () => openFoodModal());
document.getElementById('dash-quick-workout').addEventListener('click', () => startWorkout());
document.getElementById('dash-go-shopping').addEventListener('click', () => {
  groceryTab = 'shopping';
  updateGroceryTabs();
  switchTab('groceries');
  renderGroceries();
});

document.getElementById('btn-open-goals').addEventListener('click', () => {
  document.getElementById('goal-cal').value = state.goals.cal;
  document.getElementById('goal-pro').value = state.goals.pro;
  document.getElementById('goal-carb').value = state.goals.carb;
  document.getElementById('goal-fat').value = state.goals.fat;
  openModal('modal-goals');
});

document.getElementById('form-goals').addEventListener('submit', (e) => {
  e.preventDefault();
  state.goals = {
    cal: parseInt(document.getElementById('goal-cal').value, 10) || 2500,
    pro: parseInt(document.getElementById('goal-pro').value, 10) || 160,
    carb: parseInt(document.getElementById('goal-carb').value, 10) || 280,
    fat: parseInt(document.getElementById('goal-fat').value, 10) || 70
  };
  closeModal('modal-goals');
  saveState();
  showToast('Macro targets updated');
});

// --- Groceries + Nutrition Library ---
function updateGroceryTabs() {
  document.querySelectorAll('[data-grocery-tab]').forEach((b) => {
    b.classList.toggle('active', b.dataset.groceryTab === groceryTab);
  });
}

document.querySelectorAll('[data-grocery-tab]').forEach((b) => {
  b.addEventListener('click', () => {
    groceryTab = b.dataset.groceryTab;
    updateGroceryTabs();
    renderGroceries();
  });
});

function setGroceryCat(cat) {
  groceryCatFilter = cat;
  renderGroceries();
}

function setGroceryModalMode(mode) {
  document.querySelectorAll('[data-gmode]').forEach((b) => b.classList.toggle('active', b.dataset.gmode === mode));
  document.getElementById('gmode-library').classList.toggle('hidden', mode !== 'library');
  document.getElementById('gmode-custom').classList.toggle('hidden', mode !== 'custom');
}

document.querySelectorAll('[data-gmode]').forEach((b) => {
  b.addEventListener('click', () => setGroceryModalMode(b.dataset.gmode));
});

function openGroceryModal(id = null) {
  const item = id ? state.groceries.find((g) => g.id === id) : null;
  document.getElementById('grocery-modal-title').textContent = item ? 'Edit Grocery Item' : 'Add Grocery Item';
  document.getElementById('grocery-mode-tabs').classList.toggle('hidden', Boolean(item));
  document.getElementById('g-id').value = item ? item.id : '';
  document.getElementById('g-food-id').value = item?.foodId || '';
  document.getElementById('g-name').value = item ? item.name : '';
  document.getElementById('g-category').value = item ? item.category : 'Protein';
  document.getElementById('g-current').value = item ? item.currentStock : '';
  document.getElementById('g-target').value = item ? item.weeklyTarget : '';
  document.getElementById('g-unit').value = item ? item.unit : 'pcs';
  document.getElementById('g-cal').value = item?.cal ?? '';
  document.getElementById('g-pro').value = item?.pro ?? '';
  document.getElementById('g-carb').value = item?.carb ?? '';
  document.getElementById('g-fat').value = item?.fat ?? '';

  if (item) {
    setGroceryModalMode('custom');
  } else {
    document.getElementById('glib-search').value = '';
    setGroceryModalMode('library');
    renderGroceryLibrary();
  }
  openModal('modal-grocery');
}

document.getElementById('glib-search').addEventListener('input', renderGroceryLibrary);

function setGlibCat(cat) {
  glibCatFilter = cat;
  renderGroceryLibrary();
}

function renderGroceryLibrary() {
  const cats = ['All', 'Protein', 'Carbs', 'Produce', 'Dairy', 'Fats', 'Snacks', 'Drinks'];
  document.getElementById('glib-cat-pills').innerHTML = cats.map((c) =>
    `<button class="chip-btn ${glibCatFilter === c ? 'active' : ''}" onclick="setGlibCat('${c}')">${c}</button>`
  ).join('');

  const q = document.getElementById('glib-search').value.trim().toLowerCase();
  const list = getAllFoods().filter((f) => {
    const catOk = glibCatFilter === 'All' || f.cat === glibCatFilter;
    const qOk = !q || f.name.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q);
    return catOk && qOk;
  });

  document.getElementById('glib-list').innerHTML = list.map((f) => {
    const exists = state.groceries.some((g) => g.name.toLowerCase() === f.name.toLowerCase());
    return `
      <div class="lib-row" onclick="addGroceryFromLibrary('${f.id}')">
        <div>
          <div style="font-weight:600;font-size:15px;">${esc(f.name)}</div>
          <div class="item-meta">${f.cal} kcal · P ${f.pro}g · C ${f.carb}g · F ${f.fat}g (per ${f.baseQty}${esc(f.unit)})</div>
        </div>
        <span class="${exists ? 'muted' : 'accent-blue'}" style="font-weight:700;font-size:13px;white-space:nowrap;">
          ${exists ? 'Added ✓' : '+ Add'}
        </span>
      </div>
    `;
  }).join('');
}

function addGroceryFromLibrary(foodId) {
  const f = getAllFoods().find((x) => x.id === foodId);
  if (!f) return;
  const existing = state.groceries.find((g) => g.name.toLowerCase() === f.name.toLowerCase());
  if (existing) {
    showToast(`${f.name} is already in your list`);
    return;
  }
  state.groceries.push({
    id: `g_${Date.now()}`,
    foodId: f.id,
    name: f.name,
    category: f.cat,
    currentStock: 0,
    weeklyTarget: f.gTarget || 1,
    unit: f.gUnit || f.unit || 'pcs',
    cal: f.cal,
    pro: f.pro,
    carb: f.carb,
    fat: f.fat
  });
  saveState();
  renderGroceryLibrary();
  showToast(`Added ${f.name} to Shopping List`);
}

document.getElementById('form-grocery').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('g-id').value;
  const payload = {
    id: id || `g_${Date.now()}`,
    foodId: document.getElementById('g-food-id').value || '',
    name: document.getElementById('g-name').value.trim(),
    category: document.getElementById('g-category').value,
    currentStock: parseFloat(document.getElementById('g-current').value) || 0,
    weeklyTarget: parseFloat(document.getElementById('g-target').value) || 1,
    unit: document.getElementById('g-unit').value.trim() || 'pcs',
    cal: document.getElementById('g-cal').value !== '' ? parseFloat(document.getElementById('g-cal').value) : null,
    pro: document.getElementById('g-pro').value !== '' ? parseFloat(document.getElementById('g-pro').value) : null,
    carb: document.getElementById('g-carb').value !== '' ? parseFloat(document.getElementById('g-carb').value) : null,
    fat: document.getElementById('g-fat').value !== '' ? parseFloat(document.getElementById('g-fat').value) : null
  };
  if (id) {
    const idx = state.groceries.findIndex((g) => g.id === id);
    if (idx > -1) state.groceries[idx] = payload;
  } else {
    state.groceries.push(payload);
  }
  closeModal('modal-grocery');
  saveState();
  showToast(id ? 'Item updated' : 'Item added');
});

function eatFromGrocery(groceryId) {
  const g = state.groceries.find((x) => x.id === groceryId);
  if (!g) return;
  openFoodModal();
  document.getElementById('f-grocery-link').value = g.id;
  if (g.foodId) {
    const f = getAllFoods().find((x) => x.id === g.foodId);
    if (f) selectFoodForScale(f.id);
  } else if (g.cal != null) {
    document.querySelector('[data-food-mode="custom"]').click();
    document.getElementById('cf-name').value = g.name;
    document.getElementById('cf-cal').value = g.cal || 0;
    document.getElementById('cf-pro').value = g.pro || 0;
    document.getElementById('cf-carb').value = g.carb || 0;
    document.getElementById('cf-fat').value = g.fat || 0;
  }
}

function adjustStock(id, delta) {
  const g = state.groceries.find((x) => x.id === id);
  if (!g) return;
  g.currentStock = roundQty(g.currentStock + delta);
  saveState();
}

function markBought(id) {
  const g = state.groceries.find((x) => x.id === id);
  if (!g) return;
  g.currentStock = g.weeklyTarget;
  saveState();
  showToast(`Refilled ${g.name}`);
}

document.getElementById('btn-refill-all').addEventListener('click', () => {
  state.groceries.forEach((g) => {
    if (g.currentStock < g.weeklyTarget) g.currentStock = g.weeklyTarget;
  });
  saveState();
  showToast('All items restocked');
});

function deleteGrocery(id) {
  state.groceries = state.groceries.filter((g) => g.id !== id);
  saveState();
}

// Reminder Controls
document.getElementById('btn-enable-notif').addEventListener('click', async () => {
  const timeVal = document.getElementById('reminder-time').value;
  if (!('Notification' in window)) {
    alert('On iPhone, open FitStock from your Home Screen icon to use notifications.');
    return;
  }
  const perm = await Notification.requestPermission();
  if (perm === 'granted') {
    state.reminder = { enabled: true, time: timeVal, lastFiredDate: '' };
    saveState();
    showToast(`Reminder set for ${timeVal}`);
  } else {
    alert('Notification permission denied in iOS settings.');
  }
});

document.getElementById('btn-test-notif').addEventListener('click', async () => {
  if (!('Notification' in window)) return alert('Open FitStock from your Home Screen first.');
  if (Notification.permission !== 'granted') {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return;
  }
  const low = state.groceries.filter((g) => g.currentStock < g.weeklyTarget).length;
  sendNotification('FitStock Reminder', `${low} item(s) currently below weekly target.`);
});

// --- Food & Macro Library ---
document.getElementById('btn-prev-day').addEventListener('click', () => {
  selectedDate = shiftISO(selectedDate, -1);
  renderFood();
});

document.getElementById('btn-next-day').addEventListener('click', () => {
  selectedDate = shiftISO(selectedDate, 1);
  renderFood();
});

function getAllFoods() {
  return [...state.customFoods, ...BUILTIN_FOODS];
}

function openFoodModal(slot = null) {
  if (slot) document.getElementById('f-meal-slot').value = slot;
  const sel = document.getElementById('f-grocery-link');
  sel.innerHTML = `<option value="">No grocery link</option>` +
    state.groceries.map((g) => `<option value="${g.id}">Deduct: ${esc(g.name)} (${g.currentStock} ${esc(g.unit)})</option>`).join('');
  selectedFoodObj = null;
  document.getElementById('food-scaler').classList.add('hidden');
  document.getElementById('food-library-list').classList.remove('hidden');
  document.getElementById('food-search').value = '';
  document.querySelector('[data-food-mode="library"]').click();
  renderFoodLibrary();
  renderSavedMeals();
  openModal('modal-food');
}

document.querySelectorAll('[data-food-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    foodMode = btn.dataset.foodMode;
    document.querySelectorAll('[data-food-mode]').forEach((b) => b.classList.toggle('active', b.dataset.foodMode === foodMode));
    document.querySelectorAll('.food-mode-pane').forEach((p) => {
      if (p.id.startsWith('food-mode-')) p.classList.add('hidden');
    });
    document.getElementById(`food-mode-${foodMode}`).classList.remove('hidden');
  });
});

document.getElementById('food-search').addEventListener('input', renderFoodLibrary);

function setFoodCat(cat) {
  foodCatFilter = cat;
  renderFoodLibrary();
}

function renderFoodLibrary() {
  const cats = ['All', 'Protein', 'Carbs', 'Produce', 'Fats', 'Dairy', 'Drinks', 'Snacks', 'Custom'];
  document.getElementById('food-cat-pills').innerHTML = cats.map((c) =>
    `<button class="chip-btn ${foodCatFilter === c ? 'active' : ''}" onclick="setFoodCat('${c}')">${c}</button>`
  ).join('');

  const q = document.getElementById('food-search').value.trim().toLowerCase();
  const foods = getAllFoods().filter((f) => {
    const matchCat = foodCatFilter === 'All' || f.cat === foodCatFilter;
    const matchQ = !q || f.name.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const listEl = document.getElementById('food-library-list');
  if (foods.length === 0) {
    listEl.innerHTML = `<div class="muted small" style="padding:12px;">No foods found. Switch to the Custom tab to add it.</div>`;
    return;
  }

  listEl.innerHTML = foods.map((f) => `
    <div class="lib-row" onclick="selectFoodForScale('${f.id}')">
      <div>
        <div style="font-weight:600;font-size:15px;">${esc(f.name)}</div>
        <div class="item-meta">${f.baseQty} ${esc(f.unit)} · P ${f.pro}g · C ${f.carb}g · F ${f.fat}g</div>
      </div>
      <div style="font-weight:700;color:var(--blue);white-space:nowrap;">${f.cal} kcal</div>
    </div>
  `).join('');
}

function selectFoodForScale(id) {
  const f = getAllFoods().find((x) => x.id === id);
  if (!f) return;
  selectedFoodObj = f;
  document.getElementById('scaler-name').textContent = f.name;
  document.getElementById('scaler-qty-label').textContent = `Amount (${f.unit})`;
  document.getElementById('scaler-qty').value = f.baseQty;
  document.getElementById('scaler-deduct').value = '1';
  document.getElementById('food-library-list').classList.add('hidden');
  document.getElementById('food-scaler').classList.remove('hidden');
  updateScalerPreview();
}

document.getElementById('scaler-cancel').addEventListener('click', () => {
  selectedFoodObj = null;
  document.getElementById('food-scaler').classList.add('hidden');
  document.getElementById('food-library-list').classList.remove('hidden');
});

document.getElementById('scaler-qty').addEventListener('input', updateScalerPreview);

function getScaledValues() {
  const f = selectedFoodObj;
  const qty = parseFloat(document.getElementById('scaler-qty').value) || 0;
  const mult = qty / f.baseQty;
  return {
    qty,
    name: `${f.name} (${qty} ${f.unit})`,
    cal: Math.round(f.cal * mult),
    pro: round1(f.pro * mult),
    carb: round1(f.carb * mult),
    fat: round1(f.fat * mult)
  };
}

function updateScalerPreview() {
  if (!selectedFoodObj) return;
  const v = getScaledValues();
  document.getElementById('scaler-preview').innerHTML = `
    <span>${v.cal} kcal</span>
    <span class="accent-blue">P ${v.pro}g</span>
    <span class="accent-green">C ${v.carb}g</span>
    <span class="accent-orange">F ${v.fat}g</span>
  `;
}

function deductLinkedGrocery(deductQty) {
  const linkedId = document.getElementById('f-grocery-link').value;
  if (!linkedId || deductQty <= 0) return '';
  const g = state.groceries.find((x) => x.id === linkedId);
  if (!g) return '';
  g.currentStock = roundQty(g.currentStock - deductQty);
  return `${deductQty} ${g.unit} ${g.name}`;
}

function commitMealLog({ name, cal, pro, carb, fat, deductQty = 0 }) {
  const deducted = deductLinkedGrocery(deductQty);
  state.meals.unshift({
    id: `m_${Date.now()}`,
    date: selectedDate,
    type: document.getElementById('f-meal-slot').value,
    name,
    calories: Math.round(cal),
    protein: round1(pro),
    carbs: round1(carb),
    fats: round1(fat),
    deducted
  });
  closeModal('modal-food');
  saveState();
  showToast(`Logged ${name}`);
}

document.getElementById('btn-log-scaled').addEventListener('click', () => {
  if (!selectedFoodObj) return;
  const v = getScaledValues();
  const deduct = parseFloat(document.getElementById('scaler-deduct').value) || 0;
  commitMealLog({ ...v, deductQty: deduct });
});

document.getElementById('btn-save-template-from-scaled').addEventListener('click', () => {
  if (!selectedFoodObj) return;
  const v = getScaledValues();
  state.savedMeals.unshift({ id: `sm_${Date.now()}`, name: v.name, cal: v.cal, pro: v.pro, carb: v.carb, fat: v.fat });
  saveState();
  renderSavedMeals();
  showToast('Saved to Saved Meals');
});

function renderSavedMeals() {
  const el = document.getElementById('saved-meals-list');
  if (state.savedMeals.length === 0) {
    el.innerHTML = `<div class="muted small" style="padding:12px;">No saved meals yet. Save a meal from Library or Custom tab.</div>`;
    return;
  }
  el.innerHTML = state.savedMeals.map((m) => `
    <div class="lib-row">
      <div style="flex:1;" onclick="quickLogSavedMeal('${m.id}')">
        <div style="font-weight:600;font-size:15px;">${esc(m.name)}</div>
        <div class="item-meta">${m.cal} kcal · P ${m.pro}g · C ${m.carb}g · F ${m.fat}g</div>
      </div>
      <div style="display:flex;gap:6px;">
        <button class="btn primary small-btn" onclick="quickLogSavedMeal('${m.id}')">Log</button>
        <button class="icon-btn danger-txt" onclick="deleteSavedMeal('${m.id}')">&times;</button>
      </div>
    </div>
  `).join('');
}

function quickLogSavedMeal(id) {
  const m = state.savedMeals.find((x) => x.id === id);
  if (!m) return;
  commitMealLog({ name: m.name, cal: m.cal, pro: m.pro, carb: m.carb, fat: m.fat, deductQty: 1 });
}

function deleteSavedMeal(id) {
  state.savedMeals = state.savedMeals.filter((x) => x.id !== id);
  saveState();
  renderSavedMeals();
}

document.getElementById('form-custom-food').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cf-name').value.trim();
  const cal = parseFloat(document.getElementById('cf-cal').value) || 0;
  const pro = parseFloat(document.getElementById('cf-pro').value) || 0;
  const carb = parseFloat(document.getElementById('cf-carb').value) || 0;
  const fat = parseFloat(document.getElementById('cf-fat').value) || 0;
  const deduct = parseFloat(document.getElementById('cf-deduct').value) || 0;
  const saveType = document.getElementById('cf-save-type').value;

  if (saveType === 'meal') {
    state.savedMeals.unshift({ id: `sm_${Date.now()}`, name, cal, pro, carb, fat });
  } else if (saveType === 'library') {
    state.customFoods.unshift({ id: `cf_${Date.now()}`, name, cat: 'Custom', baseQty: 1, unit: 'serving', cal, pro, carb, fat, gUnit: 'packs', gTarget: 1 });
  }
  e.target.reset();
  document.getElementById('cf-deduct').value = '1';
  commitMealLog({ name, cal, pro, carb, fat, deductQty: deduct });
});

function deleteMeal(id) {
  state.meals = state.meals.filter((m) => m.id !== id);
  saveState();
}

// --- Workouts, Routines & Active Logger ---
function getAllExercises() {
  return [...state.customExercises, ...BUILTIN_EXERCISES];
}

function getLastPerformance(exName) {
  for (const w of state.workouts) {
    const found = w.exercises.find((e) => e.name.toLowerCase() === exName.toLowerCase());
    if (found && found.sets && found.sets.length > 0) return found.sets;
  }
  return [];
}

function startWorkout(routineId = null) {
  const routine = routineId ? state.routines.find((r) => r.id === routineId) : null;
  activeWorkout = {
    startedAt: Date.now(),
    title: routine ? routine.title : 'Workout Session',
    exercises: routine ? routine.exercises.map((name) => buildExerciseDraft(name)) : []
  };

  document.getElementById('aw-title').value = activeWorkout.title;
  document.getElementById('aw-save-routine').checked = false;
  document.getElementById('modal-workout').classList.remove('hidden');
  renderActiveWorkout();

  clearInterval(workoutTimerInt);
  workoutTimerInt = setInterval(updateWorkoutTimer, 1000);
  updateWorkoutTimer();
}

function buildExerciseDraft(name) {
  const prev = getLastPerformance(name);
  const initialSets = prev.length > 0
    ? prev.map((s) => ({ weight: s.weight, reps: s.reps, done: false }))
    : [{ weight: '', reps: '', done: false }, { weight: '', reps: '', done: false }, { weight: '', reps: '', done: false }];
  return { name, prev, sets: initialSets };
}

function updateWorkoutTimer() {
  if (!activeWorkout) return;
  const secs = Math.floor((Date.now() - activeWorkout.startedAt) / 1000);
  document.getElementById('aw-timer').textContent = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
}

document.querySelectorAll('[data-rest]').forEach((b) => {
  b.addEventListener('click', () => {
    const secs = parseInt(b.dataset.rest, 10);
    clearInterval(restTimerInt);
    if (secs === 0) {
      restRemaining = 0;
      document.getElementById('rest-display').textContent = 'Off';
      return;
    }
    restRemaining = secs;
    updateRestDisplay();
    restTimerInt = setInterval(() => {
      restRemaining--;
      if (restRemaining <= 0) {
        clearInterval(restTimerInt);
        document.getElementById('rest-display').textContent = 'Done!';
        showToast('Rest timer finished!');
      } else {
        updateRestDisplay();
      }
    }, 1000);
  });
});

function updateRestDisplay() {
  const m = Math.floor(restRemaining / 60);
  const s = String(restRemaining % 60).padStart(2, '0');
  document.getElementById('rest-display').textContent = `${m}:${s}`;
}

document.getElementById('btn-start-empty-workout').addEventListener('click', () => startWorkout());
document.getElementById('btn-new-routine').addEventListener('click', () => {
  startWorkout();
  document.getElementById('aw-title').value = '';
  document.getElementById('aw-save-routine').checked = true;
});

document.getElementById('btn-cancel-workout').addEventListener('click', () => {
  if (!confirm('Discard this workout?')) return;
  closeActiveWorkout();
});

function closeActiveWorkout() {
  activeWorkout = null;
  clearInterval(workoutTimerInt);
  clearInterval(restTimerInt);
  document.getElementById('rest-display').textContent = 'Off';
  document.getElementById('modal-workout').classList.add('hidden');
}

document.getElementById('btn-finish-workout').addEventListener('click', () => {
  if (!activeWorkout) return;
  const title = document.getElementById('aw-title').value.trim() || 'Workout Session';
  const cleanedEx = activeWorkout.exercises
    .map((ex) => ({
      name: ex.name,
      sets: ex.sets
        .filter((s) => (s.done || (s.reps !== '' && Number(s.reps) > 0)))
        .map((s) => ({ weight: parseFloat(s.weight) || 0, reps: parseInt(s.reps, 10) || 0 }))
    }))
    .filter((ex) => ex.sets.length > 0);

  if (cleanedEx.length === 0) return alert('Log at least one set with reps before finishing.');

  const durationMin = Math.max(1, Math.round((Date.now() - activeWorkout.startedAt) / 60000));
  const totalVol = Math.round(
    cleanedEx.reduce((sum, ex) => sum + ex.sets.reduce((s2, st) => s2 + st.weight * st.reps, 0), 0)
  );

  state.workouts.unshift({ id: `w_${Date.now()}`, date: todayISO(), title, durationMin, totalVol, exercises: cleanedEx });

  if (document.getElementById('aw-save-routine').checked) {
    state.routines.push({ id: `r_${Date.now()}`, title, exercises: cleanedEx.map((e) => e.name) });
  }

  closeActiveWorkout();
  saveState();
  showToast('Workout saved!');
});

function renderActiveWorkout() {
  const container = document.getElementById('aw-exercises');
  if (!activeWorkout || activeWorkout.exercises.length === 0) {
    container.innerHTML = `<div class="card muted small">Tap "+ Add Exercise" below to start logging sets.</div>`;
    return;
  }

  container.innerHTML = activeWorkout.exercises.map((ex, exIdx) => `
    <div class="aw-ex-card">
      <div class="card-header" style="margin-bottom:4px;">
        <strong style="color:var(--blue);font-size:16px;">${esc(ex.name)}</strong>
        <button class="text-btn danger-txt" onclick="removeAwExercise(${exIdx})">Remove</button>
      </div>
      <div class="set-grid-head"><span>Set</span><span>Prev</span><span>kg</span><span>Reps</span><span>✓</span></div>
      ${ex.sets.map((s, sIdx) => {
        const prevSet = ex.prev[sIdx];
        const prevTxt = prevSet ? `${prevSet.weight}×${prevSet.reps}` : '—';
        return `
          <div class="set-grid-row ${s.done ? 'done-set' : ''}">
            <span class="set-num">${sIdx + 1}</span>
            <span class="set-prev">${prevTxt}</span>
            <input type="number" step="0.5" class="set-input" value="${s.weight}" placeholder="0" onchange="updateAwSet(${exIdx},${sIdx},'weight',this.value)" />
            <input type="number" class="set-input" value="${s.reps}" placeholder="0" onchange="updateAwSet(${exIdx},${sIdx},'reps',this.value)" />
            <button class="check-btn ${s.done ? 'checked' : ''}" onclick="toggleAwSet(${exIdx},${sIdx})">✓</button>
          </div>
        `;
      }).join('')}
      <div class="btn-row" style="margin-top:8px;">
        <button class="btn secondary small-btn" onclick="addAwSet(${exIdx})">+ Add Set</button>
        <button class="btn secondary small-btn danger-txt" onclick="removeAwSet(${exIdx})">- Remove Set</button>
      </div>
    </div>
  `).join('');
}

function updateAwSet(exIdx, sIdx, field, val) { activeWorkout.exercises[exIdx].sets[sIdx][field] = val; }
function toggleAwSet(exIdx, sIdx) { activeWorkout.exercises[exIdx].sets[sIdx].done = !activeWorkout.exercises[exIdx].sets[sIdx].done; renderActiveWorkout(); }
function addAwSet(exIdx) {
  const sets = activeWorkout.exercises[exIdx].sets;
  const last = sets[sets.length - 1] || { weight: '', reps: '' };
  sets.push({ weight: last.weight, reps: last.reps, done: false });
  renderActiveWorkout();
}
function removeAwSet(exIdx) {
  const sets = activeWorkout.exercises[exIdx].sets;
  if (sets.length > 1) { sets.pop(); renderActiveWorkout(); }
}
function removeAwExercise(exIdx) { activeWorkout.exercises.splice(exIdx, 1); renderActiveWorkout(); }

document.getElementById('btn-open-ex-picker').addEventListener('click', () => {
  document.getElementById('ex-search').value = '';
  renderExercisePicker();
  openModal('modal-ex-picker');
});
document.getElementById('ex-search').addEventListener('input', renderExercisePicker);
function setExMuscle(m) { exMuscleFilter = m; renderExercisePicker(); }

function renderExercisePicker() {
  const muscles = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'];
  document.getElementById('ex-muscle-pills').innerHTML = muscles.map((m) =>
    `<button class="chip-btn ${exMuscleFilter === m ? 'active' : ''}" onclick="setExMuscle('${m}')">${m}</button>`
  ).join('');

  const q = document.getElementById('ex-search').value.trim().toLowerCase();
  const list = getAllExercises().filter((ex) => {
    const mOk = exMuscleFilter === 'All' || ex.muscle === exMuscleFilter;
    const qOk = !q || ex.name.toLowerCase().includes(q) || ex.muscle.toLowerCase().includes(q);
    return mOk && qOk;
  });

  document.getElementById('ex-library-list').innerHTML = list.map((ex) => `
    <div class="lib-row" onclick="pickExercise('${esc(ex.name).replace(/'/g, "\\'")}')">
      <div>
        <div style="font-weight:600;font-size:15px;">${esc(ex.name)}</div>
        <div class="item-meta">${esc(ex.muscle)}</div>
      </div>
      <span class="accent-blue" style="font-weight:700;">+ Add</span>
    </div>
  `).join('');
}

function pickExercise(name) {
  activeWorkout.exercises.push(buildExerciseDraft(name));
  closeModal('modal-ex-picker');
  renderActiveWorkout();
}

document.getElementById('btn-add-custom-ex').addEventListener('click', () => {
  const typed = document.getElementById('ex-search').value.trim();
  const name = typed || prompt('Custom exercise name:');
  if (!name) return;
  const muscle = exMuscleFilter === 'All' ? 'Custom' : exMuscleFilter;
  state.customExercises.unshift({ name, muscle });
  saveState();
  pickExercise(name);
});

function deleteRoutine(id) {
  if (!confirm('Delete this routine?')) return;
  state.routines = state.routines.filter((r) => r.id !== id);
  saveState();
}

function deleteWorkout(id) {
  if (!confirm('Delete this workout from history?')) return;
  state.workouts = state.workouts.filter((w) => w.id !== id);
  saveState();
}

// --- Export / Import ---
document.getElementById('btn-export').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `fitstock-backup-${todayISO()}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('input-import').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      state = { ...structuredClone(defaultState), ...parsed };
      saveState();
      showToast('Backup restored!');
    } catch { alert('Invalid JSON backup file.'); }
  };
  reader.readAsText(file);
});

// --- Renderers ---
function renderDashboard() {
  const today = todayISO();
  const todaysMeals = state.meals.filter((m) => m.date === today);
  const tot = todaysMeals.reduce(
    (a, m) => ({ cal: a.cal + m.calories, pro: a.pro + m.protein, carb: a.carb + m.carbs, fat: a.fat + m.fats }),
    { cal: 0, pro: 0, carb: 0, fat: 0 }
  );

  const g = state.goals;
  document.getElementById('dash-cal').textContent = Math.round(tot.cal);
  document.getElementById('dash-cal-goal').textContent = `/ ${g.cal} kcal`;

  const pct = Math.min(1, tot.cal / Math.max(1, g.cal));
  document.getElementById('dash-cal-ring').style.strokeDashoffset = 314.16 * (1 - pct);

  document.getElementById('dash-pro-txt').textContent = `${round1(tot.pro)} / ${g.pro}g`;
  document.getElementById('dash-carb-txt').textContent = `${round1(tot.carb)} / ${g.carb}g`;
  document.getElementById('dash-fat-txt').textContent = `${round1(tot.fat)} / ${g.fat}g`;

  document.getElementById('dash-pro-bar').style.width = `${Math.min(100, (tot.pro / Math.max(1, g.pro)) * 100)}%`;
  document.getElementById('dash-carb-bar').style.width = `${Math.min(100, (tot.carb / Math.max(1, g.carb)) * 100)}%`;
  document.getElementById('dash-fat-bar').style.width = `${Math.min(100, (tot.fat / Math.max(1, g.fat)) * 100)}%`;

  const lowItems = state.groceries.filter((x) => x.currentStock < x.weeklyTarget);
  document.getElementById('dash-low-count').textContent = lowItems.length;
  const badge = document.getElementById('dash-stock-badge');
  badge.textContent = lowItems.length > 0 ? 'Restock Needed' : 'All Stocked';
  badge.classList.toggle('warn', lowItems.length > 0);

  const previewEl = document.getElementById('dash-low-preview');
  previewEl.innerHTML = lowItems.slice(0, 4).map((x) => `<span class="low-tag">${esc(x.name)}</span>`).join('');

  const latestEl = document.getElementById('dash-latest-workout');
  if (state.workouts.length === 0) {
    latestEl.innerHTML = `<span class="muted small">No workouts logged yet. Tap "Start Workout" above.</span>`;
  } else {
    const w = state.workouts[0];
    latestEl.innerHTML = `
      <div class="item-title">${esc(w.title)} <span class="muted small">· ${formatDateFriendly(w.date)}</span></div>
      <div class="item-meta">${w.exercises.length} exercises · ${w.totalVol || 0} kg volume · ${w.durationMin || 0} min</div>
    `;
  }
}

function renderGroceries() {
  const cats = ['All', 'Protein', 'Carbs', 'Produce', 'Dairy', 'Fats', 'Snacks', 'Drinks'];
  document.getElementById('grocery-cat-pills').innerHTML = cats.map((c) =>
    `<button class="chip-btn ${groceryCatFilter === c ? 'active' : ''}" onclick="setGroceryCat('${c}')">${c}</button>`
  ).join('');

  const lowItems = state.groceries.filter((g) => g.currentStock < g.weeklyTarget);
  document.getElementById('shopping-count').textContent = lowItems.length;
  document.getElementById('reminder-time').value = state.reminder.time;
  document.getElementById('notif-status').textContent = state.reminder.enabled ? `Active (${state.reminder.time})` : 'Off';
  document.getElementById('shopping-banner').classList.toggle('hidden', !(groceryTab === 'shopping' && lowItems.length > 0));

  let list = groceryTab === 'shopping' ? lowItems : state.groceries;
  if (groceryCatFilter !== 'All') list = list.filter((g) => g.category === groceryCatFilter);

  const container = document.getElementById('grocery-list');
  if (list.length === 0) {
    container.innerHTML = `<div class="card muted small">${groceryTab === 'shopping' ? 'Everything is fully stocked!' : 'No groceries in this category. Tap "+ Add Item" top right.'}</div>`;
    return;
  }

  container.innerHTML = list.map((g) => {
    const ratio = Math.min(100, (g.currentStock / Math.max(0.1, g.weeklyTarget)) * 100);
    const color = ratio >= 100 ? 'green' : ratio >= 45 ? 'orange' : 'red';
    const hasMacros = g.cal != null;
    return `
      <div class="grocery-card">
        <div class="grocery-top">
          <div onclick="openGroceryModal('${g.id}')" style="cursor:pointer;flex:1;">
            <div class="item-title">${esc(g.name)}</div>
            <div class="item-meta">${esc(g.category)} · ${g.currentStock} / ${g.weeklyTarget} ${esc(g.unit)}</div>
            ${hasMacros ? `<div class="macro-tag"><span>${g.cal} kcal</span><span class="accent-blue">P ${g.pro}g</span><span class="accent-green">C ${g.carb}g</span><span class="accent-orange">F ${g.fat}g</span></div>` : ''}
          </div>
          <div class="qty-controls">
            ${groceryTab === 'shopping'
              ? `<button class="btn success small-btn" onclick="markBought('${g.id}')">Bought</button>`
              : `${hasMacros ? `<button class="chip-btn" onclick="eatFromGrocery('${g.id}')">Eat</button>` : ''}
                 <button class="icon-btn" onclick="adjustStock('${g.id}', -1)">−</button>
                 <button class="icon-btn" onclick="adjustStock('${g.id}', 1)">+</button>
                 <button class="icon-btn danger-txt" onclick="deleteGrocery('${g.id}')">&times;</button>`
            }
          </div>
        </div>
        <div class="bar-track"><div class="bar-fill ${color}" style="width:${ratio}%"></div></div>
      </div>
    `;
  }).join('');
}

function renderFood() {
  document.getElementById('food-date-label').textContent = formatDateFriendly(selectedDate);
  const meals = state.meals.filter((m) => m.date === selectedDate);
  const tot = meals.reduce(
    (a, m) => ({ cal: a.cal + m.calories, pro: a.pro + m.protein, carb: a.carb + m.carbs, fat: a.fat + m.fats }),
    { cal: 0, pro: 0, carb: 0, fat: 0 }
  );

  document.getElementById('food-sum-cal').textContent = Math.round(tot.cal);
  document.getElementById('food-sum-pro').textContent = `${round1(tot.pro)}g`;
  document.getElementById('food-sum-carb').textContent = `${round1(tot.carb)}g`;
  document.getElementById('food-sum-fat').textContent = `${round1(tot.fat)}g`;

  const slots = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
  document.getElementById('meal-sections').innerHTML = slots.map((slot) => {
    const items = meals.filter((m) => m.type === slot);
    const slotCal = items.reduce((s, m) => s + m.calories, 0);
    return `
      <div class="meal-group">
        <div class="meal-group-head">
          <div><strong>${slot}</strong> <span class="muted small">· ${Math.round(slotCal)} kcal</span></div>
          <button class="text-btn" onclick="openFoodModal('${slot}')">+ Add</button>
        </div>
        ${items.length === 0
          ? `<div class="meal-row muted small">Nothing logged</div>`
          : items.map((m) => `
              <div class="meal-row">
                <div>
                  <div style="font-weight:600;font-size:15px;">${esc(m.name)}</div>
                  <div class="item-meta">${m.calories} kcal · P ${m.protein}g · C ${m.carbs}g · F ${m.fats}g</div>
                  ${m.deducted ? `<div class="item-meta accent-blue">− ${esc(m.deducted)}</div>` : ''}
                </div>
                <button class="icon-btn danger-txt" onclick="deleteMeal('${m.id}')">&times;</button>
              </div>
            `).join('')
        }
      </div>
    `;
  }).join('');
}

function renderWorkouts() {
  const rContainer = document.getElementById('routines-list');
  rContainer.innerHTML = state.routines.map((r) => `
    <div class="routine-card">
      <div>
        <div class="card-header" style="margin-bottom:6px;">
          <strong style="font-size:15px;">${esc(r.title)}</strong>
          <button class="text-btn danger-txt" style="padding:0;" onclick="deleteRoutine('${r.id}')">&times;</button>
        </div>
        <div class="routine-ex-list">${r.exercises.map(esc).join(', ')}</div>
      </div>
      <button class="btn primary small-btn full" onclick="startWorkout('${r.id}')">Start (${r.exercises.length})</button>
    </div>
  `).join('');

  const wContainer = document.getElementById('workout-list');
  if (state.workouts.length === 0) {
    wContainer.innerHTML = `<div class="card muted small">No workouts logged yet. Start a routine above!</div>`;
    return;
  }

  wContainer.innerHTML = state.workouts.map((w) => `
    <div class="workout-card">
      <div class="card-header" style="margin-bottom:2px;">
        <div class="item-title">${esc(w.title)}</div>
        <button class="text-btn danger-txt" onclick="deleteWorkout('${w.id}')">Delete</button>
      </div>
      <div class="workout-badges">
        <span>${formatDateFriendly(w.date)}</span>
        <span>${w.durationMin || 0} min</span>
        <span>${w.totalVol || 0} kg vol</span>
      </div>
      ${w.exercises.map((ex) => {
        const best = ex.sets.reduce((b, s) => (s.weight > b.weight ? s : b), ex.sets[0] || { weight: 0, reps: 0 });
        return `
          <div class="workout-ex-row">
            <span><strong>${ex.sets.length}×</strong> ${esc(ex.name)}</span>
            <span class="muted">Best: ${best.weight}kg × ${best.reps}</span>
          </div>
        `;
      }).join('')}
    </div>
  `).join('');
}

function renderAll() {
  document.getElementById('today-date').textContent = new Date().toLocaleDateString(undefined, {
    weekday: 'short', month: 'short', day: 'numeric'
  });
  renderHeaderAction();
  renderDashboard();
  renderGroceries();
  renderFood();
  renderWorkouts();
}

renderAll();
