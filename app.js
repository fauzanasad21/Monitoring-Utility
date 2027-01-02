const SEED_DATA_FALLBACK = {"contracts": [{"id": "boiler", "shortName": "Boiler", "category": "Boiler & Steam System", "acquisitionYear": "2018", "vendor": "PT Thermindo Energi", "startDate": "2026-07-01", "endDate": "2027-06-30", "nextServiceDate": "2026-12-28", "units": [{"name": "Boiler Unit #1", "status": "Trouble", "lastUpdate": "2026-12-22", "lastServiceDate": "2026-06-28", "serviceCycleMonths": 6, "proposalNo": "PROP/ICBP-FID/UTL/2026/041", "proposalTitle": "Penggantian Refractory Chamber & Kalibrasi Burner Boiler #1", "serviceReport": "Emisi flue gas masih dalam batas normal, namun ditemukan keretakan minor pada refractory chamber & kebocoran ringan pada 2 steam trap Line 3.", "recommendation": "Penggantian part refractory castable, gasket manhole, dan 2 unit steam trap.", "scope": "Inspeksi water-side & fire-side, acid cleaning & neutralizer, uji pembakaran (O2/CO), inspeksi safety valve & PJK3 Disnaker.", "approvals": [true, true, true, false, false, false, false, false, false, false, false], "attachments": [], "assetCode": "AST-UTL-BLR-01", "capacity": "10 Ton/jam", "proposalCost": 0, "progressStage": "On Progress Proposal", "progressNote": "", "acquisitionYear": "2018"}, {"name": "Boiler Unit #2", "status": "Trouble", "lastUpdate": "2026-12-20", "lastServiceDate": "2026-07-02", "serviceCycleMonths": 6, "proposalNo": "", "proposalTitle": "Penggantian Sensor Level Water Column Boiler #2", "serviceReport": "Operasi normal pada tekanan 7 bar; pembacaan elektroda level air sempat fluktuatif saat blowdown.", "recommendation": "Penggantian probe water level sensor & pembersihan sight glass.", "scope": "Pembersihan tube & sootblower, pengecekan kualitas air umpan (pH, hardness, TDS), kalibrasi pressure switch & burner.", "approvals": [false, false, false, false, false, false, false, false, false, false, false], "attachments": [], "assetCode": "AST-UTL-BLR-02", "capacity": "10 Ton/jam", "proposalCost": 0, "progressStage": "Waiting QUO", "progressNote": "", "acquisitionYear": "2018"}]}, {"id": "compressor", "shortName": "Kompresor", "category": "Air Compressor & Dryer", "acquisitionYear": "2019", "vendor": "PT Atlas Copco Nusantara", "startDate": "2026-02-15", "endDate": "2027-02-15", "nextServiceDate": "2026-12-19", "units": [{"name": "Kaeser / Screw Compressor #1", "status": "Trouble", "lastUpdate": "2026-12-18", "lastServiceDate": "2026-09-19", "serviceCycleMonths": 3, "proposalNo": "PROP/ICBP-FID/UTL/2026/048", "proposalTitle": "Overhaul Preventive 4.000 Jam & Filter Element Compressor #1", "serviceReport": "Delta-P oil separator meningkat, tekanan header bumbu sempat turun <4 bar saat beban puncak.", "recommendation": "Ganti Filter Element E-E-71 (qty 3), oil separator & pelumas sintetik.", "scope": "Servis rutin 4.000 jam, pembersihan cooler, pengecekan kebocoran pipa udara & drain dryer.", "approvals": [true, false, false, false, false, false, false, false, false, false, false], "attachments": [], "assetCode": "AST-UTL-CMP-01", "capacity": "75 kW / 12.170 L/m", "proposalCost": 0, "progressStage": "Waiting QUO", "progressNote": "", "acquisitionYear": "2019"}]}, {"id": "chiller", "shortName": "Chiller", "category": "Chiller & HVAC System", "acquisitionYear": "2021", "vendor": "PT Trane Indonesia", "startDate": "2026-09-01", "endDate": "2027-08-31", "nextServiceDate": "2027-01-15", "units": [{"name": "Oil Chiller Cooling Jacket", "status": "Normal", "lastUpdate": "2026-12-15", "lastServiceDate": "2026-10-15", "serviceCycleMonths": 3, "proposalNo": "", "proposalTitle": "", "serviceReport": "Suhu suplai stabil, tekanan refrigerant normal, tidak ada indikasi kebocoran.", "recommendation": "Lanjutkan PM rutin pembersihan kondensor & cek arus kompresor.", "scope": "Descaling kondensor, cek refrigerant pressure, kalibrasi sensor suhu & pembersihan filter AHU.", "approvals": [true, true, true, true, true, true, true, true, false, false, true], "attachments": [], "assetCode": "AST-UTL-CHL-01", "capacity": "50 TR", "proposalCost": 0, "progressStage": "Done", "progressNote": "", "acquisitionYear": "2021"}]}, {"id": "wtp", "shortName": "WTP/RO", "category": "Water Treatment & RO", "acquisitionYear": "2017", "vendor": "PT Tirta Murni Engineering", "startDate": "2026-10-01", "endDate": "2027-09-30", "nextServiceDate": "2027-01-20", "units": [{"name": "RO & Demin Water Plant #1", "status": "Normal", "lastUpdate": "2026-12-16", "lastServiceDate": "2026-10-20", "serviceCycleMonths": 3, "proposalNo": "", "proposalTitle": "", "serviceReport": "TDS output < 10 ppm, pH sesuai standar air umpan boiler.", "recommendation": "Siapkan stok cartridge filter 5 micron untuk siklus berikutnya.", "scope": "Backwash sand/carbon filter, CIP membrane RO, kalibrasi TDS & pH meter.", "approvals": [false, false, false, false, false, false, false, false, false, false, false], "attachments": [], "assetCode": "AST-UTL-WTP-01", "capacity": "5 m³/jam", "proposalCost": 0, "progressStage": "", "progressNote": "", "acquisitionYear": "2017"}]}, {"id": "lvmdp", "shortName": "LVMDP", "category": "LVMDP, Cubicle 20kV & Genset", "acquisitionYear": "2016", "vendor": "PT Schneider Electric Service", "startDate": "2026-11-01", "endDate": "2027-10-31", "nextServiceDate": "2026-12-30", "units": [{"name": "Panel LVMDP & Trafo #1", "status": "Trouble", "lastUpdate": "2026-12-14", "lastServiceDate": "2026-06-30", "serviceCycleMonths": 6, "proposalNo": "PROP/ICBP-FID/UTL/2026/038", "proposalTitle": "Perbaikan Plafon GRC & Penambahan Exhaust Fan Ruang Panel LVMDP", "serviceReport": "Thermography busbar aman, namun suhu ruang panel tinggi dan plafon berlubang rawan tetesan air.", "recommendation": "Ganti plafon dengan GRC tahan panas & pasang exhaust fan industrial.", "scope": "Thermography panel, uji DGA oli trafo, uji tahanan isolasi/kontak, pembersihan cubicle 20 kV.", "approvals": [true, true, true, true, false, false, false, false, false, false, false], "attachments": [], "assetCode": "AST-UTL-ELC-01", "capacity": "1.600 kVA", "proposalCost": 0, "progressStage": "On Progress Proposal", "progressNote": "", "acquisitionYear": "2016"}]}, {"id": "conveyor", "shortName": "Conveyor", "category": "Conveyor & Sensor Interlock", "acquisitionYear": "2022", "vendor": "PT Otomasi Industri Mandiri", "startDate": "2026-06-01", "endDate": "2027-05-30", "nextServiceDate": "2027-02-10", "units": [{"name": "Conveyor Line Finished Goods", "status": "Normal", "lastUpdate": "2026-12-12", "lastServiceDate": "2026-11-10", "serviceCycleMonths": 3, "proposalNo": "", "proposalTitle": "", "serviceReport": "37 sensor Autonics terkalibrasi, interlock motor trip bekerja baik.", "recommendation": "Cek alignment bracket sensor setiap 2 minggu.", "scope": "Kalibrasi sensor ultrasonik/photoelectric, cek program PLC Mitsubishi & HMI, inspeksi motor gearbox.", "approvals": [false, false, false, false, false, false, false, false, false, false, false], "attachments": [], "assetCode": "AST-UTL-CNV-01", "capacity": "37 Sensor / 5 Line", "proposalCost": 0, "progressStage": "", "progressNote": "", "acquisitionYear": "2022"}]}, {"id": "forklift", "shortName": "Forklift", "category": "Forklift & Material Handling", "acquisitionYear": "2020", "vendor": "PT Traktor Nusantara", "startDate": "2026-03-01", "endDate": "2027-02-28", "nextServiceDate": "2027-01-05", "units": [{"name": "Forklift Elektrik #1–#3", "status": "Normal", "lastUpdate": "2026-12-17", "lastServiceDate": "2026-10-05", "serviceCycleMonths": 3, "proposalNo": "", "proposalTitle": "Perpanjangan Kontrak Service Forklift 2027", "serviceReport": "Rem & sistem hidrolik aman, kapasitas baterai 88%.", "recommendation": "Review harga perpanjangan kontrak tahunan.", "scope": "PM berkala 3 bulanan, cek baterai & charger, uji sistem hidrolik, rem & rantai mast.", "approvals": [false, false, false, false, false, false, false, false, false, false, false], "attachments": [], "assetCode": "AST-UTL-FRK-01/03", "capacity": "2.5 Ton", "proposalCost": 0, "progressStage": "Waiting QUO", "progressNote": "", "acquisitionYear": "2020"}]}, {"id": "gantry", "shortName": "Gantry", "category": "Finished Goods Gantry Robot", "acquisitionYear": "2023", "vendor": "PT Kuka Robotics Mitra", "startDate": "2026-08-01", "endDate": "2027-07-31", "nextServiceDate": "2027-02-01", "units": [{"name": "Servo Drive Delta ASD-A2-4543-E (2 Unit)", "status": "Trouble", "lastUpdate": "2026-12-14", "lastServiceDate": "2026-08-01", "serviceCycleMonths": 6, "proposalNo": "PROP/ICBP-FID/UTL/2026/044", "proposalTitle": "Perbaikan 2 Unit Servo Drive Gantry Sortir Karton", "serviceReport": "Ditemukan alarm error intermittent pada driver gantry sortir karton bumbu & minyak.", "recommendation": "Kirim perbaikan servo drive ke vendor resmi & backup parameter.", "scope": "PM linear rail, greasing, backup parameter servo & kalibrasi posisi picker.", "approvals": [true, true, false, false, false, false, false, false, false, false, false], "attachments": [], "assetCode": "AST-UTL-GNT-01", "capacity": "4.5 kW", "proposalCost": 0, "progressStage": "On Progress Proposal", "progressNote": "", "acquisitionYear": "2023"}]}, {"id": "hydrant", "shortName": "Hydrant", "category": "Fire Hydrant & Alarm System", "acquisitionYear": "2016", "vendor": "PT Proteksi Jaya Abadi", "startDate": "2026-12-01", "endDate": "2027-11-30", "nextServiceDate": "2027-03-01", "units": [{"name": "Jockey, Electric & Diesel Fire Pump", "status": "Normal", "lastUpdate": "2026-12-01", "lastServiceDate": "2026-12-01", "serviceCycleMonths": 3, "proposalNo": "", "proposalTitle": "", "serviceReport": "Tekanan jaringan hydrant stabil 7.5 bar, auto-start jockey pump normal.", "recommendation": "Lanjutkan weekly test running diesel pump.", "scope": "Inspeksi panel hydrant, uji tekanan, pengecekan selang, nozzle & detector alarm.", "approvals": [false, false, false, false, false, false, false, false, false, false, false], "attachments": [], "assetCode": "AST-UTL-HYD-01", "capacity": "500 GPM", "proposalCost": 0, "progressStage": "", "progressNote": "", "acquisitionYear": "2016"}]}, {"id": "acsplit", "shortName": "AC Split", "category": "AC Ruangan & Workshop", "acquisitionYear": "2019", "vendor": "PT Sejuk Mandiri Teknik", "startDate": "2026-01-01", "endDate": "2027-12-31", "nextServiceDate": "2027-01-12", "units": [{"name": "AC Laboratorium (8 Unit)", "status": "Trouble", "lastUpdate": "2026-12-14", "lastServiceDate": "2026-10-12", "serviceCycleMonths": 3, "proposalNo": "PROP/ICBP-FID/UTL/2026/045", "proposalTitle": "Penggantian 8 Unit AC Laboratorium (Ruang Patogen, Preparasi, dll.)", "serviceReport": "Usia unit lama, performa kompresor menurun, cover keropos & sering bocor air.", "recommendation": "Penggantian menyeluruh 8 unit AC baru.", "scope": "Cuci AC berkala, cek tekanan freon, pembersihan drainase & pengecekan kelistrikan indoor/outdoor.", "approvals": [true, true, true, false, false, false, false, false, false, false, false], "attachments": [], "assetCode": "AST-UTL-ACS-01/08", "capacity": "1–2 PK / unit", "proposalCost": 0, "progressStage": "On Progress Proposal", "progressNote": "", "acquisitionYear": "2019"}]}], "tasks": [{"id": "PM-101", "title": "Inspeksi Refractory Chamber & Steam Trap Line 1–5", "category": "Boiler & Steam System", "pic": "Pak Didik", "dueDate": "28 Des", "priority": "Tinggi", "status": "In Progress"}, {"id": "PM-102", "title": "Penggantian Filter Element & Oil Separator Compressor #1", "category": "Air Compressor & Dryer", "pic": "Operator Shift 1", "dueDate": "24 Des", "priority": "Tinggi", "status": "Open"}, {"id": "PM-103", "title": "Thermography Busbar LVMDP & Pengecekan Exhaust Fan", "category": "LVMDP, Cubicle 20kV & Genset", "pic": "Pak Mahrus Ivan", "dueDate": "30 Des", "priority": "Sedang", "status": "Open"}, {"id": "PM-104", "title": "Kalibrasi 37 Sensor Autonics BR100 Conveyor Cascaded Stop", "category": "Conveyor & Sensor Interlock", "pic": "Teknisi Otomasi", "dueDate": "29 Des", "priority": "Sedang", "status": "In Progress"}], "equipment": [{"name": "Steam Boiler Package #1 & #2", "area": "Utility House", "units": 2, "readiness": 97.5, "status": "Normal Operasi"}, {"name": "Screw Air Compressor 75 kW", "area": "Compressor Room", "units": 4, "readiness": 95.0, "status": "Standby Ready"}, {"name": "Water Cooled Chiller & AHU", "area": "Blending & Packing", "units": 6, "readiness": 96.8, "status": "Normal Operasi"}, {"name": "LVMDP & Cubicle 20 kV", "area": "Gardu Induk Pabrik", "units": 8, "readiness": 98.2, "status": "Suhu Busbar Normal"}, {"name": "Line Conveyor & Gantry Robot", "area": "Packing Hall", "units": 12, "readiness": 94.5, "status": "Interlock Aktif"}, {"name": "RO & Demin Water Plant", "area": "WTP Area", "units": 3, "readiness": 96.4, "status": "TDS < 10 ppm"}], "team": [{"name": "Muriawan", "role": "Approval #1 — Manager Teknik", "dept": "Plant Purwakarta"}, {"name": "Angelinda", "role": "Approval #2 — Manager Accounting", "dept": "Plant Purwakarta"}, {"name": "Heru", "role": "Approval #3 — Manager Factory", "dept": "Plant Purwakarta"}, {"name": "Prio", "role": "Approval #4 — Manager Teknik HO", "dept": "Head Office"}, {"name": "Marini", "role": "Approval #5 — Manager Manufacturing HO", "dept": "Head Office"}, {"name": "Gunawan", "role": "Approval #6 — Manager Accounting HO", "dept": "Head Office"}, {"name": "Suzi Indriani", "role": "Approval #7 — Wakadiv", "dept": "Divisi FID"}, {"name": "Sulianto", "role": "Approval #8 — Kadiv", "dept": "Divisi FID"}, {"name": "Bakrie", "role": "Approval #9 — SPV Accounting HO", "dept": "Head Office"}, {"name": "Board of Director", "role": "Approval #10 — BOD", "dept": "Board of Director"}, {"name": "Done", "role": "Approval #11 — Selesai / Final", "dept": "Status Akhir"}], "activities": [{"title": "Proposal Boiler #1 diupdate", "detail": "Approval sampai Heru (Manager Factory)", "time": "22 Des"}, {"title": "Jadwal Kompresor terlewat", "detail": "Kedatangan service lewat dari 19 Des 2026", "time": "20 Des"}, {"title": "Proposal AC Lab 8 Unit", "detail": "Menunggu review Manager Teknik HO", "time": "14 Des"}, {"title": "Validasi JSA & LOTO Panel LVMDP", "detail": "Ventilasi ruang panel ditingkatkan", "time": "14 Des"}]};
const STORAGE_KEY = 'monitor_teknik_icbp_v13';
const THEME_KEY = 'monitor_teknik_icbp_theme';
const AUTH_KEY = 'monitor_teknik_icbp_auth';
const PDF_DB_NAME = 'icbp_pdf_attachments_db';
const PDF_STORE = 'pdfs';

// Urutan Approval Tetap (11 Level)
const APPROVAL_CHAIN = [
  { key: 'muriawan', name: 'Muriawan', role: 'Manager Teknik', aliases: ['muriawan', 'manager teknik', 'mgr teknik'] },
  { key: 'angelinda', name: 'Angelinda', role: 'Manager Accounting', aliases: ['angelinda', 'manager accounting', 'mgr accounting'] },
  { key: 'heru', name: 'Heru', role: 'Manager Factory', aliases: ['heru', 'manager factory', 'factory manager', 'mgr factory'] },
  { key: 'prio', name: 'Prio', role: 'Manager Teknik Head Office', aliases: ['prio', 'manager teknik head office', 'manager teknik ho', 'mgr teknik ho'] },
  { key: 'marini', name: 'Marini', role: 'Manager Manufacturing Head Office', aliases: ['marini', 'manager manufacturing head office', 'manager manufacturing ho', 'mgr manufacturing ho'] },
  { key: 'gunawan', name: 'Gunawan', role: 'Manager Accounting Head Office', aliases: ['gunawan', 'manager accounting head office', 'manager accounting ho', 'mgr accounting ho'] },
  { key: 'suzi', name: 'Suzi Indriani', role: 'Wakadiv', aliases: ['suzi', 'suzi indriani', 'wakadiv'] },
  { key: 'sulianto', name: 'Sulianto', role: 'Kadiv', aliases: ['sulianto', 'sulianto pratama', 'kadiv'] },
  { key: 'bakrie', name: 'Bakrie', role: 'SPV Accounting Head Office', aliases: ['bakrie', 'spv accounting head office', 'spv accounting ho', 'spv accounting'] },
  { key: 'bod', name: 'Board of Director', role: 'BOD', aliases: ['board of director', 'board of directors', 'bod', 'direksi'] },
  { key: 'done', name: 'Done', role: 'Selesai / Final', aliases: ['done', 'selesai', 'approved', 'finish', 'completed'] }
];


const PROGRESS_STAGES = [
  { value: '', label: 'Tidak Ada / Normal', group: '' },
  { value: 'Waiting QUO', label: 'Waiting QUO', group: '' },
  { value: 'On Progress Proposal', label: 'On Progress Proposal', group: '' },
  { value: 'PR - Belum Rilis', label: 'Purchase Requisition — Belum Rilis', group: 'Purchase Requisition' },
  { value: 'PR - Sudah Rilis', label: 'Purchase Requisition — Sudah Rilis', group: 'Purchase Requisition' },
  { value: 'PR - RFQ', label: 'Purchase Requisition — RFQ', group: 'Purchase Requisition' },
  { value: 'PR - PO', label: 'Purchase Requisition — PO', group: 'Purchase Requisition' },
  { value: 'Done', label: 'Purchase Requisition — Done', group: 'Purchase Requisition' }
];

function normalizeUnitFields(u) {
  if (!u) return u;
  const s = String(u.status || '').trim();
  if (s === 'Normal / OK') {
    u.status = 'Normal';
    if (u.progressStage === undefined) u.progressStage = '';
  } else if (s === 'Menunggu Penawaran') {
    u.status = 'Trouble';
    if (!u.progressStage) u.progressStage = 'Waiting QUO';
  } else if (s === 'Sedang Jalan Proposal') {
    u.status = 'Trouble';
    if (!u.progressStage) u.progressStage = 'On Progress Proposal';
  } else if (s === 'Perlu Tindakan Segera') {
    u.status = 'Trouble';
    if (!u.progressStage) u.progressStage = 'Waiting QUO';
  } else if (s !== 'Normal' && s !== 'Trouble') {
    u.status = 'Normal';
  }
  if (typeof u.progressStage !== 'string') u.progressStage = '';
  if (typeof u.progressNote !== 'string') u.progressNote = '';
  if (u.acquisitionYear === undefined) u.acquisitionYear = '';
  if (typeof u.hasProposal !== 'boolean') {
    u.hasProposal = Boolean((u.proposalNo && String(u.proposalNo).trim()) || (u.proposalTitle && String(u.proposalTitle).trim()) || Number(u.proposalCost) > 0);
  }
  return u;
}

function getStatusUnitBadge(status) {
  return status === 'Trouble'
    ? { text: 'Trouble', cls: 'pill-pink' }
    : { text: 'Normal', cls: 'pill-emerald' };
}

function getProgressStageBadge(stage) {
  if (!stage) return null;
  switch (stage) {
    case 'Waiting QUO': return { text: 'Waiting QUO', cls: 'pill-amber' };
    case 'On Progress Proposal': return { text: 'On Progress Proposal', cls: 'pill-purple' };
    case 'PR - Belum Rilis': return { text: 'PR: Belum Rilis', cls: 'pill-blue' };
    case 'PR - Sudah Rilis': return { text: 'PR: Sudah Rilis', cls: 'pill-blue' };
    case 'PR - RFQ': return { text: 'PR: RFQ', cls: 'pill-purple' };
    case 'PR - PO': return { text: 'PR: PO', cls: 'pill-amber' };
    case 'Done': return { text: 'Done', cls: 'pill-emerald' };
    default: return { text: stage, cls: 'pill-blue' };
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeApprovals(arr) {
  const base = Array.isArray(arr) ? arr.slice(0, APPROVAL_CHAIN.length) : [];
  while (base.length < APPROVAL_CHAIN.length) base.push(false);
  return base.map(Boolean);
}

function formatRupiah(val) {
  const num = Number(val);
  if (!num || isNaN(num)) return '-';
  return 'Rp ' + num.toLocaleString('id-ID');
}

function getApprovalSummary(approvals) {
  const norm = normalizeApprovals(approvals);
  const doneIdx = APPROVAL_CHAIN.length - 1;
  const approvedCount = norm.filter(Boolean).length;
  if (norm[doneIdx]) {
    return { label: 'Done', cls: 'pill-emerald', count: approvedCount, isDone: true };
  }
  if (approvedCount === 0) {
    return { label: 'Belum dimulai (0/' + APPROVAL_CHAIN.length + ')', cls: 'pill-blue', count: 0, isDone: false };
  }
  let lastIdx = -1;
  for (let i = 0; i < doneIdx; i++) {
    if (norm[i]) lastIdx = i;
  }
  const lastStep = lastIdx >= 0 ? APPROVAL_CHAIN[lastIdx].name : 'Draft';
  return { label: `${lastStep} (${approvedCount}/${APPROVAL_CHAIN.length})`, cls: 'pill-purple', count: approvedCount, isDone: false };
}

let activeApprovalCtx = null;

let appState = null;
let expandedIds = new Set(['boiler']); // Default open Boiler so user sees the 2 units right away
let expandedUnitKeys = new Set(); // Dropdown per unit (collapsed by default agar rapi)
let tickerIndex = 0;
let charts = {};

const TICKER_ITEMS = [
  { text: 'Klik baris Boiler & Steam System untuk melihat dropdown 2 unit boiler, tombol See Approval (11 level) & lampiran PDF', badge: 'Info', cls: 'pill-blue' },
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

function addMonthsToIsoDate(isoDate, months) {
  if (!isoDate || !months) return '';
  const parts = String(isoDate).split('-');
  if (parts.length !== 3) return '';
  const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
  if (isNaN(d.getTime())) return '';
  const targetDay = d.getDate();
  d.setMonth(d.getMonth() + Number(months));
  if (d.getDate() !== targetDay) d.setDate(0);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getUnitNextServiceDate(u) {
  if (!u || !u.lastServiceDate) return '';
  return addMonthsToIsoDate(u.lastServiceDate, Number(u.serviceCycleMonths) || 6);
}

function getContractNextServiceDate(c) {
  const dates = (c.units || [])
    .map(u => getUnitNextServiceDate(u))
    .filter(Boolean)
    .sort();
  if (dates.length > 0) return dates[0];
  return c.nextServiceDate || '';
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
    try {
      const res = await fetch('seed.json');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      appState = await res.json();
    } catch (e) {
      appState = JSON.parse(JSON.stringify(SEED_DATA_FALLBACK));
    }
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
  renderMomView(q);
  if (typeof renderPrMrpView === 'function') renderPrMrpView(q);
  renderCharts();
  lucide.createIcons();
}

function updateKPIs() {
  const totalContracts = appState.contracts.length;
  const activeContracts = appState.contracts.filter(c => getContractStatus(c.startDate, c.endDate) === 'Aktif').length;
  const alertContracts = appState.contracts.filter(c => {
    const b = getNextServiceBadge(getContractNextServiceDate(c));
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
    .map(c => ({ ...c, _nextDate: getContractNextServiceDate(c) }))
    .filter(c => c._nextDate)
    .sort((a, b) => a._nextDate.localeCompare(b._nextDate))
    .slice(0, 4);

  container.innerHTML = sorted.map(c => {
    const badge = getNextServiceBadge(c._nextDate);
    const formatted = formatIndoDate(c._nextDate).split(' ');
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
    const unitText = (c.units || []).map(u => { normalizeUnitFields(u); return `${u.name} ${u.status || ''} ${u.progressStage || ''} ${u.progressNote || ''} ${u.assetCode || ''} ${u.capacity || ''} ${u.proposalNo || ''} ${u.proposalTitle || ''} ${u.recommendation || ''}`; }).join(' ');
    const matchQuery = !q || `${c.category} ${c.vendor} ${unitText}`.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const tbody = document.getElementById('contractsTableBody');
  tbody.innerHTML = rows.map(c => {
    const isExpanded = expandedIds.has(c.id);
    const computedStatus = getContractStatus(c.startDate, c.endDate);
    const pillCls = computedStatus === 'Aktif' ? 'pill-emerald' : 'pill-pink';
    const autoNextDate = getContractNextServiceDate(c);
    const dueBadge = getNextServiceBadge(autoNextDate);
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
        <td>${c.vendor}</td>
        <td style="white-space:nowrap;">${formatIndoDate(c.startDate)}</td>
        <td style="white-space:nowrap;">${formatIndoDate(c.endDate)}</td>
        <td>
          <div class="due-cell">
            <span class="due-date-text">${formatIndoDate(autoNextDate)}</span>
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
        <td colspan="8">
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
  normalizeUnitFields(u);
  const unitKey = `${contract.id}::${idx}`;
  const isUnitOpen = expandedUnitKeys.has(unitKey);
  const unitBadge = getStatusUnitBadge(u.status);
  const stageBadge = getProgressStageBadge(u.progressStage);
  const unitAcqYear = u.acquisitionYear || contract.acquisitionYear || '-';
  const unitNextDate = getUnitNextServiceDate(u);
  const unitNextBadge = getNextServiceBadge(unitNextDate);

  const approvals = normalizeApprovals(u.approvals);
  const appSummary = getApprovalSummary(approvals);

  const pdfs = u.attachments || [];
  const pdfChipsHtml = pdfs.map((p, pIdx) => `
    <span class="pdf-chip">
      <i data-lucide="file-text" style="width:13px;height:13px;"></i>
      <button type="button" onclick="previewPdf('${p.id}', '${p.name.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;')}')">${p.name}</button>
      <button type="button" title="Hapus lampiran" onclick="removePdfAttachment('${contract.id}', ${idx}, ${pIdx})">✕</button>
    </span>
  `).join('');

  const proposalSummaryPill = u.hasProposal
    ? `<span class="pill ${appSummary.cls}" style="font-size:0.64rem;">Proposal: ${appSummary.label}</span>`
    : '';

  const proposalSectionHtml = u.hasProposal
    ? `
        <div class="proposal-compact-row">
          <div class="proposal-head-info">
            <strong>Proposal: ${escapeHtml(u.proposalNo || 'Belum ada nomor')}</strong>
            <span>— ${escapeHtml(u.proposalTitle || 'Belum ada judul proposal')}</span>
            ${u.proposalCost ? `<span style="color:var(--cyan);font-weight:700;margin-left:6px;">(${formatRupiah(u.proposalCost)})</span>` : ''}
          </div>
          <div class="proposal-compact-actions">
            <span class="pill ${appSummary.cls}">${appSummary.label}</span>
            <button type="button" class="btn-secondary" onclick="openUnitProposalModal('${contract.id}', ${idx})" title="Atur Ada/Tidak Proposal, Nomor, Judul & Biaya">
              <i data-lucide="file-text" style="width:13px;height:13px;"></i> Edit Proposal
            </button>
            <button type="button" class="btn-see-approval" onclick="openApprovalModal('${contract.id}', ${idx})">
              <i data-lucide="shield-check" style="width:14px;height:14px;"></i>
              <span>See Approval</span>
            </button>
          </div>
        </div>
      `
    : `
        <div class="proposal-empty-row">
          <div style="display:flex;align-items:center;gap:8px;color:var(--text-muted);font-size:0.75rem;">
            <i data-lucide="file-x" style="width:15px;height:15px;opacity:0.75;"></i>
            <span>Tidak ada proposal aktif untuk unit ini.</span>
          </div>
          <button type="button" class="btn-secondary" onclick="openUnitProposalModal('${contract.id}', ${idx}, true)">
            <i data-lucide="plus" style="width:13px;height:13px;"></i> Buat / Aktifkan Proposal
          </button>
        </div>
      `;

  return `
    <div class="unit-detail-card ${isUnitOpen ? 'unit-open' : 'unit-collapsed'}">
      <div class="unit-accordion-header" onclick="toggleUnitAccordion('${contract.id}', ${idx})" role="button" tabindex="0" aria-expanded="${isUnitOpen ? 'true' : 'false'}">
        <div class="unit-acc-left">
          <span class="unit-chevron">
            <i data-lucide="chevron-right" style="width:16px;height:16px;"></i>
          </span>
          <div class="unit-title-group">
            <h5>${escapeHtml(u.name)}</h5>
            <span class="unit-code-chip">${escapeHtml(u.assetCode || '-')}</span>
            <span class="pill ${unitBadge.cls}">${unitBadge.text}</span>
            ${stageBadge ? `<span class="pill ${stageBadge.cls}">${stageBadge.text}</span>` : ''}
            ${proposalSummaryPill}
          </div>
        </div>
        <div class="unit-acc-right">
          ${unitNextDate ? `<span class="unit-next-mini">Service: <strong>${formatIndoDate(unitNextDate)}</strong> <span class="pill ${unitNextBadge.cls}" style="font-size:0.60rem;">${unitNextBadge.text}</span></span>` : ''}
        </div>
      </div>

      ${isUnitOpen ? `
      <div class="unit-accordion-body">
        <div class="unit-card-toolbar">
          <span style="font-size:0.71rem;color:var(--text-muted);">
            Update terakhir: <strong>${formatIndoDate(u.lastUpdate)}</strong>
          </span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn-secondary" onclick="openUnitInfoModal('${contract.id}', ${idx})" title="Edit Nama, Kode Asset, Tahun Akuisisi, Kapasitas & Siklus">
              <i data-lucide="settings-2" style="width:13px;height:13px;"></i> Edit Info
            </button>
            <button type="button" class="btn-secondary" onclick="openUnitReportModal('${contract.id}', ${idx})" title="Edit Service Report, Rekomendasi & Scope">
              <i data-lucide="clipboard-check" style="width:13px;height:13px;"></i> Edit Report
            </button>
            <button type="button" class="btn-icon-sm" title="Hapus Unit" onclick="deleteUnit('${contract.id}', ${idx})">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </div>

        <div class="unit-meta-grid">
          <div class="meta-box">
            <span class="meta-label">Kode Asset</span>
            <div class="meta-value"><code style="font-size:0.75rem;color:var(--cyan);font-weight:700;">${escapeHtml(u.assetCode || '-')}</code></div>
          </div>
          <div class="meta-box">
            <span class="meta-label">Tahun Akuisisi</span>
            <div class="meta-value"><strong>${escapeHtml(unitAcqYear)}</strong></div>
          </div>
          <div class="meta-box">
            <span class="meta-label">Kapasitas</span>
            <div class="meta-value"><strong>${escapeHtml(u.capacity || '-')}</strong></div>
          </div>
          <div class="meta-box">
            <span class="meta-label">Terakhir Kontrak Service</span>
            <div class="meta-value">${formatIndoDate(u.lastServiceDate)}</div>
          </div>
          <div class="meta-box">
            <span class="meta-label">Siklus Kontrak Service</span>
            <div class="meta-value"><strong>Per ${u.serviceCycleMonths || 6} bulan</strong></div>
          </div>
          <div class="meta-box">
            <span class="meta-label">Kedatangan Berikutnya (Otomatis)</span>
            <div class="meta-value" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${formatIndoDate(unitNextDate)}</strong>
              ${unitNextDate ? `<span class="pill ${unitNextBadge.cls}" style="font-size:0.62rem;">${unitNextBadge.text}</span>` : ''}
            </div>
          </div>
          <div class="meta-box">
            <span class="meta-label">Service Report</span>
            <div class="meta-value">${escapeHtml(u.serviceReport || '-')}</div>
          </div>
          <div class="meta-box">
            <span class="meta-label">Rekomendasi Action</span>
            <div class="meta-value">${escapeHtml(u.recommendation || '-')}</div>
          </div>
          <div class="meta-box" style="grid-column: 1 / -1;">
            <span class="meta-label">Scope Pekerjaan</span>
            <div class="meta-value">${escapeHtml(u.scope || '-')}</div>
          </div>
          ${u.progressNote ? `
          <div class="meta-box progress-note-box" style="grid-column: 1 / -1;">
            <span class="meta-label"><i data-lucide="sticky-note" style="width:12px;height:12px;vertical-align:middle;margin-right:4px;"></i>Catatan Manual / Keterangan PO${stageBadge ? ` (${stageBadge.text})` : ''}</span>
            <div class="meta-value">${escapeHtml(u.progressNote).replace(/\n/g, '<br>')}</div>
          </div>` : ''}
        </div>

        <div class="proposal-panel">
          ${proposalSectionHtml}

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
      ` : ''}
    </div>
  `;
}

window.toggleUnitAccordion = function(contractId, unitIdx) {
  const key = `${contractId}::${unitIdx}`;
  if (expandedUnitKeys.has(key)) expandedUnitKeys.delete(key);
  else expandedUnitKeys.add(key);
  renderContractsTable(document.getElementById('globalSearch').value.trim().toLowerCase());
  lucide.createIcons();
};

window.toggleContractRow = function(id) {
  if (expandedIds.has(id)) expandedIds.delete(id);
  else expandedIds.add(id);
  renderContractsTable(document.getElementById('globalSearch').value.trim().toLowerCase());
  lucide.createIcons();
};

window.openApprovalModal = function(contractId, unitIdx) {
  activeApprovalCtx = { contractId, unitIdx };
  renderApprovalModalContent();
  document.getElementById('approvalModalBackdrop').classList.add('open');
  lucide.createIcons();
};

window.closeApprovalModal = function() {
  document.getElementById('approvalModalBackdrop').classList.remove('open');
  activeApprovalCtx = null;
};

function renderApprovalModalContent() {
  if (!activeApprovalCtx) return;
  const { contractId, unitIdx } = activeApprovalCtx;
  const c = appState.contracts.find(x => x.id === contractId);
  if (!c || !c.units[unitIdx]) return;
  const u = c.units[unitIdx];
  const approvals = normalizeApprovals(u.approvals);
  u.approvals = approvals;
  const doneIdx = APPROVAL_CHAIN.length - 1;
  const firstPendingIdx = approvals.findIndex(v => !v);
  const summary = getApprovalSummary(approvals);

  document.getElementById('approvalModalTitle').textContent = `Progress Approval — ${u.name}`;
  document.getElementById('approvalModalSub').textContent = `${c.category} • Kode Asset: ${u.assetCode || '-'}`;

  document.getElementById('approvalModalBody').innerHTML = `
    <div class="approval-modal-meta">
      <div><strong>No. Proposal:</strong> ${u.proposalNo || '-'}</div>
      <div><strong>Judul:</strong> ${u.proposalTitle || '-'}</div>
      <div><strong>Biaya:</strong> ${formatRupiah(u.proposalCost)}</div>
      <div><span class="pill ${summary.cls}">${summary.label}</span></div>
    </div>

    <p style="font-size:0.74rem;color:var(--text-muted);margin-top:8px;">
      Klik salah satu tahap di bawah untuk mengubah status approval secara manual. Jika proposal hanya sampai <strong>Sulianto</strong>, <strong>Bakrie</strong>, atau <strong>Board of Director</strong>, Anda dapat langsung menekan tahap <strong>Done</strong> di akhir.
    </p>

    <div class="approval-modal-grid">
      ${APPROVAL_CHAIN.map((step, sIdx) => {
        const isApproved = Boolean(approvals[sIdx]);
        const isCurrent = !isApproved && !approvals[doneIdx] && sIdx === firstPendingIdx;
        const isDoneStep = sIdx === doneIdx;
        return `
          <button
            type="button"
            class="step-node ${isDoneStep ? 'done-step' : ''} ${isApproved ? 'approved' : (isCurrent ? 'current' : '')}"
            onclick="toggleApproval('${contractId}', ${unitIdx}, ${sIdx})"
            title="Klik untuk ubah status ${step.name}"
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

    <div class="modal-actions" style="margin-top:16px;justify-content:space-between;">
      <button type="button" class="btn-secondary" onclick="toggleApproval('${contractId}', ${unitIdx}, ${doneIdx})">
        ${approvals[doneIdx] ? 'Batalkan Status Done' : '✓ Tandai Done (Selesai)'}
      </button>
      <button type="button" class="btn-primary" onclick="closeApprovalModal()">Tutup</button>
    </div>
  `;
}

window.toggleApproval = function(contractId, unitIdx, stepIdx) {
  const c = appState.contracts.find(x => x.id === contractId);
  if (!c || !c.units[unitIdx]) return;
  const u = c.units[unitIdx];
  u.approvals = normalizeApprovals(u.approvals);
  u.approvals[stepIdx] = !u.approvals[stepIdx];
  u.lastUpdate = new Date().toISOString().slice(0, 10);
  const step = APPROVAL_CHAIN[stepIdx];
  logActivity(`Approval ${u.name}`, `${step.name} (${step.role}) → ${u.approvals[stepIdx] ? 'Approved' : 'Dibatalkan'}`);
  saveState();
  renderAll(document.getElementById('globalSearch').value);
  if (activeApprovalCtx && activeApprovalCtx.contractId === contractId && activeApprovalCtx.unitIdx === unitIdx) {
    renderApprovalModalContent();
    lucide.createIcons();
  }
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
  for (const k of Array.from(expandedUnitKeys)) {
    if (k.startsWith(contractId + '::')) expandedUnitKeys.delete(k);
  }
  saveState();
  renderAll(document.getElementById('globalSearch').value);
};

/* ==================== MODALS: CONTRACT & UNIT (3 MODALS TERPISAH) ==================== */
window.openContractModal = function(contractId = null) {
  const existing = contractId ? appState.contracts.find(c => c.id === contractId) : null;
  document.getElementById('modalTitle').textContent = existing ? 'Edit Kontrak Service Utility' : 'Tambah Kontrak Service Baru';
  const form = document.getElementById('modalForm');
  form.innerHTML = `
    <div class="form-grid-2">
      <label>Kategori Utility<input name="category" required value="${existing ? escapeHtml(existing.category) : ''}" placeholder="Contoh: Lift / Cargo Lift" /></label>
      <label>Nama Singkat (Grafik)<input name="shortName" required value="${existing ? escapeHtml(existing.shortName) : ''}" placeholder="Contoh: Cargo Lift" /></label>
      <label style="grid-column: 1 / -1;">Vendor / Kontraktor<input name="vendor" required value="${existing ? escapeHtml(existing.vendor) : ''}" placeholder="Contoh: PT Sejahtera Teknik" /></label>
      <label>Awal Kontrak Service<input type="date" name="startDate" required value="${existing ? existing.startDate : '2026-07-01'}" /></label>
      <label>Akhir Kontrak Service<input type="date" name="endDate" required value="${existing ? existing.endDate : '2027-06-30'}" /></label>
    </div>
    <p style="font-size:0.72rem;color:var(--text-muted);margin-top:4px;">
      • <strong>Tahun Akuisisi</strong> &amp; <strong>Kode Asset</strong> diisi per unit di dalam dropdown agar sesuai kondisi tiap unit.<br/>
      • <strong>Kedatangan Kontrak Selanjutnya</strong> dihitung otomatis dari <em>Terakhir Kontrak Service + Siklus Kontrak Service</em> per unit.<br/>
      • Status kontrak (<strong>Aktif / Non-Aktif</strong>) otomatis mengikuti rentang Awal &amp; Akhir Kontrak.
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
      existing.vendor = fd.get('vendor');
      existing.startDate = fd.get('startDate');
      existing.endDate = fd.get('endDate');
      logActivity('Kontrak diperbarui', `${existing.category} (${getContractStatus(existing.startDate, existing.endDate)})`);
    } else {
      const newId = `cat_${Date.now()}`;
      appState.contracts.push({
        id: newId,
        category: fd.get('category'),
        shortName: fd.get('shortName'),
        vendor: fd.get('vendor'),
        startDate: fd.get('startDate'),
        endDate: fd.get('endDate'),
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

// 1. Edit / Tambah Info Unit (Nama, Kode Asset, Tahun Akuisisi, Kapasitas, Status, Siklus Service)
window.openUnitInfoModal = function(contractId, unitIdx) {
  const c = appState.contracts.find(x => x.id === contractId);
  if (!c) return;
  const existing = unitIdx >= 0 ? normalizeUnitFields(c.units[unitIdx]) : null;
  document.getElementById('modalTitle').textContent = existing ? `Edit Info Unit — ${existing.name}` : `Tambah Unit Baru (${c.category})`;
  const form = document.getElementById('modalForm');
  const todayIso = new Date().toISOString().slice(0, 10);
  form.innerHTML = `
    <div class="form-grid-2">
      <label style="grid-column: 1 / -1;">Nama Unit<input name="name" required value="${existing ? escapeHtml(existing.name) : ''}" placeholder="Contoh: Boiler Unit #1" /></label>
      <label>Kode Asset<input name="assetCode" value="${existing ? escapeHtml(existing.assetCode || '') : ''}" placeholder="Contoh: AST-UTL-BLR-01" /></label>
      <label>Tahun Akuisisi<input name="acquisitionYear" value="${existing ? escapeHtml(existing.acquisitionYear || c.acquisitionYear || '') : ''}" placeholder="Contoh: 2018" /></label>
      <label>Kapasitas<input name="capacity" value="${existing ? escapeHtml(existing.capacity || '') : ''}" placeholder="Contoh: 10 Ton/jam / 75 kW" /></label>
      <label>Status Unit
        <select name="status">
          <option value="Normal" ${existing?.status !== 'Trouble' ? 'selected' : ''}>Normal</option>
          <option value="Trouble" ${existing?.status === 'Trouble' ? 'selected' : ''}>Trouble</option>
        </select>
      </label>
      <label>Terakhir Kontrak Service<input type="date" name="lastServiceDate" required value="${existing ? (existing.lastServiceDate || todayIso) : todayIso}" /></label>
      <label>Siklus Kontrak Service (Bulan)<input type="number" name="serviceCycleMonths" min="1" required value="${existing ? (existing.serviceCycleMonths || 6) : 6}" /></label>
    </div>
    <p style="font-size:0.72rem;color:var(--text-muted);margin-top:4px;">
      Jadwal <strong>Kedatangan Kontrak Selanjutnya</strong> otomatis dihitung dari <em>Terakhir Kontrak Service + Siklus (Bulan)</em>.
    </p>
    <div class="modal-actions">
      <button type="button" class="btn-secondary" onclick="closeModal()">Batal</button>
      <button type="submit" class="btn-primary">${existing ? 'Simpan Info Unit' : 'Tambah Unit'}</button>
    </div>
  `;
  form.onsubmit = ev => {
    ev.preventDefault();
    const fd = new FormData(form);
    if (existing) {
      existing.name = fd.get('name').trim();
      existing.assetCode = fd.get('assetCode').trim();
      existing.acquisitionYear = fd.get('acquisitionYear').trim();
      existing.capacity = fd.get('capacity').trim();
      existing.status = fd.get('status');
      existing.lastServiceDate = fd.get('lastServiceDate');
      existing.serviceCycleMonths = Number(fd.get('serviceCycleMonths')) || 6;
      existing.lastUpdate = todayIso;
      logActivity('Info unit diperbarui', `${existing.name} (${existing.status})`);
    } else {
      c.units.push({
        name: fd.get('name').trim(),
        assetCode: fd.get('assetCode').trim(),
        acquisitionYear: fd.get('acquisitionYear').trim(),
        capacity: fd.get('capacity').trim(),
        status: fd.get('status'),
        progressStage: '',
        progressNote: '',
        lastUpdate: todayIso,
        lastServiceDate: fd.get('lastServiceDate'),
        serviceCycleMonths: Number(fd.get('serviceCycleMonths')) || 6,
        hasProposal: false,
        proposalNo: '',
        proposalTitle: '',
        proposalCost: 0,
        serviceReport: '',
        recommendation: '',
        scope: '',
        approvals: APPROVAL_CHAIN.map(() => false),
        attachments: []
      });
      logActivity('Unit baru ditambahkan', `${fd.get('name').trim()} pada ${c.category}`);
    }
    saveState();
    closeModal();
    renderAll(document.getElementById('globalSearch').value);
  };
  document.getElementById('modalBackdrop').classList.add('open');
};

// Keep openUnitModal alias pointing to openUnitInfoModal so "+ Tambah Unit" works seamlessly
window.openUnitModal = window.openUnitInfoModal;

// 2. Edit Hasil Service Report
window.openUnitReportModal = function(contractId, unitIdx) {
  const c = appState.contracts.find(x => x.id === contractId);
  if (!c || !c.units[unitIdx]) return;
  const u = normalizeUnitFields(c.units[unitIdx]);
  document.getElementById('modalTitle').textContent = `Edit Service Report — ${u.name}`;
  const form = document.getElementById('modalForm');
  const todayIso = new Date().toISOString().slice(0, 10);
  form.innerHTML = `
    <div class="form-grid-2">
      <label style="grid-column: 1 / -1;">Progress / Tahapan Tindak Lanjut
        <select name="progressStage" id="unitProgressStageSelect">
          <option value="" ${!u.progressStage ? 'selected' : ''}>— Tidak Ada / Belum Ada Proses —</option>
          <option value="Waiting QUO" ${u.progressStage === 'Waiting QUO' ? 'selected' : ''}>Waiting QUO</option>
          <option value="On Progress Proposal" ${u.progressStage === 'On Progress Proposal' ? 'selected' : ''}>On Progress Proposal</option>
          <optgroup label="Purchase Requisition (PR)">
            <option value="PR - Belum Rilis" ${u.progressStage === 'PR - Belum Rilis' ? 'selected' : ''}>Belum Rilis</option>
            <option value="PR - Sudah Rilis" ${u.progressStage === 'PR - Sudah Rilis' ? 'selected' : ''}>Sudah Rilis</option>
            <option value="PR - RFQ" ${u.progressStage === 'PR - RFQ' ? 'selected' : ''}>RFQ</option>
            <option value="PR - PO" ${u.progressStage === 'PR - PO' ? 'selected' : ''}>PO</option>
            <option value="Done" ${u.progressStage === 'Done' ? 'selected' : ''}>Done</option>
          </optgroup>
        </select>
      </label>
      <label style="grid-column: 1 / -1;">Tanggal Update<input type="date" name="lastUpdate" required value="${u.lastUpdate || todayIso}" /></label>
    </div>
    <label>Service Report<textarea name="serviceReport" placeholder="Ringkasan hasil service report terakhir">${escapeHtml(u.serviceReport || '')}</textarea></label>
    <label>Rekomendasi Action<textarea name="recommendation" placeholder="Contoh: Penggantian gasket & safety valve">${escapeHtml(u.recommendation || '')}</textarea></label>
    <label>Scope Pekerjaan<textarea name="scope" placeholder="Daftar pekerjaan dalam kontrak service">${escapeHtml(u.scope || '')}</textarea></label>
    <label id="progressNoteWrapper" class="${u.progressStage === 'PR - PO' ? 'po-note-highlight' : ''}">
      Catatan Manual / Keterangan PO <span style="font-weight:400;color:var(--text-muted);">(opsional)</span>
      <textarea name="progressNote" placeholder="Contoh: Barang indent 4 minggu, estimasi datang 20 Jan 2027">${escapeHtml(u.progressNote || '')}</textarea>
    </label>
    <div class="modal-actions">
      <button type="button" class="btn-secondary" onclick="closeModal()">Batal</button>
      <button type="submit" class="btn-primary">Simpan Service Report</button>
    </div>
  `;
  const stageSel = document.getElementById('unitProgressStageSelect');
  const noteWrap = document.getElementById('progressNoteWrapper');
  if (stageSel && noteWrap) {
    stageSel.addEventListener('change', () => {
      noteWrap.classList.toggle('po-note-highlight', stageSel.value === 'PR - PO');
    });
  }
  form.onsubmit = ev => {
    ev.preventDefault();
    const fd = new FormData(form);
    u.progressStage = fd.get('progressStage') || '';
    u.lastUpdate = fd.get('lastUpdate') || todayIso;
    u.serviceReport = fd.get('serviceReport').trim();
    u.recommendation = fd.get('recommendation').trim();
    u.scope = fd.get('scope').trim();
    u.progressNote = (fd.get('progressNote') || '').trim();
    logActivity('Service report diperbarui', `${u.name}${u.progressStage ? ' • ' + u.progressStage : ''}`);
    saveState();
    closeModal();
    renderAll(document.getElementById('globalSearch').value);
  };
  document.getElementById('modalBackdrop').classList.add('open');
};

// 3. Edit Proposal
window.openUnitProposalModal = function(contractId, unitIdx, forceEnable = false) {
  const c = appState.contracts.find(x => x.id === contractId);
  if (!c || !c.units[unitIdx]) return;
  const u = normalizeUnitFields(c.units[unitIdx]);
  const initialHasProposal = forceEnable ? true : Boolean(u.hasProposal);
  document.getElementById('modalTitle').textContent = `Edit Proposal — ${u.name}`;
  const form = document.getElementById('modalForm');
  const todayIso = new Date().toISOString().slice(0, 10);
  form.innerHTML = `
    <label style="display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;border:1px solid var(--border-subtle);background:rgba(14,165,233,0.06);cursor:pointer;margin-bottom:12px;">
      <input type="checkbox" name="hasProposal" id="chkHasProposal" ${initialHasProposal ? 'checked' : ''} style="width:16px;height:16px;accent-color:var(--cyan);cursor:pointer;" />
      <div>
        <strong style="display:block;font-size:0.82rem;">Unit ini memiliki Proposal?</strong>
        <span style="font-size:0.71rem;color:var(--text-muted);">Centang jika ada masalah/perbaikan yang memerlukan proposal &amp; tracking approval.</span>
      </div>
    </label>
    <div id="proposalFieldsGroup" style="${initialHasProposal ? '' : 'display:none;'}">
      <div class="form-grid-2">
        <label>Nomor Proposal<input name="proposalNo" value="${escapeHtml(u.proposalNo || '')}" placeholder="Contoh: PROP/ICBP-FID/UTL/2026/041" /></label>
        <label>Biaya Proposal (Rp)<input type="number" name="proposalCost" min="0" value="${u.proposalCost || ''}" placeholder="Contoh: 100106000" /></label>
        <label style="grid-column: 1 / -1;">Judul Proposal<input name="proposalTitle" value="${escapeHtml(u.proposalTitle || '')}" placeholder="Contoh: Penggantian Refractory & Burner Boiler #1" /></label>
      </div>
      <p style="font-size:0.72rem;color:var(--text-muted);margin-top:4px;">
        Untuk mengubah status persetujuan (11 level approval), gunakan tombol <strong>See Approval</strong> di panel unit.
      </p>
    </div>
    <div class="modal-actions">
      <button type="button" class="btn-secondary" onclick="closeModal()">Batal</button>
      <button type="submit" class="btn-primary">Simpan Proposal</button>
    </div>
  `;
  const chk = document.getElementById('chkHasProposal');
  const grp = document.getElementById('proposalFieldsGroup');
  if (chk && grp) {
    chk.addEventListener('change', () => {
      grp.style.display = chk.checked ? '' : 'none';
    });
  }
  form.onsubmit = ev => {
    ev.preventDefault();
    const fd = new FormData(form);
    const hasProp = Boolean(document.getElementById('chkHasProposal')?.checked);
    u.hasProposal = hasProp;
    if (hasProp) {
      u.proposalNo = (fd.get('proposalNo') || '').trim();
      u.proposalTitle = (fd.get('proposalTitle') || '').trim();
      u.proposalCost = Number(fd.get('proposalCost')) || 0;
    }
    u.lastUpdate = todayIso;
    logActivity('Proposal diperbarui', `${u.name} (${hasProp ? (u.proposalNo || 'Ada proposal') : 'Tanpa proposal'})`);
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
  const eqEl = document.getElementById('equipmentGrid');
  if (!eqEl) return;
  const list = appState.equipment.filter(e => !q || `${e.name} ${e.area} ${e.status}`.toLowerCase().includes(q));
  eqEl.innerHTML = list.map(e => `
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
  const teamEl = document.getElementById('teamGrid');
  if (!teamEl) return;
  const list = appState.team.filter(m => !q || `${m.name} ${m.role} ${m.dept}`.toLowerCase().includes(q));
  teamEl.innerHTML = list.map(m => `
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
  const tickerPrevEl = document.getElementById('tickerPrev');
  if (tickerPrevEl) tickerPrevEl.addEventListener('click', () => { tickerIndex = (tickerIndex - 1 + TICKER_ITEMS.length) % TICKER_ITEMS.length; updateTicker(); });
  const tickerNextEl = document.getElementById('tickerNext');
  if (tickerNextEl) tickerNextEl.addEventListener('click', () => { tickerIndex = (tickerIndex + 1) % TICKER_ITEMS.length; updateTicker(); });

  const qaExportBtn = document.getElementById('qaExportReport');
  if (qaExportBtn) qaExportBtn.addEventListener('click', openExportModal);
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
  const _mc = document.getElementById('modalClose'); if (_mc) _mc.addEventListener('click', closeModal);
  const appCloseBtn = document.getElementById('approvalModalClose');
  if (appCloseBtn) appCloseBtn.addEventListener('click', closeApprovalModal);
  const impCloseBtn = document.getElementById('importReportClose');
  if (impCloseBtn) impCloseBtn.addEventListener('click', closeImportReportModal);
  const impExcel1 = document.getElementById('inputImportExcel');
  if (impExcel1) impExcel1.addEventListener('change', handleExcelProposalImport);
  const impExcel2 = document.getElementById('inputImportExcelHeader');
  if (impExcel2) impExcel2.addEventListener('change', handleExcelProposalImport);
  const expOpen1 = document.getElementById('btnOpenExportModal');
  if (expOpen1) expOpen1.addEventListener('click', openExportModal);
  const expOpen2 = document.getElementById('btnOpenExportModalHeader');
  if (expOpen2) expOpen2.addEventListener('click', openExportModal);
  const expClose = document.getElementById('exportModalClose');
  if (expClose) expClose.addEventListener('click', closeExportModal);
  const expAll = document.getElementById('btnExportSelectAll');
  if (expAll) expAll.addEventListener('click', () => {
    document.querySelectorAll('.export-contract-cb').forEach(cb => cb.checked = true);
    updateExportSelectedCount();
  });
  const expNone = document.getElementById('btnExportClearAll');
  if (expNone) expNone.addEventListener('click', () => {
    document.querySelectorAll('.export-contract-cb').forEach(cb => cb.checked = false);
    updateExportSelectedCount();
  });
  const expConfirm = document.getElementById('btnExportConfirmExcel');
  if (expConfirm) expConfirm.addEventListener('click', () => exportSelectedContractsToExcel(false));
  const expTpl = document.getElementById('btnExportDownloadTemplate');
  if (expTpl) expTpl.addEventListener('click', () => exportSelectedContractsToExcel(true));
  const openImpBulk1 = document.getElementById('btnOpenImportBulkModal');
  if (openImpBulk1) openImpBulk1.addEventListener('click', openImportBulkModal);
  const openImpBulk2 = document.getElementById('btnOpenImportBulkModalHeader');
  if (openImpBulk2) openImpBulk2.addEventListener('click', openImportBulkModal);
  const closeImpBulk1 = document.getElementById('importBulkModalClose');
  if (closeImpBulk1) closeImpBulk1.addEventListener('click', closeImportBulkModal);
  const closeImpBulk2 = document.getElementById('btnImportBulkCancel');
  if (closeImpBulk2) closeImpBulk2.addEventListener('click', closeImportBulkModal);
  const dlBulkTpl = document.getElementById('btnBulkDownloadTemplate');
  if (dlBulkTpl) dlBulkTpl.addEventListener('click', () => exportSelectedContractsToExcel(true));
  const bulkImp1 = document.getElementById('inputImportBulkExcel');
  if (bulkImp1) bulkImp1.addEventListener('change', handleBulkExcelImport);
  const momStatusFilter = document.getElementById('filterMomStatus');
  if (momStatusFilter) momStatusFilter.addEventListener('change', () => renderMomView(document.getElementById('globalSearch').value.trim().toLowerCase()));
  const btnAddMom = document.getElementById('btnAddMomPoint');
  if (btnAddMom) btnAddMom.addEventListener('click', () => openMomPointModal(activeMomCategoryId, null));
  const btnOpenMomExp = document.getElementById('btnOpenMomExportModal');
  if (btnOpenMomExp) btnOpenMomExp.addEventListener('click', openMomExportModal);
  const momExpStatus = document.getElementById('momExportStatusFilter');
  if (momExpStatus) momExpStatus.addEventListener('change', renderMomExportList);
  const momExpAll = document.getElementById('btnMomExportSelectAll');
  if (momExpAll) momExpAll.addEventListener('click', () => {
    document.querySelectorAll('.mom-export-cb').forEach(cb => cb.checked = true);
    updateMomExportSelectedCount();
  });
  const momExpActive = document.getElementById('btnMomExportActiveOnly');
  if (momExpActive) momExpActive.addEventListener('click', () => {
    document.querySelectorAll('.mom-export-cb').forEach(cb => cb.checked = (cb.value === activeMomCategoryId));
    updateMomExportSelectedCount();
  });
  const momExpNone = document.getElementById('btnMomExportClearAll');
  if (momExpNone) momExpNone.addEventListener('click', () => {
    document.querySelectorAll('.mom-export-cb').forEach(cb => cb.checked = false);
    updateMomExportSelectedCount();
  });
  const momExpConfirm = document.getElementById('btnMomExportConfirm');
  if (momExpConfirm) momExpConfirm.addEventListener('click', exportMomToExcel);
  const prMrpSearch = document.getElementById('prMrpSearchInput');
  if (prMrpSearch) prMrpSearch.addEventListener('input', () => {
    if (typeof renderPrMrpView === 'function') renderPrMrpView(document.getElementById('globalSearch').value.trim().toLowerCase());
  });
  const prMrpStatus = document.getElementById('filterPrMrpStatus');
  if (prMrpStatus) prMrpStatus.addEventListener('change', () => {
    if (typeof renderPrMrpView === 'function') renderPrMrpView(document.getElementById('globalSearch').value.trim().toLowerCase());
  });
  const prMrpImportInput = document.getElementById('inputImportPrMrpExcel');
  if (prMrpImportInput) prMrpImportInput.addEventListener('change', handlePrMrpExcelImport);
  document.getElementById('pdfModalClose').addEventListener('click', () => {
    document.getElementById('pdfModalBackdrop').classList.remove('open');
    const frame = document.getElementById('pdfPreviewFrame');
    if (frame.src && frame.src.startsWith('blob:')) URL.revokeObjectURL(frame.src);
    frame.src = '';
  });
}


/* ==================== EXCEL IMPORT: PROGRESS PROPOSAL ==================== */
function showToast(msg, isError = false) {
  let el = document.getElementById('appImportToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'appImportToast';
    document.body.appendChild(el);
  }
  el.className = 'import-toast' + (isError ? ' err' : '');
  el.textContent = msg;
  el.style.display = 'block';
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => { el.style.display = 'none'; }, 4500);
}

function matchApprovalStage(rawValue) {
  const s = String(rawValue || '').trim().toLowerCase();
  if (!s) return { idx: -1, error: 'Kolom Approval kosong' };
  for (let i = 0; i < APPROVAL_CHAIN.length; i++) {
    const step = APPROVAL_CHAIN[i];
    if (s === step.name.toLowerCase() || s === step.role.toLowerCase() || (step.aliases || []).includes(s)) {
      return { idx: i, step };
    }
  }
  const partialMatches = [];
  APPROVAL_CHAIN.forEach((step, i) => {
    if (step.name.toLowerCase().includes(s) || step.role.toLowerCase().includes(s) || s.includes(step.name.toLowerCase()) || s.includes(step.role.toLowerCase())) {
      partialMatches.push({ idx: i, step });
    }
  });
  if (partialMatches.length === 1) return partialMatches[0];
  if (partialMatches.length > 1) {
    return { idx: -1, error: `Nilai Approval "${rawValue}" ambigu (cocok dengan lebih dari 1 tahap)` };
  }
  return { idx: -1, error: `Nilai Approval "${rawValue}" tidak dikenali dalam urutan 11 tahap approval` };
}

function findMatchingUnitForProposal(propNoRaw, titleRaw) {
  const pNo = String(propNoRaw || '').trim().toLowerCase();
  const pTitle = String(titleRaw || '').trim().toLowerCase();

  const exactNoMatches = [];
  const suffixNoMatches = [];
  const titleMatches = [];

  appState.contracts.forEach(c => {
    (c.units || []).forEach((u, uIdx) => {
      const uNo = String(u.proposalNo || '').trim().toLowerCase();
      const uTitle = String(u.proposalTitle || '').trim().toLowerCase();

      if (pNo && uNo) {
        if (uNo === pNo) exactNoMatches.push({ c, u, uIdx });
        else if (uNo.endsWith('/' + pNo) || uNo.endsWith('-' + pNo) || uNo.includes(pNo)) {
          suffixNoMatches.push({ c, u, uIdx });
        }
      }
      if (pTitle && uTitle && (uTitle === pTitle || uTitle.includes(pTitle) || pTitle.includes(uTitle))) {
        titleMatches.push({ c, u, uIdx });
      }
    });
  });

  if (exactNoMatches.length === 1) return { match: exactNoMatches[0] };
  if (exactNoMatches.length > 1) return { error: `Ditemukan ${exactNoMatches.length} unit dengan Nomor Proposal "${propNoRaw}" yang sama (ambigu)` };
  if (suffixNoMatches.length === 1) return { match: suffixNoMatches[0] };
  if (suffixNoMatches.length > 1) return { error: `Nomor Proposal "${propNoRaw}" cocok dengan ${suffixNoMatches.length} unit berbeda (ambigu)` };
  if (titleMatches.length === 1) return { match: titleMatches[0] };
  if (titleMatches.length > 1) return { error: `Judul "${titleRaw}" cocok dengan ${titleMatches.length} unit berbeda (ambigu)` };

  return { error: `Tidak ditemukan unit yang cocok di web untuk No. Proposal "${propNoRaw || '-'}" / Judul "${titleRaw || '-'}"` };
}

function showImportReportModal(title, successItems, errorItems) {
  document.getElementById('importReportTitle').textContent = title;
  let html = '';
  if (successItems.length > 0) {
    html += `
      <div class="import-section ok">
        <h4>✓ Berhasil Diupdate (${successItems.length} baris)</h4>
        <ul class="import-list">
          ${successItems.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    `;
  }
  if (errorItems.length > 0) {
    html += `
      <div class="import-section err">
        <h4>⚠ Perlu Dicek / Dilewati (${errorItems.length} baris — data web tetap aman)</h4>
        <ul class="import-list">
          ${errorItems.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    `;
  }
  if (successItems.length === 0 && errorItems.length === 0) {
    html += `<div class="import-section warn"><h4>Tidak ada data untuk diproses.</h4></div>`;
  }
  html += `<div class="modal-actions" style="margin-top:14px;"><button type="button" class="btn-primary" onclick="closeImportReportModal()">Mengerti</button></div>`;
  document.getElementById('importReportBody').innerHTML = html;
  document.getElementById('importReportModalBackdrop').classList.add('open');
  lucide.createIcons();
}

window.closeImportReportModal = function() {
  document.getElementById('importReportModalBackdrop').classList.remove('open');
};

function handleExcelProposalImport(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (typeof XLSX === 'undefined') {
    showImportReportModal(
      'Library Excel (SheetJS) Belum Termuat',
      [],
      [
        'Pastikan perangkat terhubung ke internet agar <strong>xlsx.full.min.js</strong> dapat dimuat, lalu tekan <strong>Ctrl + Shift + R</strong> untuk refresh halaman.'
      ]
    );
    showToast('Gagal memuat library Excel (SheetJS).', true);
    event.target.value = '';
    return;
  }

  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = new Uint8Array(ev.target.result);
      const wb = XLSX.read(data, { type: 'array' });
      const sheetName = wb.SheetNames[0];
      const sheet = wb.Sheets[sheetName];
      const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' });

      if (!rows || rows.length === 0) {
        showImportReportModal('File Excel Kosong', [], [`Sheet "${sheetName}" tidak memiliki baris data.`]);
        return;
      }

      const firstKeys = Object.keys(rows[0]).map(k => k.trim().toLowerCase());
      const requiredCols = ['nomor proposal', 'judul', 'biaya', 'approval'];
      const missingCols = requiredCols.filter(rc => !firstKeys.includes(rc));
      if (missingCols.length > 0) {
        showImportReportModal(
          'Format Kolom Excel Tidak Sesuai',
          [],
          [
            `Kolom wajib tidak ditemukan: <strong>${missingCols.join(', ')}</strong>.`,
            `Kolom yang terdeteksi di sheet "${sheetName}": ${Object.keys(rows[0]).join(', ')}.`,
            `Pastikan header Excel menggunakan: Nomor Proposal, Judul, Biaya, Approval.`
          ]
        );
        return;
      }

      const getVal = (row, targetKey) => {
        const key = Object.keys(row).find(k => k.trim().toLowerCase() === targetKey);
        return key ? row[key] : '';
      };

      const successItems = [];
      const errorItems = [];
      const todayIso = new Date().toISOString().slice(0, 10);

      rows.forEach((row, i) => {
        const excelRowNum = i + 2;
        const propNo = getVal(row, 'nomor proposal');
        const judul = getVal(row, 'judul');
        const biayaRaw = getVal(row, 'biaya');
        const approvalRaw = getVal(row, 'approval');

        if (!String(propNo).trim() && !String(judul).trim() && !String(approvalRaw).trim()) {
          return;
        }

        const stageRes = matchApprovalStage(approvalRaw);
        if (stageRes.error) {
          errorItems.push(`<strong>Baris ${excelRowNum}</strong> (No. ${propNo || '-'}): ${stageRes.error}.`);
          return;
        }

        const matchRes = findMatchingUnitForProposal(propNo, judul);
        if (matchRes.error) {
          errorItems.push(`<strong>Baris ${excelRowNum}</strong> (No. ${propNo || '-'}, "${judul || '-'}"): ${matchRes.error}.`);
          return;
        }

        const { u } = matchRes.match;
        const cleanCost = Number(String(biayaRaw).replace(/[^0-9.-]/g, ''));
        if (biayaRaw !== '' && isNaN(cleanCost)) {
          errorItems.push(`<strong>Baris ${excelRowNum}</strong> (${u.name}): Format Biaya "${biayaRaw}" tidak valid — baris dilewati agar data tidak rusak.`);
          return;
        }

        u.approvals = normalizeApprovals(u.approvals);
        const doneIdx = APPROVAL_CHAIN.length - 1;
        if (stageRes.idx === doneIdx) {
          u.approvals[doneIdx] = true;
        } else {
          for (let s = 0; s < doneIdx; s++) {
            u.approvals[s] = s <= stageRes.idx;
          }
          u.approvals[doneIdx] = false;
        }

        if (String(propNo).trim()) { u.proposalNo = String(propNo).trim(); u.hasProposal = true; }
        if (String(judul).trim()) { u.proposalTitle = String(judul).trim(); u.hasProposal = true; }
        if (biayaRaw !== '' && !isNaN(cleanCost) && cleanCost > 0) u.proposalCost = cleanCost;
        u.lastUpdate = todayIso;

        const costInfo = u.proposalCost ? ` • ${formatRupiah(u.proposalCost)}` : '';
        successItems.push(`<strong>Baris ${excelRowNum} → ${u.name}</strong>: Proposal #${u.proposalNo || '-'} diupdate ke tahap <strong>${stageRes.step.name}</strong> (${stageRes.step.role})${costInfo}.`);
      });

      if (successItems.length > 0) {
        logActivity('Import Excel Proposal', `${successItems.length} proposal diupdate (${errorItems.length} dilewati)`);
        saveState();
        renderAll(document.getElementById('globalSearch').value);
      }

      showImportReportModal(
        errorItems.length === 0 ? 'Import Excel Berhasil!' : 'Import Excel Selesai dengan Catatan',
        successItems,
        errorItems
      );
    } catch (err) {
      showImportReportModal('Gagal Membaca File Excel', [], [`Terjadi kesalahan saat membaca file: ${err.message}`]);
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsArrayBuffer(file);
}


/* ==================== v10: EXPORT SELECTIVE EXCEL & BULK IMPORT FORM ==================== */
window.openExportModal = function() {
  const listEl = document.getElementById('exportContractList');
  if (!listEl) return;
  listEl.innerHTML = appState.contracts.map(c => {
    const unitCount = (c.units || []).length;
    const status = getContractStatus(c.startDate, c.endDate);
    return `
      <label class="export-check-item">
        <input type="checkbox" class="export-contract-cb" value="${escapeHtml(c.id)}" checked onchange="updateExportSelectedCount()" />
        <div class="export-check-meta">
          <strong>${escapeHtml(c.category)}</strong>
          <span>${unitCount} unit • ${escapeHtml(status)} • ${escapeHtml(c.vendor)}</span>
        </div>
      </label>
    `;
  }).join('');
  updateExportSelectedCount();
  document.getElementById('exportModalBackdrop').classList.add('open');
  lucide.createIcons();
};

window.closeExportModal = function() {
  const el = document.getElementById('exportModalBackdrop');
  if (el) el.classList.remove('open');
};

window.updateExportSelectedCount = function() {
  const cbs = document.querySelectorAll('.export-contract-cb');
  const checked = Array.from(cbs).filter(cb => cb.checked).length;
  const el = document.getElementById('exportSelectedCount');
  if (el) el.textContent = `${checked} dari ${cbs.length} dipilih`;
};

function getLastApprovalLabelForExport(approvals) {
  const norm = normalizeApprovals(approvals);
  if (norm[APPROVAL_CHAIN.length - 1]) return 'Done';
  let last = '';
  for (let i = 0; i < APPROVAL_CHAIN.length - 1; i++) {
    if (norm[i]) last = APPROVAL_CHAIN[i].name;
  }
  return last;
}

function buildApprovalsFromLastName(rawName) {
  const arr = APPROVAL_CHAIN.map(() => false);
  const s = String(rawName || '').trim();
  if (!s) return arr;
  const res = matchApprovalStage(s);
  if (res.idx >= 0) {
    if (res.idx === APPROVAL_CHAIN.length - 1) {
      for (let i = 0; i < APPROVAL_CHAIN.length; i++) arr[i] = true;
    } else {
      for (let i = 0; i <= res.idx; i++) arr[i] = true;
    }
  }
  return arr;
}

function resolveContractByAddress(rawAddr) {
  const s = String(rawAddr || '').trim().toLowerCase();
  if (!s) return null;
  // Exact match on id, shortName, or category
  let found = appState.contracts.find(c =>
    String(c.id || '').trim().toLowerCase() === s ||
    String(c.shortName || '').trim().toLowerCase() === s ||
    String(c.category || '').trim().toLowerCase() === s
  );
  if (found) return found;
  // Partial contains match (e.g., "boiler" -> "Boiler & Steam System")
  const partials = appState.contracts.filter(c =>
    String(c.category || '').toLowerCase().includes(s) ||
    String(c.shortName || '').toLowerCase().includes(s)
  );
  return partials.length === 1 ? partials[0] : null;
}

function slugifyContractId(name) {
  return String(name || 'kontrak')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '') || `cat_${Date.now()}`;
}

window.exportSelectedContractsToExcel = function(isTemplateOnly = false) {
  if (typeof XLSX === 'undefined') {
    showToast('Library Excel (SheetJS) belum termuat. Cek koneksi internet lalu refresh.', true);
    return;
  }

  let selectedContracts = [];
  if (!isTemplateOnly) {
    const selectedIds = new Set(
      Array.from(document.querySelectorAll('.export-contract-cb:checked')).map(cb => cb.value)
    );
    if (selectedIds.size === 0) {
      showToast('Pilih minimal 1 kontrak service untuk di-export.', true);
      return;
    }
    selectedContracts = appState.contracts.filter(c => selectedIds.has(c.id));
  }

  const wb = XLSX.utils.book_new();

  // 1 Simple Sheet: Form Import (11 kolom inti — tanpa ID rumit)
  const headers = [
    'Kategori Utility',
    'Nama Unit',
    'Status Unit',
    'Progress / Tahapan',
    'Catatan / Keterangan PO',
    'Kedatangan Service',
    'No. Proposal',
    'Judul Proposal',
    'Biaya Proposal (Rp)',
    'Approval Terakhir',
    'Vendor'
  ];

  const rows = [];
  if (isTemplateOnly) {
    // 2 contoh baris yang langsung merujuk ke data nyata agar user langsung paham
    const exBoiler = appState.contracts.find(c => c.id === 'boiler') || appState.contracts[0];
    const exComp = appState.contracts.find(c => c.id === 'compressor') || appState.contracts[1];
    if (exBoiler && exBoiler.units && exBoiler.units[0]) {
      const u = exBoiler.units[0];
      rows.push([
        exBoiler.shortName || exBoiler.category,
        u.name,
        u.status || 'Trouble',
        u.progressStage || 'On Progress Proposal',
        u.progressNote || 'Contoh: tunggu penawaran revisi',
        exBoiler.nextServiceDate || '2026-12-28',
        u.proposalNo || '',
        u.proposalTitle || '',
        Number(u.proposalCost) || 0,
        getLastApprovalLabelForExport(u.approvals) || 'Heru',
        exBoiler.vendor || ''
      ]);
    }
    if (exComp && exComp.units && exComp.units[0]) {
      const u = exComp.units[0];
      rows.push([
        exComp.shortName || exComp.category,
        u.name,
        u.status || 'Normal',
        u.progressStage || 'PR - PO',
        u.progressNote || 'Contoh: barang indent 2 minggu',
        exComp.nextServiceDate || '',
        u.proposalNo || '',
        u.proposalTitle || '',
        Number(u.proposalCost) || 0,
        getLastApprovalLabelForExport(u.approvals) || 'Done',
        exComp.vendor || ''
      ]);
    }
  } else {
    selectedContracts.forEach(c => {
      const units = c.units || [];
      if (units.length === 0) {
        rows.push([
          c.category, '', 'Normal', '', '',
          getContractNextServiceDate(c) || '', '', '', 0, '', c.vendor || ''
        ]);
      } else {
        units.forEach(u => {
          normalizeUnitFields(u);
          rows.push([
            c.category,
            u.name || '',
            u.status || 'Normal',
            u.progressStage || '',
            u.progressNote || '',
            getUnitNextServiceDate(u) || getContractNextServiceDate(c) || '',
            u.proposalNo || '',
            u.proposalTitle || '',
            Number(u.proposalCost) || 0,
            getLastApprovalLabelForExport(u.approvals),
            c.vendor || ''
          ]);
        });
      }
    });
  }

  const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
  ws['!cols'] = [
    { wch: 26 }, // Kategori Utility
    { wch: 28 }, // Nama Unit
    { wch: 13 }, // Status Unit
    { wch: 22 }, // Progress / Tahapan
    { wch: 28 }, // Catatan / Keterangan PO
    { wch: 18 }, // Kedatangan Service
    { wch: 24 }, // No. Proposal
    { wch: 32 }, // Judul Proposal
    { wch: 17 }, // Biaya Proposal (Rp)
    { wch: 18 }, // Approval Terakhir
    { wch: 26 }  // Vendor
  ];
  XLSX.utils.book_append_sheet(wb, ws, 'Form Import');

  const todayStr = new Date().toISOString().slice(0, 10);
  const fileName = isTemplateOnly
    ? 'Template_Form_Simple_ICBP.xlsx'
    : `Export_Kontrak_Service_ICBP_${todayStr}.xlsx`;
  XLSX.writeFile(wb, fileName);

  if (!isTemplateOnly) {
    logActivity('Export Excel', `${selectedContracts.length} kontrak (${rows.length} baris) di-export`);
    saveState();
    renderAll(document.getElementById('globalSearch').value);
    closeExportModal();
  }
  showToast(`File ${fileName} berhasil diunduh.`);
};

window.openImportBulkModal = function() {
  const el = document.getElementById('importBulkModalBackdrop');
  if (el) el.classList.add('open');
  lucide.createIcons();
};

window.closeImportBulkModal = function() {
  const el = document.getElementById('importBulkModalBackdrop');
  if (el) el.classList.remove('open');
};

function handleBulkExcelImport(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (typeof XLSX === 'undefined') {
    showImportReportModal(
      'Library Excel (SheetJS) Belum Termuat',
      [],
      ['Pastikan terhubung internet agar <strong>xlsx.full.min.js</strong> termuat, lalu refresh halaman.']
    );
    event.target.value = '';
    return;
  }

  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = new Uint8Array(ev.target.result);
      const wb = XLSX.read(data, { type: 'array' });

      // Prioritize simple 1-sheet format ("Form Import" or first sheet)
      const simpleSheetName = wb.SheetNames.find(n => n.trim().toLowerCase() === 'form import') || wb.SheetNames[0];
      const simpleRows = XLSX.utils.sheet_to_json(wb.Sheets[simpleSheetName], { defval: '' });

      const pick = (row, ...keys) => {
        const rowKeys = Object.keys(row);
        for (const target of keys) {
          const tLow = target.toLowerCase();
          const found = rowKeys.find(rk => rk.trim().toLowerCase() === tLow || rk.trim().toLowerCase().startsWith(tLow));
          if (found !== undefined) return row[found];
        }
        return '';
      };

      const successItems = [];
      const errorItems = [];
      const todayIso = new Date().toISOString().slice(0, 10);

      if (!simpleRows || simpleRows.length === 0) {
        showImportReportModal('File Excel Kosong', [], [`Sheet "${simpleSheetName}" tidak memiliki baris data.`]);
        return;
      }

      const firstKeys = Object.keys(simpleRows[0]).map(k => k.trim().toLowerCase());
      const hasSimpleAddr = firstKeys.some(k => k.startsWith('kategori'));
      if (!hasSimpleAddr) {
        showImportReportModal(
          'Format Kolom Tidak Sesuai',
          [],
          [
            `Kolom wajib <strong>Kategori Utility</strong> tidak ditemukan di sheet "${simpleSheetName}".`,
            'Klik <strong>Download Form Excel (.xlsx)</strong> di pop-up Import untuk mendapatkan template simple.'
          ]
        );
        return;
      }

      simpleRows.forEach((row, idx) => {
        const rowNum = idx + 2;
        const rawKategori = String(pick(row, 'kategori utility', 'kategori')).trim();
        const rawUnit = String(pick(row, 'nama unit', 'unit')).trim();
        if (!rawKategori && !rawUnit) return;
        if (!rawKategori) {
          errorItems.push(`<strong>Baris ${rowNum}</strong>: Kolom <em>Kategori Utility</em> wajib diisi agar sistem tahu alamat kontraknya.`);
          return;
        }

        // Resolve or auto-create contract
        let contract = resolveContractByAddress(rawKategori);
        let contractCreated = false;
        if (!contract) {
          contract = {
            id: slugifyContractId(rawKategori),
            shortName: rawKategori.split('&')[0].trim().slice(0, 16),
            category: rawKategori,
            acquisitionYear: '',
            vendor: String(pick(row, 'vendor')).trim(),
            startDate: todayIso,
            endDate: '',
            nextServiceDate: '',
            units: []
          };
          appState.contracts.push(contract);
          contractCreated = true;
        }

        // Update optional contract-level fields ONLY if filled
        const rawNextDate = String(pick(row, 'kedatangan service', 'kedatangan selanjutnya')).trim();
        if (rawNextDate) contract.nextServiceDate = rawNextDate;
        const rawVendor = String(pick(row, 'vendor')).trim();
        if (rawVendor) contract.vendor = rawVendor;

        if (!rawUnit) {
          successItems.push(`<strong>Baris ${rowNum} → ${escapeHtml(contract.category)}</strong>: Info kontrak ${contractCreated ? 'ditambahkan' : 'diperbarui'}.`);
          return;
        }

        if (!Array.isArray(contract.units)) contract.units = [];
        let unit = contract.units.find(u => u.name.trim().toLowerCase() === rawUnit.toLowerCase());
        let unitCreated = false;
        if (!unit) {
          unit = {
            name: rawUnit,
            assetCode: '',
            capacity: '',
            status: 'Normal',
            progressStage: '',
            progressNote: '',
            lastUpdate: todayIso,
            lastServiceDate: '',
            serviceCycleMonths: 6,
            proposalNo: '',
            proposalTitle: '',
            proposalCost: 0,
            serviceReport: '',
            recommendation: '',
            scope: '',
            approvals: APPROVAL_CHAIN.map(() => false),
            attachments: []
          };
          contract.units.push(unit);
          unitCreated = true;
        }

        // Partial non-destructive update (kolom kosong tidak menghapus data lama)
        const rawStatus = String(pick(row, 'status unit', 'status')).trim();
        if (rawStatus) unit.status = rawStatus.toLowerCase() === 'trouble' ? 'Trouble' : 'Normal';

        const rawProgress = String(pick(row, 'progress')).trim();
        if (rawProgress) unit.progressStage = rawProgress;

        const rawNote = String(pick(row, 'catatan', 'keterangan po')).trim();
        if (rawNote) unit.progressNote = rawNote;

        const rawPropNo = String(pick(row, 'no. proposal', 'nomor proposal')).trim();
        if (rawPropNo) unit.proposalNo = rawPropNo;

        const rawPropTitle = String(pick(row, 'judul proposal', 'judul')).trim();
        if (rawPropTitle) unit.proposalTitle = rawPropTitle;

        const rawCostStr = String(pick(row, 'biaya proposal', 'biaya')).replace(/[^0-9.-]/g, '');
        if (rawCostStr !== '' && !isNaN(Number(rawCostStr))) {
          unit.proposalCost = Number(rawCostStr);
        }

        const rawApproval = String(pick(row, 'approval terakhir', 'approval')).trim();
        if (rawApproval) {
          const st = matchApprovalStage(rawApproval);
          if (st.error) {
            errorItems.push(`<strong>Baris ${rowNum}</strong> (${escapeHtml(rawUnit)}): ${escapeHtml(st.error)} (data unit lain tetap diupdate).`);
          } else {
            unit.approvals = buildApprovalsFromLastName(rawApproval);
          }
        }

        unit.lastUpdate = todayIso;
        successItems.push(
          `<strong>Baris ${rowNum} → ${escapeHtml(contract.category)} / ${escapeHtml(unit.name)}</strong>: ${unitCreated ? 'Unit baru ditambahkan' : 'Diperbarui'}.`
        );
      });

      if (successItems.length > 0) {
        logActivity('Import Form Excel', `${successItems.length} baris diproses dari ${file.name}`);
        saveState();
        renderAll(document.getElementById('globalSearch').value);
      }

      closeImportBulkModal();
      showImportReportModal(
        errorItems.length === 0 ? 'Import Form Simple Berhasil!' : 'Import Selesai dengan Catatan',
        successItems,
        errorItems
      );
    } catch (err) {
      showImportReportModal('Gagal Membaca File Excel', [], [`Error: ${err.message}`]);
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsArrayBuffer(file);
}


/* ==================== MINUTES OF MEETING (MoM) MODULE ==================== */
const MOM_CATEGORIES = [
  { id: 'utility', name: 'MoM Utility' },
  { id: 'bumbu', name: 'MoM Bumbu' },
  { id: 'minyak', name: 'MoM Minyak' },
  { id: 'teknik', name: 'MoM Teknik' },
  { id: 'weekly_bp', name: 'MoM weekly BP' },
  { id: 'monthly_bp', name: 'MoM monthly BP' },
  { id: '4_pabrik', name: 'MoM 4 Pabrik' },
  { id: 'purchasing', name: 'MoM Purchasing' },
  { id: 'sparepart', name: 'MoM Sparepart' }
];

window.activeMomCategoryId = window.activeMomCategoryId || 'utility';
let activeMomCategoryId = 'utility';

function ensureMomState() {
  if (!appState) return;
  if (!appState.mom || typeof appState.mom !== 'object' || Array.isArray(appState.mom)) {
    appState.mom = {};
  }
  MOM_CATEGORIES.forEach(cat => {
    if (!Array.isArray(appState.mom[cat.id])) {
      appState.mom[cat.id] = [];
    }
  });
}

function getMomCategoryObj(catId) {
  return MOM_CATEGORIES.find(c => c.id === catId) || MOM_CATEGORIES[0];
}

window.selectMomCategory = function(catId) {
  activeMomCategoryId = catId;
  window.activeMomCategoryId = catId;
  renderMomView(document.getElementById('globalSearch').value.trim().toLowerCase());
  lucide.createIcons();
};

window.renderMomView = function renderMomView(q = '') {
  const tabsEl = document.getElementById('momTabs');
  const summaryEl = document.getElementById('momSummaryBar');
  const tbodyEl = document.getElementById('momTableBody');
  if (!tabsEl || !summaryEl || !tbodyEl) return;

  ensureMomState();

  // Render 9 category tabs
  tabsEl.innerHTML = MOM_CATEGORIES.map(cat => {
    const items = appState.mom[cat.id] || [];
    const openCount = items.filter(it => (it.status || 'Open') !== 'Closed').length;
    const isActive = cat.id === activeMomCategoryId;
    return `
      <button type="button" class="mom-tab ${isActive ? 'active' : ''}" role="tab" aria-selected="${isActive ? 'true' : 'false'}" onclick="selectMomCategory('${cat.id}')">
        <span>${escapeHtml(cat.name)}</span>
        <span class="mom-tab-badge ${openCount === 0 ? 'zero' : ''}" title="${openCount} poin Open">${openCount}</span>
      </button>
    `;
  }).join('');

  const activeCat = getMomCategoryObj(activeMomCategoryId);
  const allItems = appState.mom[activeCat.id] || [];
  const totalCount = allItems.length;
  const openTotal = allItems.filter(it => (it.status || 'Open') !== 'Closed').length;
  const closedTotal = totalCount - openTotal;

  summaryEl.innerHTML = `
    <div class="mom-summary-stats">
      <span class="pill pill-blue">Total: ${totalCount}</span>
      <span class="pill pill-amber">Open: ${openTotal}</span>
      <span class="pill pill-emerald">Closed: ${closedTotal}</span>
    </div>
  `;

  const statusFilterEl = document.getElementById('filterMomStatus');
  const statusFilter = statusFilterEl ? statusFilterEl.value : 'ALL';

  const filtered = allItems.filter(it => {
    const st = (it.status || 'Open') === 'Closed' ? 'Closed' : 'Open';
    const matchStatus = statusFilter === 'ALL' || st === statusFilter;
    const matchQuery = !q || `${it.topic || ''} ${it.pic || ''} ${it.note || ''} ${activeCat.name}`.toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  if (filtered.length === 0) {
    const emptyMsg = totalCount === 0
      ? `Belum ada poin pada <strong>${escapeHtml(activeCat.name)}</strong>.`
      : 'Tidak ada poin yang sesuai dengan filter / pencarian saat ini.';
    tbodyEl.innerHTML = `
      <tr>
        <td colspan="5" class="mom-empty-state">
          <strong>${emptyMsg}</strong>
          <span style="font-size:0.76rem;">Klik tombol <strong>+ Tambah Poin</strong> di kanan atas untuk mulai mencatat hasil rapat.</span>
        </td>
      </tr>
    `;
    return;
  }

  tbodyEl.innerHTML = filtered.map((it, idx) => {
    const isClosed = (it.status || 'Open') === 'Closed';
    const statusPill = isClosed
      ? '<span class="pill pill-emerald">Closed</span>'
      : '<span class="pill pill-amber">Open</span>';
    const metaParts = [];
    if (it.note) metaParts.push(escapeHtml(it.note));
    if (it.updatedAt) metaParts.push(`Update: ${formatIndoDate(it.updatedAt)}`);
    if (isClosed && it.closedAt) metaParts.push(`Selesai: ${formatIndoDate(it.closedAt)}`);

    return `
      <tr class="${isClosed ? 'mom-row-closed' : ''}">
        <td style="text-align:center;font-weight:700;">${idx + 1}</td>
        <td>
          <div class="mom-topic-text">${escapeHtml(it.topic || '-')}</div>
          ${metaParts.length ? `<div class="mom-topic-meta">${metaParts.join(' • ')}</div>` : ''}
        </td>
        <td>${renderMomPicBadges(it.pics || it.pic)}</td>
        <td>${statusPill}</td>
        <td>
          <div class="mom-actions-cell">
            <button type="button" class="btn-mom-close ${isClosed ? 'reopen' : ''}" onclick="toggleMomStatus('${activeCat.id}', '${escapeHtml(it.id)}')" title="${isClosed ? 'Buka kembali poin ini' : 'Tandai selesai / solved'}">
              <i data-lucide="${isClosed ? 'rotate-ccw' : 'check-circle-2'}" style="width:13px;height:13px;"></i>
              <span>${isClosed ? 'Re-open' : 'Close'}</span>
            </button>
            <button type="button" class="btn-icon-sm" title="Edit / Update Poin" onclick="openMomPointModal('${activeCat.id}', '${escapeHtml(it.id)}')">
              <i data-lucide="pencil"></i>
            </button>
            <button type="button" class="btn-icon-sm" title="Hapus Poin" onclick="deleteMomPoint('${activeCat.id}', '${escapeHtml(it.id)}')">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

const MOM_PIC_COLOR_PALETTE = [
  { bg: 'rgba(59, 130, 246, 0.15)', border: 'rgba(59, 130, 246, 0.4)', fg: '#2563eb', dot: '#3b82f6' },
  { bg: 'rgba(139, 92, 246, 0.15)', border: 'rgba(139, 92, 246, 0.4)', fg: '#7c3aed', dot: '#8b5cf6' },
  { bg: 'rgba(236, 72, 153, 0.15)', border: 'rgba(236, 72, 153, 0.4)', fg: '#db2777', dot: '#ec4899' },
  { bg: 'rgba(245, 158, 11, 0.16)', border: 'rgba(245, 158, 11, 0.42)', fg: '#d97706', dot: '#f59e0b' },
  { bg: 'rgba(6, 182, 212, 0.15)', border: 'rgba(6, 182, 212, 0.4)', fg: '#0891b2', dot: '#06b6d4' },
  { bg: 'rgba(239, 68, 68, 0.14)', border: 'rgba(239, 68, 68, 0.38)', fg: '#dc2626', dot: '#ef4444' },
  { bg: 'rgba(99, 102, 241, 0.15)', border: 'rgba(99, 102, 241, 0.4)', fg: '#4f46e5', dot: '#6366f1' },
  { bg: 'rgba(20, 184, 166, 0.15)', border: 'rgba(20, 184, 166, 0.4)', fg: '#0d9488', dot: '#14b8a6' },
  { bg: 'rgba(249, 115, 22, 0.15)', border: 'rgba(249, 115, 22, 0.4)', fg: '#ea580c', dot: '#f97316' },
  { bg: 'rgba(168, 85, 247, 0.15)', border: 'rgba(168, 85, 247, 0.4)', fg: '#9333ea', dot: '#a855f7' }
];

function getMomPicColor(name) {
  const s = String(name || '').trim().toLowerCase();
  let hash = 0;
  for (let i = 0; i < s.length; i++) {
    hash = ((hash << 5) - hash) + s.charCodeAt(i);
    hash |= 0;
  }
  const idx = Math.abs(hash) % MOM_PIC_COLOR_PALETTE.length;
  return MOM_PIC_COLOR_PALETTE[idx];
}

function parseMomPics(val) {
  if (Array.isArray(val)) {
    return Array.from(new Set(val.map(x => String(x || '').trim()).filter(Boolean)));
  }
  return Array.from(new Set(String(val || '').split(',').map(x => x.trim()).filter(Boolean)));
}

function renderMomPicBadges(picVal) {
  const pics = parseMomPics(picVal);
  if (!pics.length) return '<span style="color:var(--text-muted);">-</span>';
  return `<div class="mom-pic-chips">${pics.map(p => {
    const c = getMomPicColor(p);
    return `<span class="mom-pic-chip" style="--pic-bg:${c.bg};--pic-border:${c.border};--pic-fg:${c.fg};">${escapeHtml(p)}</span>`;
  }).join('')}</div>`;
}

const DEFAULT_MOM_PICS = [
  'Fauzan',
  'Pak Mugiran',
  'Brian',
  'Pak Mahrus',
  'Pak Ivan',
  'Pak Didik',
  'Pak Yahya',
  'Pak Salman',
  'Pak Agus Dado',
  'A Marwan',
  'Pak Afif',
  'Pak Agus Risdiyanto',
  'Pak Lilik',
  'Pak Andry',
  'Bakrie'
];

function getMomPicOptions() {
  ensureMomState();
  if (!Array.isArray(appState.momPicOptions)) {
    const collected = new Set(DEFAULT_MOM_PICS);
    Object.values(appState.mom || {}).forEach(arr => {
      if (Array.isArray(arr)) {
        arr.forEach(it => {
          parseMomPics(it?.pics || it?.pic).forEach(p => collected.add(p));
        });
      }
    });
    appState.momPicOptions = Array.from(collected);
  }
  return appState.momPicOptions;
}

function addMomPicOption(name) {
  const clean = String(name || '').trim();
  if (!clean) return '';
  const list = getMomPicOptions();
  const exists = list.find(x => x.toLowerCase() === clean.toLowerCase());
  if (exists) return exists;
  list.push(clean);
  saveState();
  return clean;
}

function renameMomPicOption(oldName, newName) {
  const oldClean = String(oldName || '').trim();
  const newClean = String(newName || '').trim();
  if (!oldClean || !newClean) return { ok: false, reason: 'Nama PIC tidak boleh kosong.' };
  const list = getMomPicOptions();
  const idx = list.findIndex(x => x.toLowerCase() === oldClean.toLowerCase());
  if (idx === -1) return { ok: false, reason: 'PIC tidak ditemukan.' };
  const duplicate = list.find((x, i) => i !== idx && x.toLowerCase() === newClean.toLowerCase());
  if (duplicate) return { ok: false, reason: `PIC "${duplicate}" sudah ada.` };
  list[idx] = newClean;

  // Sinkronkan juga semua poin MoM yang memakai nama PIC lama
  Object.values(appState.mom || {}).forEach(arr => {
    if (Array.isArray(arr)) {
      arr.forEach(it => {
        const parsed = parseMomPics(it?.pics || it?.pic);
        if (parsed.some(p => p.toLowerCase() === oldClean.toLowerCase())) {
          const updated = parsed.map(p => p.toLowerCase() === oldClean.toLowerCase() ? newClean : p);
          it.pics = updated;
          it.pic = updated.join(', ');
        }
      });
    }
  });
  saveState();
  return { ok: true, value: newClean };
}

function deleteMomPicOption(name) {
  const clean = String(name || '').trim();
  if (!clean) return false;
  const list = getMomPicOptions();
  const next = list.filter(x => x.toLowerCase() !== clean.toLowerCase());
  if (next.length === list.length) return false;
  appState.momPicOptions = next;
  saveState();
  return true;
}

window.openMomPointModal = function(categoryId, itemId = null) {
  ensureMomState();
  const cat = getMomCategoryObj(categoryId || activeMomCategoryId);
  const list = appState.mom[cat.id] || [];
  const existing = itemId ? list.find(x => x.id === itemId) : null;
  const todayIso = new Date().toISOString().slice(0, 10);

  const currentPics = existing ? parseMomPics(existing.pics || existing.pic) : [];
  if (currentPics.length) {
    const opts = getMomPicOptions();
    currentPics.forEach(cp => {
      if (!opts.some(p => p.toLowerCase() === cp.toLowerCase())) {
        opts.unshift(cp);
      }
    });
  }

  document.getElementById('modalTitle').textContent = existing
    ? `Edit Poin — ${cat.name}`
    : `Tambah Poin — ${cat.name}`;

  const form = document.getElementById('modalForm');
  form.innerHTML = `
    <div class="mom-quick-form">
      <label class="mom-form-main-label">Topik / Pembahasan
        <textarea name="topic" required autofocus>${existing ? escapeHtml(existing.topic || '') : ''}</textarea>
      </label>
      <div class="mom-pic-field">
        <div class="mom-pic-label-row">
          <label for="momPicTrigger">PIC / Penanggung Jawab</label>
          <span class="mom-pic-hint">Bisa pilih lebih dari 1 PIC</span>
        </div>
        <input type="hidden" name="pic" id="momPicValue" value="${escapeHtml(currentPics.join(', '))}" required />
        <div class="pic-combo" id="momPicCombo">
          <button type="button" class="pic-combo-trigger" id="momPicTrigger" aria-haspopup="listbox" aria-expanded="false">
            <span class="pic-combo-value ${currentPics.length ? '' : 'placeholder'}" id="momPicDisplay">-- Pilih PIC --</span>
            <i data-lucide="chevron-down" class="pic-combo-chevron"></i>
          </button>
          <div class="pic-combo-panel" id="momPicPanel" role="listbox">
            <div class="pic-combo-search-wrap">
              <i data-lucide="search"></i>
              <input type="text" class="pic-combo-search" id="momPicSearch" placeholder="Cari nama PIC..." autocomplete="off" />
            </div>
            <div class="pic-combo-list" id="momPicList"></div>
            <div class="pic-combo-footer" id="momPicFooter"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-actions">
      <button type="button" class="btn-secondary" onclick="closeModal()">Batal</button>
      <button type="submit" class="btn-primary">${existing ? 'Simpan Perubahan' : 'Simpan Poin'}</button>
    </div>
  `;
  if (window.lucide) lucide.createIcons();

  // State internal dropdown PIC
  const comboEl = form.querySelector('#momPicCombo');
  const triggerEl = form.querySelector('#momPicTrigger');
  const displayEl = form.querySelector('#momPicDisplay');
  const hiddenInput = form.querySelector('#momPicValue');
  const searchInput = form.querySelector('#momPicSearch');
  const listEl = form.querySelector('#momPicList');
  const footerEl = form.querySelector('#momPicFooter');

  const modalCardEl = comboEl.closest('.modal-card');
  let selectedPics = [...currentPics];
  let searchQuery = '';
  let editingPicName = null;
  let isAddingNew = false;

  const renderSelectedDisplay = () => {
    hiddenInput.value = selectedPics.join(', ');
    if (selectedPics.length) {
      displayEl.classList.remove('placeholder');
      displayEl.innerHTML = selectedPics.map(p => {
        const c = getMomPicColor(p);
        return `<span class="mom-pic-chip" style="--pic-bg:${c.bg};--pic-border:${c.border};--pic-fg:${c.fg};">${escapeHtml(p)}<button type="button" class="mom-pic-chip-remove" data-remove-pic="${escapeHtml(p)}" title="Hapus PIC">×</button></span>`;
      }).join('');
    } else {
      displayEl.classList.add('placeholder');
      displayEl.textContent = '-- Pilih PIC --';
    }
  };

  const toggleSelectedPic = (name) => {
    const clean = String(name || '').trim();
    if (!clean) return;
    const idx = selectedPics.findIndex(p => p.toLowerCase() === clean.toLowerCase());
    if (idx >= 0) selectedPics.splice(idx, 1);
    else selectedPics.push(clean);
    renderSelectedDisplay();
  };

  const closeCombo = () => {
    comboEl.classList.remove('open');
    modalCardEl?.classList.remove('has-open-dropdown');
    triggerEl.setAttribute('aria-expanded', 'false');
    editingPicName = null;
    isAddingNew = false;
  };

  const openCombo = () => {
    comboEl.classList.add('open');
    modalCardEl?.classList.add('has-open-dropdown');
    triggerEl.setAttribute('aria-expanded', 'true');
    renderComboList();
    renderComboFooter();
    requestAnimationFrame(() => searchInput?.focus());
  };

  renderSelectedDisplay();

  const renderComboList = () => {
    const allPics = getMomPicOptions();
    const q = searchQuery.trim().toLowerCase();
    const filtered = q ? allPics.filter(p => p.toLowerCase().includes(q)) : allPics;

    if (!filtered.length) {
      listEl.innerHTML = `<div class="pic-combo-empty">Tidak ditemukan PIC "<strong>${escapeHtml(searchQuery)}</strong>"</div>`;
      return;
    }

    listEl.innerHTML = filtered.map(pic => {
      const isSelected = selectedPics.some(p => p.toLowerCase() === pic.toLowerCase());
      const picColor = getMomPicColor(pic);
      const isEditing = editingPicName !== null && editingPicName.toLowerCase() === pic.toLowerCase();
      if (isEditing) {
        return `
          <div class="pic-combo-item editing" data-pic="${escapeHtml(pic)}">
            <input type="text" class="pic-combo-edit-input" value="${escapeHtml(pic)}" />
            <div class="pic-combo-item-actions">
              <button type="button" class="pic-item-btn save" title="Simpan" data-action="save-edit"><i data-lucide="check"></i></button>
              <button type="button" class="pic-item-btn" title="Batal" data-action="cancel-edit"><i data-lucide="x"></i></button>
            </div>
          </div>
        `;
      }
      return `
        <div class="pic-combo-item ${isSelected ? 'selected' : ''}" data-pic="${escapeHtml(pic)}" role="option" aria-selected="${isSelected}">
          <span class="pic-combo-check">${isSelected ? '<i data-lucide="check"></i>' : ''}</span>
          <span class="pic-combo-dot" style="background:${picColor.dot};"></span>
          <span class="pic-combo-item-name">${escapeHtml(pic)}</span>
          <div class="pic-combo-item-actions">
            <button type="button" class="pic-item-btn edit" title="Edit PIC" data-action="edit"><i data-lucide="pencil"></i></button>
            <button type="button" class="pic-item-btn del" title="Hapus PIC" data-action="delete"><i data-lucide="trash-2"></i></button>
          </div>
        </div>
      `;
    }).join('');

    if (window.lucide) lucide.createIcons();

    if (editingPicName !== null) {
      const editInput = listEl.querySelector('.pic-combo-edit-input');
      if (editInput) {
        editInput.focus();
        editInput.select();
        editInput.addEventListener('keydown', e => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commitEdit(editingPicName, editInput.value);
          } else if (e.key === 'Escape') {
            e.preventDefault();
            editingPicName = null;
            renderComboList();
          }
        });
      }
    }
  };

  const commitEdit = (oldName, newName) => {
    const res = renameMomPicOption(oldName, newName);
    if (!res.ok) {
      showToast(res.reason, true);
      return;
    }
    const sIdx = selectedPics.findIndex(p => p.toLowerCase() === oldName.toLowerCase());
    if (sIdx >= 0) {
      selectedPics[sIdx] = res.value;
      renderSelectedDisplay();
    }
    editingPicName = null;
    renderComboList();
    renderAll(document.getElementById('globalSearch').value);
    showToast(`PIC diperbarui menjadi "${res.value}".`);
  };

  const renderComboFooter = () => {
    if (!isAddingNew) {
      footerEl.innerHTML = `
        <button type="button" class="pic-combo-add-trigger" id="btnStartAddPicInDropdown">
          <i data-lucide="plus"></i>
          <span>Tambah PIC baru</span>
        </button>
      `;
      if (window.lucide) lucide.createIcons();
      footerEl.querySelector('#btnStartAddPicInDropdown')?.addEventListener('click', () => {
        isAddingNew = true;
        renderComboFooter();
        requestAnimationFrame(() => {
          const inp = footerEl.querySelector('#momNewPicInput');
          if (inp) {
            inp.value = searchQuery.trim();
            inp.focus();
          }
        });
      });
      return;
    }

    footerEl.innerHTML = `
      <div class="pic-combo-add-form">
        <input type="text" id="momNewPicInput" placeholder="Nama PIC baru..." />
        <button type="button" class="btn-primary btn-sm" id="btnSaveNewMomPic">Simpan</button>
        <button type="button" class="btn-secondary btn-sm" id="btnCancelNewMomPic">Batal</button>
      </div>
    `;
    const newInput = footerEl.querySelector('#momNewPicInput');
    const commitAdd = () => {
      const added = addMomPicOption(newInput.value);
      if (!added) {
        showToast('Nama PIC baru tidak boleh kosong.', true);
        newInput.focus();
        return;
      }
      if (!selectedPics.some(p => p.toLowerCase() === added.toLowerCase())) {
        selectedPics.push(added);
      }
      renderSelectedDisplay();
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      isAddingNew = false;
      renderComboFooter();
      renderComboList();
      showToast(`PIC "${added}" ditambahkan & dipilih.`);
    };
    footerEl.querySelector('#btnSaveNewMomPic')?.addEventListener('click', commitAdd);
    footerEl.querySelector('#btnCancelNewMomPic')?.addEventListener('click', () => {
      isAddingNew = false;
      renderComboFooter();
    });
    newInput?.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        commitAdd();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        isAddingNew = false;
        renderComboFooter();
      }
    });
  };

  triggerEl.addEventListener('click', (e) => {
    const rmBtn = e.target.closest('[data-remove-pic]');
    if (rmBtn) {
      e.stopPropagation();
      const targetName = rmBtn.dataset.removePic;
      selectedPics = selectedPics.filter(p => p.toLowerCase() !== targetName.toLowerCase());
      renderSelectedDisplay();
      renderComboList();
      return;
    }
    if (comboEl.classList.contains('open')) closeCombo();
    else openCombo();
  });

  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    renderComboList();
  });

  listEl.addEventListener('click', e => {
    const itemEl = e.target.closest('.pic-combo-item');
    if (!itemEl) return;
    const picName = itemEl.dataset.pic;
    const actionBtn = e.target.closest('[data-action]');

    if (actionBtn) {
      e.stopPropagation();
      const action = actionBtn.dataset.action;
      if (action === 'edit') {
        editingPicName = picName;
        renderComboList();
      } else if (action === 'cancel-edit') {
        editingPicName = null;
        renderComboList();
      } else if (action === 'save-edit') {
        const editInput = itemEl.querySelector('.pic-combo-edit-input');
        commitEdit(picName, editInput ? editInput.value : '');
      } else if (action === 'delete') {
        if (!confirm(`Hapus PIC "${picName}" dari daftar dropdown?`)) return;
        const ok = deleteMomPicOption(picName);
        if (ok) {
          selectedPics = selectedPics.filter(p => p.toLowerCase() !== picName.toLowerCase());
          renderSelectedDisplay();
          renderComboList();
          showToast(`PIC "${picName}" dihapus dari daftar.`);
        }
      }
      return;
    }

    if (itemEl.classList.contains('editing')) return;
    toggleSelectedPic(picName);
    renderComboList();
  });

  // Tutup dropdown saat klik di luar area combo
  const handleOutsideClick = (ev) => {
    if (!document.body.contains(comboEl)) {
      document.removeEventListener('mousedown', handleOutsideClick);
      return;
    }
    if (!comboEl.contains(ev.target)) {
      closeCombo();
    }
  };
  document.addEventListener('mousedown', handleOutsideClick);

  renderComboList();
  renderComboFooter();

  form.onsubmit = ev => {
    ev.preventDefault();
    const fd = new FormData(form);
    const targetCat = cat; // Category is fixed by the active MoM tab.
    const topic = String(fd.get('topic') || '').trim();
    const pic = String(fd.get('pic') || '').trim();

    if (!topic || !pic) {
      showToast('Topik dan PIC wajib diisi.', true);
      if (!pic) openCombo();
      return;
    }

    addMomPicOption(pic);

    if (existing) {
      const status = (existing.status || 'Open') === 'Closed' ? 'Closed' : 'Open';
      existing.topic = topic;
      existing.pic = pic;
      existing.updatedAt = todayIso;
      logActivity(`MoM diperbarui (${targetCat.name})`, `${topic.slice(0, 48)} — ${pic} [${status}]`);
    } else {
      const status = 'Open';
      const newItem = {
        id: `mom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        topic,
        pic,
        note: '',
        status,
        createdAt: todayIso,
        updatedAt: todayIso,
        closedAt: ''
      };
      if (!Array.isArray(appState.mom[targetCat.id])) appState.mom[targetCat.id] = [];
      appState.mom[targetCat.id].push(newItem);
      activeMomCategoryId = targetCat.id;
      logActivity(`Poin MoM baru (${targetCat.name})`, `${topic.slice(0, 48)} — ${pic}`);
    }

    saveState();
    closeModal();
    renderAll(document.getElementById('globalSearch').value);
    showToast(existing ? 'Poin MoM berhasil diperbarui.' : 'Poin MoM baru berhasil ditambahkan.');
  };

  document.getElementById('modalBackdrop').classList.add('open');
  requestAnimationFrame(() => form.querySelector('[name="topic"]')?.focus());
};

window.toggleMomStatus = function(categoryId, itemId) {
  ensureMomState();
  const cat = getMomCategoryObj(categoryId);
  const item = (appState.mom[cat.id] || []).find(x => x.id === itemId);
  if (!item) return;
  const todayIso = new Date().toISOString().slice(0, 10);
  const isNowClosed = (item.status || 'Open') !== 'Closed';
  item.status = isNowClosed ? 'Closed' : 'Open';
  item.updatedAt = todayIso;
  item.closedAt = isNowClosed ? todayIso : '';
  logActivity(
    isNowClosed ? `MoM Closed (${cat.name})` : `MoM Re-open (${cat.name})`,
    `${(item.topic || '').slice(0, 48)} — ${item.pic || '-'}`
  );
  saveState();
  renderAll(document.getElementById('globalSearch').value);
  showToast(isNowClosed ? 'Poin MoM ditandai Closed (Solved).' : 'Poin MoM dibuka kembali (Open).');
};

window.deleteMomPoint = function(categoryId, itemId) {
  if (!confirm('Hapus poin MoM ini?')) return;
  ensureMomState();
  const cat = getMomCategoryObj(categoryId);
  appState.mom[cat.id] = (appState.mom[cat.id] || []).filter(x => x.id !== itemId);
  saveState();
  renderAll(document.getElementById('globalSearch').value);
  showToast('Poin MoM dihapus.');
};

function filterMomItemsByExportStatus(items, statusFilter) {
  if (statusFilter === 'open') {
    return items.filter(it => (it.status || 'Open') !== 'Closed');
  }
  if (statusFilter === 'closed') {
    return items.filter(it => (it.status || 'Open') === 'Closed');
  }
  return items;
}

window.renderMomExportList = function() {
  ensureMomState();
  const listEl = document.getElementById('momExportList');
  if (!listEl) return;
  const statusFilter = document.getElementById('momExportStatusFilter')?.value || 'all';
  const prevChecked = new Set(Array.from(document.querySelectorAll('.mom-export-cb:checked')).map(cb => cb.value));
  const hasExisting = document.querySelectorAll('.mom-export-cb').length > 0;

  listEl.innerHTML = MOM_CATEGORIES.map(cat => {
    const allItems = appState.mom[cat.id] || [];
    const filtered = filterMomItemsByExportStatus(allItems, statusFilter);
    const openCount = allItems.filter(it => (it.status || 'Open') !== 'Closed').length;
    const closedCount = allItems.length - openCount;
    const isChecked = hasExisting ? prevChecked.has(cat.id) : false;
    const countLabel = statusFilter === 'all'
      ? `${allItems.length} poin • ${openCount} Open • ${closedCount} Closed`
      : statusFilter === 'open'
        ? `${filtered.length} poin Open (dari ${allItems.length} total)`
        : `${filtered.length} poin Closed (dari ${allItems.length} total)`;
    return `
      <label class="export-check-item">
        <input type="checkbox" class="mom-export-cb" value="${escapeHtml(cat.id)}" ${isChecked ? 'checked' : ''} onchange="updateMomExportSelectedCount()" />
        <div class="export-check-meta">
          <strong>${escapeHtml(cat.name)}</strong>
          <span>${countLabel}</span>
        </div>
      </label>
    `;
  }).join('');
  updateMomExportSelectedCount();
};

window.openMomExportModal = function() {
  ensureMomState();
  const statusEl = document.getElementById('momExportStatusFilter');
  if (statusEl) statusEl.value = 'all';
  const listEl = document.getElementById('momExportList');
  if (listEl) listEl.innerHTML = '';
  renderMomExportList();
  document.getElementById('momExportModalBackdrop').classList.add('open');
  if (typeof lucide !== 'undefined' && lucide.createIcons) lucide.createIcons();
};

window.closeMomExportModal = function() {
  const el = document.getElementById('momExportModalBackdrop');
  if (el) el.classList.remove('open');
};

window.updateMomExportSelectedCount = function() {
  const cbs = document.querySelectorAll('.mom-export-cb');
  const checked = Array.from(cbs).filter(cb => cb.checked).length;
  const el = document.getElementById('momExportSelectedCount');
  if (el) el.textContent = `${checked} dari ${cbs.length} dipilih`;
};

window.exportMomToExcel = function() {
  if (typeof XLSX === 'undefined') {
    showToast('Library Excel (SheetJS) belum termuat. Cek koneksi internet lalu refresh.', true);
    return;
  }
  ensureMomState();

  const selectedIds = Array.from(document.querySelectorAll('.mom-export-cb:checked')).map(cb => cb.value);
  if (selectedIds.length === 0) {
    showToast('Pilih minimal 1 kategori MoM untuk di-export.', true);
    return;
  }

  const statusFilter = document.getElementById('momExportStatusFilter')?.value || 'all';
  const statusFilterLabel = statusFilter === 'open' ? 'Open saja' : statusFilter === 'closed' ? 'Closed saja' : 'Semua (Open & Closed)';
  const statusSuffix = statusFilter === 'open' ? '_Open' : statusFilter === 'closed' ? '_Closed' : '';

  const selectedCats = MOM_CATEGORIES.filter(c => selectedIds.includes(c.id));
  const wb = XLSX.utils.book_new();
  const todayStr = new Date().toISOString().slice(0, 10);

  const normalizeExcelText = (val) => String(val ?? '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n');

  const estimateRowHeight = (topicText, picText = '', topicWidth = 58, picWidth = 26) => {
    const countLines = (txt, width) => {
      const lines = normalizeExcelText(txt).split('\n');
      let visual = 0;
      lines.forEach(line => {
        visual += Math.max(1, Math.ceil(line.length / Math.max(10, width - 5)));
      });
      return visual;
    };
    const maxLines = Math.max(countLines(topicText, topicWidth), countLines(picText, picWidth));
    return Math.max(24, maxLines * 15.5 + 10);
  };

  let grandTotal = 0;

  const fontName = 'Calibri';
  const borderColor = 'CBD5E1';
  const outerColor = '94A3B8';
  const makeBorder = (isFirstCol, isLastCol, isTopEdge, isBottomEdge, customColor) => ({
    top:    { style: isTopEdge ? 'medium' : 'thin', color: { rgb: customColor || borderColor } },
    bottom: { style: isBottomEdge ? 'medium' : 'thin', color: { rgb: customColor || borderColor } },
    left:   { style: isFirstCol ? 'medium' : 'thin', color: { rgb: isFirstCol ? outerColor : borderColor } },
    right:  { style: isLastCol ? 'medium' : 'thin', color: { rgb: isLastCol ? outerColor : borderColor } }
  });

  // One neat sheet per selected MoM category (without Ringkasan sheet)
  selectedCats.forEach(cat => {
    const items = filterMomItemsByExportStatus(appState.mom[cat.id] || [], statusFilter);
    grandTotal += items.length;
    const openCnt = items.filter(it => (it.status || 'Open') !== 'Closed').length;
    const closedCnt = items.length - openCnt;

    const sheetRows = [
      [`MINUTES OF MEETING — ${cat.name.toUpperCase()}`],
      [`PT Indofood CBP Sukses Makmur Tbk (FID Purwakarta)   |   Export: ${formatIndoDate(todayStr)}   |   Filter: ${statusFilterLabel}   |   Total: ${items.length} poin (${openCnt} Open, ${closedCnt} Closed)`],
      [],
      ['No', 'Topik', 'PIC', 'Status']
    ];

    const rowHeights = [
      { hpt: 32 },
      { hpt: 20 },
      { hpt: 10 },
      { hpt: 26 }
    ];

    if (items.length === 0) {
      const emptyMsg = statusFilter === 'all'
        ? 'Belum ada poin MoM pada kategori ini.'
        : `Tidak ada poin MoM dengan status ${statusFilterLabel}.`;
      sheetRows.push([emptyMsg, '', '', '']);
      rowHeights.push({ hpt: 28 });
    } else {
      items.forEach((it, i) => {
        const isClosed = (it.status || 'Open') === 'Closed';
        const topicText = normalizeExcelText(it.topic || '');
        const picText = normalizeExcelText(it.pic || '');
        sheetRows.push([
          i + 1,
          topicText,
          picText,
          isClosed ? 'Closed' : 'Open'
        ]);
        rowHeights.push({ hpt: estimateRowHeight(topicText, picText, 58, 26) });
      });
    }

    const ws = XLSX.utils.aoa_to_sheet(sheetRows);
    ws['!cols'] = [
      { wch: 7 },
      { wch: 58 },
      { wch: 26 },
      { wch: 14 }
    ];
    ws['!rows'] = rowHeights;

    const merges = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 3 } },
      { s: { r: 1, c: 0 }, e: { r: 1, c: 3 } }
    ];
    if (items.length === 0) {
      merges.push({ s: { r: 4, c: 0 }, e: { r: 4, c: 3 } });
    }
    ws['!merges'] = merges;
    ws['!autofilter'] = { ref: `A4:D${Math.max(4, sheetRows.length)}` };

    const lastRowIdx = sheetRows.length - 1;
    const range = XLSX.utils.decode_range(ws['!ref']);

    for (let R = range.s.r; R <= range.e.r; ++R) {
      for (let C = range.s.c; C <= range.e.c; ++C) {
        const addr = XLSX.utils.encode_cell({ r: R, c: C });
        if (!ws[addr]) ws[addr] = { t: 's', v: '' };

        if (R === 0) {
          ws[addr].s = {
            font: { name: fontName, bold: true, sz: 14, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: '0F172A' } },
            alignment: { vertical: 'center', horizontal: 'center', wrapText: true },
            border: {
              top: { style: 'medium', color: { rgb: '0F172A' } },
              bottom: { style: 'medium', color: { rgb: '0EA5E9' } },
              left: { style: 'medium', color: { rgb: '0F172A' } },
              right: { style: 'medium', color: { rgb: '0F172A' } }
            }
          };
        } else if (R === 1) {
          ws[addr].s = {
            font: { name: fontName, italic: true, sz: 9.5, color: { rgb: '334155' } },
            fill: { fgColor: { rgb: 'F1F5F9' } },
            alignment: { vertical: 'center', horizontal: 'center', wrapText: true },
            border: {
              bottom: { style: 'thin', color: { rgb: 'CBD5E1' } },
              left: { style: 'medium', color: { rgb: '0F172A' } },
              right: { style: 'medium', color: { rgb: '0F172A' } }
            }
          };
        } else if (R === 3) {
          // Table Headers: ALL centered (No, Topik, PIC, Status)
          ws[addr].s = {
            font: { name: fontName, bold: true, sz: 11, color: { rgb: 'FFFFFF' } },
            fill: { fgColor: { rgb: '1E3A5F' } },
            alignment: { vertical: 'center', horizontal: 'center', wrapText: true },
            border: {
              top: { style: 'medium', color: { rgb: '1E3A5F' } },
              bottom: { style: 'medium', color: { rgb: '0EA5E9' } },
              left: { style: C === 0 ? 'medium' : 'thin', color: { rgb: C === 0 ? '1E3A5F' : '334155' } },
              right: { style: C === 3 ? 'medium' : 'thin', color: { rgb: C === 3 ? '1E3A5F' : '334155' } }
            }
          };
        } else if (R >= 4) {
          if (items.length === 0) {
            ws[addr].s = {
              font: { name: fontName, italic: true, sz: 10, color: { rgb: '64748B' } },
              fill: { fgColor: { rgb: 'F8FAFC' } },
              alignment: { vertical: 'center', horizontal: 'center', wrapText: true },
              border: makeBorder(C === 0, C === 3, false, true)
            };
          } else {
            const isOddRow = (R - 4) % 2 === 1;
            const rowBg = isOddRow ? 'F8FAFC' : 'FFFFFF';
            const statusVal = String(ws[XLSX.utils.encode_cell({ r: R, c: 3 })]?.v || 'Open');
            const isClosed = statusVal === 'Closed';
            const rowH = rowHeights[R]?.hpt || 24;
            const isMultiLine = rowH > 30;

            let cellFill = rowBg;
            let fontColor = '0F172A';
            let isBold = false;
            let hAlign = 'left';
            let vAlign = isMultiLine ? 'top' : 'center';

            if (C === 0) {
              hAlign = 'center';
              vAlign = 'center';
              fontColor = '334155';
              isBold = true;
            } else if (C === 2) {
              hAlign = 'center';
              vAlign = 'center';
              fontColor = '1E293B';
            } else if (C === 3) {
              hAlign = 'center';
              vAlign = 'center';
              isBold = true;
              cellFill = isClosed ? 'DCFCE7' : 'FEF3C7';
              fontColor = isClosed ? '166534' : '92400E';
            }

            ws[addr].s = {
              font: { name: fontName, bold: isBold, sz: 10, color: { rgb: fontColor } },
              fill: { fgColor: { rgb: cellFill } },
              alignment: {
                wrapText: true,
                vertical: vAlign,
                horizontal: hAlign
              },
              border: makeBorder(C === 0, C === 3, false, R === lastRowIdx)
            };
          }
        }
      }
    }

    // Excel sheet name limit: 31 chars, strip forbidden characters
    const safeName = cat.name.replace(/[:\/?*\[\]]/g, '').slice(0, 31);
    XLSX.utils.book_append_sheet(wb, ws, safeName);
  });

  const fileName = selectedCats.length === 1
    ? `${selectedCats[0].name.replace(/\s+/g, '_')}${statusSuffix}_${todayStr}.xlsx`
    : `Minutes_of_Meeting_ICBP${statusSuffix}_${todayStr}.xlsx`;
  XLSX.writeFile(wb, fileName);

  logActivity('Export MoM Excel', `${selectedCats.length} kategori • ${statusFilterLabel} (${grandTotal} poin) di-export`);
  saveState();
  closeMomExportModal();
  showToast(`File ${fileName} berhasil diunduh.`);
};


/* ==================== PR / MRP (SAP) MODULE ==================== */
let activePrMrpTypeFilter = 'ALL'; // 'ALL' | 'PR' | 'MRP'

function ensurePrMrpState() {
  if (!appState) return;
  if (!Array.isArray(appState.prMrp)) {
    appState.prMrp = [];
  }
}

function normalizePrMrpType(rawType, docNo = '', docTypeHint = '') {
  const s = `${rawType || ''} ${docTypeHint || ''}`.trim().toLowerCase();
  if (s.includes('mrp') || s.includes('md04') || s.includes('md07') || s.includes('planned') || s.includes('resv') || s.includes('reserv')) {
    return 'MRP';
  }
  if (s.includes('pr') || s.includes('banfn') || s.includes('requisition') || s.includes('nb') || s.includes('zpr') || s.includes('fo')) {
    return 'PR';
  }
  const d = String(docNo || '').trim().toUpperCase();
  if (d.startsWith('MRP') || d.startsWith('MD')) return 'MRP';
  return 'PR';
}

function normalizePrMrpStatus(rawStatus, poNumber = '') {
  const po = String(poNumber || '').trim();
  const s = String(rawStatus || '').trim().toLowerCase();
  if (s === 'done' || s === 'closed' || s === 'selesai' || s === 'gr' || s === 'complete' || s === 'completed' || s === 'k') {
    return 'Done';
  }
  if (s === 'po' || s === 'b' || s.includes('po created') || s.includes('order created') || (po && !s.includes('rfq') && !s.includes('belum'))) {
    return 'PO';
  }
  if (s.includes('rfq') || s === 'a' || s.includes('quotation')) {
    return 'RFQ';
  }
  if (s.includes('sudah rilis') || s.includes('released') || s.includes('approved') || s === 'rilis' || s === 'x') {
    return 'Sudah Rilis';
  }
  return 'Belum Rilis';
}

function getPrMrpStatusBadge(status) {
  switch (status) {
    case 'Done': return { text: 'Done', cls: 'pill-emerald' };
    case 'PO': return { text: 'PO', cls: 'pill-blue' };
    case 'RFQ': return { text: 'RFQ', cls: 'pill-purple' };
    case 'Sudah Rilis': return { text: 'Sudah Rilis', cls: 'pill-emerald' };
    default: return { text: 'Belum Rilis', cls: 'pill-amber' };
  }
}

function parseExcelDateToIso(val) {
  if (val === undefined || val === null || val === '') return '';
  if (typeof val === 'number' && val > 20000 && val < 80000) {
    // Excel serial date
    const utcDays = Math.floor(val - 25569);
    const d = new Date(utcDays * 86400 * 1000);
    if (!isNaN(d.getTime())) return d.toISOString().slice(0, 10);
  }
  const s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  // DD.MM.YYYY (SAP default) or DD/MM/YYYY or DD-MM-YYYY
  const m = s.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  if (m) {
    return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  }
  const parsed = new Date(s);
  if (!isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10);
  return s;
}

window.setPrMrpTypeFilter = function(type) {
  activePrMrpTypeFilter = type || 'ALL';
  renderPrMrpView((document.getElementById('globalSearch') || {}).value ? document.getElementById('globalSearch').value.trim().toLowerCase() : '');
  if (window.lucide) lucide.createIcons();
};

window.setPrMrpStatusQuickFilter = function(statusVal) {
  const sel = document.getElementById('filterPrMrpStatus');
  if (sel) sel.value = statusVal || 'ALL';
  renderPrMrpView((document.getElementById('globalSearch') || {}).value ? document.getElementById('globalSearch').value.trim().toLowerCase() : '');
  if (window.lucide) lucide.createIcons();
};

function getFilteredPrMrpItems(globalQ = '') {
  ensurePrMrpState();
  const localQ = (document.getElementById('prMrpSearchInput')?.value || '').trim().toLowerCase();
  const q = localQ || globalQ || '';
  const statusFilter = document.getElementById('filterPrMrpStatus')?.value || 'ALL';

  return appState.prMrp.filter(it => {
    const t = it.type === 'MRP' ? 'MRP' : 'PR';
    const matchType = activePrMrpTypeFilter === 'ALL' || t === activePrMrpTypeFilter;
    const matchStatus = statusFilter === 'ALL' || (it.status || 'Belum Rilis') === statusFilter;
    const hay = `${it.type} ${it.docNo} ${it.itemNo} ${it.materialCode} ${it.description} ${it.pgrp} ${it.tjo} ${it.poNumber} ${it.status} ${it.createdBy} ${it.note}`.toLowerCase();
    const matchQuery = !q || hay.includes(q);
    return matchType && matchStatus && matchQuery;
  });
}

window.renderPrMrpView = function renderPrMrpView(globalQ = '') {
  const tbodyEl = document.getElementById('prMrpTableBody');
  const summaryEl = document.getElementById('prMrpSummaryBar');
  const footerEl = document.getElementById('prMrpFooterMeta');
  if (!tbodyEl || !summaryEl) return;

  ensurePrMrpState();
  const all = appState.prMrp;
  const totalAll = all.length;
  const totalPr = all.filter(x => x.type !== 'MRP').length;
  const totalMrp = all.filter(x => x.type === 'MRP').length;
  const totalOpen = all.filter(x => ['Belum Rilis', 'Sudah Rilis', 'RFQ'].includes(x.status || 'Belum Rilis')).length;
  const totalPoDone = all.filter(x => ['PO', 'Done'].includes(x.status || '')).length;

  const badgeAll = document.getElementById('prMrpBadgeAll');
  const badgePr = document.getElementById('prMrpBadgePr');
  const badgeMrp = document.getElementById('prMrpBadgeMrp');
  if (badgeAll) badgeAll.textContent = totalAll;
  if (badgePr) badgePr.textContent = totalPr;
  if (badgeMrp) badgeMrp.textContent = totalMrp;

  document.querySelectorAll('#prMrpTypeTabs [data-prmrp-type]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.prmrpType === activePrMrpTypeFilter);
  });

  const curStatus = document.getElementById('filterPrMrpStatus')?.value || 'ALL';
  summaryEl.innerHTML = `
    <button type="button" class="prmrp-stat-card ${activePrMrpTypeFilter === 'ALL' && curStatus === 'ALL' ? 'active' : ''}" onclick="setPrMrpTypeFilter('ALL'); setPrMrpStatusQuickFilter('ALL');">
      <span class="prmrp-stat-label">Total Item</span>
      <span class="prmrp-stat-val">${totalAll}</span>
      <span class="prmrp-stat-sub">Semua data SAP</span>
    </button>
    <button type="button" class="prmrp-stat-card ${activePrMrpTypeFilter === 'PR' ? 'active' : ''}" onclick="setPrMrpTypeFilter('PR');">
      <span class="prmrp-stat-label">Dokumen PR</span>
      <span class="prmrp-stat-val" style="color:var(--cyan);">${totalPr}</span>
      <span class="prmrp-stat-sub">Purchase Requisition</span>
    </button>
    <button type="button" class="prmrp-stat-card ${activePrMrpTypeFilter === 'MRP' ? 'active' : ''}" onclick="setPrMrpTypeFilter('MRP');">
      <span class="prmrp-stat-label">Dokumen MRP</span>
      <span class="prmrp-stat-val" style="color:var(--purple);">${totalMrp}</span>
      <span class="prmrp-stat-sub">Material Req. Planning</span>
    </button>
    <button type="button" class="prmrp-stat-card ${curStatus === 'Belum Rilis' ? 'active' : ''}" onclick="setPrMrpStatusQuickFilter('Belum Rilis');">
      <span class="prmrp-stat-label">Open / Proses</span>
      <span class="prmrp-stat-val" style="color:var(--amber);">${totalOpen}</span>
      <span class="prmrp-stat-sub">Belum Rilis / Rilis / RFQ</span>
    </button>
    <button type="button" class="prmrp-stat-card ${curStatus === 'PO' ? 'active' : ''}" onclick="setPrMrpStatusQuickFilter('PO');">
      <span class="prmrp-stat-label">Sudah PO / Done</span>
      <span class="prmrp-stat-val" style="color:var(--emerald);">${totalPoDone}</span>
      <span class="prmrp-stat-sub">Terealisasi</span>
    </button>
  `;

  const filtered = getFilteredPrMrpItems(globalQ);
  const sumVal = filtered.reduce((acc, it) => acc + (Number(it.totalValue) || 0), 0);

  if (filtered.length === 0) {
    const emptyMsg = totalAll === 0
      ? 'Belum ada data PR / MRP.'
      : 'Tidak ada data PR / MRP yang cocok dengan filter saat ini.';
    tbodyEl.innerHTML = `
      <tr>
        <td colspan="11" class="mom-empty-state">
          <strong>${emptyMsg}</strong>
          <span style="font-size:0.76rem;">Klik <strong>Import SAP Excel</strong> untuk mengunggah file hasil export SAP, atau klik <strong>+ Tambah Item</strong>.</span>
        </td>
      </tr>
    `;
    if (footerEl) footerEl.innerHTML = `<span>Menampilkan 0 dari ${totalAll} item</span><span></span>`;
    return;
  }

  tbodyEl.innerHTML = filtered.map((it, idx) => {
    const isMrp = it.type === 'MRP';
    const typeBadge = isMrp
      ? '<span class="pill prmrp-badge-mrp">MRP</span>'
      : '<span class="pill prmrp-badge-pr">PR</span>';
    const stBadge = getPrMrpStatusBadge(it.status);
    const qtyText = (it.qty !== '' && it.qty !== undefined && it.qty !== null)
      ? `${it.qty}${it.uom ? ' ' + escapeHtml(it.uom) : ''}`
      : '-';
    const metaSub = [it.pgrp, it.tjo].filter(Boolean).map(x => escapeHtml(x)).join(' / ') || '-';
    const reqDateText = it.reqDate ? formatIndoDate(it.reqDate) : '-';
    const valText = Number(it.totalValue) > 0 ? formatRupiah(it.totalValue) : '-';

    return `
      <tr>
        <td style="text-align:center;font-weight:700;">${idx + 1}</td>
        <td>${typeBadge}</td>
        <td>
          <div class="prmrp-doc-no">${escapeHtml(it.docNo || '-')}</div>
          ${it.itemNo ? `<div class="prmrp-doc-item">Item: ${escapeHtml(it.itemNo)}</div>` : ''}
        </td>
        <td>
          <div class="prmrp-mat-name">${escapeHtml(it.description || '-')}</div>
          ${it.materialCode ? `<div class="prmrp-mat-code">${escapeHtml(it.materialCode)}</div>` : ''}
          ${it.note ? `<div class="mom-topic-meta">${escapeHtml(it.note)}</div>` : ''}
        </td>
        <td style="white-space:nowrap;font-weight:600;">${qtyText}</td>
        <td style="white-space:nowrap;">${reqDateText}</td>
        <td>${metaSub}</td>
        <td style="white-space:nowrap;">${it.poNumber ? `<strong>${escapeHtml(it.poNumber)}</strong>` : '-'}</td>
        <td style="white-space:nowrap;font-weight:600;">${valText}</td>
        <td>
          <select class="prmrp-inline-status ${getPrMrpStatusSelectClass(it.status)}" onchange="window.updatePrMrpStatusInline('${escapeHtml(it.id)}', this.value)" title="Ubah status (otomatis sync ke Google Sheets jika terhubung)">
            <option value="Belum Rilis" ${(it.status || 'Belum Rilis') === 'Belum Rilis' ? 'selected' : ''}>Belum Rilis</option>
            <option value="Sudah Rilis" ${it.status === 'Sudah Rilis' ? 'selected' : ''}>Sudah Rilis</option>
            <option value="RFQ" ${it.status === 'RFQ' ? 'selected' : ''}>RFQ</option>
            <option value="PO" ${it.status === 'PO' ? 'selected' : ''}>PO</option>
            <option value="Done" ${it.status === 'Done' ? 'selected' : ''}>Done</option>
          </select>
        </td>
        <td>
          <div style="display:flex;gap:5px;white-space:nowrap;">
            ${it.fileUrl ? `<a class="btn-icon-sm" href="${escapeHtml(it.fileUrl)}" target="_blank" rel="noopener noreferrer" title="Buka Foto / PDF PR di Drive"><i data-lucide="external-link"></i></a>` : ''}
            <button type="button" class="btn-icon-sm" title="Edit Item" onclick="openPrMrpModal('${escapeHtml(it.id)}')">
              <i data-lucide="pencil"></i>
            </button>
            <button type="button" class="btn-icon-sm" title="Hapus Item" onclick="deletePrMrpItem('${escapeHtml(it.id)}')">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  if (footerEl) {
    footerEl.innerHTML = `
      <span>Menampilkan <strong>${filtered.length}</strong> dari <strong>${totalAll}</strong> item (${activePrMrpTypeFilter === 'ALL' ? 'PR & MRP' : activePrMrpTypeFilter})</span>
      <span>Total Est. Nilai terfilter: <strong>${sumVal > 0 ? formatRupiah(sumVal) : '-'}</strong></span>
    `;
  }
};

window.openPrMrpModal = function(itemId = null) {
  ensurePrMrpState();
  const existing = itemId ? appState.prMrp.find(x => x.id === itemId) : null;
  document.getElementById('modalTitle').textContent = existing ? `Edit ${existing.type} — ${existing.docNo}` : 'Tambah Item PR / MRP';
  const form = document.getElementById('modalForm');
  const todayIso = new Date().toISOString().slice(0, 10);

  form.innerHTML = `
    <div class="form-grid-2">
      <label>Jenis Dokumen
        <select name="type" required>
          <option value="PR" ${(!existing || existing.type !== 'MRP') ? 'selected' : ''}>PR (Purchase Requisition)</option>
          <option value="MRP" ${existing?.type === 'MRP' ? 'selected' : ''}>MRP (Material Req. Planning)</option>
        </select>
      </label>
      <label>Status
        <select name="status" required>
          <option value="Belum Rilis" ${(!existing || existing.status === 'Belum Rilis') ? 'selected' : ''}>Belum Rilis / Open</option>
          <option value="Sudah Rilis" ${existing?.status === 'Sudah Rilis' ? 'selected' : ''}>Sudah Rilis</option>
          <option value="RFQ" ${existing?.status === 'RFQ' ? 'selected' : ''}>RFQ</option>
          <option value="PO" ${existing?.status === 'PO' ? 'selected' : ''}>PO</option>
          <option value="Done" ${existing?.status === 'Done' ? 'selected' : ''}>Done / Closed</option>
        </select>
      </label>
      <label>No. PR / MRP<input name="docNo" required value="${existing ? escapeHtml(existing.docNo || '') : ''}" placeholder="Contoh: 10023456" /></label>
      <label>Item No.<input name="itemNo" value="${existing ? escapeHtml(existing.itemNo || '') : '10'}" placeholder="Contoh: 10" /></label>
      <label>Kode Material (opsional)<input name="materialCode" value="${existing ? escapeHtml(existing.materialCode || '') : ''}" placeholder="Contoh: 9.4865.0" /></label>
      <label>Req. Date / Delivery Date<input type="date" name="reqDate" value="${existing ? escapeHtml(existing.reqDate || '') : todayIso}" /></label>
      <label style="grid-column:1 / -1;">Deskripsi / Short Text<input name="description" required value="${existing ? escapeHtml(existing.description || '') : ''}" placeholder="Contoh: FILTER ELEMENT E-E-71" /></label>
      <label>Qty<input type="number" step="any" name="qty" value="${existing && existing.qty !== undefined ? escapeHtml(existing.qty) : '1'}" /></label>
      <label>UoM / Satuan<input name="uom" value="${existing ? escapeHtml(existing.uom || '') : 'PC'}" placeholder="PC / EA / SET / KG" /></label>
      <label>Purchasing Group (PGrp)<input name="pgrp" value="${existing ? escapeHtml(existing.pgrp || '') : ''}" placeholder="Contoh: T01" /></label>
      <label>No. TJO / Order<input name="tjo" value="${existing ? escapeHtml(existing.tjo || '') : ''}" placeholder="Opsional" /></label>
      <label>No. PO<input name="poNumber" value="${existing ? escapeHtml(existing.poNumber || '') : ''}" placeholder="Opsional jika sudah PO" /></label>
      <label>Est. Nilai (Rp)<input type="number" min="0" name="totalValue" value="${existing ? (Number(existing.totalValue) || 0) : 0}" /></label>
      <label style="grid-column:1 / -1;">Catatan / Created By<input name="note" value="${existing ? escapeHtml(existing.note || '') : ''}" placeholder="Catatan tambahan (opsional)" /></label>
    </div>
    <div class="modal-actions">
      <button type="button" class="btn-secondary" onclick="closeModal()">Batal</button>
      <button type="submit" class="btn-primary">${existing ? 'Simpan Perubahan' : 'Tambah Item'}</button>
    </div>
  `;

  form.onsubmit = ev => {
    ev.preventDefault();
    const fd = new FormData(form);
    const payload = {
      type: fd.get('type') === 'MRP' ? 'MRP' : 'PR',
      status: fd.get('status') || 'Belum Rilis',
      docNo: String(fd.get('docNo') || '').trim(),
      itemNo: String(fd.get('itemNo') || '').trim(),
      materialCode: String(fd.get('materialCode') || '').trim(),
      reqDate: String(fd.get('reqDate') || '').trim(),
      description: String(fd.get('description') || '').trim(),
      qty: fd.get('qty') !== '' ? Number(fd.get('qty')) : '',
      uom: String(fd.get('uom') || '').trim(),
      pgrp: String(fd.get('pgrp') || '').trim(),
      tjo: String(fd.get('tjo') || '').trim(),
      poNumber: String(fd.get('poNumber') || '').trim(),
      totalValue: Number(fd.get('totalValue')) || 0,
      note: String(fd.get('note') || '').trim(),
      updatedAt: todayIso
    };

    if (existing) {
      Object.assign(existing, payload);
      logActivity(`Update ${payload.type} (${payload.docNo})`, payload.description.slice(0, 48));
    } else {
      appState.prMrp.unshift({
        id: `sap_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        ...payload
      });
      logActivity(`Tambah ${payload.type} (${payload.docNo})`, payload.description.slice(0, 48));
    }

    saveState();
    closeModal();
    renderAll(document.getElementById('globalSearch').value);
    showToast(existing ? 'Item PR/MRP diperbarui.' : 'Item PR/MRP ditambahkan.');
  };

  document.getElementById('modalBackdrop').classList.add('open');
};

window.deletePrMrpItem = function(itemId) {
  if (!confirm('Hapus item PR/MRP ini?')) return;
  ensurePrMrpState();
  appState.prMrp = appState.prMrp.filter(x => x.id !== itemId);
  saveState();
  renderAll(document.getElementById('globalSearch').value);
  showToast('Item PR/MRP dihapus.');
};

window.clearAllPrMrpData = function() {
  ensurePrMrpState();
  if (appState.prMrp.length === 0) {
    showToast('Data PR/MRP sudah kosong.');
    return;
  }
  if (!confirm(`Hapus semua ${appState.prMrp.length} item PR/MRP? Tindakan ini tidak dapat dibatalkan.`)) return;
  appState.prMrp = [];
  saveState();
  renderAll(document.getElementById('globalSearch').value);
  showToast('Semua data PR/MRP telah dihapus.');
};

window.openPrMrpImportModal = function() {
  const el = document.getElementById('prMrpImportModalBackdrop');
  if (el) el.classList.add('open');
  if (window.lucide) lucide.createIcons();
};

window.closePrMrpImportModal = function() {
  const el = document.getElementById('prMrpImportModalBackdrop');
  if (el) el.classList.remove('open');
};

function pickSapCol(row, aliases) {
  const keys = Object.keys(row || {});
  const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  // 1. Exact normalized match
  for (const a of aliases) {
    const na = norm(a);
    const found = keys.find(k => norm(k) === na);
    if (found !== undefined) return row[found];
  }
  // 2. StartsWith / contains match
  for (const a of aliases) {
    const na = norm(a);
    const found = keys.find(k => norm(k).includes(na));
    if (found !== undefined) return row[found];
  }
  return '';
}

function handlePrMrpExcelImport(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (typeof XLSX === 'undefined') {
    showToast('Library Excel (SheetJS) belum termuat. Cek koneksi internet lalu refresh.', true);
    event.target.value = '';
    return;
  }

  const defaultType = document.getElementById('prMrpImportDefaultType')?.value || 'AUTO';
  const importMode = document.getElementById('prMrpImportMode')?.value || 'merge';
  const todayIso = new Date().toISOString().slice(0, 10);

  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = new Uint8Array(ev.target.result);
      const wb = XLSX.read(data, { type: 'array' });
      const sheetName = wb.SheetNames[0];
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[sheetName], { defval: '' });

      if (!rows || rows.length === 0) {
        showImportReportModal('File Excel Kosong', [], [`Sheet "${sheetName}" tidak memiliki baris data.`]);
        return;
      }

      ensurePrMrpState();
      if (importMode === 'replace') {
        appState.prMrp = [];
      }

      const successItems = [];
      const errorItems = [];
      let added = 0;
      let updated = 0;

      rows.forEach((row, idx) => {
        const rowNum = idx + 2;
        const docNo = String(pickSapCol(row, [
          'purchaserequisition', 'purchreq', 'nopr', 'nomorp', 'prno', 'banfn', 'nomrp', 'mrpno', 'docno', 'nodokumen', 'documentnumber', 'plannedorder'
        ])).trim();
        const itemNo = String(pickSapCol(row, [
          'itemofrequisition', 'requisitionitem', 'itemno', 'item', 'bnfpo', 'ebelp', 'pos'
        ])).trim();
        const rawType = String(pickSapCol(row, [
          'jenis', 'kategori', 'type', 'tipe', 'source', 'sumber', 'documenttype', 'doctype', 'bsart', 'mrpelement'
        ])).trim();
        const materialCode = String(pickSapCol(row, [
          'materialcode', 'kodematerial', 'materialnumber', 'matnr', 'material'
        ])).trim();
        const description = String(pickSapCol(row, [
          'shorttext', 'materialdescription', 'deskripsi', 'namabarang', 'txz01', 'description', 'uraian', 'nama'
        ])).trim();
        const qtyRaw = pickSapCol(row, [
          'quantityrequested', 'quantity', 'reqqty', 'qty', 'jumlah', 'menge'
        ]);
        const uom = String(pickSapCol(row, [
          'unitofmeasure', 'unit', 'uom', 'satuan', 'meins', 'bun'
        ])).trim();
        const reqDateRaw = pickSapCol(row, [
          'deliverydate', 'requisitiondate', 'reqdate', 'tgldibutuhkan', 'tanggal', 'lfdat', 'badat', 'date'
        ]);
        const pgrp = String(pickSapCol(row, [
          'purchasinggroup', 'purchgroup', 'pgrp', 'ekgrp'
        ])).trim();
        const tjo = String(pickSapCol(row, [
          'tjo', 'notjo', 'ordernumber', 'order', 'aufnr', 'wo', 'workorder', 'costcenter'
        ])).trim();
        const poNumber = String(pickSapCol(row, [
          'purchaseorder', 'ponumber', 'nopo', 'ebeln', 'po'
        ])).trim();
        const rawStatus = String(pickSapCol(row, [
          'processingstatus', 'releasestatus', 'status', 'statu', 'procstat'
        ])).trim();
        const totalValRaw = pickSapCol(row, [
          'totalvalue', 'valuationprice', 'netvalue', 'estnilai', 'nilai', 'harga', 'price', 'preis', 'amount'
        ]);
        const createdBy = String(pickSapCol(row, [
          'createdby', 'requisitioner', 'ernam', 'afnam', 'pic', 'pembuat'
        ])).trim();
        const note = String(pickSapCol(row, [
          'note', 'catatan', 'keterangan', 'remark', 'remarks'
        ])).trim();

        // Skip completely empty rows
        if (!docNo && !description && !materialCode) return;

        // If docNo is missing, keep row if description exists
        const resolvedDocNo = docNo || `SAP-${rowNum}`;
        const resolvedDesc = description || materialCode || '(Tanpa Deskripsi)';
        const resolvedType = (defaultType === 'PR' || defaultType === 'MRP')
          ? defaultType
          : normalizePrMrpType(rawType, resolvedDocNo, file.name);
        const resolvedStatus = normalizePrMrpStatus(rawStatus, poNumber);
        const qtyNum = qtyRaw !== '' ? Number(String(qtyRaw).replace(/,/g, '.').replace(/[^0-9.-]/g, '')) : '';
        const valNum = totalValRaw !== '' ? Number(String(totalValRaw).replace(/[^0-9.-]/g, '')) : 0;

        const record = {
          type: resolvedType,
          docNo: resolvedDocNo,
          itemNo: itemNo || '',
          materialCode: materialCode !== resolvedDesc ? materialCode : '',
          description: resolvedDesc,
          qty: isNaN(qtyNum) ? '' : qtyNum,
          uom: uom || '',
          reqDate: parseExcelDateToIso(reqDateRaw),
          pgrp: pgrp || '',
          tjo: tjo || '',
          poNumber: poNumber || '',
          status: resolvedStatus,
          totalValue: isNaN(valNum) ? 0 : valNum,
          createdBy: createdBy || '',
          note: note || (createdBy ? `By: ${createdBy}` : ''),
          updatedAt: todayIso
        };

        const existing = importMode === 'merge'
          ? appState.prMrp.find(x =>
              x.type === record.type &&
              String(x.docNo || '').toLowerCase() === record.docNo.toLowerCase() &&
              String(x.itemNo || '').toLowerCase() === String(record.itemNo || '').toLowerCase()
            )
          : null;

        if (existing) {
          Object.assign(existing, record);
          updated++;
        } else {
          appState.prMrp.push({
            id: `sap_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 5)}`,
            ...record
          });
          added++;
        }

        if (successItems.length < 15) {
          successItems.push(`<strong>Baris ${rowNum} [${record.type}]</strong> ${escapeHtml(record.docNo)}${record.itemNo ? '/' + escapeHtml(record.itemNo) : ''} — ${escapeHtml(record.description.slice(0, 42))} (${record.status})`);
        }
      });

      if (added + updated > 15) {
        successItems.push(`... dan ${added + updated - 15} baris lainnya berhasil diproses.`);
      }

      if (added + updated === 0) {
        showImportReportModal(
          'Tidak Ada Baris PR/MRP yang Terbaca',
          [],
          [
            `Pastikan file Excel memiliki header kolom SAP seperti <strong>Purchase Requisition / No. PR / Short Text / Material / Quantity</strong>.`,
            'Kamu juga bisa klik <strong>Download Template Excel</strong> untuk melihat contoh format.'
          ]
        );
        return;
      }

      logActivity('Import SAP PR/MRP', `${added} ditambah, ${updated} diperbarui dari ${file.name}`);
      saveState();
      closePrMrpImportModal();
      renderAll(document.getElementById('globalSearch').value);
      showImportReportModal(
        `Import PR/MRP Selesai (${added} Baru • ${updated} Diperbarui)`,
        successItems,
        errorItems
      );
    } catch (err) {
      showImportReportModal('Gagal Membaca File Excel SAP', [], [`Error: ${err.message}`]);
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsArrayBuffer(file);
}

window.downloadPrMrpTemplate = function() {
  if (typeof XLSX === 'undefined') {
    showToast('Library Excel (SheetJS) belum termuat. Cek koneksi internet lalu refresh.', true);
    return;
  }
  const wb = XLSX.utils.book_new();
  const headers = [
    'Jenis', 'Purchase Requisition', 'Item', 'Material', 'Short Text',
    'Quantity', 'Unit', 'Req. Date', 'Purchasing Group', 'TJO / Order',
    'PO Number', 'Processing Status', 'Total Value', 'Created By', 'Catatan'
  ];
  const sampleRows = [
    ['PR', '10023456', '10', '9.4865.0', 'FILTER ELEMENT E-E-71', 3, 'PC', '2027-01-15', 'T01', 'TJO-2027-001', '', 'Belum Rilis', 4500000, 'Fauzan', 'Kebutuhan Compressor #1'],
    ['MRP', '20098765', '10', 'MAT-BLR-02', 'GASKET MANHOLE BOILER #1', 2, 'SET', '2027-01-20', 'T01', '', '4500012345', 'PO', 1800000, 'MRP Run', 'Auto-planned maintenance']
  ];
  const ws = XLSX.utils.aoa_to_sheet([headers, ...sampleRows]);
  ws['!cols'] = [
    { wch: 8 }, { wch: 20 }, { wch: 8 }, { wch: 16 }, { wch: 30 },
    { wch: 10 }, { wch: 8 }, { wch: 13 }, { wch: 16 }, { wch: 15 },
    { wch: 15 }, { wch: 16 }, { wch: 14 }, { wch: 14 }, { wch: 26 }
  ];
  XLSX.utils.book_append_sheet(wb, ws, 'Template_PR_MRP');
  XLSX.writeFile(wb, 'Template_SAP_PR_MRP.xlsx');
  showToast('Template_SAP_PR_MRP.xlsx berhasil diunduh.');
};

window.exportPrMrpToExcel = function() {
  if (typeof XLSX === 'undefined') {
    showToast('Library Excel (SheetJS) belum termuat. Cek koneksi internet lalu refresh.', true);
    return;
  }
  const items = getFilteredPrMrpItems((document.getElementById('globalSearch') || {}).value?.trim().toLowerCase() || '');
  if (items.length === 0) {
    showToast('Tidak ada data PR / MRP untuk di-export sesuai filter saat ini.', true);
    return;
  }

  const todayStr = new Date().toISOString().slice(0, 10);
  const typeLabel = activePrMrpTypeFilter === 'ALL' ? 'Semua (PR & MRP)' : activePrMrpTypeFilter;
  const statusVal = document.getElementById('filterPrMrpStatus')?.value || 'ALL';
  const statusLabel = statusVal === 'ALL' ? 'Semua Status' : statusVal;

  const sheetRows = [
    [`MONITORING PR / MRP — PT Indofood CBP Sukses Makmur Tbk (FID Purwakarta)`],
    [`Export: ${formatIndoDate(todayStr)}   |   Jenis: ${typeLabel}   |   Status: ${statusLabel}   |   Total: ${items.length} item`],
    [],
    ['No', 'Jenis', 'No. PR / MRP', 'Item', 'Kode Material', 'Deskripsi / Short Text', 'Qty', 'UoM', 'Req. Date', 'PGrp', 'TJO / Order', 'No. PO', 'Est. Nilai (Rp)', 'Status', 'Catatan']
  ];

  items.forEach((it, idx) => {
    sheetRows.push([
      idx + 1,
      it.type || 'PR',
      it.docNo || '',
      it.itemNo || '',
      it.materialCode || '',
      it.description || '',
      it.qty !== '' && it.qty !== undefined ? Number(it.qty) : '',
      it.uom || '',
      it.reqDate || '',
      it.pgrp || '',
      it.tjo || '',
      it.poNumber || '',
      Number(it.totalValue) || 0,
      it.status || 'Belum Rilis',
      it.note || ''
    ]);
  });

  const ws = XLSX.utils.aoa_to_sheet(sheetRows);
  ws['!cols'] = [
    { wch: 6 }, { wch: 8 }, { wch: 16 }, { wch: 8 }, { wch: 16 },
    { wch: 36 }, { wch: 8 }, { wch: 8 }, { wch: 13 }, { wch: 10 },
    { wch: 14 }, { wch: 15 }, { wch: 16 }, { wch: 14 }, { wch: 24 }
  ];
  ws['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 14 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 14 } }
  ];
  ws['!autofilter'] = { ref: `A4:O${Math.max(4, sheetRows.length)}` };

  const borderThin = {
    top: { style: 'thin', color: { rgb: 'CBD5E1' } },
    bottom: { style: 'thin', color: { rgb: 'CBD5E1' } },
    left: { style: 'thin', color: { rgb: 'CBD5E1' } },
    right: { style: 'thin', color: { rgb: 'CBD5E1' } }
  };

  const range = XLSX.utils.decode_range(ws['!ref']);
  for (let R = range.s.r; R <= range.e.r; ++R) {
    for (let C = range.s.c; C <= range.e.c; ++C) {
      const addr = XLSX.utils.encode_cell({ r: R, c: C });
      if (!ws[addr]) ws[addr] = { t: 's', v: '' };

      if (R === 0) {
        ws[addr].s = {
          font: { name: 'Calibri', bold: true, sz: 13, color: { rgb: 'FFFFFF' } },
          fill: { fgColor: { rgb: '0F172A' } },
          alignment: { vertical: 'center', horizontal: 'center' }
        };
      } else if (R === 1) {
        ws[addr].s = {
          font: { name: 'Calibri', italic: true, sz: 9.5, color: { rgb: '334155' } },
          fill: { fgColor: { rgb: 'F1F5F9' } },
          alignment: { vertical: 'center', horizontal: 'center' }
        };
      } else if (R === 3) {
        ws[addr].s = {
          font: { name: 'Calibri', bold: true, sz: 10, color: { rgb: 'FFFFFF' } },
          fill: { fgColor: { rgb: '1E3A5F' } },
          alignment: { vertical: 'center', horizontal: 'center', wrapText: true },
          border: borderThin
        };
      } else if (R >= 4) {
        const isOdd = (R - 4) % 2 === 1;
        ws[addr].s = {
          font: { name: 'Calibri', sz: 10, color: { rgb: '0F172A' } },
          fill: { fgColor: { rgb: isOdd ? 'F8FAFC' : 'FFFFFF' } },
          alignment: {
            vertical: 'center',
            horizontal: [0, 1, 3, 6, 7, 8, 9, 13].includes(C) ? 'center' : (C === 12 ? 'right' : 'left'),
            wrapText: true
          },
          border: borderThin
        };
        if (C === 12 && typeof ws[addr].v === 'number') {
          ws[addr].z = '#,##0';
        }
      }
    }
  }

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'PR_MRP_SAP');
  const suffix = activePrMrpTypeFilter === 'ALL' ? '' : `_${activePrMrpTypeFilter}`;
  const fileName = `Export_SAP_PR_MRP${suffix}_${todayStr}.xlsx`;
  XLSX.writeFile(wb, fileName);

  logActivity('Export PR/MRP Excel', `${items.length} item (${typeLabel}) di-export`);
  saveState();
  showToast(`File ${fileName} berhasil diunduh.`);
};

initApp();

/* ==================== HYGIENE & K3 (MULTI-PHOTO LOG & PROGRESS) ==================== */
(function () {
  const DB_NAME = 'hygiene_k3_cases_db';
  const DB_VER = 1;
  const STORE = 'cases';

  let hk3Db = null;
  let hk3Cases = [];
  let hk3Filter = 'all';
  let hk3NewPhotos = []; // compressed data URLs
  let hk3CurrentId = null;
  let hk3LightboxIdx = 0;
  let hk3ActivePhotoIdx = 0;
  window.hk3GetActivePhotoIdx = () => hk3ActivePhotoIdx;

  function getHk3DisplayTitle(c) {
    const raw = (c && c.title) ? String(c.title) : (c && c.category ? c.category : 'K3');
    return raw.replace(/^Temuan\s+/i, '').trim();
  }

  function openDb() {
    return new Promise((resolve, reject) => {
      if (hk3Db) return resolve(hk3Db);
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = (e) => {
        hk3Db = e.target.result;
        resolve(hk3Db);
      };
      req.onerror = () => reject(req.error);
    });
  }

  async function dbGetAll() {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbPut(item) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      const req = tx.objectStore(STORE).put(item);
      req.onsuccess = () => resolve(item);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbDelete(id) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      const req = tx.objectStore(STORE).delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }

  function formatDateTime(ts) {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date(ts));
    } catch {
      return new Date(ts).toLocaleString();
    }
  }

  function toast(msg) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg);
    }
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function compressImage(file, maxW = 1280, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > maxW) {
            h = Math.round((h * maxW) / w);
            w = maxW;
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function initHk3() {
    try {
      hk3Cases = await dbGetAll();
      hk3Cases.sort((a, b) => (b.updatedAt || b.createdAt) - (a.updatedAt || a.createdAt));
    } catch (err) {
      console.error('HK3 IndexedDB error:', err);
      hk3Cases = [];
    }
    bindDropzone();
    window.hk3RenderCases();
  }

  function bindDropzone() {
    const dz = document.getElementById('hk3Dropzone');
    if (!dz || dz.dataset.bound) return;
    dz.dataset.bound = '1';
    ['dragenter', 'dragover'].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        dz.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        dz.classList.remove('is-dragover');
      });
    });
    dz.addEventListener('drop', (e) => {
      const files = e.dataTransfer?.files;
      if (files && files.length) window.hk3HandleNewFiles(files);
    });
  }

  window.hk3SetFilter = function (filter) {
    hk3Filter = filter;
    document.querySelectorAll('.hk3-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.hk3Filter === filter);
    });
    window.hk3RenderCases();
  };

  window.hk3RenderCases = function () {
    const grid = document.getElementById('hk3Grid');
    if (!grid) return;

    const total = hk3Cases.length;
    const openCount = hk3Cases.filter((c) => c.status !== 'Closed').length;
    const closedCount = hk3Cases.filter((c) => c.status === 'Closed').length;
    const elTotal = document.getElementById('hk3CountTotal');
    const elOpen = document.getElementById('hk3CountOpen');
    const elClosed = document.getElementById('hk3CountClosed');
    if (elTotal) elTotal.textContent = total;
    if (elOpen) elOpen.textContent = openCount;
    if (elClosed) elClosed.textContent = closedCount;

    const q = (document.getElementById('hk3SearchInput')?.value || '').trim().toLowerCase();
    const filtered = hk3Cases.filter((c) => {
      if (hk3Filter !== 'all' && c.status !== hk3Filter) return false;
      if (!q) return true;
      const hay = [
        c.title,
        c.area,
        c.category,
        c.note || '',
        ...(c.updates || []).map((u) => u.text)
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="hk3-empty">
          <i data-lucide="camera"></i>
          <h4>${total === 0 ? 'Belum ada kasus tercatat' : 'Tidak ada kasus yang cocok'}</h4>
          <p>${total === 0 ? 'Klik tombol Kasus Baru untuk upload beberapa foto temuan & mulai catat progressnya.' : 'Coba ubah kata kunci pencarian atau filter status.'}</p>
          ${total === 0 ? '<button type="button" class="btn-primary" onclick="hk3OpenCreateModal()"><i data-lucide="plus"></i> Tambah Kasus Pertama</button>' : ''}
        </div>
      `;
      refreshIcons();
      return;
    }

    grid.innerHTML = filtered.map((c) => {
      const photos = c.photos || [];
      const cover = photos[0];
      const updates = c.updates || [];
      const lastUpdate = (typeof c.note === 'string') ? c.note.trim() : (updates.length ? updates[0].text : '');
      const isClosed = c.status === 'Closed';
      return `
        <article class="hk3-card" onclick="hk3OpenDetail('${c.id}')">
          <div class="hk3-card-media">
            ${cover
              ? `<img src="${cover}" alt="${escapeHtml(c.title)}" loading="lazy" />`
              : `<div class="hk3-no-photo"><i data-lucide="image"></i><span>Belum ada foto</span></div>`
            }
            <span class="hk3-status-chip ${isClosed ? 'is-closed' : 'is-open'}">${isClosed ? 'Closed' : 'Open'}</span>
            ${photos.length ? `<span class="hk3-photo-badge"><i data-lucide="images"></i> ${photos.length} foto</span>` : ''}
          </div>
          <div class="hk3-card-body">
            <div class="hk3-card-top">
              <span class="hk3-cat-badge ${c.category === 'Hygiene' ? 'is-hygiene' : ''}">${escapeHtml(c.category || 'K3')}</span>
            </div>
            ${c.area ? `<div class="hk3-card-area"><i data-lucide="map-pin"></i> ${escapeHtml(c.area)}</div>` : ''}
            ${lastUpdate ? `<div class="hk3-card-last">${escapeHtml(lastUpdate)}</div>` : ''}
          </div>
        </article>
      `;
    }).join('');
    refreshIcons();
  };

  /* Create Modal */
  window.hk3OpenCreateModal = function () {
    hk3NewPhotos = [];
    const form = document.getElementById('hk3CreateForm');
    if (form) form.reset();
    renderNewPreviews();
    const modal = document.getElementById('hk3CreateModal');
    if (modal) modal.hidden = false;
    refreshIcons();
  };

  window.hk3CloseCreateModal = function () {
    const modal = document.getElementById('hk3CreateModal');
    if (modal) modal.hidden = true;
  };

  window.hk3HandleNewFiles = async function (fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) return;
    for (const file of files) {
      try {
        const compressed = await compressImage(file);
        hk3NewPhotos.push(compressed);
      } catch (e) {
        console.error('Compress failed:', e);
      }
    }
    const input = document.getElementById('hk3FileInput');
    if (input) input.value = '';
    renderNewPreviews();
  };

  window.hk3RemoveNewPhoto = function (idx) {
    hk3NewPhotos.splice(idx, 1);
    renderNewPreviews();
  };

  function renderNewPreviews() {
    const grid = document.getElementById('hk3NewPreviewGrid');
    if (!grid) return;
    grid.innerHTML = hk3NewPhotos.map((src, i) => `
      <div class="hk3-preview-item">
        <img src="${src}" alt="Preview ${i + 1}" />
        <button type="button" class="hk3-remove-photo" onclick="hk3RemoveNewPhoto(${i})" aria-label="Hapus foto">&times;</button>
      </div>
    `).join('');
  }

  window.hk3SubmitCreate = async function (e) {
    e.preventDefault();
    const category = document.getElementById('hk3InputCategory')?.value || 'K3';
    const now = Date.now();
    const d = new Date(now);
    const title = '';

    const newCase = {
      id: 'hk3-' + now + '-' + Math.random().toString(36).slice(2, 7),
      title,
      area: '',
      category,
      status: 'Open',
      photos: [...hk3NewPhotos],
      updates: [],
      createdAt: now,
      updatedAt: now
    };

    try {
      await dbPut(newCase);
      hk3Cases.unshift(newCase);
      window.hk3CloseCreateModal();
      window.hk3RenderCases();
      toast('Kasus baru berhasil disimpan.');
    } catch (err) {
      console.error('Save HK3 case failed:', err);
      toast('Gagal menyimpan kasus. Coba kurangi jumlah/ukuran foto.');
    }
  };

  /* Detail Modal */
  function getCurrentCase() {
    return hk3Cases.find((c) => c.id === hk3CurrentId) || null;
  }

  window.hk3OpenDetail = function (id) {
    hk3CurrentId = id;
    hk3ActivePhotoIdx = 0;
    renderDetail();
    const modal = document.getElementById('hk3DetailModal');
    if (modal) modal.hidden = false;
    refreshIcons();
  };

  window.hk3CloseDetailModal = function () {
    const modal = document.getElementById('hk3DetailModal');
    if (modal) modal.hidden = true;
    hk3CurrentId = null;
  };

  function renderDetail() {
    const c = getCurrentCase();
    if (!c) return;
    const displayTitle = getHk3DisplayTitle(c);

    const catSel = document.getElementById('hk3DetailCategory');
    if (catSel) {
      const curCat = c.category === 'Hygiene' ? 'Hygiene' : 'K3';
      catSel.value = curCat;
      catSel.className = 'hk3-cat-select' + (curCat === 'Hygiene' ? ' is-hygiene' : '');
    }
    // Judul K3 (tanggal) dihapus sesuai permintaan
    const statusSel = document.getElementById('hk3DetailStatus');
    if (statusSel) statusSel.value = c.status || 'Open';

    const photos = c.photos || [];
    if (hk3ActivePhotoIdx >= photos.length) hk3ActivePhotoIdx = Math.max(0, photos.length - 1);
    if (hk3ActivePhotoIdx < 0) hk3ActivePhotoIdx = 0;

    const pCount = document.getElementById('hk3DetailPhotoCount');
    if (pCount) pCount.textContent = `${photos.length} foto`;

    // Large Stage Image
    const stageImg = document.getElementById('hk3StageImg');
    const stageEmpty = document.getElementById('hk3StageEmpty');
    const stagePrev = document.getElementById('hk3StagePrev');
    const stageNext = document.getElementById('hk3StageNext');
    const stageCounter = document.getElementById('hk3StageCounter');
    const stageZoom = document.getElementById('hk3StageZoomBtn');
    const stageDel = document.getElementById('hk3StageDelBtn');

    if (photos.length > 0) {
      if (stageImg) {
        stageImg.src = photos[hk3ActivePhotoIdx];
        stageImg.hidden = false;
      }
      if (stageEmpty) stageEmpty.hidden = true;
      if (stagePrev) stagePrev.hidden = photos.length <= 1;
      if (stageNext) stageNext.hidden = photos.length <= 1;
      if (stageCounter) {
        stageCounter.textContent = `${hk3ActivePhotoIdx + 1} / ${photos.length}`;
        stageCounter.hidden = false;
      }
      if (stageZoom) stageZoom.hidden = false;
      if (stageDel) stageDel.hidden = false;
    } else {
      if (stageImg) {
        stageImg.src = '';
        stageImg.hidden = true;
      }
      if (stageEmpty) stageEmpty.hidden = false;
      if (stagePrev) stagePrev.hidden = true;
      if (stageNext) stageNext.hidden = true;
      if (stageCounter) stageCounter.hidden = true;
      if (stageZoom) stageZoom.hidden = true;
      if (stageDel) stageDel.hidden = true;
    }

    // Thumbnail Strip
    const gallery = document.getElementById('hk3DetailGallery');
    if (gallery) {
      gallery.innerHTML = photos.map((src, i) => `
        <div class="hk3-thumb ${i === hk3ActivePhotoIdx ? 'active' : ''}" onclick="hk3SelectPhoto(${i})">
          <img src="${src}" alt="Foto ${i + 1}" />
        </div>
      `).join('');
    }

    const noteInput = document.getElementById('hk3ProgressInput');
    if (noteInput) {
      const legacyText = (c.updates && c.updates.length) ? (c.updates.find(u => !u.system)?.text || c.updates[0].text || '') : '';
      noteInput.value = (typeof c.note === 'string') ? c.note : legacyText;
    }
    refreshIcons();
  }

  window.hk3SelectPhoto = function (idx) {
    hk3ActivePhotoIdx = idx;
    renderDetail();
  };

  window.hk3StepStagePhoto = function (step) {
    const c = getCurrentCase();
    if (!c || !c.photos || !c.photos.length) return;
    hk3ActivePhotoIdx = (hk3ActivePhotoIdx + step + c.photos.length) % c.photos.length;
    renderDetail();
  };

  window.hk3AddPhotosToCurrent = async function (fileList) {
    const c = getCurrentCase();
    if (!c) return;
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) return;
    c.photos = c.photos || [];
    for (const file of files) {
      try {
        c.photos.push(await compressImage(file));
      } catch (e) {
        console.error(e);
      }
    }
    c.updatedAt = Date.now();
    await dbPut(c);
    const input = document.getElementById('hk3AddMoreInput');
    if (input) input.value = '';
    renderDetail();
    window.hk3RenderCases();
    toast(`${files.length} foto ditambahkan.`);
  };

  window.hk3DeletePhoto = async function (idx) {
    const c = getCurrentCase();
    if (!c || !c.photos) return;
    if (!confirm('Hapus foto ini dari kasus?')) return;
    c.photos.splice(idx, 1);
    c.updatedAt = Date.now();
    await dbPut(c);
    renderDetail();
    window.hk3RenderCases();
  };

  window.hk3ProgressKeydown = function (e) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      window.hk3SubmitProgress(e);
    }
  };

  window.hk3SubmitProgress = async function (e) {
    if (e && e.preventDefault) e.preventDefault();
    const c = getCurrentCase();
    if (!c) return;
    const input = document.getElementById('hk3ProgressInput');
    const text = (input?.value || '').trim();

    const now = Date.now();
    c.note = text;
    c.updatedAt = now;
    await dbPut(c);

    hk3Cases.sort((a, b) => (b.updatedAt || b.createdAt) - (a.updatedAt || a.createdAt));
    window.hk3RenderCases();
    toast('Catatan progress tersimpan.');
  };

  window.hk3ChangeCategory = async function (newCategory) {
    const c = getCurrentCase();
    if (!c) return;
    const normalized = newCategory === 'Hygiene' ? 'Hygiene' : 'K3';
    if ((c.category || 'K3') === normalized) return;
    c.category = normalized;
    c.updatedAt = Date.now();
    await dbPut(c);
    const catSel = document.getElementById('hk3DetailCategory');
    if (catSel) {
      catSel.className = 'hk3-cat-select' + (normalized === 'Hygiene' ? ' is-hygiene' : '');
    }
    window.hk3RenderCases();
    toast(`Kategori kasus diubah ke ${normalized}.`);
  };

  window.hk3ChangeStatus = async function (newStatus) {
    const c = getCurrentCase();
    if (!c || c.status === newStatus) return;
    c.status = newStatus;
    c.updatedAt = Date.now();
    await dbPut(c);
    window.hk3RenderCases();
    toast(`Status kasus diubah ke ${newStatus}.`);
  };

  window.hk3DeleteCurrentCase = async function () {
    const c = getCurrentCase();
    if (!c) return;
    if (!confirm(`Hapus kasus ${c.category || "ini"} beserta semua fotonya?`)) return;
    await dbDelete(c.id);
    hk3Cases = hk3Cases.filter((item) => item.id !== c.id);
    window.hk3CloseDetailModal();
    window.hk3RenderCases();
    toast('Kasus dihapus.');
  };

  /* Lightbox */
  window.hk3OpenLightbox = function (idx) {
    const c = getCurrentCase();
    if (!c || !c.photos || !c.photos.length) return;
    hk3LightboxIdx = idx;
    updateLightbox();
    const lb = document.getElementById('hk3Lightbox');
    if (lb) lb.hidden = false;
    refreshIcons();
  };

  window.hk3CloseLightbox = function () {
    const lb = document.getElementById('hk3Lightbox');
    if (lb) lb.hidden = true;
  };

  window.hk3StepLightbox = function (step) {
    const c = getCurrentCase();
    if (!c || !c.photos || !c.photos.length) return;
    hk3LightboxIdx = (hk3LightboxIdx + step + c.photos.length) % c.photos.length;
    updateLightbox();
  };

  function updateLightbox() {
    const c = getCurrentCase();
    if (!c || !c.photos) return;
    const img = document.getElementById('hk3LightboxImg');
    const counter = document.getElementById('hk3LightboxCounter');
    if (img) img.src = c.photos[hk3LightboxIdx];
    if (counter) counter.textContent = `${hk3LightboxIdx + 1} / ${c.photos.length}`;
  }

  document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('hk3Lightbox');
    if (lb && !lb.hidden) {
      if (e.key === 'Escape') window.hk3CloseLightbox();
      if (e.key === 'ArrowLeft') window.hk3StepLightbox(-1);
      if (e.key === 'ArrowRight') window.hk3StepLightbox(1);
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHk3);
  } else {
    initHk3();
  }
})();


/* ==================== PR / MRP GOOGLE SHEETS AUTO-SYNC ==================== */
const PRMRP_SYNC_CONFIG_KEY = 'uem_prmrp_sheets_config_v1';
let prMrpSyncTimer = null;
let prMrpSyncInFlight = false;

function getPrMrpSyncConfig() {
  try {
    const raw = localStorage.getItem(PRMRP_SYNC_CONFIG_KEY);
    if (!raw) return { url: '', autoSync: true, intervalSec: 45, lastSync: '' };
    const parsed = JSON.parse(raw);
    return {
      url: String(parsed.url || '').trim(),
      autoSync: parsed.autoSync !== false,
      intervalSec: Math.max(15, Number(parsed.intervalSec) || 45),
      lastSync: String(parsed.lastSync || '')
    };
  } catch (e) {
    return { url: '', autoSync: true, intervalSec: 45, lastSync: '' };
  }
}

function savePrMrpSyncConfigLocal(cfg) {
  localStorage.setItem(PRMRP_SYNC_CONFIG_KEY, JSON.stringify(cfg));
}

function getPrMrpStatusSelectClass(status) {
  switch (status) {
    case 'Done': return 'is-done';
    case 'PO': return 'is-po';
    case 'RFQ': return 'is-rfq';
    case 'Sudah Rilis': return 'is-rilis';
    default: return 'is-open';
  }
}

function updatePrMrpSyncUI(state = 'idle', message = '') {
  const dot = document.getElementById('prMrpSyncDot');
  const textEl = document.getElementById('prMrpSyncStatusText');
  const timeEl = document.getElementById('prMrpSyncLastTime');
  const cfg = getPrMrpSyncConfig();

  if (dot) {
    dot.className = 'prmrp-sync-dot';
    if (state === 'online') dot.classList.add('is-online');
    else if (state === 'syncing') dot.classList.add('is-syncing');
    else if (state === 'error') dot.classList.add('is-error');
  }
  if (textEl) {
    if (message) {
      textEl.innerHTML = message;
    } else if (!cfg.url) {
      textEl.innerHTML = 'Google Sheets belum terhubung. Klik <strong>Koneksi</strong> untuk menempelkan URL Web App Apps Script.';
    } else {
      textEl.innerHTML = cfg.autoSync
        ? `Terhubung ke <strong>DATABASE_PR</strong> • Auto-sync tiap <strong>${cfg.intervalSec} detik</strong>`
        : 'Terhubung ke <strong>DATABASE_PR</strong> • Auto-sync nonaktif';
    }
  }
  if (timeEl) {
    timeEl.textContent = cfg.lastSync ? `Sync terakhir: ${cfg.lastSync}` : '';
  }
}

window.openPrMrpSyncModal = function() {
  const cfg = getPrMrpSyncConfig();
  const urlEl = document.getElementById('prMrpSyncUrlInput');
  const autoEl = document.getElementById('prMrpSyncAutoCheck');
  const intEl = document.getElementById('prMrpSyncIntervalSelect');
  if (urlEl) urlEl.value = cfg.url;
  if (autoEl) autoEl.checked = cfg.autoSync;
  if (intEl) intEl.value = String(cfg.intervalSec);
  const backdrop = document.getElementById('prMrpSyncModalBackdrop');
  if (backdrop) backdrop.classList.add('open');
  if (window.lucide) lucide.createIcons();
};

window.closePrMrpSyncModal = function() {
  const backdrop = document.getElementById('prMrpSyncModalBackdrop');
  if (backdrop) backdrop.classList.remove('open');
};

window.savePrMrpSyncConfig = async function() {
  const url = (document.getElementById('prMrpSyncUrlInput')?.value || '').trim();
  const autoSync = Boolean(document.getElementById('prMrpSyncAutoCheck')?.checked);
  const intervalSec = Number(document.getElementById('prMrpSyncIntervalSelect')?.value || 45);
  if (url && !/^https:\/\/script\.google\.com\//i.test(url)) {
    if (typeof showToast === 'function') showToast('URL harus berupa Web App Google Apps Script (https://script.google.com/...).', true);
    return;
  }
  const prev = getPrMrpSyncConfig();
  savePrMrpSyncConfigLocal({ url, autoSync, intervalSec, lastSync: prev.lastSync });
  closePrMrpSyncModal();
  restartPrMrpAutoSync();
  if (url) {
    await window.syncPrMrpFromSheets({ silent: false });
  } else {
    updatePrMrpSyncUI('idle');
  }
};

window.disconnectPrMrpSync = function() {
  savePrMrpSyncConfigLocal({ url: '', autoSync: false, intervalSec: 45, lastSync: '' });
  restartPrMrpAutoSync();
  closePrMrpSyncModal();
  updatePrMrpSyncUI('idle');
  if (typeof showToast === 'function') showToast('Koneksi Google Sheets diputus.');
};

function mapSheetStatusToApp(rawStatus) {
  const s = String(rawStatus || '').trim().toLowerCase();
  if (!s) return 'Belum Rilis';
  if (s.includes('terima') || s.includes('done') || s.includes('closed') || s.includes('selesai')) return 'Done';
  if (s === 'po' || s.includes('po ')) return 'PO';
  if (s === 'cs' || s.includes('rfq') || s.includes('compare')) return 'RFQ';
  if (s.includes('sudah rilis') || s.includes('approved') || s.includes('rilis')) return 'Sudah Rilis';
  if (s === 'pr') return 'Belum Rilis';
  return normalizePrMrpStatus(rawStatus, '');
}

window.syncPrMrpFromSheets = async function({ silent = true } = {}) {
  const cfg = getPrMrpSyncConfig();
  if (!cfg.url) {
    if (!silent && typeof showToast === 'function') {
      showToast('Tempelkan URL Web App Apps Script terlebih dahulu.', true);
      window.openPrMrpSyncModal();
    }
    updatePrMrpSyncUI('idle');
    return false;
  }
  if (prMrpSyncInFlight) return false;
  prMrpSyncInFlight = true;
  updatePrMrpSyncUI('syncing', 'Menyinkronkan data dari <strong>DATABASE_PR</strong>...');

  try {
    const sep = cfg.url.includes('?') ? '&' : '?';
    const res = await fetch(`${cfg.url}${sep}t=${Date.now()}`, { method: 'GET', cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    if (!payload || !payload.ok || !Array.isArray(payload.items)) {
      throw new Error(payload?.error || 'Format JSON dari Apps Script tidak sesuai.');
    }

    ensurePrMrpState();
    const keepNonSheet = appState.prMrp.filter(x => x.source !== 'gsheets');
    const mapped = payload.items.map(r => {
      const notes = [r.catatan1, r.catatan2].filter(Boolean).join(' • ');
      return {
        id: `gs-${r.rowIndex || r.nomorPR || Math.random().toString(36).slice(2, 8)}`,
        source: 'gsheets',
        sheetRowIndex: Number(r.rowIndex) || null,
        type: 'PR',
        docNo: String(r.nomorPR || '-').trim(),
        itemNo: '',
        materialCode: '',
        description: String(r.description || '-').trim(),
        qty: '',
        uom: '',
        reqDate: parseExcelDateToIso(r.tanggal || ''),
        pgrp: '',
        tjo: '',
        poNumber: '',
        totalValue: 0,
        status: mapSheetStatusToApp(r.status),
        rawSheetStatus: String(r.status || ''),
        fileUrl: String(r.linkFoto || '').trim(),
        createdBy: '',
        note: notes
      };
    });

    appState.prMrp = [...mapped, ...keepNonSheet];
    if (typeof saveState === 'function') saveState();

    const nowTime = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    savePrMrpSyncConfigLocal({ ...cfg, lastSync: nowTime });
    updatePrMrpSyncUI('online');
    if (typeof renderPrMrpView === 'function') {
      renderPrMrpView((document.getElementById('globalSearch') || {}).value?.trim().toLowerCase() || '');
    }
    if (window.lucide) lucide.createIcons();
    if (!silent && typeof showToast === 'function') {
      showToast(`Berhasil sync ${mapped.length} baris PR dari Google Sheets.`);
    }
    return true;
  } catch (err) {
    console.error('PR/MRP Sheets sync error:', err);
    updatePrMrpSyncUI('error', `Gagal sync ke Sheets: ${err.message}`);
    if (!silent && typeof showToast === 'function') {
      showToast(`Gagal sync Google Sheets: ${err.message}`, true);
    }
    return false;
  } finally {
    prMrpSyncInFlight = false;
  }
};

window.updatePrMrpStatusInline = async function(itemId, newStatus) {
  ensurePrMrpState();
  const it = appState.prMrp.find(x => x.id === itemId);
  if (!it) return;
  it.status = newStatus;
  if (typeof saveState === 'function') saveState();
  if (typeof renderPrMrpView === 'function') {
    renderPrMrpView((document.getElementById('globalSearch') || {}).value?.trim().toLowerCase() || '');
  }
  if (window.lucide) lucide.createIcons();

  const cfg = getPrMrpSyncConfig();
  if (it.source === 'gsheets' && it.sheetRowIndex && cfg.url) {
    try {
      const sheetStatusMap = {
        'Belum Rilis': 'PR',
        'Sudah Rilis': 'Sudah Rilis',
        'RFQ': 'CS',
        'PO': 'PO',
        'Done': 'Terima Barang'
      };
      const payload = {
        action: 'update',
        rowIndex: it.sheetRowIndex,
        status: sheetStatusMap[newStatus] || newStatus
      };
      // text/plain avoids CORS preflight on Google Apps Script Web App
      await fetch(cfg.url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      if (typeof showToast === 'function') showToast(`Status ${it.docNo} diupdate ke ${newStatus} & dikirim ke Sheets.`);
    } catch (err) {
      if (typeof showToast === 'function') showToast(`Update lokal berhasil, gagal kirim ke Sheets: ${err.message}`, true);
    }
  } else if (typeof showToast === 'function') {
    showToast(`Status ${it.docNo} diubah ke ${newStatus}.`);
  }
};

function restartPrMrpAutoSync() {
  if (prMrpSyncTimer) {
    clearInterval(prMrpSyncTimer);
    prMrpSyncTimer = null;
  }
  const cfg = getPrMrpSyncConfig();
  if (cfg.url && cfg.autoSync) {
    prMrpSyncTimer = setInterval(() => {
      if (!document.hidden) window.syncPrMrpFromSheets({ silent: true });
    }, cfg.intervalSec * 1000);
  }
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    const cfg = getPrMrpSyncConfig();
    if (cfg.url && cfg.autoSync) {
      window.syncPrMrpFromSheets({ silent: true });
    }
  }
});

(function initPrMrpSheetsSync() {
  const boot = () => {
    const cfg = getPrMrpSyncConfig();
    updatePrMrpSyncUI(cfg.url ? 'online' : 'idle');
    restartPrMrpAutoSync();
    if (cfg.url && cfg.autoSync) {
      window.syncPrMrpFromSheets({ silent: true });
    }
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 500));
  } else {
    setTimeout(boot, 500);
  }
})();
