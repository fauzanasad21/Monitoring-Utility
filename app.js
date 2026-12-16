const STORAGE_KEY = 'monitor_teknik_icbp_v2';
const THEME_KEY = 'monitor_teknik_icbp_theme';

let appState = null;
let tickerIndex = 0;
let charts = {};

const TICKER_ITEMS = [
  { text: 'Overhaul Refractory Chamber Boiler & Steam Trap Line 1–5 berjalan sesuai jadwal', badge: 'Aktif', cls: 'pill-emerald' },
  { text: 'Kontrak Service Air Compressor & Chiller HVAC memasuki tahap evaluasi perpanjangan', badge: 'Review PR', cls: 'pill-amber' },
  { text: 'Audit K3 LOTO & JSA Panel LVMDP/Cubicle 20 kV dijadwalkan akhir pekan ini', badge: 'Info', cls: 'pill-blue' }
];

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  const icon = document.getElementById('themeIcon');
  const label = document.getElementById('themeLabel');
  if (icon && label) {
    icon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
    label.textContent = theme === 'dark' ? 'Mode Terang' : 'Mode Gelap';
  }
  if (appState) renderCharts();
  lucide.createIcons();
}

async function initApp() {
  const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
  applyTheme(savedTheme);

  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    appState = JSON.parse(saved);
  } else {
    const res = await fetch('seed.json');
    appState = await res.json();
    saveState();
  }

  bindNavigation();
  bindControls();
  renderAll();
  lucide.createIcons();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function renderAll(searchQuery = '') {
  const q = searchQuery.trim().toLowerCase();
  updateKPIs();
  renderSchedules();
  renderActivities();
  renderContractsTable(q);
  renderTasksTable(q);
  renderEquipmentGrid(q);
  renderTeamGrid(q);
  renderCharts();
  lucide.createIcons();
}

function updateKPIs() {
  const totalContracts = appState.contracts.length;
  const activeContracts = appState.contracts.filter(c => c.status === 'Aktif').length;
  const expiring = appState.contracts.filter(c => c.status !== 'Aktif').length;
  const openTasks = appState.tasks.filter(t => t.status !== 'Selesai').length;
  const avgReady = (
    appState.equipment.reduce((acc, e) => acc + e.readiness, 0) / appState.equipment.length
  ).toFixed(1);

  document.getElementById('kpiContracts').textContent = totalContracts;
  document.getElementById('kpiContractsTrend').textContent = `↑ ${activeContracts} Aktif • ${expiring} Proses`;
  document.getElementById('kpiReadiness').textContent = `${avgReady}%`;
  document.getElementById('kpiTasks').textContent = openTasks;
  document.getElementById('kpiExpiring').textContent = expiring;
}

function renderSchedules() {
  const container = document.getElementById('upcomingList');
  container.innerHTML = appState.tasks.slice(0, 3).map(t => {
    const parts = t.dueDate.split(' ');
    return `
      <div class="schedule-item">
        <div class="date-box">
          <strong>${parts[0] || '20'}</strong>
          <span>${parts[1] || 'Des'}</span>
        </div>
        <div class="schedule-info">
          <h4>${t.title}</h4>
          <p>${t.category} • PIC: ${t.pic}</p>
        </div>
        <span class="pill ${t.priority === 'Tinggi' ? 'pill-pink' : 'pill-blue'}">${t.priority}</span>
      </div>
    `;
  }).join('');
}

function renderActivities() {
  const container = document.getElementById('activityList');
  container.innerHTML = appState.activities.map(a => `
    <div class="activity-item">
      <div class="act-dot"><i data-lucide="activity" style="width:14px;height:14px;"></i></div>
      <div class="act-body">
        <strong>${a.title}</strong>
        <span>${a.detail}</span>
      </div>
      <span class="act-time">${a.time}</span>
    </div>
  `).join('');
}

function renderContractsTable(q = '') {
  const statusFilter = document.getElementById('filterContractStatus').value;
  const rows = appState.contracts.filter(c => {
    const matchStatus = statusFilter === 'ALL' || c.status === statusFilter;
    const matchQuery = !q || `${c.code} ${c.category} ${c.vendor} ${c.contractNo}`.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  document.getElementById('contractsTableBody').innerHTML = rows.map(c => {
    const pillCls = c.status === 'Aktif' ? 'pill-emerald' : (c.status === 'Perpanjangan' ? 'pill-amber' : 'pill-blue');
    return `
      <tr>
        <td><strong>${c.code}</strong></td>
        <td>${c.category}</td>
        <td>${c.vendor}</td>
        <td>${c.contractNo}</td>
        <td>${c.endDate}</td>
        <td>
          <div class="progress-track"><div class="progress-fill" style="width:${c.progress}%"></div></div>
          <span>${c.progress}%</span>
        </td>
        <td><span class="pill ${pillCls}">${c.status}</span></td>
      </tr>
    `;
  }).join('');
}

function renderTasksTable(q = '') {
  const prioFilter = document.getElementById('filterTaskPriority').value;
  const rows = appState.tasks.filter(t => {
    const matchPrio = prioFilter === 'ALL' || t.priority === prioFilter;
    const matchQuery = !q || `${t.id} ${t.title} ${t.category} ${t.pic}`.toLowerCase().includes(q);
    return matchPrio && matchQuery;
  });

  document.getElementById('tasksTableBody').innerHTML = rows.map(t => {
    const statusCls = t.status === 'Selesai' ? 'pill-emerald' : (t.status === 'In Progress' ? 'pill-blue' : 'pill-amber');
    return `
      <tr>
        <td><strong>${t.id}</strong></td>
        <td>${t.title}</td>
        <td>${t.category}</td>
        <td>${t.pic}</td>
        <td>${t.dueDate}</td>
        <td>${t.priority}</td>
        <td><span class="pill ${statusCls}">${t.status}</span></td>
        <td>
          <button class="link-btn" onclick="toggleTaskStatus('${t.id}')">Ubah Status</button>
        </td>
      </tr>
    `;
  }).join('');
}

window.toggleTaskStatus = function(id) {
  const order = ['Open', 'In Progress', 'Selesai'];
  const task = appState.tasks.find(t => t.id === id);
  if (!task) return;
  task.status = order[(order.indexOf(task.status) + 1) % order.length];
  appState.activities.unshift({
    title: `Status ${task.id} diperbarui`,
    detail: `${task.title} → ${task.status}`,
    time: 'Baru saja'
  });
  saveState();
  renderAll(document.getElementById('globalSearch').value);
};

function renderEquipmentGrid(q = '') {
  const list = appState.equipment.filter(e => !q || `${e.name} ${e.area} ${e.status}`.toLowerCase().includes(q));
  document.getElementById('equipmentGrid').innerHTML = list.map(e => `
    <div class="sub-card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h4>${e.name}</h4>
        <span class="pill ${e.readiness >= 95 ? 'pill-emerald' : 'pill-amber'}">${e.readiness}% Ready</span>
      </div>
      <p>Area: ${e.area} • ${e.units} Unit</p>
      <p>Kondisi: <strong>${e.status}</strong></p>
    </div>
  `).join('');
}

function renderTeamGrid(q = '') {
  const list = appState.team.filter(m => !q || `${m.name} ${m.role} ${m.dept}`.toLowerCase().includes(q));
  document.getElementById('teamGrid').innerHTML = list.map(m => `
    <div class="sub-card">
      <h4>${m.name}</h4>
      <p>${m.role}</p>
      <span class="pill pill-blue" style="width:fit-content;">${m.dept}</span>
    </div>
  `).join('');
}

/* CHARTS (SPARKLINES, DONUT, BAR, MULTI-SERIES LINE) */
function renderCharts() {
  Object.values(charts).forEach(ch => ch && ch.destroy());

  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const tickColor = isLight ? '#475569' : '#94a3b8';
  const legendColor = isLight ? '#1e293b' : '#cbd5e1';
  const gridColor = isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(148, 163, 184, 0.12)';

  const makeSpark = (id, data, color) => {
    const ctx = document.getElementById(id);
    if (!ctx) return;
    charts[id] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
        datasets: [{
          data,
          borderColor: color,
          borderWidth: 2,
          tension: 0.42,
          pointRadius: 0,
          fill: true,
          backgroundColor: color + '33'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } }
      }
    });
  };

  makeSpark('sparkContracts', [8, 9, 9, 10, 10, 10], '#0ea5e9');
  makeSpark('sparkReadiness', [93.5, 94.2, 95.0, 94.8, 95.9, 96.4], '#10b981');
  makeSpark('sparkTasks', [18, 16, 15, 17, 13, 14], '#8b5cf6');
  makeSpark('sparkExpiring', [4, 3, 3, 2, 1, 2], '#f59e0b');

  // DONUT CHART
  const mode = document.getElementById('donutFilter').value;
  let dLabels, dValues, dColors, totalVal;
  if (mode === 'contracts') {
    const aktif = appState.contracts.filter(c => c.status === 'Aktif').length;
    const perpanjang = appState.contracts.filter(c => c.status === 'Perpanjangan').length;
    const review = appState.contracts.filter(c => c.status === 'Review PR').length;
    dLabels = ['Kontrak Aktif', 'Perpanjangan', 'Review PR'];
    dValues = [aktif, perpanjang, review];
    dColors = ['#0ea5e9', '#f59e0b', '#8b5cf6'];
    totalVal = appState.contracts.length;
  } else {
    const done = appState.tasks.filter(t => t.status === 'Selesai').length;
    const prog = appState.tasks.filter(t => t.status === 'In Progress').length;
    const open = appState.tasks.filter(t => t.status === 'Open').length;
    dLabels = ['Selesai', 'In Progress', 'Open'];
    dValues = [done, prog, open];
    dColors = ['#10b981', '#0ea5e9', '#f43f5e'];
    totalVal = appState.tasks.length;
  }

  document.getElementById('donutCenterVal').textContent = totalVal;
  document.getElementById('donutLegend').innerHTML = dLabels.map((lbl, i) => {
    const pct = totalVal ? Math.round((dValues[i] / totalVal) * 100) : 0;
    return `
      <div class="legend-row">
        <span class="legend-dot" style="background:${dColors[i]}"></span>
        <span>${lbl}</span>
        <strong>${dValues[i]}</strong>
        <span style="color:${tickColor}">${pct}%</span>
      </div>
    `;
  }).join('');

  charts.donut = new Chart(document.getElementById('donutChart'), {
    type: 'doughnut',
    data: {
      labels: dLabels,
      datasets: [{
        data: dValues,
        backgroundColor: dColors,
        borderWidth: 0,
        cutout: '70%'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } }
    }
  });

  // VERTICAL BAR CHART (10 KONTRAK UTILITY)
  const barMode = document.getElementById('barFilter').value;
  const barLabels = appState.contracts.map(c => c.shortName);
  const barData = appState.contracts.map(c => (barMode === 'progress' ? c.progress : c.assetCount));
  const barColors = ['#0ea5e9', '#8b5cf6', '#10b981', '#f59e0b', '#f43f5e', '#06b6d4', '#6366f1', '#14b8a6', '#eab308', '#ec4899'];

  charts.bar = new Chart(document.getElementById('barChart'), {
    type: 'bar',
    data: {
      labels: barLabels,
      datasets: [{
        data: barData,
        backgroundColor: barColors,
        borderRadius: 6,
        maxBarThickness: 22
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          ticks: { color: tickColor, font: { size: 10 } },
          grid: { display: false }
        },
        y: {
          ticks: { color: tickColor, font: { size: 10 } },
          grid: { color: gridColor }
        }
      }
    }
  });

  // MULTI-SERIES LINE CHART
  charts.trend = new Chart(document.getElementById('trendChart'), {
    type: 'line',
    data: {
      labels: ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
      datasets: [
        {
          label: 'PM Selesai',
          data: [22, 26, 25, 29, 31, 34],
          borderColor: '#0ea5e9',
          backgroundColor: 'rgba(14,165,233,0.18)',
          fill: true,
          tension: 0.4,
          pointRadius: 3
        },
        {
          label: 'Temuan K3/Unit',
          data: [9, 7, 8, 5, 4, 3],
          borderColor: '#8b5cf6',
          backgroundColor: 'rgba(139,92,246,0.15)',
          fill: true,
          tension: 0.4,
          pointRadius: 3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: legendColor, boxWidth: 10, font: { size: 11 } } }
      },
      scales: {
        x: { ticks: { color: tickColor, font: { size: 10 } }, grid: { display: false } },
        y: { ticks: { color: tickColor, font: { size: 10 } }, grid: { color: gridColor } }
      }
    }
  });
}

/* NAVIGATION & EVENTS */
function switchView(viewName) {
  document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `view-${viewName}`);
  });
}

function bindNavigation() {
  document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });
  document.querySelectorAll('[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.jump));
  });
}

function bindControls() {
  document.getElementById('btnThemeToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('globalSearch').addEventListener('input', e => renderAll(e.target.value));
  document.getElementById('donutFilter').addEventListener('change', renderCharts);
  document.getElementById('barFilter').addEventListener('change', renderCharts);
  document.getElementById('filterContractStatus').addEventListener('change', () => renderContractsTable(document.getElementById('globalSearch').value));
  document.getElementById('filterTaskPriority').addEventListener('change', () => renderTasksTable(document.getElementById('globalSearch').value));

  // Ticker controls
  const updateTicker = () => {
    const item = TICKER_ITEMS[tickerIndex];
    document.getElementById('tickerText').innerHTML = `<span>${item.text}</span><span class="pill ${item.cls}">${item.badge}</span>`;
  };
  document.getElementById('tickerPrev').addEventListener('click', () => {
    tickerIndex = (tickerIndex - 1 + TICKER_ITEMS.length) % TICKER_ITEMS.length;
    updateTicker();
  });
  document.getElementById('tickerNext').addEventListener('click', () => {
    tickerIndex = (tickerIndex + 1) % TICKER_ITEMS.length;
    updateTicker();
  });

  // CSV Export & Import
  const exportCsv = () => {
    const headers = ['Kode', 'Kategori', 'Vendor', 'NoKontrak', 'Berakhir', 'Progress', 'Status'];
    const lines = [headers.join(',')].concat(
      appState.contracts.map(c => [c.code, `"${c.category}"`, `"${c.vendor}"`, c.contractNo, c.endDate, c.progress, c.status].join(','))
    );
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Monitor_Teknik_ICBP_Kontrak.csv';
    a.click();
  };
  document.getElementById('btnExportCsv').addEventListener('click', exportCsv);
  document.getElementById('qaExportReport').addEventListener('click', exportCsv);

  document.getElementById('inputImportCsv').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const lines = ev.target.result.trim().split('\n').slice(1);
      lines.forEach(line => {
        const cols = line.split(',').map(s => s.replace(/^"|"$/g, '').trim());
        const target = appState.contracts.find(c => c.code === cols[0]);
        if (target && cols.length >= 7) {
          target.vendor = cols[2];
          target.contractNo = cols[3];
          target.endDate = cols[4];
          target.progress = Number(cols[5]) || target.progress;
          target.status = cols[6];
        }
      });
      saveState();
      renderAll();
      alert('Impor CSV berhasil diterapkan!');
    };
    reader.readAsText(file);
  });

  document.getElementById('btnResetSeed').addEventListener('click', async () => {
    localStorage.removeItem(STORAGE_KEY);
    const res = await fetch('seed.json');
    appState = await res.json();
    saveState();
    renderAll();
  });

  document.getElementById('qaSyncSeed').addEventListener('click', () => {
    saveState();
    renderAll();
  });

  // Modal Tambah Tugas
  const openTaskModal = () => {
    document.getElementById('modalTitle').textContent = 'Tambah Tugas PM / Operasional';
    const form = document.getElementById('modalForm');
    form.innerHTML = `
      <label>Deskripsi Pekerjaan<input name="title" required placeholder="Contoh: Cek Vibration Motor Blower Boiler" /></label>
      <label>Kategori Utility<select name="category">${appState.contracts.map(c => `<option>${c.category}</option>`).join('')}</select></label>
      <label>PIC Pelaksana<input name="pic" required placeholder="Contoh: Pak Didik / Operator Shift 1" /></label>
      <label>Target Tanggal<input name="dueDate" required value="22 Des 2026" /></label>
      <label>Prioritas<select name="priority"><option>Tinggi</option><option>Sedang</option><option>Normal</option></select></label>
      <button type="submit" class="btn-primary">Simpan Tugas</button>
    `;
    form.onsubmit = ev => {
      ev.preventDefault();
      const fd = new FormData(form);
      const newId = `PM-${100 + appState.tasks.length + 1}`;
      appState.tasks.unshift({
        id: newId,
        title: fd.get('title'),
        category: fd.get('category'),
        pic: fd.get('pic'),
        dueDate: fd.get('dueDate'),
        priority: fd.get('priority'),
        status: 'Open'
      });
      appState.activities.unshift({ title: `Tugas baru ${newId}`, detail: fd.get('title'), time: 'Baru saja' });
      saveState();
      document.getElementById('modalBackdrop').classList.remove('open');
      renderAll();
    };
    document.getElementById('modalBackdrop').classList.add('open');
  };

  document.getElementById('qaAddTask').addEventListener('click', openTaskModal);
  document.getElementById('btnOpenModalTask').addEventListener('click', openTaskModal);
  document.getElementById('qaAddContract').addEventListener('click', () => switchView('contracts'));
  document.getElementById('btnOpenModalContract').addEventListener('click', () => switchView('contracts'));
  document.getElementById('modalClose').addEventListener('click', () => document.getElementById('modalBackdrop').classList.remove('open'));
}

initApp();
