/* ============================================================================
- DASHBOARD KETAHANAN PANGAN TNI AU — SWA BHUWANA PAKSA
- File: script.js (Sinkronisasi Ekor untuk Sektor Peternakan & Perikanan)
- ============================================================================ */

const WORKER_API_URL = "https://ketahananpangantniangkatanudara.paban3sterau.workers.dev";

const FIREBASE_CONFIG = {
    // apiKey: "YOUR_API_KEY",
    // authDomain: "YOUR_PROJECT.firebaseapp.com",
    // databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
    // projectId: "YOUR_PROJECT_ID",
    // storageBucket: "YOUR_PROJECT.appspot.com",
    // messagingSenderId: "YOUR_SENDER_ID",
    // appId: "YOUR_APP_ID"
};
const FIREBASE_DB_PATH = "ketahanan_pangan_tniau_v2";
const LOCAL_STORAGE_KEY = "ketahanan_pangan_tniau_data_v2";

const DATA_WILAYAH_LANUD = {
    "KODAU I": {
        "Lanud Halim Perdanakusuma (Jakarta)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" },
            { sektor: "Pertanian", komoditas: "Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Atang Sendjaja (Bogor)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" },
            { sektor: "Perikanan", komoditas: "Ikan Nila", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Husein Sastranegara (Bandung)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Roesmin Nurjadin (Pekanbaru)": [
            { sektor: "Pertanian", komoditas: "Jagung Hibrida", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Supadio (Pontianak)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Suryadarma (Kalijati)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Soewondo (Medan)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Raden Sadjad (Ranai)": [
            { sektor: "Pertanian", komoditas: "Hortikultura & Umbi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sulaiman (Bandung)": [
            { sektor: "Pertanian", komoditas: "Sayuran Hidroponik", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Iskandar Muda (Aceh)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sri Mulyono Herlambang (Palembang)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sutan Sjahrir (Padang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Cabai", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Raja Haji Fisabilillah (Tanjung Pinang)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Cabai", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Wiriadinata (Tasikmalaya)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Maimun Saleh (Sabang)": [
            { sektor: "Pertanian", komoditas: "Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud H.A.S. Hanandjoeddin (Tanjung Pandan)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Hang Nadim (Batam)": [
            { sektor: "Pertanian", komoditas: "Sayuran Hidroponik", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Pangeran M. Bun Yamin (Lampung)": [
            { sektor: "Pertanian", komoditas: "Singkong & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Harry Hadisoemantri (Singkawang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sugiri Sukani (Majalengka)": [
            { sektor: "Pertanian", komoditas: "Padi & Tebu", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Iskandar (Pangkalan Bun)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Ageng Tirtayasa (Serang)": [
            { sektor: "Pertanian", komoditas: "Padi & Palawija", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Saleh Basarah (Rumpin Bogor)": [
            { sektor: "Pertanian", komoditas: "Jagung & Singkong", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ]
    },
    "KODAU II": {
        "Lanud Iswahjudi (Madiun)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Abdulrachman Saleh (Malang)": [
            { sektor: "Pertanian", komoditas: "Padi & Tebu", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Hasanuddin (Makassar)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sam Ratulangi (Manado)": [
            { sektor: "Pertanian", komoditas: "Jagung & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud El Tari (Kupang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Kacang Tanah", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Adisutjipto (Yogyakarta)": [
            { sektor: "Pertanian", komoditas: "Padi & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Adi Soemarmo (Surakarta)": [
            { sektor: "Pertanian", komoditas: "Padi & Palawija", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Anang Busra (Tarakan)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Muljono (Surabaya)": [
            { sektor: "Perikanan", komoditas: "Ikan Nila", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Dhomber (Balikpapan)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud I Gusti Ngurah Rai (Bali)": [
            { sektor: "Pertanian", komoditas: "Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud TGKH. M. Zainuddin Abdul Madjid (Mataram)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sjamsudin Noor (Banjarmasin)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Haluoleo (Kendari)": [
            { sektor: "Pertanian", komoditas: "Jagung & Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Jenderal Besar Soedirman (Purbalingga)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ]
    },
    "KODAU III": {
        "Lanud Manuhua (Biak)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Umbi-umbian", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Silas Papare (Jayapura)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Pattimura (Ambon)": [
            { sektor: "Pertanian", komoditas: "Hortikultura & Umbi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Johannes Abraham Dimara (Merauke)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Leo Wattimena (Morotai)": [
            { sektor: "Pertanian", komoditas: "Jagung & Kelapa", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Yohanis Kapiyau (Timika)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Perikanan", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Dumatubun (Langgur)": [
            { sektor: "Pertanian", komoditas: "Umbi-umbian & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud IG. Dewanto (Saumlaki)": [
            { sektor: "Pertanian", komoditas: "Jagung & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
        ]
    }
};

const OPSI_SEKTOR = ["Pertanian", "Perkebunan", "Peternakan", "Perikanan"];
const SEKTOR_BER_EKOR = new Set(["Peternakan", "Perikanan"]);

const el = {
    jamWib: document.getElementById("jam-wib"),
    jamWita: document.getElementById("jam-wita"),
    jamWit: document.getElementById("jam-wit"),
    cardJamWib: document.getElementById("card-jam-wib"),
    cardJamWita: document.getElementById("card-jam-wita"),
    cardJamWit: document.getElementById("card-jam-wit"),
    tanggalOperasiHeader: document.getElementById("tanggal-operasi-header"),
    statusSinkron: document.getElementById("status-sinkron"),
    btnUpdateWaktu: document.getElementById("btn-update-waktu"),
    layoutUtama: document.getElementById("layout-utama"),
    btnToggleLebar: document.getElementById("btn-toggle-lebar"),
    judulForm: document.getElementById("judul-form"),
    form: document.getElementById("form-pangan"),
    kodau: document.getElementById("kodau"),
    lanud: document.getElementById("lanud"),
    tanggal: document.getElementById("tanggal"),
    pelapor: document.getElementById("pelapor"),
    btnTambahKomoditasRow: document.getElementById("btn-tambah-komoditas-row"),
    bulkList: document.getElementById("bulk-komoditas-list"),
    btnSimpanForm: document.getElementById("btn-simpan-form"),
    btnBatalEdit: document.getElementById("btn-batal-edit"),
    aktivitasTerbaru: document.getElementById("aktivitas-terbaru"),
    filterKodau: document.getElementById("filter-kodau"),
    filterLanud: document.getElementById("filter-lanud"),
    filterCari: document.getElementById("filter-cari"),
    kpiJumlah: document.getElementById("kpi-jumlah"),
    totalLuas: document.getElementById("total-luas"),
    totalHasil: document.getElementById("total-hasil"),
    outputTbody: document.getElementById("output-tbody"),
    btnDownloadExcel: document.getElementById("btn-download-excel")
};

let dbRef = null;
let stateRecords = [];
let editingLanudKey = null;
let recentHighlightKey = null;

function isSektorEkor(sektor) {
    return SEKTOR_BER_EKOR.has(String(sektor || "").trim());
}

function removeKVWorkerBadge() {
    document
        .querySelectorAll("#kv-status-badge, .kv-badge, .badge-kv-worker, [data-kv-worker], [id*='kv-worker'], [class*='kv-worker']")
        .forEach((node) => node.remove());

    Array.from(document.querySelectorAll("body *")).forEach((node) => {
        if (node.children.length === 0) {
            const text = (node.textContent || "").trim().toLowerCase();
            if (text.includes("terhubung kv worker")) {
                const container = node.closest("div, span, button, a, p, li, td, th") || node;
                container.remove();
            }
        }
    });
}

function formatClockForTimeZone(dateObj, timeZone) {
    return new Intl.DateTimeFormat("id-ID", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    })
        .format(dateObj)
        .replace(/\./g, ":");
}

function getTodayDateWIB() {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Jakarta",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());
    const map = {};
    parts.forEach((p) => { map[p.type] = p.value; });
    return `${map.year}-${map.month}-${map.day}`;
}

function getInitialStampWIB() {
    return `Data awal (${getTodayDateWIB()})`;
}

function getUpdateStampWIB() {
    return `${getTodayDateWIB()} ${formatClockForTimeZone(new Date(), "Asia/Jakarta")} WIB`;
}

function normalizeDateInput(val) {
    const raw = String(val ?? "").trim();
    if (!raw || raw === "-") return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
    const dmy = raw.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
    return "";
}

function formatDateDMY(val) {
    const raw = String(val ?? "").trim();
    if (!raw) return "-";
    const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (iso) return `${iso[3]}/${iso[2]}/${iso[1]}`;
    return raw;
}

function updateClocks() {
    const now = new Date();
    const wib = formatClockForTimeZone(now, "Asia/Jakarta");
    const wita = formatClockForTimeZone(now, "Asia/Makassar");
    const wit = formatClockForTimeZone(now, "Asia/Jayapura");

    if (el.jamWib) el.jamWib.textContent = wib;
    if (el.jamWita) el.jamWita.textContent = wita;
    if (el.jamWit) el.jamWit.textContent = wit;

    if (el.cardJamWib) el.cardJamWib.textContent = `${wib} WIB`;
    if (el.cardJamWita) el.cardJamWita.textContent = `${wita} WITA`;
    if (el.cardJamWit) el.cardJamWit.textContent = `${wit} WIT`;

    if (el.tanggalOperasiHeader) {
        el.tanggalOperasiHeader.textContent = new Intl.DateTimeFormat("id-ID", {
            timeZone: "Asia/Jakarta",
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        })
            .format(now)
            .toUpperCase();
    }
}

function makeLanudKey(kodau, lanud) {
    return `${kodau || ""}__${lanud || ""}`;
}

function parseNumber(val) {
    const num = parseFloat(String(val ?? "").replace(",", "."));
    return Number.isFinite(num) && num >= 0 ? num : 0;
}

function formatNumber(val) {
    const num = parseNumber(val);
    return Number.isInteger(num) ? String(num) : num.toLocaleString("id-ID", { maximumFractionDigits: 2 });
}

function escapeHtml(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function buildInitialRecords() {
    const today = getTodayDateWIB();
    const records = [];
    Object.entries(DATA_WILAYAH_LANUD).forEach(([kodau, lanudMap]) => {
        Object.entries(lanudMap).forEach(([lanud, komoditasArr]) => {
            komoditasArr.forEach((item, idx) => {
                records.push({
                    id: `${kodau}__${lanud}__${idx}`,
                    tanggal: today,
                    kodau,
                    lanud,
                    sektor: item.sektor || "Pertanian",
                    komoditas: item.komoditas || "",
                    masaTanam: normalizeDateInput(item.masaTanam),
                    masaPanen: normalizeDateInput(item.masaPanen),
                    luas: parseNumber(item.luas),
                    hasil: parseNumber(item.hasil),
                    ekor: parseNumber(item.ekor),
                    kondisi: item.kondisi || "Sesuai",
                    keterangan: item.keterangan || "",
                    pelapor: "Tim Satgas Hanpangan Satuan",
                    updateTerakhir: getInitialStampWIB(),
                    isUpdated: false,
                    updatedAtMs: 0
                });
            });
        });
    });
    return records;
}

function saveLocal() {
    try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateRecords));
    } catch (_) {}
}

function loadLocal() {
    try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length ? parsed : null;
    } catch (_) {
        return null;
    }
}

function setStatusBadge(label, isOnline = false) {
    if (!el.statusSinkron) return;
    el.statusSinkron.textContent = label || "Mode Lokal";
    el.statusSinkron.className = isOnline ? "status-badge online" : "status-badge";
    removeKVWorkerBadge();
}

function initFirebaseIfConfigured() {
    const hasFirebase =
        typeof firebase !== "undefined" &&
        FIREBASE_CONFIG &&
        FIREBASE_CONFIG.apiKey &&
        FIREBASE_CONFIG.databaseURL;

    if (!hasFirebase) return false;

    try {
        if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
        dbRef = firebase.database().ref(FIREBASE_DB_PATH);
        setStatusBadge("Terhubung Cloud", true);
        dbRef.on("value", (snap) => {
            const val = snap.val();
            if (val) {
                stateRecords = Array.isArray(val) ? val : Object.values(val);
                saveLocal();
            } else {
                stateRecords = loadLocal() || buildInitialRecords();
                dbRef.set(stateRecords);
            }
            renderAll();
        });
        return true;
    } catch (_) {
        return false;
    }
}

async function initStorage() {
    stateRecords = loadLocal() || buildInitialRecords();
    saveLocal();
    setStatusBadge("Mode Lokal", false);
    renderAll();

    if (initFirebaseIfConfigured()) return;
    if (!WORKER_API_URL) return;

    try {
        const res = await fetch(WORKER_API_URL, { method: "GET" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const remoteRecords = Array.isArray(data) ? data : data?.records;
        if (Array.isArray(remoteRecords) && remoteRecords.length > 0) {
            stateRecords = remoteRecords;
            saveLocal();
            renderAll();
        } else if (Array.isArray(remoteRecords) && remoteRecords.length === 0) {
            await fetch(WORKER_API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ records: stateRecords })
            });
        }
        setStatusBadge("Sinkron KV", true);
    } catch (_) {
        setStatusBadge("Mode Lokal", false);
    }
}

async function persistRecords(patchPayload = null) {
    saveLocal();
    if (dbRef) dbRef.set(stateRecords).catch(() => {});
    if (!WORKER_API_URL) return;

    try {
        const method = patchPayload ? "PATCH" : "POST";
        const body = patchPayload ? JSON.stringify(patchPayload) : JSON.stringify({ records: stateRecords });
        const res = await fetch(WORKER_API_URL, {
            method,
            headers: { "Content-Type": "application/json" },
            body
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatusBadge("Sinkron KV", true);
    } catch (_) {
        setStatusBadge("Mode Lokal", false);
    }
}

function populateLanudSelect(kodauValue, selectedLanud = "") {
    el.lanud.innerHTML = "";
    if (!kodauValue || !DATA_WILAYAH_LANUD[kodauValue]) {
        el.lanud.disabled = true;
        el.lanud.innerHTML = `<option value="">-- Pilih KODAU Terlebih Dahulu --</option>`;
        return;
    }
    el.lanud.disabled = false;
    el.lanud.innerHTML = `<option value="">-- Pilih Satuan / Lanud --</option>`;
    Object.keys(DATA_WILAYAH_LANUD[kodauValue]).forEach((lanudName) => {
        const opt = document.createElement("option");
        opt.value = lanudName;
        opt.textContent = lanudName;
        if (lanudName === selectedLanud) opt.selected = true;
        el.lanud.appendChild(opt);
    });
}

function syncCardSektorUI(card) {
    const sektorVal = card.querySelector(".bulk-sektor")?.value || "Pertanian";
    const isEkor = isSektorEkor(sektorVal);
    const ekorWrap = card.querySelector(".bulk-ekor-wrap");
    const ekorInput = card.querySelector(".bulk-ekor");
    const hasilLabel = card.querySelector(".bulk-hasil-label");

    if (ekorWrap) {
        ekorWrap.classList.toggle("is-highlighted", isEkor);
    }
    if (ekorInput) {
        ekorInput.dataset.activeSektor = isEkor ? sektorVal : "";
    }
    if (hasilLabel) {
        hasilLabel.textContent = isEkor
            ? `Hasil Panen / Produksi (Ton) • ${sektorVal}`
            : "Hasil Panen (Ton)";
    }
}

function createBulkCard(item = {}) {
    const card = document.createElement("div");
    const isTidakSesuai = item.kondisi === "Tidak Sesuai";
    const sektorAwal = item.sektor || "Pertanian";
    const isEkorAwal = isSektorEkor(sektorAwal);

    card.className = `bulk-item-card${isTidakSesuai ? " is-tidak-sesuai" : ""}`;

    const sektorOptions = OPSI_SEKTOR.map(
        (s) => `<option value="${s}" ${sektorAwal === s ? "selected" : ""}>${s}</option>`
    ).join("");

    card.innerHTML = `
        <div class="bulk-item-top">
            <input type="text" class="bulk-komoditas-nama" placeholder="Nama Komoditas (mis. Sapi, Nila, Padi)" value="${escapeHtml(item.komoditas || "")}" required>
            <select class="bulk-sektor" aria-label="Sektor">${sektorOptions}</select>
            <button type="button" class="btn-hapus-baris-bulk" title="Hapus komoditas">&times;</button>
        </div>
        <div class="bulk-kondisi-row">
            <select class="bulk-kondisi-lapangan" aria-label="Kondisi Lapangan">
                <option value="Sesuai" ${!isTidakSesuai ? "selected" : ""}>Sesuai</option>
                <option value="Tidak Sesuai" ${isTidakSesuai ? "selected" : ""}>Tidak Sesuai</option>
            </select>
            <input type="text" class="bulk-keterangan-lapangan" placeholder="Keterangan (opsional)" value="${escapeHtml(item.keterangan || "")}">
        </div>
        <div class="bulk-item-grid">
            <div class="bulk-mini-field">
                <label>Masa Tanam</label>
                <input type="date" class="bulk-masa-tanam" value="${escapeHtml(normalizeDateInput(item.masaTanam))}">
            </div>
            <div class="bulk-mini-field">
                <label>Masa Panen</label>
                <input type="date" class="bulk-masa-panen" value="${escapeHtml(normalizeDateInput(item.masaPanen))}">
            </div>
            <div class="bulk-mini-field">
                <label>Luas Lahan / Kolam (M)</label>
                <input type="number" step="any" min="0" class="bulk-luas" value="${parseNumber(item.luas)}">
            </div>
            <div class="bulk-mini-field">
                <label class="bulk-hasil-label">${isEkorAwal ? `Hasil Panen / Produksi (Ton) • ${sektorAwal}` : "Hasil Panen (Ton)"}</label>
                <input type="number" step="any" min="0" class="bulk-hasil" value="${parseNumber(item.hasil)}">
            </div>
            <div class="bulk-mini-field bulk-ekor-wrap${isEkorAwal ? " is-highlighted" : ""}">
                <label>Jumlah Populasi (Ekor)</label>
                <input type="number" step="1" min="0" class="bulk-ekor" placeholder="0 Ekor" value="${parseNumber(item.ekor)}">
            </div>
        </div>
    `;

    card.querySelector(".bulk-sektor").addEventListener("change", () => {
        syncCardSektorUI(card);
        refreshBulkTotalsBar();
    });

    card.querySelector(".bulk-kondisi-lapangan").addEventListener("change", (ev) => {
        card.classList.toggle("is-tidak-sesuai", ev.target.value === "Tidak Sesuai");
    });

    card.querySelector(".btn-hapus-baris-bulk").addEventListener("click", () => {
        card.remove();
        refreshBulkTotalsBar();
    });

    card.querySelectorAll(".bulk-luas, .bulk-hasil, .bulk-ekor").forEach((inp) => {
        inp.addEventListener("input", refreshBulkTotalsBar);
    });

    return card;
}

function refreshBulkTotalsBar() {
    const cards = Array.from(el.bulkList.querySelectorAll(".bulk-item-card"));
    const totalsBar = el.bulkList.querySelector(".bulk-totals-bar");
    if (!cards.length) {
        if (totalsBar) totalsBar.remove();
        if (!el.bulkList.querySelector(".bulk-empty")) {
            el.bulkList.innerHTML = `<p class="bulk-empty">Belum ada komoditas. Klik <strong>+ Komoditas</strong>.</p>`;
        }
        return;
    }

    let sumLuas = 0;
    let sumHasil = 0;
    let sumEkor = 0;
    cards.forEach((c) => {
        sumLuas += parseNumber(c.querySelector(".bulk-luas")?.value);
        sumHasil += parseNumber(c.querySelector(".bulk-hasil")?.value);
        sumEkor += parseNumber(c.querySelector(".bulk-ekor")?.value);
    });

    const bar = totalsBar || document.createElement("div");
    bar.className = "bulk-totals-bar";
    bar.innerHTML = `
        <span>Item: <strong>${cards.length}</strong></span>
        <span>Luas: <strong>${formatNumber(sumLuas)} M</strong></span>
        <span>Hasil: <strong>${formatNumber(sumHasil)} Ton</strong></span>
        <span>Ekor: <strong>${formatNumber(sumEkor)} Ekor</strong></span>
    `;
    if (!totalsBar) el.bulkList.prepend(bar);
}

function loadBulkKomoditasForLanud(kodau, lanud) {
    el.bulkList.innerHTML = "";
    if (!kodau || !lanud) {
        el.bulkList.innerHTML = `<p class="bulk-empty">Silakan pilih <strong>KODAU</strong> dan <strong>Satuan / Lanud</strong> terlebih dahulu.</p>`;
        return;
    }

    const existing = stateRecords.filter((r) => r.kodau === kodau && r.lanud === lanud);
    const sourceItems = existing.length ? existing : (DATA_WILAYAH_LANUD[kodau]?.[lanud] || []);

    if (existing.length) {
        if (existing[0].tanggal) el.tanggal.value = normalizeDateInput(existing[0].tanggal) || getTodayDateWIB();
        if (existing[0].pelapor && existing[0].pelapor !== "Tim Satgas Hanpangan Satuan") {
            el.pelapor.value = existing[0].pelapor;
        }
    }

    sourceItems.forEach((item) => el.bulkList.appendChild(createBulkCard(item)));
    refreshBulkTotalsBar();
}

function resetForm() {
    editingLanudKey = null;
    if (el.judulForm) el.judulForm.textContent = "Update Semua Komoditas Lanud";
    if (el.btnSimpanForm) el.btnSimpanForm.textContent = "Simpan Semua Komoditas Lanud";
    if (el.btnBatalEdit) el.btnBatalEdit.hidden = true;
    el.kodau.value = "";
    populateLanudSelect("");
    el.tanggal.value = getTodayDateWIB();
    el.pelapor.value = "";
    el.bulkList.innerHTML = `<p class="bulk-empty">Silakan pilih <strong>KODAU</strong> dan <strong>Satuan / Lanud</strong> terlebih dahulu.</p>`;
    renderAll();
}

function handleFormSubmit(e) {
    e.preventDefault();
    const kodau = el.kodau.value;
    const lanud = el.lanud.value;
    const tanggal = el.tanggal.value || getTodayDateWIB();
    const pelapor = (el.pelapor.value || "").trim();

    if (!kodau || !lanud || !pelapor) {
        alert("Lengkapi KODAU, Satuan / Lanud, dan Petugas Pelapor.");
        return;
    }

    const cards = Array.from(el.bulkList.querySelectorAll(".bulk-item-card"));
    if (!cards.length) {
        alert("Tambahkan minimal satu komoditas.");
        return;
    }

    const nowMs = Date.now();
    const stampWib = getUpdateStampWIB();
    const newLanudRecords = [];

    for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const komoditas = (card.querySelector(".bulk-komoditas-nama")?.value || "").trim();
        if (!komoditas) {
            alert(`Nama komoditas pada baris ke-${i + 1} wajib diisi.`);
            return;
        }
        const sektor = card.querySelector(".bulk-sektor")?.value || "Pertanian";
        const ekorVal = parseNumber(card.querySelector(".bulk-ekor")?.value);

        newLanudRecords.push({
            id: `${kodau}__${lanud}__${nowMs}__${i}`,
            tanggal,
            kodau,
            lanud,
            sektor,
            komoditas,
            masaTanam: normalizeDateInput(card.querySelector(".bulk-masa-tanam")?.value),
            masaPanen: normalizeDateInput(card.querySelector(".bulk-masa-panen")?.value),
            luas: parseNumber(card.querySelector(".bulk-luas")?.value),
            hasil: parseNumber(card.querySelector(".bulk-hasil")?.value),
            ekor: isSektorEkor(sektor) ? ekorVal : ekorVal,
            kondisi: card.querySelector(".bulk-kondisi-lapangan")?.value || "Sesuai",
            keterangan: (card.querySelector(".bulk-keterangan-lapangan")?.value || "").trim(),
            pelapor,
            updateTerakhir: stampWib,
            isUpdated: true,
            updatedAtMs: nowMs + i
        });
    }

    stateRecords = stateRecords.filter((r) => !(r.kodau === kodau && r.lanud === lanud)).concat(newLanudRecords);
    recentHighlightKey = makeLanudKey(kodau, lanud);
    editingLanudKey = null;

    if (el.btnBatalEdit) el.btnBatalEdit.hidden = true;
    if (el.judulForm) el.judulForm.textContent = "Update Semua Komoditas Lanud";
    if (el.btnSimpanForm) el.btnSimpanForm.textContent = "Simpan Semua Komoditas Lanud";

    persistRecords({ kodau, lanud, lanudRecords: newLanudRecords });
    renderAll();

    if (el.aktivitasTerbaru) {
        el.aktivitasTerbaru.innerHTML = `
            Update terbaru: <strong>${escapeHtml(lanud)}</strong> (${escapeHtml(kodau)}) — <strong>${newLanudRecords.length}</strong> komoditas disatukan dalam 1 baris &bull; Pelapor: <strong>${escapeHtml(pelapor)}</strong> &bull; <span>${escapeHtml(stampWib)}</span>
        `;
    }
}

function groupRecordsByLanud(records) {
    const map = new Map();

    records.forEach((rec) => {
        const key = makeLanudKey(rec.kodau, rec.lanud);
        if (!map.has(key)) {
            map.set(key, {
                key,
                kodau: rec.kodau,
                lanud: rec.lanud,
                tanggal: rec.tanggal || getTodayDateWIB(),
                pelapor: rec.pelapor || "Tim Satgas Hanpangan Satuan",
                updateTerakhir: rec.updateTerakhir || getInitialStampWIB(),
                isUpdated: Boolean(rec.isUpdated),
                updatedAtMs: Number(rec.updatedAtMs || 0),
                totalLuas: 0,
                totalHasil: 0,
                totalEkor: 0,
                items: []
            });
        }

        const grp = map.get(key);
        grp.items.push(rec);
        grp.totalLuas += parseNumber(rec.luas);
        grp.totalHasil += parseNumber(rec.hasil);
        grp.totalEkor += parseNumber(rec.ekor);
        if (rec.tanggal && rec.tanggal > grp.tanggal) grp.tanggal = rec.tanggal;
        if (rec.pelapor) grp.pelapor = rec.pelapor;
        if (Number(rec.updatedAtMs || 0) >= grp.updatedAtMs && rec.updateTerakhir) {
            grp.updatedAtMs = Number(rec.updatedAtMs || 0);
            grp.updateTerakhir = rec.updateTerakhir;
            grp.isUpdated = Boolean(rec.isUpdated);
        }
    });

    const kodauOrder = { "KODAU I": 1, "KODAU II": 2, "KODAU III": 3 };
    return Array.from(map.values()).sort((a, b) => {
        const ka = kodauOrder[a.kodau] ?? 99;
        const kb = kodauOrder[b.kodau] ?? 99;
        return ka !== kb ? ka - kb : a.lanud.localeCompare(b.lanud, "id");
    });
}

function getFilteredRecords() {
    const fKodau = el.filterKodau.value;
    const fLanud = el.filterLanud.value;
    const q = (el.filterCari.value || "").trim().toLowerCase();

    return stateRecords.filter((r) => {
        if (fKodau !== "ALL" && r.kodau !== fKodau) return false;
        if (fLanud !== "ALL" && r.lanud !== fLanud) return false;
        if (q) {
            const hay = `${r.kodau} ${r.lanud} ${r.sektor} ${r.komoditas} ${r.pelapor} ${r.keterangan} ${r.ekor || 0}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });
}

function populateFilterLanud() {
    const selectedKodau = el.filterKodau.value;
    const prevLanud = el.filterLanud.value;
    const lanudSet = new Set();

    Object.entries(DATA_WILAYAH_LANUD).forEach(([kodau, lanudMap]) => {
        if (selectedKodau === "ALL" || selectedKodau === kodau) {
            Object.keys(lanudMap).forEach((l) => lanudSet.add(l));
        }
    });
    stateRecords.forEach((r) => {
        if (selectedKodau === "ALL" || selectedKodau === r.kodau) {
            if (r.lanud) lanudSet.add(r.lanud);
        }
    });

    const sorted = Array.from(lanudSet).sort((a, b) => a.localeCompare(b, "id"));
    el.filterLanud.innerHTML = `<option value="ALL">Semua Lanud (${sorted.length})</option>`;
    sorted.forEach((l) => {
        const opt = document.createElement("option");
        opt.value = l;
        opt.textContent = l;
        if (l === prevLanud) opt.selected = true;
        el.filterLanud.appendChild(opt);
    });
}

function renderKPI(filteredRecords) {
    el.kpiJumlah.textContent = `${filteredRecords.length} Data`;
    el.totalLuas.textContent = `${formatNumber(filteredRecords.reduce((s, r) => s + parseNumber(r.luas), 0))} M`;
    el.totalHasil.textContent = `${formatNumber(filteredRecords.reduce((s, r) => s + parseNumber(r.hasil), 0))} Ton`;
}

function formatItemMetrics(it) {
    const hasilStr = `${formatNumber(it.hasil)} Ton`;
    const ekorNum = parseNumber(it.ekor);
    const showEkor = isSektorEkor(it.sektor) || ekorNum > 0;
    const ekorStr = showEkor ? ` &bull; <strong>${formatNumber(ekorNum)} Ekor</strong>` : "";
    return `${formatNumber(it.luas)} M &bull; ${hasilStr}${ekorStr}`;
}

function renderTable(groups) {
    el.outputTbody.innerHTML = "";
    if (!groups.length) {
        el.outputTbody.innerHTML = `<tr><td colspan="11" style="text-align:center; padding:16px;">Tidak ada data sesuai filter.</td></tr>`;
        return;
    }

    groups.forEach((grp, idx) => {
        const tr = document.createElement("tr");
        if (recentHighlightKey && grp.key === recentHighlightKey) tr.classList.add("row-recent");
        if (editingLanudKey && grp.key === editingLanudKey) tr.classList.add("row-editing");

        const sektorUnik = Array.from(new Set(grp.items.map((i) => i.sektor).filter(Boolean))).join(", ") || "-";
        const tanamUnik = Array.from(new Set(grp.items.map((i) => formatDateDMY(i.masaTanam)).filter((v) => v !== "-"))).join(", ") || "-";
        const panenUnik = Array.from(new Set(grp.items.map((i) => formatDateDMY(i.masaPanen)).filter((v) => v !== "-"))).join(", ") || "-";

        const chipsHtml = grp.items
            .map((it) => {
                const tidakSesuai = it.kondisi === "Tidak Sesuai";
                const ket = it.keterangan ? ` (${escapeHtml(it.keterangan)})` : "";
                return `<span class="komoditas-chip ${tidakSesuai ? "komoditas-chip-tidak-sesuai" : ""}">
                    <strong>${escapeHtml(it.komoditas)}</strong>: ${formatItemMetrics(it)}${ket}
                    ${tidakSesuai ? `<span class="badge-tidak-sesuai">Tidak Sesuai</span>` : ""}
                </span>`;
            })
            .join("");

        tr.innerHTML = `
            <td class="col-no">${idx + 1}</td>
            <td>${escapeHtml(formatDateDMY(grp.tanggal))}</td>
            <td>${escapeHtml(grp.kodau)}</td>
            <td><strong>${escapeHtml(grp.lanud)}</strong></td>
            <td>${escapeHtml(sektorUnik)}</td>
            <td><div class="komoditas-chips-wrap">${chipsHtml}</div></td>
            <td>${escapeHtml(tanamUnik)}</td>
            <td>${escapeHtml(panenUnik)}</td>
            <td class="editable-cell" contenteditable="true" data-group-key="${escapeHtml(grp.key)}" data-field="pelapor" title="Klik untuk edit pelapor">${escapeHtml(grp.pelapor)}</td>
            <td>${escapeHtml(grp.updateTerakhir)}</td>
            <td class="col-aksi">
                <div class="aksi-group">
                    <button type="button" class="btn-aksi-lanud">Update Lanud</button>
                    <button type="button" class="btn-hapus-lanud">Hapus</button>
                </div>
            </td>
        `;

        tr.querySelectorAll(".editable-cell").forEach((cell) => {
            cell.addEventListener("blur", () => {
                const rawVal = (cell.textContent || "").trim();
                const nowMs = Date.now();
                const stampWib = getUpdateStampWIB();

                const matching = stateRecords.filter((r) => makeLanudKey(r.kodau, r.lanud) === grp.key);
                if (!matching.length) return;

                const nextPelapor = rawVal || "Tim Satgas Hanpangan Satuan";
                matching.forEach((r) => {
                    r.pelapor = nextPelapor;
                    r.updateTerakhir = stampWib;
                    r.isUpdated = true;
                    r.updatedAtMs = nowMs;
                });

                recentHighlightKey = grp.key;
                persistRecords({ kodau: grp.kodau, lanud: grp.lanud, lanudRecords: matching });
                renderAll();
            });

            cell.addEventListener("keydown", (ev) => {
                if (ev.key === "Enter") {
                    ev.preventDefault();
                    cell.blur();
                }
            });
        });

        tr.querySelector(".btn-aksi-lanud").addEventListener("click", () => {
            editingLanudKey = grp.key;
            if (el.judulForm) el.judulForm.textContent = `Update Komoditas — ${grp.lanud}`;
            if (el.btnSimpanForm) el.btnSimpanForm.textContent = "Simpan Perubahan Lanud";
            if (el.btnBatalEdit) el.btnBatalEdit.hidden = false;
            el.kodau.value = grp.kodau;
            populateLanudSelect(grp.kodau, grp.lanud);
            el.tanggal.value = normalizeDateInput(grp.tanggal) || getTodayDateWIB();
            el.pelapor.value = grp.pelapor === "Tim Satgas Hanpangan Satuan" ? "" : grp.pelapor;
            loadBulkKomoditasForLanud(grp.kodau, grp.lanud);
            renderAll();
            document.getElementById("bagian-input")?.scrollIntoView({ behavior: "smooth" });
        });

        tr.querySelector(".btn-hapus-lanud").addEventListener("click", () => {
            if (!confirm(`Hapus seluruh data komoditas pada ${grp.lanud}?`)) return;
            stateRecords = stateRecords.filter((item) => makeLanudKey(item.kodau, item.lanud) !== grp.key);
            if (editingLanudKey === grp.key) resetForm();
            persistRecords({ kodau: grp.kodau, lanud: grp.lanud, lanudRecords: [] });
            renderAll();
        });

        el.outputTbody.appendChild(tr);
    });
}

function renderAll() {
    const filtered = getFilteredRecords();
    const groups = groupRecordsByLanud(filtered);
    renderKPI(filtered);
    renderTable(groups);
    removeKVWorkerBadge();
}

function downloadExcel() {
    if (typeof XLSX === "undefined") return;
    const rows = getFilteredRecords().map((r, idx) => ({
        No: idx + 1,
        Tanggal: formatDateDMY(r.tanggal),
        KODAU: r.kodau,
        Lanud: r.lanud,
        Sektor: r.sektor,
        Komoditas: r.komoditas,
        "Masa Tanam": formatDateDMY(r.masaTanam),
        "Masa Panen": formatDateDMY(r.masaPanen),
        "Luas (M)": parseNumber(r.luas),
        "Hasil Panen (Ton)": parseNumber(r.hasil),
        "Jumlah (Ekor)": parseNumber(r.ekor),
        Kondisi: r.kondisi || "Sesuai",
        Keterangan: r.keterangan || "",
        Pelapor: r.pelapor,
        "Update Terakhir": r.updateTerakhir
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Ketahanan Pangan");
    XLSX.writeFile(wb, `Ketahanan_Pangan_TNI_AU_${getTodayDateWIB()}.xlsx`);
}

document.addEventListener("DOMContentLoaded", () => {
    removeKVWorkerBadge();
    new MutationObserver(removeKVWorkerBadge).observe(document.body, { childList: true, subtree: true });

    updateClocks();
    setInterval(updateClocks, 1000);

    if (el.btnUpdateWaktu) el.btnUpdateWaktu.addEventListener("click", updateClocks);
    if (el.tanggal && !el.tanggal.value) el.tanggal.value = getTodayDateWIB();

    el.kodau.addEventListener("change", () => {
        populateLanudSelect(el.kodau.value);
        loadBulkKomoditasForLanud(el.kodau.value, "");
    });
    el.lanud.addEventListener("change", () => {
        loadBulkKomoditasForLanud(el.kodau.value, el.lanud.value);
    });

    if (el.btnTambahKomoditasRow) {
        el.btnTambahKomoditasRow.addEventListener("click", () => {
            el.bulkList.querySelector(".bulk-empty")?.remove();
            el.bulkList.appendChild(createBulkCard({ kondisi: "Sesuai", sektor: "Pertanian", luas: 0, hasil: 0, ekor: 0 }));
            refreshBulkTotalsBar();
        });
    }

    el.form.addEventListener("submit", handleFormSubmit);
    if (el.btnBatalEdit) el.btnBatalEdit.addEventListener("click", resetForm);

    el.filterKodau.addEventListener("change", () => {
        populateFilterLanud();
        renderAll();
    });
    el.filterLanud.addEventListener("change", renderAll);
    el.filterCari.addEventListener("input", renderAll);

    if (el.btnToggleLebar && el.layoutUtama) {
        el.btnToggleLebar.addEventListener("click", () => {
            const expanded = el.layoutUtama.classList.toggle("is-expanded");
            el.btnToggleLebar.setAttribute("aria-pressed", String(expanded));
            el.btnToggleLebar.textContent = expanded ? "Kecilkan Tabel" : "Perlebar Tabel";
        });
    }

    if (el.btnDownloadExcel) el.btnDownloadExcel.addEventListener("click", downloadExcel);

    populateFilterLanud();
    initStorage();
});
