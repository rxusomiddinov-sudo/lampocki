const VIEWS = {
  dashboard: { title: 'Dashboard', sub: "Xush kelibsiz, Chef Aziz", nav: 'dashboard' },
  orders: { title: 'Buyurtmalar', sub: "Barcha buyurtmalarni boshqaring", nav: 'orders' },
  'order-detail': { title: 'Buyurtma tafsiloti', sub: "#SD-1042 · Yetkazib berish", nav: 'orders' },
  foods: { title: 'Taomlar', sub: "Menyudagi taomlar ro'yxati", nav: 'foods' },
  'food-detail': { title: 'Taom tafsiloti', sub: "Alfredo Pasta · Asosiy taom", nav: 'foods' },
  customers: { title: 'Mijozlar', sub: "Doimiy mijozlar bazasi", nav: 'customers' },
  'customer-detail': { title: 'Mijoz profili', sub: "Dilnoza Karimova", nav: 'customers' },
  analytics: { title: 'Analitika', sub: "Samaradorlik va tendensiyalar", nav: 'analytics' },
  reviews: { title: 'Sharhlar', sub: "Mijozlar fikri va reyting", nav: 'reviews' },
  calendar: { title: 'Kalendar', sub: "Rezervatsiyalar jadvali", nav: 'calendar' },
  chat: { title: 'Chat', sub: "Mijozlar bilan muloqot", nav: 'chat' },
  wallet: { title: 'Hamyon', sub: "Balans va tranzaksiyalar", nav: 'wallet' },
  settings: { title: 'Sozlamalar', sub: "Profil va restoran sozlamalari", nav: 'settings' }
};

function go(view) {
  if (location.hash === '#' + view) {
    render(view);
  } else {
    location.hash = view;
  }
}
window.go = go;

function render(view) {
  const meta = VIEWS[view] || VIEWS.dashboard;
  document.querySelectorAll('.view').forEach(v => {
    v.classList.toggle('active', v.dataset.view === view);
  });
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.nav === meta.nav);
  });
  document.getElementById('pageTitle').textContent = meta.title;
  document.getElementById('pageSub').textContent = meta.sub;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeSidebar();
}

function route() {
  const view = location.hash.replace('#', '') || 'dashboard';
  render(VIEWS[view] ? view : 'dashboard');
}
window.addEventListener('hashchange', route);

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}

const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
document.getElementById('hamb').addEventListener('click', () => {
  sidebar.classList.add('open');
  overlay.classList.add('show');
});
overlay.addEventListener('click', closeSidebar);

const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
const darkSwitch = document.getElementById('darkSwitch');

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('sedap-theme', theme);
  if (darkSwitch) darkSwitch.checked = theme === 'dark';
  const icon = document.getElementById('themeIcon');
  if (icon) {
    icon.innerHTML = theme === 'dark'
      ? '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>'
      : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  }
}

applyTheme(localStorage.getItem('sedap-theme') || 'light');
themeBtn.addEventListener('click', () => {
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});
if (darkSwitch) {
  darkSwitch.addEventListener('change', () => {
    applyTheme(darkSwitch.checked ? 'dark' : 'light');
  });
}

document.querySelectorAll('.pill-tabs').forEach(group => {
  group.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});

const orderSearch = document.getElementById('orderSearch');
const ordersTable = document.getElementById('ordersTable');
const filterChips = document.querySelectorAll('[data-filter]');
let activeFilter = 'all';

function filterOrders() {
  if (!ordersTable) return;
  const q = (orderSearch ? orderSearch.value : '').toLowerCase().trim();
  ordersTable.querySelectorAll('tbody tr').forEach(row => {
    const statusOk = activeFilter === 'all' || row.dataset.status === activeFilter;
    const textOk = !q || row.textContent.toLowerCase().includes(q);
    row.style.display = statusOk && textOk ? '' : 'none';
  });
}

filterChips.forEach(chip => {
  chip.addEventListener('click', () => {
    filterChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    activeFilter = chip.dataset.filter;
    filterOrders();
  });
});
if (orderSearch) orderSearch.addEventListener('input', filterOrders);

document.querySelectorAll('.switch input').forEach(sw => {
  sw.addEventListener('click', e => e.stopPropagation());
});

document.querySelectorAll('.food-card .fav').forEach(fav => {
  fav.addEventListener('click', e => {
    e.stopPropagation();
    fav.textContent = fav.textContent.trim() === '♡' ? '♥' : '♡';
    fav.style.color = fav.textContent === '♥' ? '#FF6B9A' : '';
  });
});

const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');

function sendMessage() {
  if (!chatInput || !chatBody) return;
  const text = chatInput.value.trim();
  if (!text) return;
  const now = new Date();
  const time = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  const msg = document.createElement('div');
  msg.className = 'msg out';
  msg.innerHTML = `${text}<span class="t">${time}</span>`;
  chatBody.appendChild(msg);
  chatInput.value = '';
  chatBody.scrollTop = chatBody.scrollHeight;
}
if (sendBtn) sendBtn.addEventListener('click', sendMessage);
if (chatInput) {
  chatInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMessage();
  });
}
document.querySelectorAll('.contact').forEach(c => {
  c.addEventListener('click', () => {
    document.querySelectorAll('.contact').forEach(x => x.classList.remove('active'));
    c.classList.add('active');
  });
});

function buildCalendar() {
  const grid = document.getElementById('calGrid');
  if (!grid) return;
  const dows = ['Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan', 'Yak'];
  const events = {
    3: [['19:00 · Karimova', 'green']],
    5: [['13:00 · Tursunov', 'green'], ['20:00 · Korporativ', 'orange']],
    8: [['18:30 · Yusupova', 'green']],
    11: [['12:00 · Yetkazish', 'blue']],
    14: [['14:32 · #SD-1042', 'blue'], ['19:00 · VIP xona', 'purple']],
    17: [['20:00 · Tug\'ilgan kun', 'pink']],
    20: [['13:00 · Mirzayev', 'green'], ['18:00 · Yetkazish', 'blue']],
    23: [['19:30 · Ahmedova', 'green']],
    26: [['21:00 · Banket', 'orange']],
    29: [['18:00 · Rezervatsiya', 'green']]
  };
  const year = 2026, month = 8;
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDays = new Date(year, month, 0).getDate();
  let html = dows.map(d => `<div class="dow">${d}</div>`).join('');
  const total = Math.ceil((offset + daysInMonth) / 7) * 7;
  for (let i = 0; i < total; i++) {
    let num, other = false;
    if (i < offset) { num = prevDays - offset + i + 1; other = true; }
    else if (i >= offset + daysInMonth) { num = i - offset - daysInMonth + 1; other = true; }
    else num = i - offset + 1;
    const today = !other && num === 14;
    const evs = (!other && events[num]) ? events[num] : [];
    const evHtml = evs.map(e => `<span class="ev ev-${e[1]}">${e[0]}</span>`).join('');
    html += `<div class="day ${other ? 'other' : ''} ${today ? 'today' : ''}"><span class="num">${num}</span>${evHtml}</div>`;
  }
  grid.innerHTML = html;
}
buildCalendar();

route();

