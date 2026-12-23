const STORAGE_KEY = 'monitor_teknik_icbp_v5';
const THEME_KEY = 'monitor_teknik_icbp_theme';
const AUTH_KEY = 'monitor_teknik_icbp_auth';
const PDF_DB_NAME = 'icbp_pdf_attachments_db';
const PDF_STORE = 'pdfs';

// Urutan Approval Tetap (8 Level)
const APPROVAL_CHAIN = [
  { key: 'muriawan', name: 'Muriawan', role: 'Manager Teknik' },
  { key: 'angelinda', name: 'Angelinda', role: 'Manager Accounting' },
  { key: 'heru', name: 'Heru', role: 'Manager Factory' },
  { key: 'prio', name: 'Prio', role: 'Manager Teknik Head Office' },
  { key: 'marini', name: 'Marini', role: 'Manager Manufacturing Head Office' },
  { key: 'gunawan', name: 'Gunawan', role: 'Manager Accounting Head Office' },
  { key: 'suzi', name: 'Suzi Indriani', role: 'Wakadiv' },
  { key: 'sulianto', name: 'Sulianto', role: 'Kadiv' }
];

let appState = null;
let expandedIds = new Set(['boiler']); // Default open Boiler so user sees the 2 units right away
let tickerIndex = 0;
let charts = {};

const TICKER_ITEMS = [
  { text: 'Klik baris Boiler & Steam System untuk melihat dropdown 2 unit boiler, alur approval 8 level & lampiran PDF', badge: 'Info', cls: 'pill-blue' },
  { text: 'Periksa kolom Kedatangan Selanjutnya untuk jadwal H-7 (1 minggu) atau yang sudah terlewat', badge: 'Peringatan', cls: 'pill-amber' },
  { text: 'Overhaul Refractory Chamber Boiler & Steam Trap Line 1–5 berjalan sesuai jadwal', badge: 'Aktif', cls: 'pill-emerald' }
];

/* ==================== INDEXEDDB FOR PDF ATTACHMENTS ==================== */
function openPdfDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(PDF_DB_NAME, 1);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(PDF_STORE)) {
        db.createObjectStore(PDF_STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function savePdfToDb(pdfId, file) {
  const db = await openPdfDb();
  const arrayBuffer = await file.arrayBuffer();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PDF_STORE, 'readwrite');
    tx.objectStore(PDF_STORE).put({ id: pdfId, name: file.name, data: arrayBuffer });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getPdfFromDb(pdfId) {
  const db = await openPdfDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PDF_STORE, 'readonly');
    const req = tx.objectStore(PDF_STORE).get(pdfId);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function deletePdfFromDb(pdfId) {
  const db = await openPdfDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PDF_STORE, 'readwrite');
    tx.objectStore(PDF_STORE).delete(pdfId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/* ==================== DATE HELPERS ==================== */
function formatIndoDate(isoDate) {
  if (!isoDate) return '-';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const y = parts[0];
  const m = parseInt(parts[1], 10) - 1;
  const d = parseInt(parts[2], 10);
  return `${d} ${months[m] || parts[1]} ${y}`;
}

function getNextServiceBadge(isoDate) {
  if (!isoDate) return { text: 'Belum dijadwalkan', cls: 'pill-blue', level: 'none' };
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(isoDate + 'T00:00:00');
  const diffDays = Math.ceil((target - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { text: `Terlewat ${Math.abs(diffDays)} hari`, cls: 'pill-pink', level: 'overdue' };
  }
  if (diffDays === 0) {
    return { text: 'Hari ini!', cls: 'pill-pink', level: 'soon' };
  }
  if (diffDays <= 7) {
    return { text: `Mendekati (H-${diffDays})`, cls: 'pill-amber', level: 'soon' };
  }
  return { text: `H-${diffDays}`, cls: 'pill-emerald', level: 'ok' };
}

function getContractStatus(startDate, endDate) {
  if (!startDate || !endDate) return 'Non-Aktif';
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(startDate + 'T00:00:00');
  const end = new Date(endDate + 'T00:00:00');
  return (today >= start && today <= end) ? 'Aktif' : 'Non-Aktif';
}

/* ==================== THEME & AUTH ==================== */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  [
    ['themeIcon', 'themeLabel'],
    ['loginThemeIcon', 'loginThemeLabel']
  ].forEach(([iconId, labelId]) => {
    const icon = document.getElementById(iconId);
    const label = document.getElementById(labelId);
    if (icon && label) {
      icon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
      label.textContent = theme === 'dark' ? 'Mode Terang' : 'Mode Gelap';
    }
  });
  if (appState && !document.getElementById('appContainer').classList.contains('is-hidden')) {
    renderCharts();
  }
  lucide.createIcons();
}

function getSavedAuth() {
  return JSON.parse(localStorage.getItem(AUTH_KEY) || sessionStorage.getItem(AUTH_KEY) || 'null');
}

function setLoggedInUser(userObj, remember = true) {
  const payload = JSON.stringify(userObj);
  if (remember) localStorage.setItem(AUTH_KEY, payload);
  else sessionStorage.setItem(AUTH_KEY, payload);
  updateUserDisplay(userObj);
}

function updateUserDisplay(userObj) {
  if (!userObj) return;
  const initials = userObj.name.split(' ').slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || 'FA';
  document.getElementById('userAvatarInitials').textContent = initials;
  document.getElementById('headerUserName').textContent = userObj.name;
  document.getElementById('headerUserRole').textContent = userObj.role;
  document.getElementById('greetingTitle').textContent = `Selamat Bertugas, ${userObj.name.split(' ')[0]}`;
}

function enterDashboard(userObj, remember = true) {
  setLoggedInUser(userObj, remember);
  const loginEl = document.getElementById('loginScreen');
  const appEl = document.getElementById('appContainer');
  loginEl.classList.add('leaving');
  setTimeout(() => {
    loginEl.classList.add('is-hidden');
    loginEl.classList.remove('leaving');
    appEl.classList.remove('is-hidden');
    renderAll();
  }, 320);
}

function logoutDashboard() {
  localStorage.removeItem(AUTH_KEY);
  sessionStorage.removeItem(AUTH_KEY);
  document.getElementById('appContainer').classList.add('is-hidden');
  document.getElementById('loginScreen').classList.remove('is-hidden');
  document.getElementById('loginFeedback').textContent = '';
  lucide.createIcons();
}

function bindLoginEvents() {
  const pwdInput = document.getElementById('loginPassword');
  const eyeIcon = document.getElementById('pwdEyeIcon');
  const feedback = document.getElementById('loginFeedback');
  const loginCard = document.querySelector('.login-card');

  document.getElementById('btnTogglePwd').addEventListener('click', () => {
    const isHidden = pwdInput.type === 'password';
    pwdInput.type = isHidden ? 'text' : 'password';
    eyeIcon.setAttribute('data-lucide', isHidden ? 'eye' : 'eye-off');
    lucide.createIcons();
  });

  document.getElementById('btnLoginThemeToggle').addEventListener('click', () => {
    applyTheme((document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const pwd = pwdInput.value.trim();
    const remember = document.getElementById('rememberMe').checked;
    if (!email || pwd.length < 4) {
      feedback.className = 'login-feedback';
      feedback.textContent = 'Email/NIK atau password minimal 4 karakter.';
      loginCard.classList.remove('shake');
      void loginCard.offsetWidth;
      loginCard.classList.add('shake');
      return;
    }
    const displayName = email.includes('fauzan')
      ? 'Fauzan Asad M.'
      : email.split('@')[0].replace(/[._]/g, ' ').replace(/\w/g, c => c.toUpperCase());
    enterDashboard({ name: displayName, role: 'SPV Teknik Utility', email }, remember);
  });

  document.getElementById('btnGoogleSignIn').addEventListener('click', () => {
    enterDashboard({ name: 'Fauzan Asad M.', role: 'SPV Teknik Utility', email: 'fauzan.asad@indofoodcbp.co.id' }, true);
  });
  document.getElementById('btnGuestAccess').addEventListener('click', () => {
    enterDashboard({ name: 'Fauzan Asad M.', role: 'Mode Pratinjau Utility', email: 'preview@indofoodcbp.co.id' }, false);
  });
  document.getElementById('btnForgotPwd').addEventListener('click', () => {
    feedback.className = 'login-feedback ok';
    feedback.textContent = 'Hubungi Admin IT / SPV Teknik Utility untuk reset sandi akun.';
  });
  document.getElementById('btnRequestAccess').addEventListener('click', () => {
    feedback.className = 'login-feedback ok';
    feedback.textContent = 'Ajukan akun melalui HRD / Dept. Teknik FID Purwakarta.';
  });
  document.getElementById('btnLogout').addEventListener('click', logoutDashboard);
}

/* ==================== APP INIT ==================== */
async function initApp() {
  applyTheme(localStorage.getItem(THEME_KEY) || 'dark');
  const dateEl = document.getElementById('currentDateText');
  if (dateEl) {
    const now = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    dateEl.textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    appState = JSON.parse(saved);
  } else {
    const res = await fetch('seed.json');
    appState = await res.json();
    saveState();
  }

  bindLoginEvents();
  bindNavigation();
  bindControls();

  const authUser = getSavedAuth();
  if (authUser) {
    updateUserDisplay(authUser);
    document.getElementById('loginScreen').classList.add('is-hidden');
    document.getElementById('appContainer').classList.remove('is-hidden');
    renderAll();
  }

  lucide.createIcons();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function logActivity(title, detail) {
  appState.activities.unshift({ title, detail, time: 'Baru saja' });
  appState.activities = appState.activities.slice(0, 8);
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
  const activeContracts = appState.contracts.filter(c => getContractStatus(c.startDate, c.endDate) === 'Aktif').length;
  const alertContracts = appState.contracts.filter(c => {
    const b = getNextServiceBadge(c.nextServiceDate);
    return b.level === 'overdue' || b.level === 'soon';
  }).length;
  const openTasks = appState.tasks.filter(t => t.status !== 'Selesai').length;
  const highTasks = appState.tasks.filter(t => t.status !== 'Selesai' && t.priority === 'Tinggi').length;
  const avgReady = (appState.equipment.reduce((acc, e) => acc + e.readiness, 0) / appState.equipment.length).toFixed(1);

  document.getElementById('kpiContracts').textContent = totalContracts;
  document.getElementById('kpiContractsTrend').textContent = `${activeContracts} Aktif • ${totalContracts - activeContracts} Non-Aktif`;
  document.getElementById('kpiReadiness').textContent = `${avgReady}%`;
  document.getElementById('kpiTasks').textContent = openTasks;
  document.getElementById('kpiTasksSub').textContent = `${highTasks} Prioritas Tinggi`;
  document.getElementById('kpiExpiring').textContent = alertContracts;
}

function renderSchedules() {
  const container = document.getElementById('upcomingList');
  const sorted = [...appState.contracts]
    .filter(c => c.nextServiceDate)
    .sort((a, b) => a.nextServiceDate.localeCompare(b.nextServiceDate))
    .slice(0, 4);

  container.innerHTML = sorted.map(c => {
    const badge = getNextServiceBadge(c.nextServiceDate);
    const formatted = formatIndoDate(c.nextServiceDate).split(' ');
    return `
      <div class="schedule-item" onclick="jumpToContract('${c.id}')" style="cursor:pointer;">
        <div class="date-box">
          <strong>${formatted[0]}</strong>
          <span>${formatted[1]}</span>
        </div>
        <div class="schedule-info">
          <h4>${c.category}</h4>
          <p>${c.vendor} • ${(c.units || []).length} Unit</p>
        </div>
        <span class="pill ${badge.cls}">${badge.text}</span>
      </div>
    `;
  }).join('');
}

window.jumpToContract = function(contractId) {
  expandedIds.add(contractId);
  switchView('contracts');
  renderContractsTable(document.getElementById('globalSearch').value.trim().toLowerCase());
  lucide.createIcons();
};

function renderActivities() {
  document.getElementById('activityList').innerHTML = appState.activities.slice(0, 5).map(a => `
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

/* ==================== CONTRACTS TABLE + DROPDOWN UNIT ==================== */
function renderContractsTable(q = '') {
  const statusFilter = document.getElementById('filterContractStatus').value;
  const rows = appState.contracts.filter(c => {
    const computedStatus = getContractStatus(c.startDate, c.endDate);
    const matchStatus = statusFilter === 'ALL' || computedStatus === statusFilter;
    const unitText = (c.units || []).map(u => `${u.name} ${u.assetCode || ''} ${u.capacity || ''} ${u.proposalNo || ''} ${u.proposalTitle || ''} ${u.recommendation || ''}`).join(' ');
    const matchQuery = !q || `${c.category} ${c.vendor} ${unitText}`.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const tbody = document.getElementById('contractsTableBody');
  tbody.innerHTML = rows.map(c => {
    const isExpanded = expandedIds.has(c.id);
    const computedStatus = getContractStatus(c.startDate, c.endDate);
    const pillCls = computedStatus === 'Aktif' ? 'pill-emerald' : 'pill-pink';
    const dueBadge = getNextServiceBadge(c.nextServiceDate);
    const units = c.units || [];

    const unitCardsHtml = units.map((u, idx) => renderUnitCardHtml(c, u, idx)).join('');

    return `
      <tr class="contract-row ${isExpanded ? 'expanded' : ''}" onclick="toggleContractRow('${c.id}')">
        <td>
          <button type="button" class="chevron-btn" aria-label="Buka detail unit">
            <i data-lucide="chevron-right" style="width:16px;height:16px;"></i>
          </button>
        </td>
        <td>
          <strong>${c.category}</strong>
          <div style="font-size:0.69rem;color:var(--text-muted);margin-top:2px;">${units.length} Unit Terdaftar</div>
        </td>
        <td>${c.acquisitionYear || '-'}</td>
        <td>${c.vendor}</td>
        <td style="white-space:nowrap;">${formatIndoDate(c.startDate)}</td>
        <td style="white-space:nowrap;">${formatIndoDate(c.endDate)}</td>
        <td>
          <div class="due-cell">
            <span class="due-date-text">${formatIndoDate(c.nextServiceDate)}</span>
            <span class="pill ${dueBadge.cls}">${dueBadge.text}</span>
          </div>
        </td>
        <td><span class="pill ${pillCls}">${computedStatus}</span></td>
        <td onclick="event.stopPropagation();" style="white-space:nowrap;">
          <button type="button" class="btn-icon-sm" title="Edit Kontrak" onclick="openContractModal('${c.id}')">
            <i data-lucide="pencil"></i>
          </button>
          <button type="button" class="btn-icon-sm" title="Hapus Kontrak" onclick="deleteContract('${c.id}')" style="margin-left:4px;">
            <i data-lucide="trash-2"></i>
          </button>
        </td>
      </tr>
      ${isExpanded ? `
      <tr class="drawer-row">
        <td colspan="9">
          <div class="drawer-container">
            <div class="drawer-header">
              <h4>
                <i data-lucide="layers" style="width:16px;height:16px;"></i>
                Detail Unit — ${c.category} (${units.length} Unit)
              </h4>
              <button type="button" class="btn-secondary" onclick="openUnitModal('${c.id}', -1)">
                <i data-lucide="plus" style="width:14px;height:14px;"></i> Tambah Unit
              </button>
            </div>
            <div class="units-stack">
              ${unitCardsHtml || '<p style="font-size:0.78rem;color:var(--text-muted);">Belum ada unit terdaftar. Klik "+ Tambah Unit".</p>'}
            </div>
          </div>
        </td>
      </tr>` : ''}
    `;
  }).join('');
}

function renderUnitCardHtml(contract, u, idx) {
  const statusPill =
    u.status === 'Normal / OK' ? 'pill-emerald' :
    u.status === 'Sedang Jalan Proposal' ? 'pill-purple' :
    u.status === 'Menunggu Penawaran' ? 'pill-amber' : 'pill-pink';

  const approvals = u.approvals || APPROVAL_CHAIN.map(() => false);
  const firstPendingIdx = approvals.findIndex(v => !v);
  const approvedCount = approvals.filter(Boolean).length;

  const pdfs = u.attachments || [];
  const pdfChipsHtml = pdfs.map((p, pIdx) => `
    <span class="pdf-chip">
      <i data-lucide="file-text" style="width:13px;height:13px;"></i>
      <button type="button" onclick="previewPdf('${p.id}', '${p.name.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;')}')">${p.name}</button>
      <button type="button" title="Hapus lampiran" onclick="removePdfAttachment('${contract.id}', ${idx}, ${pIdx})">✕</button>
    </span>
  `).join('');

  return `
    <div class="unit-detail-card">
      <div class="unit-card-top">
        <div class="unit-title-group">
          <h5>${u.name}</h5>
          <span class="pill ${statusPill}">${u.status}</span>
          <span style="font-size:0.71rem;color:var(--text-muted);">
            Update terakhir: <strong>${formatIndoDate(u.lastUpdate)}</strong>
          </span>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn-secondary" onclick="openUnitModal('${contract.id}', ${idx})">
            <i data-lucide="pencil" style="width:13px;height:13px;"></i> Edit Unit
          </button>
          <button type="button" class="btn-icon-sm" title="Hapus Unit" onclick="deleteUnit('${contract.id}', ${idx})">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      </div>

      <div class="unit-meta-grid">
        <div class="meta-box">
          <span class="meta-label">Kode Asset</span>
          <div class="meta-value"><code style="font-size:0.75rem;color:var(--cyan);font-weight:700;">${u.assetCode || '-'}</code></div>
        </div>
        <div class="meta-box">
          <span class="meta-label">Kapasitas</span>
          <div class="meta-value"><strong>${u.capacity || '-'}</strong></div>
        </div>
        <div class="meta-box">
          <span class="meta-label">Terakhir Kontrak Service</span>
          <div class="meta-value">${formatIndoDate(u.lastServiceDate)}</div>
        </div>
        <div class="meta-box">
          <span class="meta-label">Siklus Kontrak Service (per Unit)</span>
          <div class="meta-value"><strong>Per ${u.serviceCycleMonths || 6} bulan</strong></div>
        </div>
        <div class="meta-box">
          <span class="meta-label">Service Report</span>
          <div class="meta-value">${u.serviceReport || '-'}</div>
        </div>
        <div class="meta-box">
          <span class="meta-label">Rekomendasi Action</span>
          <div class="meta-value">${u.recommendation || '-'}</div>
        </div>
        <div class="meta-box" style="grid-column: 1 / -1;">
          <span class="meta-label">Scope Pekerjaan</span>
          <div class="meta-value">${u.scope || '-'}</div>
        </div>
      </div>

      <div class="proposal-panel">
        <div class="proposal-head">
          <div class="proposal-head-info">
            <strong>Proposal: ${u.proposalNo || 'Belum ada nomor'}</strong>
            <span>— ${u.proposalTitle || 'Belum ada judul proposal'}</span>
          </div>
          <span class="pill ${approvedCount === APPROVAL_CHAIN.length ? 'pill-emerald' : 'pill-blue'}">
            Approval: ${approvedCount}/${APPROVAL_CHAIN.length}
          </span>
        </div>

        <div class="approval-stepper">
          ${APPROVAL_CHAIN.map((step, sIdx) => {
            const isApproved = Boolean(approvals[sIdx]);
            const isCurrent = !isApproved && sIdx === firstPendingIdx;
            return `
              <button
                type="button"
                class="step-node ${isApproved ? 'approved' : (isCurrent ? 'current' : '')}"
                onclick="toggleApproval('${contract.id}', ${idx}, ${sIdx})"
                title="Klik untuk ubah status approval ${step.name}"
              >
                <div class="step-top">
                  <span>#${sIdx + 1}</span>
                  <span>${isApproved ? '✓ OK' : (isCurrent ? 'Menunggu' : 'Pending')}</span>
                </div>
                <span class="step-name">${step.name}</span>
                <span class="step-role">${step.role}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="pdf-bar">
          <div class="pdf-list">
            <span style="font-size:0.71rem;color:var(--text-muted);font-weight:700;">Lampiran PDF:</span>
            ${pdfChipsHtml || '<span style="font-size:0.71rem;color:var(--text-muted);">Belum ada file PDF</span>'}
          </div>
          <label class="btn-secondary" style="cursor:pointer;">
            <i data-lucide="paperclip" style="width:13px;height:13px;"></i>
            <span>Upload PDF</span>
            <input
              type="file"
              accept="application/pdf"
              hidden
              onchange="handlePdfUpload(event, '${contract.id}', ${idx})"
            />
          </label>
        </div>
      </div>
    </div>
  `;
}

window.toggleContractRow = function(id) {
  if (expandedIds.has(id)) expandedIds.delete(id);
  else expandedIds.add(id);
  renderContractsTable(document.getElementById('globalSearch').value.trim().toLowerCase());
  lucide.createIcons();
};

window.toggleApproval = function(contractId, unitIdx, stepIdx) {
  const c = appState.contracts.find(x => x.id === contractId);
  if (!c || !c.units[unitIdx]) return;
  const u = c.units[unitIdx];
  if (!u.approvals) u.approvals = APPROVAL_CHAIN.map(() => false);
  u.approvals[stepIdx] = !u.approvals[stepIdx];
  u.lastUpdate = new Date().toISOString().slice(0, 10);
  const step = APPROVAL_CHAIN[stepIdx];
  logActivity(`Approval ${u.name}`, `${step.name} (${step.role}) → ${u.approvals[stepIdx] ? 'Approved' : 'Dibatalkan'}`);
  saveState();
  renderAll(document.getElementById('globalSearch').value);
};

window.handlePdfUpload = async function(event, contractId, unitIdx) {
  const file = event.target.files[0];
  if (!file) return;
  if (file.type !== 'application/pdf') {
    alert('Mohon pilih file berformat PDF.');
    return;
  }
  const c = appState.contracts.find(x => x.id === contractId);
  if (!c || !c.units[unitIdx]) return;
  const pdfId = `pdf_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  await savePdfToDb(pdfId, file);
  if (!c.units[unitIdx].attachments) c.units[unitIdx].attachments = [];
  c.units[unitIdx].attachments.push({ id: pdfId, name: file.name });
  c.units[unitIdx].lastUpdate = new Date().toISOString().slice(0, 10);
  logActivity(`Lampiran PDF ditambahkan`, `${file.name} pada ${c.units[unitIdx].name}`);
  saveState();
  event.target.value = '';
  renderAll(document.getElementById('globalSearch').value);
};

window.previewPdf = async function(pdfId, fileName) {
  const record = await getPdfFromDb(pdfId);
  if (!record) {
    alert('File PDF tidak ditemukan di penyimpanan browser ini.');
    return;
  }
  const blob = new Blob([record.data], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  document.getElementById('pdfModalTitle').textContent = fileName;
  document.getElementById('pdfPreviewFrame').src = url;
  const dl = document.getElementById('pdfDownloadLink');
  dl.href = url;
  dl.download = fileName;
  document.getElementById('pdfModalBackdrop').classList.add('open');
};

window.removePdfAttachment = async function(contractId, unitIdx, pIdx) {
  const c = appState.contracts.find(x => x.id === contractId);
  if (!c || !c.units[unitIdx] || !c.units[unitIdx].attachments) return;
  const [removed] = c.units[unitIdx].attachments.splice(pIdx, 1);
  if (removed) await deletePdfFromDb(removed.id);
  saveState();
  renderAll(document.getElementById('globalSearch').value);
};

window.deleteContract = function(id) {
  if (!confirm('Hapus kategori kontrak ini?')) return;
  appState.contracts = appState.contracts.filter(c => c.id !== id);
  expandedIds.delete(id);
  saveState();
  renderAll(document.getElementById('globalSearch').value);
};

window.deleteUnit = function(contractId, unitIdx) {
  if (!confirm('Hapus unit ini dari kategori?')) return;
  const c = appState.contracts.find(x => x.id === contractId);
  if (!c) return;
  c.units.splice(unitIdx, 1);
  saveState();
  renderAll(document.getElementById('globalSearch').value);
};

/* ==================== MODALS: CONTRACT & UNIT ==================== */
window.openContractModal = function(contractId = null) {
  const existing = contractId ? appState.contracts.find(c => c.id === contractId) : null;
  document.getElementById('modalTitle').textContent = existing ? 'Edit Kontrak Service Utility' : 'Tambah Kontrak Service Baru';
  const form = document.getElementById('modalForm');
  form.innerHTML = `
    <div class="form-grid-2">
      <label>Kategori Utility<input name="category" required value="${existing ? existing.category : ''}" placeholder="Contoh: Boiler & Steam System" /></label>
      <label>Nama Singkat (Grafik)<input name="shortName" required value="${existing ? existing.shortName : ''}" placeholder="Contoh: Boiler" /></label>
      <label>Tahun Akuisisi<input name="acquisitionYear" required value="${existing ? existing.acquisitionYear : '2020'}" placeholder="Contoh: 2018" /></label>
      <label>Vendor / Kontraktor<input name="vendor" required value="${existing ? existing.vendor : ''}" /></label>
      <label>Awal Kontrak Service<input type="date" name="startDate" required value="${existing ? existing.startDate : '2026-07-01'}" /></label>
      <label>Akhir Kontrak Service<input type="date" name="endDate" required value="${existing ? existing.endDate : '2027-06-30'}" /></label>
      <label style="grid-column: 1 / -1;">Kedatangan Kontrak Selanjutnya<input type="date" name="nextServiceDate" required value="${existing ? existing.nextServiceDate : '2026-12-28'}" /></label>
    </div>
    <p style="font-size:0.72rem;color:var(--text-muted);margin-top:2px;">
      Status kontrak dihitung otomatis (<strong>Aktif</strong> jika tanggal hari ini berada di antara Awal &amp; Akhir Kontrak, selain itu <strong>Non-Aktif</strong>). Kode Asset &amp; Kapasitas diisi di dalam dropdown per unit.
    </p>
    <div class="modal-actions">
      <button type="button" class="btn-secondary" onclick="closeModal()">Batal</button>
      <button type="submit" class="btn-primary">Simpan Kontrak</button>
    </div>
  `;
  form.onsubmit = ev => {
    ev.preventDefault();
    const fd = new FormData(form);
    if (existing) {
      existing.category = fd.get('category');
      existing.shortName = fd.get('shortName');
      existing.acquisitionYear = fd.get('acquisitionYear');
      existing.vendor = fd.get('vendor');
      existing.startDate = fd.get('startDate');
      existing.endDate = fd.get('endDate');
      existing.nextServiceDate = fd.get('nextServiceDate');
      logActivity('Kontrak diperbarui', `${existing.category} (${getContractStatus(existing.startDate, existing.endDate)})`);
    } else {
      const newId = `cat_${Date.now()}`;
      appState.contracts.push({
        id: newId,
        category: fd.get('category'),
        shortName: fd.get('shortName'),
        acquisitionYear: fd.get('acquisitionYear'),
        vendor: fd.get('vendor'),
        startDate: fd.get('startDate'),
        endDate: fd.get('endDate'),
        nextServiceDate: fd.get('nextServiceDate'),
        units: []
      });
      expandedIds.add(newId);
      logActivity('Kontrak baru ditambahkan', fd.get('category'));
    }
    saveState();
    closeModal();
    renderAll(document.getElementById('globalSearch').value);
  };
  document.getElementById('modalBackdrop').classList.add('open');
};

window.openUnitModal = function(contractId, unitIdx) {
  const c = appState.contracts.find(x => x.id === contractId);
  if (!c) return;
  const existing = unitIdx >= 0 ? c.units[unitIdx] : null;
  document.getElementById('modalTitle').textContent = existing ? `Edit Unit — ${existing.name}` : `Tambah Unit (${c.category})`;
  const form = document.getElementById('modalForm');
  form.innerHTML = `
    <div class="form-grid-2">
      <label>Nama Unit<input name="name" required value="${existing ? existing.name : ''}" placeholder="Contoh: Boiler Unit #1" /></label>
      <label>Kode Asset<input name="assetCode" value="${existing ? (existing.assetCode || '') : ''}" placeholder="Contoh: ABCD / AST-UTL-BLR-01" /></label>
      <label>Kapasitas<input name="capacity" value="${existing ? (existing.capacity || '') : ''}" placeholder="Contoh: 10 Ton/jam / 75 kW" /></label>
      <label>Status Unit
        <select name="status">
          <option ${existing?.status === 'Normal / OK' ? 'selected' : ''}>Normal / OK</option>
          <option ${existing?.status === 'Menunggu Penawaran' ? 'selected' : ''}>Menunggu Penawaran</option>
          <option ${existing?.status === 'Sedang Jalan Proposal' ? 'selected' : ''}>Sedang Jalan Proposal</option>
          <option ${existing?.status === 'Perlu Tindakan Segera' ? 'selected' : ''}>Perlu Tindakan Segera</option>
        </select>
      </label>
      <label>Tanggal Terakhir Update<input type="date" name="lastUpdate" required value="${existing ? existing.lastUpdate : new Date().toISOString().slice(0, 10)}" /></label>
      <label>Terakhir Kontrak Service<input type="date" name="lastServiceDate" required value="${existing ? existing.lastServiceDate : '2026-06-25'}" /></label>
      <label>Siklus Kontrak Service (Bulan)<input type="number" name="serviceCycleMonths" min="1" required value="${existing ? existing.serviceCycleMonths : 6}" /></label>
      <label>Nomor Proposal<input name="proposalNo" value="${existing ? (existing.proposalNo || '') : ''}" placeholder="Contoh: PROP/ICBP-UTL/2026/014" /></label>
    </div>
    <label>Judul Proposal<input name="proposalTitle" value="${existing ? (existing.proposalTitle || '') : ''}" placeholder="Contoh: Penggantian Refractory & Burner Boiler #1" /></label>
    <label>Service Report<textarea name="serviceReport" placeholder="Ringkasan hasil service report terakhir">${existing ? (existing.serviceReport || '') : ''}</textarea></label>
    <label>Rekomendasi Action<textarea name="recommendation" placeholder="Contoh: Penggantian gasket & safety valve">${existing ? (existing.recommendation || '') : ''}</textarea></label>
    <label>Scope Pekerjaan<textarea name="scope" placeholder="Daftar pekerjaan dalam kontrak service">${existing ? (existing.scope || '') : ''}</textarea></label>
    <div class="modal-actions">
      <button type="button" class="btn-secondary" onclick="closeModal()">Batal</button>
      <button type="submit" class="btn-primary">Simpan Detail Unit</button>
    </div>
  `;
  form.onsubmit = ev => {
    ev.preventDefault();
    const fd = new FormData(form);
    const payload = {
      name: fd.get('name'),
      assetCode: fd.get('assetCode'),
      capacity: fd.get('capacity'),
      status: fd.get('status'),
      lastUpdate: fd.get('lastUpdate'),
      lastServiceDate: fd.get('lastServiceDate'),
      serviceCycleMonths: Number(fd.get('serviceCycleMonths')) || 6,
      proposalNo: fd.get('proposalNo'),
      proposalTitle: fd.get('proposalTitle'),
      serviceReport: fd.get('serviceReport'),
      recommendation: fd.get('recommendation'),
      scope: fd.get('scope'),
      approvals: existing ? existing.approvals : APPROVAL_CHAIN.map(() => false),
      attachments: existing ? (existing.attachments || []) : []
    };
    if (existing) {
      c.units[unitIdx] = payload;
      logActivity(`Unit diperbarui`, `${payload.name} (${payload.status})`);
    } else {
      c.units.push(payload);
      logActivity(`Unit baru ditambahkan`, `${payload.name} pada ${c.category}`);
    }
    saveState();
    closeModal();
    renderAll(document.getElementById('globalSearch').value);
  };
  document.getElementById('modalBackdrop').classList.add('open');
};

window.closeModal = function() {
  document.getElementById('modalBackdrop').classList.remove('open');
};

/* ==================== OTHER TABLES & GRIDS ==================== */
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
        <td><button class="link-btn" onclick="toggleTaskStatus('${t.id}')">Ubah Status</button></td>
      </tr>
    `;
  }).join('');
}

window.toggleTaskStatus = function(id) {
  const order = ['Open', 'In Progress', 'Selesai'];
  const task = appState.tasks.find(t => t.id === id);
  if (!task) return;
  task.status = order[(order.indexOf(task.status) + 1) % order.length];
  logActivity(`Status ${task.id} diperbarui`, `${task.title} → ${task.status}`);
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

/* ==================== CHARTS ==================== */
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
        datasets: [{ data, borderColor: color, borderWidth: 2, tension: 0.42, pointRadius: 0, fill: true, backgroundColor: color + '33' }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: { display: false }, y: { display: false } } }
    });
  };
  makeSpark('sparkContracts', [8, 9, 9, 10, 10, 10], '#0ea5e9');
  makeSpark('sparkReadiness', [93.5, 94.2, 95.0, 94.8, 95.9, 96.4], '#10b981');
  makeSpark('sparkTasks', [18, 16, 15, 17, 13, 14], '#8b5cf6');
  makeSpark('sparkExpiring', [4, 3, 2, 2, 1, 2], '#f59e0b');

  // DONUT
  const mode = document.getElementById('donutFilter').value;
  let dLabels, dValues, dColors, totalVal;
  if (mode === 'contracts') {
    dLabels = ['Aktif', 'Non-Aktif'];
    dValues = [
      appState.contracts.filter(c => getContractStatus(c.startDate, c.endDate) === 'Aktif').length,
      appState.contracts.filter(c => getContractStatus(c.startDate, c.endDate) === 'Non-Aktif').length
    ];
    dColors = ['#10b981', '#f43f5e'];
    totalVal = appState.contracts.length;
  } else {
    dLabels = ['Selesai', 'In Progress', 'Open'];
    dValues = [
      appState.tasks.filter(t => t.status === 'Selesai').length,
      appState.tasks.filter(t => t.status === 'In Progress').length,
      appState.tasks.filter(t => t.status === 'Open').length
    ];
    dColors = ['#10b981', '#0ea5e9', '#f43f5e'];
    totalVal = appState.tasks.length;
  }
  document.getElementById('donutCenterVal').textContent = totalVal;
  document.getElementById('donutLegend').innerHTML = dLabels.map((lbl, i) => `
    <div class="legend-row">
      <span class="legend-dot" style="background:${dColors[i]}"></span>
      <span>${lbl}</span><strong>${dValues[i]}</strong>
      <span style="color:${tickColor}">${totalVal ? Math.round((dValues[i] / totalVal) * 100) : 0}%</span>
    </div>
  `).join('');

  charts.donut = new Chart(document.getElementById('donutChart'), {
    type: 'doughnut',
    data: { labels: dLabels, datasets: [{ data: dValues, backgroundColor: dColors, borderWidth: 0, cutout: '70%' }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
  });

  // BAR
  const barMode = document.getElementById('barFilter').value;
  const barLabels = appState.contracts.map(c => c.shortName);
  const barData = appState.contracts.map(c => {
    if (barMode === 'assets') return (c.units || []).length;
    return (c.units && c.units[0] ? c.units[0].serviceCycleMonths : 6);
  });
  const barColors = ['#0ea5e9', '#8b5cf6', '#10b981', '#f59e0b', '#f43f5e', '#06b6d4', '#6366f1', '#14b8a6', '#eab308', '#ec4899'];

  charts.bar = new Chart(document.getElementById('barChart'), {
    type: 'bar',
    data: { labels: barLabels, datasets: [{ data: barData, backgroundColor: barColors, borderRadius: 6, maxBarThickness: 22 }] },
    options: {
      responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
      scales: { x: { ticks: { color: tickColor, font: { size: 10 } }, grid: { display: false } }, y: { ticks: { color: tickColor, font: { size: 10 } }, grid: { color: gridColor } } }
    }
  });

  // TREND
  charts.trend = new Chart(document.getElementById('trendChart'), {
    type: 'line',
    data: {
      labels: ['Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
      datasets: [
        { label: 'PM Selesai', data: [22, 26, 25, 29, 31, 34], borderColor: '#0ea5e9', backgroundColor: 'rgba(14,165,233,0.18)', fill: true, tension: 0.4, pointRadius: 3 },
        { label: 'Temuan K3/Unit', data: [9, 7, 8, 5, 4, 3], borderColor: '#8b5cf6', backgroundColor: 'rgba(139,92,246,0.15)', fill: true, tension: 0.4, pointRadius: 3 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { labels: { color: legendColor, boxWidth: 10, font: { size: 11 } } } },
      scales: { x: { ticks: { color: tickColor, font: { size: 10 } }, grid: { display: false } }, y: { ticks: { color: tickColor, font: { size: 10 } }, grid: { color: gridColor } } }
    }
  });
}

/* ==================== NAV & CONTROLS ==================== */
function switchView(viewName) {
  document.querySelectorAll('.nav-item[data-view]').forEach(btn => btn.classList.toggle('active', btn.dataset.view === viewName));
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.toggle('active', sec.id === `view-${viewName}`));
}

function bindNavigation() {
  document.querySelectorAll('.nav-item[data-view]').forEach(btn => btn.addEventListener('click', () => switchView(btn.dataset.view)));
  document.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => switchView(btn.dataset.jump)));
}

function bindControls() {
  document.getElementById('btnThemeToggle').addEventListener('click', () => {
    applyTheme((document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark');
  });
  document.getElementById('globalSearch').addEventListener('input', e => renderAll(e.target.value));
  document.getElementById('donutFilter').addEventListener('change', renderCharts);
  document.getElementById('barFilter').addEventListener('change', renderCharts);
  document.getElementById('filterContractStatus').addEventListener('change', () => renderContractsTable(document.getElementById('globalSearch').value));
  document.getElementById('filterTaskPriority').addEventListener('change', () => renderTasksTable(document.getElementById('globalSearch').value));

  const updateTicker = () => {
    const item = TICKER_ITEMS[tickerIndex];
    document.getElementById('tickerText').innerHTML = `<span>${item.text}</span><span class="pill ${item.cls}">${item.badge}</span>`;
  };
  document.getElementById('tickerPrev').addEventListener('click', () => { tickerIndex = (tickerIndex - 1 + TICKER_ITEMS.length) % TICKER_ITEMS.length; updateTicker(); });
  document.getElementById('tickerNext').addEventListener('click', () => { tickerIndex = (tickerIndex + 1) % TICKER_ITEMS.length; updateTicker(); });

  const exportCsv = () => {
    const headers = ['Kategori', 'TahunAkuisisi', 'Vendor', 'AwalKontrak', 'AkhirKontrak', 'KedatanganSelanjutnya', 'StatusOtomatis'];
    const lines = [headers.join(',')].concat(
      appState.contracts.map(c => [`"${c.category}"`, c.acquisitionYear, `"${c.vendor}"`, c.startDate, c.endDate, c.nextServiceDate, getContractStatus(c.startDate, c.endDate)].join(','))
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
        const target = appState.contracts.find(c => c.category === cols[0]);
        if (target && cols.length >= 6) {
          target.acquisitionYear = cols[1];
          target.vendor = cols[2];
          target.startDate = cols[3];
          target.endDate = cols[4];
          target.nextServiceDate = cols[5];
        }
      });
      saveState();
      renderAll();
      alert('Impor CSV berhasil diterapkan!');
    };
    reader.readAsText(file);
  });

  document.getElementById('btnResetSeed').addEventListener('click', async () => {
    if (!confirm('Reset data ke seed.json awal?')) return;
    localStorage.removeItem(STORAGE_KEY);
    const res = await fetch('seed.json');
    appState = await res.json();
    saveState();
    renderAll();
  });
  document.getElementById('qaSyncSeed').addEventListener('click', () => { saveState(); renderAll(); });

  const openTaskModal = () => {
    document.getElementById('modalTitle').textContent = 'Tambah Tugas PM / Operasional';
    const form = document.getElementById('modalForm');
    form.innerHTML = `
      <label>Deskripsi Pekerjaan<input name="title" required placeholder="Contoh: Cek Vibration Motor Blower Boiler" /></label>
      <label>Kategori Utility<select name="category">${appState.contracts.map(c => `<option>${c.category}</option>`).join('')}</select></label>
      <label>PIC Pelaksana<input name="pic" required placeholder="Contoh: Pak Didik / Operator Shift 1" /></label>
      <label>Target Tanggal<input name="dueDate" required value="28 Des 2026" /></label>
      <label>Prioritas<select name="priority"><option>Tinggi</option><option>Sedang</option><option>Normal</option></select></label>
      <div class="modal-actions">
        <button type="button" class="btn-secondary" onclick="closeModal()">Batal</button>
        <button type="submit" class="btn-primary">Simpan Tugas</button>
      </div>
    `;
    form.onsubmit = ev => {
      ev.preventDefault();
      const fd = new FormData(form);
      const newId = `PM-${100 + appState.tasks.length + 1}`;
      appState.tasks.unshift({ id: newId, title: fd.get('title'), category: fd.get('category'), pic: fd.get('pic'), dueDate: fd.get('dueDate'), priority: fd.get('priority'), status: 'Open' });
      logActivity(`Tugas baru ${newId}`, fd.get('title'));
      saveState();
      closeModal();
      renderAll();
    };
    document.getElementById('modalBackdrop').classList.add('open');
  };

  document.getElementById('qaAddTask').addEventListener('click', openTaskModal);
  document.getElementById('btnOpenModalTask').addEventListener('click', openTaskModal);
  document.getElementById('qaAddContract').addEventListener('click', () => openContractModal(null));
  document.getElementById('btnOpenModalContract').addEventListener('click', () => openContractModal(null));
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('pdfModalClose').addEventListener('click', () => {
    document.getElementById('pdfModalBackdrop').classList.remove('open');
    const frame = document.getElementById('pdfPreviewFrame');
    if (frame.src && frame.src.startsWith('blob:')) URL.revokeObjectURL(frame.src);
    frame.src = '';
  });
}

initApp();
