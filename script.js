/* ============================================================================
   DASHBOARD KETAHANAN PANGAN TNI AU — MARKAS BESAR TNI ANGKATAN UDARA
   File: script.js
   ============================================================================ */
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
const INSTANSI_UTAMA = "Markas Besar TNI Angkatan Udara";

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
const SEKTOR_TANPA_EKOR = new Set(["Pertanian", "Perkebunan"]);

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
    totalEkor: document.getElementById("total-ekor"),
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

function isSektorTanpaEkor(sektor) {
    return SEKTOR_TANPA_EKOR.has(String(sektor || "").trim());
}

function getSektorSlug(sektor) {
    const clean = String(sektor || "Pertanian").trim().toLowerCase();
    if (["pertanian", "perkebunan", "peternakan", "perikanan"].includes(clean)) {
        return `sektor-${clean}`;
    }
    return "sektor-pertanian";
}

function parseNumber(val) {
    const num = parseFloat(String(val ?? "").replace(",", "."));
    return Number.isFinite(num) && num >= 0 ? num : 0;
}

function sanitizeEkorBySektor(sektor, ekorVal) {
    if (isSektorTanpaEkor(sektor)) return 0;
    return Math.round(parseNumber(ekorVal));
}

function sanitizeRecordsList(records) {
    if (!Array.isArray(records)) return [];
    return records.map((rec) => {
        const sektor = String(rec.sektor || "Pertanian").trim();
        return {
            ...rec,
            sektor,
            luas: parseNumber(rec.luas),
            hasil: parseNumber(rec.hasil),
            ekor: sanitizeEkorBySektor(sektor, rec.ekor)
        };
    });
}

function removeHiddenBadges() {
    document
        .querySelectorAll(
            "#kv-status-badge, .kv-badge, .badge-kv-worker, [data-kv-worker], [id*='kv-worker'], [class*='kv-worker'], .badge-sterau-highlight"
        )
        .forEach((node) => node.remove());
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
                const sektor = item.sektor || "Pertanian";
                records.push({
                    id: `${kodau}__${lanud}__${idx}`,
                    tanggal: today,
                    kodau,
                    lanud,
                    sektor,
                    komoditas: item.komoditas || "",
                    masaTanam: normalizeDateInput(item.masaTanam),
                    masaPanen: normalizeDateInput(item.masaPanen),
                    luas: parseNumber(item.luas),
                    hasil: parseNumber(item.hasil),
                    ekor: sanitizeEkorBySektor(sektor, item.ekor),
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
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(sanitizeRecordsList(stateRecords)));
    } catch (_) {}
}

function loadLocal() {
    try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length ? sanitizeRecordsList(parsed) : null;
    } catch (_) {
        return null;
    }
}

function setStatusBadge(label, isOnline = false) {
    if (!el.statusSinkron) return;
    el.statusSinkron.textContent = label || "Mode Lokal";
    el.statusSinkron.className = isOnline ? "status-badge online" : "status-badge";
    removeHiddenBadges();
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
                const rawList = Array.isArray(val) ? val : Object.values(val);
                stateRecords = sanitizeRecordsList(rawList);
                saveLocal();
            } else {
                stateRecords = sanitizeRecordsList(loadLocal() || buildInitialRecords());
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
            stateRecords = sanitizeRecordsList(remoteRecords);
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
    stateRecords = sanitizeRecordsList(stateRecords);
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

function populateFilterLanudSelect(kodauValue = "ALL") {
    if (!el.filterLanud) return;
    const prev = el.filterLanud.value;
    el.filterLanud.innerHTML = `<option value="ALL">Semua Lanud</option>`;
    const lanudSet = new Set();
    if (kodauValue && kodauValue !== "ALL" && DATA_WILAYAH_LANUD[kodauValue]) {
        Object.keys(DATA_WILAYAH_LANUD[kodauValue]).forEach((l) => lanudSet.add(l));
    } else {
        Object.values(DATA_WILAYAH_LANUD).forEach((lanudMap) => {
            Object.keys(lanudMap).forEach((l) => lanudSet.add(l));
        });
    }
    Array.from(lanudSet).forEach((lanudName) => {
        const opt = document.createElement("option");
        opt.value = lanudName;
        opt.textContent = lanudName;
        el.filterLanud.appendChild(opt);
    });
    if (prev && Array.from(el.filterLanud.options).some((o) => o.value === prev)) {
        el.filterLanud.value = prev;
    } else {
        el.filterLanud.value = "ALL";
    }
}

function syncCardSektorUI(card) {
    if (!card) return;
    const sektorSelect = card.querySelector(".bulk-sektor");
    const sektorVal = sektorSelect ? sektorSelect.value : "Pertanian";
    const isEkor = isSektorEkor(sektorVal);
    const isLocked = isSektorTanpaEkor(sektorVal);
    const ekorWrap = card.querySelector(".bulk-ekor-wrap");
    const ekorInput = card.querySelector(".bulk-ekor");
    const ekorHint = card.querySelector(".bulk-ekor-hint");
    const hasilLabel = card.querySelector(".bulk-hasil-label");
    card.classList.toggle("is-ekor-locked", isLocked);
    if (ekorWrap) {
        ekorWrap.classList.toggle("is-highlighted", isEkor);
        ekorWrap.classList.toggle("is-ekor-disabled", isLocked);
    }
    if (ekorInput) {
        ekorInput.dataset.activeSektor = isEkor ? sektorVal : "";
        if (isLocked) {
            ekorInput.value = "0";
            ekorInput.disabled = true;
            ekorInput.readOnly = true;
            ekorInput.setAttribute("disabled", "disabled");
            ekorInput.setAttribute("aria-disabled", "true");
        } else {
            ekorInput.disabled = false;
            ekorInput.readOnly = false;
            ekorInput.removeAttribute("disabled");
            ekorInput.removeAttribute("aria-disabled");
        }
    }
    if (ekorHint) {
        ekorHint.textContent = isEkor ? `Satuan populasi aktif untuk ${sektorVal}` : "";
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
    const isLockedAwal = isSektorTanpaEkor(sektorAwal);
    const ekorAwal = sanitizeEkorBySektor(sektorAwal, item.ekor);
    card.className = `bulk-item-card${isTidakSesuai ? " is-tidak-sesuai" : ""}${isLockedAwal ? " is-ekor-locked" : ""}`;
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
                <label class="bulk-hasil-label">Hasil Panen (Ton)</label>
                <input type="number" step="any" min="0" class="bulk-hasil" value="${parseNumber(item.hasil)}">
            </div>
            <div class="bulk-mini-field bulk-ekor-wrap">
                <label>Jumlah Populasi (Ekor)</label>
                <input type="number" step="1" min="0" class="bulk-ekor" placeholder="0 Ekor" value="${ekorAwal}">
                <small class="bulk-ekor-hint"></small>
            </div>
        </div>
    `;
    const sektorSelect = card.querySelector(".bulk-sektor");
    const ekorInput = card.querySelector(".bulk-ekor");
    sektorSelect.addEventListener("change", () => {
        syncCardSektorUI(card);
        refreshBulkTotalsBar();
    });
    if (ekorInput) {
        ekorInput.addEventListener("input", () => {
            if (isSektorTanpaEkor(sektorSelect.value)) {
                ekorInput.value = "0";
            }
            refreshBulkTotalsBar();
        });
    }
    card.querySelector(".bulk-kondisi-lapangan").addEventListener("change", (ev) => {
        card.classList.toggle("is-tidak-sesuai", ev.target.value === "Tidak Sesuai");
    });
    card.querySelector(".btn-hapus-baris-bulk").addEventListener("click", () => {
        card.remove();
        refreshBulkTotalsBar();
    });
    card.querySelectorAll(".bulk-luas, .bulk-hasil").forEach((inp) => {
        inp.addEventListener("input", refreshBulkTotalsBar);
    });
    syncCardSektorUI(card);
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
        syncCardSektorUI(c);
        const sektor = c.querySelector(".bulk-sektor")?.value || "Pertanian";
        sumLuas += parseNumber(c.querySelector(".bulk-luas")?.value);
        sumHasil += parseNumber(c.querySelector(".bulk-hasil")?.value);
        sumEkor += sanitizeEkorBySektor(sektor, c.querySelector(".bulk-ekor")?.value);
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
        syncCardSektorUI(card);
        const komoditas = (card.querySelector(".bulk-komoditas-nama")?.value || "").trim();
        if (!komoditas) {
            alert(`Nama komoditas pada baris ke-${i + 1} wajib diisi.`);
            return;
        }
        const sektor = card.querySelector(".bulk-sektor")?.value || "Pertanian";
        const ekorVal = sanitizeEkorBySektor(sektor, card.querySelector(".bulk-ekor")?.value);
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
            ekor: ekorVal,
            kondisi: card.querySelector(".bulk-kondisi-lapangan")?.value || "Sesuai",
            keterangan: (card.querySelector(".bulk-keterangan-lapangan")?.value || "").trim(),
            pelapor,
            updateTerakhir: stampWib,
            isUpdated: true,
            updatedAtMs: nowMs + i
        });
    }
    stateRecords = sanitizeRecordsList(
        stateRecords.filter((r) => !(r.kodau === kodau && r.lanud === lanud)).concat(newLanudRecords)
    );
    recentHighlightKey = makeLanudKey(kodau, lanud);
    editingLanudKey = null;
    if (el.btnBatalEdit) el.btnBatalEdit.hidden = true;
    if (el.judulForm) el.judulForm.textContent = "Update Semua Komoditas Lanud";
    if (el.btnSimpanForm) el.btnSimpanForm.textContent = "Simpan Semua Komoditas Lanud";
    persistRecords({ kodau, lanud, lanudRecords: newLanudRecords });
    renderAll();
    if (el.aktivitasTerbaru) {
        el.aktivitasTerbaru.innerHTML = `
            Update terbaru ke <strong>${escapeHtml(INSTANSI_UTAMA)}</strong>: <strong>${escapeHtml(lanud)}</strong> (${escapeHtml(kodau)}) — <strong>${newLanudRecords.length}</strong> komoditas disusun lurus per baris &bull; Pelapor: <strong>${escapeHtml(pelapor)}</strong> &bull; <span>${escapeHtml(stampWib)}</span>
        `;
    }
}

function getFilteredRecords() {
    const fKodau = el.filterKodau?.value || "ALL";
    const fLanud = el.filterLanud?.value || "ALL";
    const q = (el.filterCari?.value || "").trim().toLowerCase();
    return stateRecords.filter((r) => {
        if (fKodau !== "ALL" && r.kodau !== fKodau) return false;
        if (fLanud !== "ALL" && r.lanud !== fLanud) return false;
        if (q) {
            const hay = `${r.kodau} ${r.lanud} ${r.sektor} ${r.komoditas} ${r.pelapor} ${r.kondisi || ""} ${r.keterangan || ""}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });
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
                maxUpdatedAtMs: parseNumber(rec.updatedAtMs),
                items: []
            });
        }
        const grp = map.get(key);
        grp.items.push({
            ...rec,
            ekor: sanitizeEkorBySektor(rec.sektor, rec.ekor)
        });
        const recMs = parseNumber(rec.updatedAtMs);
        if (recMs >= grp.maxUpdatedAtMs) {
            grp.maxUpdatedAtMs = recMs;
            if (rec.tanggal) grp.tanggal = rec.tanggal;
            if (rec.pelapor) grp.pelapor = rec.pelapor;
            if (rec.updateTerakhir) grp.updateTerakhir = rec.updateTerakhir;
        }
        if (rec.isUpdated) grp.isUpdated = true;
    });
    const groups = Array.from(map.values());
    groups.sort((a, b) => {
        const orderKodau = ["KODAU I", "KODAU II", "KODAU III"];
        const ka = orderKodau.indexOf(a.kodau);
        const kb = orderKodau.indexOf(b.kodau);
        if (ka !== kb) return (ka === -1 ? 99 : ka) - (kb === -1 ? 99 : kb);
        return String(a.lanud).localeCompare(String(b.lanud), "id");
    });
    return groups;
}

function updateKpiSummary(filteredRecords) {
    let totalLuas = 0;
    let totalHasil = 0;
    let totalEkor = 0;
    filteredRecords.forEach((r) => {
        totalLuas += parseNumber(r.luas);
        totalHasil += parseNumber(r.hasil);
        totalEkor += sanitizeEkorBySektor(r.sektor, r.ekor);
    });
    if (el.kpiJumlah) el.kpiJumlah.textContent = `${filteredRecords.length} Data`;
    if (el.totalLuas) el.totalLuas.textContent = `${formatNumber(totalLuas)} M`;
    if (el.totalHasil) el.totalHasil.textContent = `${formatNumber(totalHasil)} Ton`;
    if (el.totalEkor) el.totalEkor.textContent = `${formatNumber(totalEkor)} Ekor`;
}

function renderTable(groups) {
    if (!el.outputTbody) return;
    el.outputTbody.innerHTML = "";
    if (!groups.length) {
        el.outputTbody.innerHTML = `<tr><td colspan="12" style="text-align:center; padding:18px;">Tidak ada data yang sesuai dengan filter.</td></tr>`;
        return;
    }
    groups.forEach((grp, idx) => {
        const tr = document.createElement("tr");
        if (recentHighlightKey && grp.key === recentHighlightKey) {
            tr.classList.add("row-highlight");
        }

        const sektorStackHtml = `
            <div class="aligned-stack">
                ${grp.items
                    .map((it) => {
                        const sektorSlug = getSektorSlug(it.sektor);
                        return `
                            <div class="aligned-row-slot sektor-slot">
                                <span class="sektor-badge-row ${sektorSlug}">${escapeHtml(it.sektor)}</span>
                            </div>
                        `;
                    })
                    .join("")}
            </div>
        `;

        const komoditasStackHtml = `
            <div class="aligned-stack">
                ${grp.items
                    .map((it, itemIdx) => {
                        const sektorSlug = getSektorSlug(it.sektor);
                        const showEkor = isSektorEkor(it.sektor);
                        const ekorBadge = showEkor
                            ? `<span class="metric-chip">Populasi: ${formatNumber(it.ekor)} Ekor</span>`
                            : "";
                        const numLabel = String(itemIdx + 1).padStart(2, "0");
                        return `
                            <div class="aligned-row-slot komoditas-slot ${sektorSlug}">
                                <div class="komoditas-head-row">
                                    <div class="komoditas-name-wrap">
                                        <span class="komoditas-num">${numLabel}</span>
                                        <span class="komoditas-name" title="${escapeHtml(it.komoditas)}">${escapeHtml(it.komoditas)}</span>
                                    </div>
                                    <span class="komoditas-sektor-pill">${escapeHtml(it.sektor)}</span>
                                </div>
                                <div class="komoditas-metrics-row">
                                    <span class="metric-chip">Luas: ${formatNumber(it.luas)} M</span>
                                    <span class="metric-chip">Hasil: ${formatNumber(it.hasil)} Ton</span>
                                    ${ekorBadge}
                                </div>
                            </div>
                        `;
                    })
                    .join("")}
            </div>
        `;

        const masaTanamStackHtml = `
            <div class="aligned-stack">
                ${grp.items
                    .map((it) => `
                        <div class="aligned-row-slot date-slot">
                            <span class="date-pill-val">${escapeHtml(formatDateDMY(it.masaTanam))}</span>
                        </div>
                    `)
                    .join("")}
            </div>
        `;

        const masaPanenStackHtml = `
            <div class="aligned-stack">
                ${grp.items
                    .map((it) => `
                        <div class="aligned-row-slot date-slot">
                            <span class="date-pill-val">${escapeHtml(formatDateDMY(it.masaPanen))}</span>
                        </div>
                    `)
                    .join("")}
            </div>
        `;

        const kondisiStackHtml = `
            <div class="aligned-stack">
                ${grp.items
                    .map((it) => {
                        const isTidak = it.kondisi === "Tidak Sesuai";
                        const badgeClass = isTidak ? "is-tidak-sesuai" : "is-sesuai";
                        const ket = (it.keterangan || "").trim();
                        return `
                            <div class="aligned-row-slot kondisi-slot">
                                <span class="kondisi-pill ${badgeClass}">${escapeHtml(it.kondisi || "Sesuai")}</span>
                                <span class="kondisi-ket-text" title="${escapeHtml(ket || "-")}">${escapeHtml(ket || "-")}</span>
                            </div>
                        `;
                    })
                    .join("")}
            </div>
        `;

        tr.innerHTML = `
            <td class="col-no">${idx + 1}</td>
            <td>${escapeHtml(formatDateDMY(grp.tanggal))}</td>
            <td><span class="kodau-pill">${escapeHtml(grp.kodau)}</span></td>
            <td>
                <span class="lanud-title">${escapeHtml(grp.lanud)}</span>
                <span class="lanud-sub-count">${grp.items.length} Komoditas</span>
            </td>
            <td class="td-aligned-stack">${sektorStackHtml}</td>
            <td class="td-aligned-stack">${komoditasStackHtml}</td>
            <td class="td-aligned-stack">${masaTanamStackHtml}</td>
            <td class="td-aligned-stack">${masaPanenStackHtml}</td>
            <td class="td-aligned-stack">${kondisiStackHtml}</td>
            <td class="editable-pelapor" contenteditable="true" data-kodau="${escapeHtml(grp.kodau)}" data-lanud="${escapeHtml(grp.lanud)}" title="Klik untuk mengedit pelapor">${escapeHtml(grp.pelapor)}</td>
            <td>${escapeHtml(grp.updateTerakhir)}</td>
            <td class="col-aksi">
                <button type="button" class="btn-sync-top btn-edit-lanud" data-kodau="${escapeHtml(grp.kodau)}" data-lanud="${escapeHtml(grp.lanud)}">Update Lanud</button>
            </td>
        `;
        el.outputTbody.appendChild(tr);
    });

    el.outputTbody.querySelectorAll(".btn-edit-lanud").forEach((btn) => {
        btn.addEventListener("click", () => {
            const kodauVal = btn.dataset.kodau;
            const lanudVal = btn.dataset.lanud;
            editingLanudKey = makeLanudKey(kodauVal, lanudVal);
            if (el.judulForm) el.judulForm.textContent = `Update Komoditas — ${lanudVal}`;
            if (el.btnSimpanForm) el.btnSimpanForm.textContent = "Simpan Perubahan Lanud";
            if (el.btnBatalEdit) el.btnBatalEdit.hidden = false;
            el.kodau.value = kodauVal;
            populateLanudSelect(kodauVal, lanudVal);
            loadBulkKomoditasForLanud(kodauVal, lanudVal);
            document.getElementById("bagian-input")?.scrollIntoView({ behavior: "smooth" });
        });
    });

    el.outputTbody.querySelectorAll(".editable-pelapor").forEach((cell) => {
        cell.addEventListener("blur", () => {
            const newPelapor = (cell.textContent || "").trim();
            if (!newPelapor) return;
            const kVal = cell.dataset.kodau;
            const lVal = cell.dataset.lanud;
            const stamp = getUpdateStampWIB();
            let changed = false;
            stateRecords = stateRecords.map((r) => {
                if (r.kodau === kVal && r.lanud === lVal && r.pelapor !== newPelapor) {
                    changed = true;
                    return { ...r, pelapor: newPelapor, updateTerakhir: stamp, isUpdated: true, updatedAtMs: Date.now() };
                }
                return r;
            });
            if (changed) {
                persistRecords();
                renderAll();
            }
        });
    });
}

function renderAll() {
    removeHiddenBadges();
    const filtered = getFilteredRecords();
    const groups = groupRecordsByLanud(filtered);
    updateKpiSummary(filtered);
    renderTable(groups);
}

function downloadExcel() {
    if (typeof XLSX === "undefined") {
        alert("Library Excel (XLSX) belum termuat.");
        return;
    }
    const filtered = getFilteredRecords();
    const rows = filtered.map((r, i) => ({
        No: i + 1,
        Tanggal: formatDateDMY(r.tanggal),
        KODAU: r.kodau,
        Lanud: r.lanud,
        Sektor: r.sektor,
        Komoditas: r.komoditas,
        "Luas (M)": parseNumber(r.luas),
        "Hasil (Ton)": parseNumber(r.hasil),
        "Populasi (Ekor)": sanitizeEkorBySektor(r.sektor, r.ekor),
        "Masa Tanam": formatDateDMY(r.masaTanam),
        "Masa Panen": formatDateDMY(r.masaPanen),
        Kondisi: r.kondisi || "Sesuai",
        Keterangan: r.keterangan || "",
        Pelapor: r.pelapor || "",
        "Update Terakhir": r.updateTerakhir || ""
    }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Ketahanan Pangan Mabes AU");
    XLSX.writeFile(wb, `Ketahanan_Pangan_Mabes_TNI_AU_${getTodayDateWIB()}.xlsx`);
}

function bindEvents() {
    if (el.btnUpdateWaktu) el.btnUpdateWaktu.addEventListener("click", updateClocks);
    if (el.btnToggleLebar && el.layoutUtama) {
        el.btnToggleLebar.addEventListener("click", () => {
            const expanded = el.layoutUtama.classList.toggle("table-expanded");
            el.btnToggleLebar.setAttribute("aria-pressed", String(expanded));
            el.btnToggleLebar.textContent = expanded ? "Normalisasi Tabel" : "Perlebar Tabel";
        });
    }
    if (el.kodau) {
        el.kodau.addEventListener("change", () => {
            populateLanudSelect(el.kodau.value);
            loadBulkKomoditasForLanud(el.kodau.value, "");
        });
    }
    if (el.lanud) {
        el.lanud.addEventListener("change", () => {
            loadBulkKomoditasForLanud(el.kodau.value, el.lanud.value);
        });
    }
    if (el.btnTambahKomoditasRow) {
        el.btnTambahKomoditasRow.addEventListener("click", () => {
            const emptyMsg = el.bulkList.querySelector(".bulk-empty");
            if (emptyMsg) emptyMsg.remove();
            const card = createBulkCard({ sektor: "Pertanian", komoditas: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" });
            el.bulkList.appendChild(card);
            refreshBulkTotalsBar();
        });
    }
    if (el.form) el.form.addEventListener("submit", handleFormSubmit);
    if (el.btnBatalEdit) el.btnBatalEdit.addEventListener("click", resetForm);
    if (el.filterKodau) {
        el.filterKodau.addEventListener("change", () => {
            populateFilterLanudSelect(el.filterKodau.value);
            renderAll();
        });
    }
    if (el.filterLanud) el.filterLanud.addEventListener("change", renderAll);
    if (el.filterCari) el.filterCari.addEventListener("input", renderAll);
    if (el.btnDownloadExcel) el.btnDownloadExcel.addEventListener("click", downloadExcel);
}

document.addEventListener("DOMContentLoaded", () => {
    removeHiddenBadges();
    if (el.tanggal) el.tanggal.value = getTodayDateWIB();
    populateLanudSelect("");
    populateFilterLanudSelect("ALL");
    bindEvents();
    updateClocks();
    setInterval(updateClocks, 1000);
    initStorage();
});
