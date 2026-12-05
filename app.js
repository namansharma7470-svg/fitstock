const STORAGE_KEY = 'fitstock_pwa_v1';

const defaultState = {
  groceries: [
    { id: 'g1', name: 'Eggs', category: 'Protein', currentStock: 6, weeklyTarget: 24, unit: 'pcs' },
    { id: 'g2', name: 'Chicken Breast', category: 'Protein', currentStock: 1.5, weeklyTarget: 2, unit: 'kg' },
    { id: 'g3', name: 'Oats', category: 'Carbs', currentStock: 1, weeklyTarget: 1, unit: 'kg' }
  ],
  meals: [],
  workouts: [],
  reminder: { enabled: false, time: '18:00', lastFiredDate: '' }
};

let state = loadState();
let groceryTab = 'all';
let draftExercises = [];
let swRegistration = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    return { ...structuredClone(defaultState), ...JSON.parse(raw) };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderAll();
}

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function roundQty(val) {
  return Math.max(0, Math.round(val * 100) / 100);
}

// --- Service Worker & Notifications ---
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').then((reg) => {
    swRegistration = reg;
  }).catch(() => {});
}

async function sendNotification(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  if (swRegistration && swRegistration.showNotification) {
    await swRegistration.showNotification(title, { body, tag: 'fitstock-reminder' });
  } else {
    new Notification(title, { body });
  }
}

function checkReminderSchedule() {
  if (!state.reminder.enabled) return;
  const now = new Date();
  const currentHHMM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const today = todayISO();

  if (currentHHMM === state.reminder.time && state.reminder.lastFiredDate !== today) {
    const lowCount = state.groceries.filter((g) => g.currentStock < g.weeklyTarget).length;
    const msg = lowCount > 0
      ? `You have ${lowCount} grocery item${lowCount === 1 ? '' : 's'} below weekly target.`
      : 'All groceries are fully stocked today!';
    sendNotification('FitStock Grocery Check', msg);
    state.reminder.lastFiredDate = today;
    saveState();
  }
}

setInterval(checkReminderSchedule, 30000);

// --- Navigation ---
const titles = {
  dashboard: 'Dashboard',
  groceries: 'Groceries',
  food: 'Food & Macros',
  workouts: 'Workouts'
};

function switchTab(tabName) {
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  document.getElementById(`view-${tabName}`).classList.add('active');
  document.querySelectorAll('.tab-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tabName);
  });
  document.getElementById('page-title').textContent = titles[tabName];
  window.scrollTo(0, 0);
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.querySelectorAll('[data-nav]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.nav));
});

document.getElementById('dash-go-shopping').addEventListener('click', () => {
  groceryTab = 'shopping';
  updateGroceryTabs();
  switchTab('groceries');
  renderGroceries();
});

// --- Groceries Logic ---
function updateGroceryTabs() {
  document.querySelectorAll('[data-grocery-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.groceryTab === groceryTab);
  });
}

document.querySelectorAll('[data-grocery-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    groceryTab = btn.dataset.groceryTab;
    updateGroceryTabs();
    renderGroceries();
  });
});

document.getElementById('form-grocery').addEventListener('submit', (e) => {
  e.preventDefault();
  const item = {
    id: `g_${Date.now()}`,
    name: document.getElementById('g-name').value.trim(),
    category: document.getElementById('g-category').value,
    currentStock: parseFloat(document.getElementById('g-current').value) || 0,
    weeklyTarget: parseFloat(document.getElementById('g-target').value) || 1,
    unit: document.getElementById('g-unit').value.trim() || 'pcs'
  };
  state.groceries.push(item);
  e.target.reset();
  saveState();
});

function adjustStock(id, delta) {
  const item = state.groceries.find((g) => g.id === id);
  if (!item) return;
  item.currentStock = roundQty(item.currentStock + delta);
  saveState();
}

function markBought(id) {
  const item = state.groceries.find((g) => g.id === id);
  if (!item) return;
  item.currentStock = item.weeklyTarget;
  saveState();
}

function deleteGrocery(id) {
  state.groceries = state.groceries.filter((g) => g.id !== id);
  saveState();
}

// Reminder Controls
document.getElementById('btn-enable-notif').addEventListener('click', async () => {
  const timeVal = document.getElementById('reminder-time').value;
  if (!('Notification' in window)) {
    alert('Web Notifications are not supported in this browser. On iPhone, add this app to your Home Screen first.');
    return;
  }
  const perm = await Notification.requestPermission();
  if (perm === 'granted') {
    state.reminder = { enabled: true, time: timeVal, lastFiredDate: '' };
    saveState();
  } else {
    alert('Notification permission was denied in browser/iOS settings.');
  }
});

document.getElementById('btn-test-notif').addEventListener('click', async () => {
  if (!('Notification' in window)) {
    alert('Add to Home Screen on iPhone to enable notifications.');
    return;
  }
  if (Notification.permission !== 'granted') {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return;
  }
  const lowCount = state.groceries.filter((g) => g.currentStock < g.weeklyTarget).length;
  sendNotification('FitStock Test', `${lowCount} item(s) currently need restocking.`);
});

// --- Food & Macro Logic ---
document.getElementById('form-food').addEventListener('submit', (e) => {
  e.preventDefault();
  const linkedId = document.getElementById('f-grocery-link').value;
  const deductQty = parseFloat(document.getElementById('f-deduct-qty').value) || 0;

  let linkedName = '';
  if (linkedId && deductQty > 0) {
    const g = state.groceries.find((item) => item.id === linkedId);
    if (g) {
      g.currentStock = roundQty(g.currentStock - deductQty);
      linkedName = `${deductQty} ${g.unit} ${g.name}`;
    }
  }

  state.meals.unshift({
    id: `m_${Date.now()}`,
    date: todayISO(),
    type: document.getElementById('f-type').value,
    name: document.getElementById('f-name').value.trim(),
    calories: parseInt(document.getElementById('f-cal').value, 10) || 0,
    protein: parseInt(document.getElementById('f-pro').value, 10) || 0,
    carbs: parseInt(document.getElementById('f-carb').value, 10) || 0,
    fats: parseInt(document.getElementById('f-fat').value, 10) || 0,
    deducted: linkedName
  });

  e.target.reset();
  document.getElementById('f-deduct-qty').value = '1';
  saveState();
});

function deleteMeal(id) {
  state.meals = state.meals.filter((m) => m.id !== id);
  saveState();
}

// --- Workout Logic ---
document.getElementById('btn-add-exercise').addEventListener('click', () => {
  const name = document.getElementById('ex-name').value.trim();
  const sets = parseInt(document.getElementById('ex-sets').value, 10);
  const reps = parseInt(document.getElementById('ex-reps').value, 10);
  const weight = parseFloat(document.getElementById('ex-weight').value) || 0;

  if (!name || !sets || !reps) return;
  draftExercises.push({ name, sets, reps, weight });
  document.getElementById('ex-name').value = '';
  document.getElementById('ex-sets').value = '';
  document.getElementById('ex-reps').value = '';
  document.getElementById('ex-weight').value = '';
  renderDraftExercises();
});

function removeDraftExercise(idx) {
  draftExercises.splice(idx, 1);
  renderDraftExercises();
}

document.getElementById('btn-save-workout').addEventListener('click', () => {
  const title = document.getElementById('w-title').value.trim() || 'Workout Session';
  if (draftExercises.length === 0) {
    alert('Add at least one exercise before saving.');
    return;
  }
  state.workouts.unshift({
    id: `w_${Date.now()}`,
    date: todayISO(),
    title,
    exercises: [...draftExercises]
  });
  draftExercises = [];
  document.getElementById('w-title').value = '';
  renderDraftExercises();
  saveState();
});

function deleteWorkout(id) {
  state.workouts = state.workouts.filter((w) => w.id !== id);
  saveState();
}

// --- Backup Export / Import ---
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
      if (parsed.groceries && parsed.meals && parsed.workouts) {
        state = { ...structuredClone(defaultState), ...parsed };
        saveState();
        alert('Backup restored!');
      }
    } catch {
      alert('Invalid backup file.');
    }
  };
  reader.readAsText(file);
});

// --- Renderers ---
function renderDashboard() {
  const today = todayISO();
  const todaysMeals = state.meals.filter((m) => m.date === today);
  const totals = todaysMeals.reduce(
    (acc, m) => ({
      cal: acc.cal + m.calories,
      pro: acc.pro + m.protein,
      carb: acc.carb + m.carbs,
      fat: acc.fat + m.fats
    }),
    { cal: 0, pro: 0, carb: 0, fat: 0 }
  );

  document.getElementById('dash-cal').textContent = totals.cal;
  document.getElementById('dash-pro').textContent = `${totals.pro}g`;
  document.getElementById('dash-carb').textContent = `${totals.carb}g`;
  document.getElementById('dash-fat').textContent = `${totals.fat}g`;

  const lowItems = state.groceries.filter((g) => g.currentStock < g.weeklyTarget);
  document.getElementById('dash-low-count').textContent = lowItems.length;
  const badge = document.getElementById('dash-stock-badge');
  badge.textContent = lowItems.length > 0 ? 'Restock Needed' : 'All Stocked';
  badge.classList.toggle('warn', lowItems.length > 0);

  const latestEl = document.getElementById('dash-latest-workout');
  if (state.workouts.length === 0) {
    latestEl.innerHTML = '<span class="muted">No workouts logged yet.</span>';
  } else {
    const w = state.workouts[0];
    latestEl.innerHTML = `
      <div class="item-title">${escapeHtml(w.title)} <span class="muted small">(${w.date})</span></div>
      <div class="item-meta">${w.exercises.map((ex) => `${escapeHtml(ex.name)} ${ex.sets}×${ex.reps} @ ${ex.weight}kg`).join(' · ')}</div>
    `;
  }
}

function renderGroceries() {
  const lowItems = state.groceries.filter((g) => g.currentStock < g.weeklyTarget);
  document.getElementById('shopping-count').textContent = lowItems.length;
  document.getElementById('reminder-time').value = state.reminder.time;
  document.getElementById('notif-status').textContent = state.reminder.enabled
    ? `Active (${state.reminder.time})`
    : 'Off';

  const list = groceryTab === 'shopping' ? lowItems : state.groceries;
  const container = document.getElementById('grocery-list');

  if (list.length === 0) {
    container.innerHTML = `<div class="card muted">${groceryTab === 'shopping' ? 'Shopping list is empty — everything is stocked!' : 'No grocery items yet.'}</div>`;
    return;
  }

  container.innerHTML = list.map((g) => {
    const isLow = g.currentStock < g.weeklyTarget;
    return `
      <div class="item-card">
        <div>
          <div class="item-title">${escapeHtml(g.name)}</div>
          <div class="item-meta">
            ${escapeHtml(g.category)} ·
            <span class="${isLow ? 'low-text' : ''}">${g.currentStock} / ${g.weeklyTarget} ${escapeHtml(g.unit)}</span>
          </div>
        </div>
        <div class="qty-controls">
          ${groceryTab === 'shopping'
            ? `<button class="btn success small-btn" onclick="markBought('${g.id}')">Bought</button>`
            : `<button class="icon-btn" onclick="adjustStock('${g.id}', -1)">−</button>
               <button class="icon-btn" onclick="adjustStock('${g.id}', 1)">+</button>
               <button class="icon-btn" style="color:var(--red)" onclick="deleteGrocery('${g.id}')">×</button>`
          }
        </div>
      </div>
    `;
  }).join('');
}

function renderFood() {
  const select = document.getElementById('f-grocery-link');
  const prev = select.value;
  select.innerHTML = `<option value="">Link grocery item (optional)</option>` +
    state.groceries.map((g) =>
      `<option value="${g.id}">${escapeHtml(g.name)} (${g.currentStock} ${escapeHtml(g.unit)} left)</option>`
    ).join('');
  select.value = prev;

  const today = todayISO();
  const todaysMeals = state.meals.filter((m) => m.date === today);
  const container = document.getElementById('food-list');

  if (todaysMeals.length === 0) {
    container.innerHTML = '<div class="card muted">No meals logged today.</div>';
    return;
  }

  container.innerHTML = todaysMeals.map((m) => `
    <div class="item-card">
      <div>
        <div class="item-title">${escapeHtml(m.name)} <span class="muted small">· ${escapeHtml(m.type)}</span></div>
        <div class="item-meta">${m.calories} kcal · P ${m.protein}g · C ${m.carbs}g · F ${m.fats}g</div>
        ${m.deducted ? `<div class="item-meta accent-blue">Deducted: ${escapeHtml(m.deducted)}</div>` : ''}
      </div>
      <button class="icon-btn" style="color:var(--red)" onclick="deleteMeal('${m.id}')">×</button>
    </div>
  `).join('');
}

function renderDraftExercises() {
  const ul = document.getElementById('draft-exercises');
  ul.innerHTML = draftExercises.map((ex, i) => `
    <li>
      <span>${escapeHtml(ex.name)} — ${ex.sets}×${ex.reps} @ ${ex.weight}kg</span>
      <button class="text-btn" style="color:var(--red)" onclick="removeDraftExercise(${i})">Remove</button>
    </li>
  `).join('');
}

function renderWorkouts() {
  const container = document.getElementById('workout-list');
  if (state.workouts.length === 0) {
    container.innerHTML = '<div class="card muted">No workouts logged yet.</div>';
    return;
  }

  container.innerHTML = state.workouts.map((w) => `
    <div class="workout-card">
      <div class="card-header" style="margin-bottom:4px">
        <div class="item-title">${escapeHtml(w.title)}</div>
        <div>
          <span class="muted small" style="margin-right:8px">${w.date}</span>
          <button class="text-btn" style="color:var(--red)" onclick="deleteWorkout('${w.id}')">Delete</button>
        </div>
      </div>
      <ul>
        ${w.exercises.map((ex) => `<li>${escapeHtml(ex.name)}: ${ex.sets} sets × ${ex.reps} reps @ ${ex.weight} kg</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

function renderAll() {
  document.getElementById('today-date').textContent = new Date().toLocaleDateString(undefined, {
    weekday: 'short', month: 'short', day: 'numeric'
  });
  renderDashboard();
  renderGroceries();
  renderFood();
  renderWorkouts();
}

renderAll();