/* ============================================================================
 * DASHBOARD KETAHANAN PANGAN TNI AU — SWA BHUWANA PAKSA
 * File: script.js (Terintegrasi Cloudflare Worker KV + Pilihan Satuan Ton/Ekor)
 * ============================================================================ */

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
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" },
            { sektor: "Pertanian", komoditas: "Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Atang Sendjaja (Bogor)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" },
            { sektor: "Perikanan", komoditas: "Ikan Nila", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ekor", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Husein Sastranegara (Bandung)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Roesmin Nurjadin (Pekanbaru)": [
            { sektor: "Pertanian", komoditas: "Jagung Hibrida", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Supadio (Pontianak)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Suryadarma (Kalijati)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Soewondo (Medan)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Raden Sadjad (Ranai)": [
            { sektor: "Pertanian", komoditas: "Hortikultura & Umbi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sulaiman (Bandung)": [
            { sektor: "Pertanian", komoditas: "Sayuran Hidroponik", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Iskandar Muda (Aceh)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sri Mulyono Herlambang (Palembang)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sutan Sjahrir (Padang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Cabai", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Raja Haji Fisabilillah (Tanjung Pinang)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Cabai", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Wiriadinata (Tasikmalaya)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Maimun Saleh (Sabang)": [
            { sektor: "Pertanian", komoditas: "Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud H.A.S. Hanandjoeddin (Tanjung Pandan)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Hang Nadim (Batam)": [
            { sektor: "Pertanian", komoditas: "Sayuran Hidroponik", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Pangeran M. Bun Yamin (Lampung)": [
            { sektor: "Pertanian", komoditas: "Singkong & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Harry Hadisoemantri (Singkawang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sugiri Sukani (Majalengka)": [
            { sektor: "Pertanian", komoditas: "Padi & Tebu", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Iskandar (Pangkalan Bun)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Ageng Tirtayasa (Serang)": [
            { sektor: "Pertanian", komoditas: "Padi & Palawija", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Saleh Basarah (Rumpin Bogor)": [
            { sektor: "Pertanian", komoditas: "Jagung & Singkong", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ]
    },
    "KODAU II": {
        "Lanud Iswahjudi (Madiun)": [
            { sektor: "Pertanian", komoditas: "Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Abdulrachman Saleh (Malang)": [
            { sektor: "Pertanian", komoditas: "Padi & Tebu", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sultan Hasanuddin (Makassar)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sam Ratulangi (Manado)": [
            { sektor: "Pertanian", komoditas: "Jagung & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud El Tari (Kupang)": [
            { sektor: "Pertanian", komoditas: "Jagung & Kacang Tanah", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Adisutjipto (Yogyakarta)": [
            { sektor: "Pertanian", komoditas: "Padi & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Adi Soemarmo (Surakarta)": [
            { sektor: "Pertanian", komoditas: "Padi & Palawija", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Anang Busra (Tarakan)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Muljono (Surabaya)": [
            { sektor: "Perikanan", komoditas: "Ikan Nila", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ekor", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Dhomber (Balikpapan)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud I Gusti Ngurah Rai (Bali)": [
            { sektor: "Pertanian", komoditas: "Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud TGKH. M. Zainuddin Abdul Madjid (Mataram)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Sjamsudin Noor (Banjarmasin)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Haluoleo (Kendari)": [
            { sektor: "Pertanian", komoditas: "Jagung & Padi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Jenderal Besar Soedirman (Purbalingga)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ]
    },
    "KODAU III": {
        "Lanud Manuhua (Biak)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Umbi-umbian", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Silas Papare (Jayapura)": [
            { sektor: "Pertanian", komoditas: "Jagung & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Pattimura (Ambon)": [
            { sektor: "Pertanian", komoditas: "Hortikultura & Umbi", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Johannes Abraham Dimara (Merauke)": [
            { sektor: "Pertanian", komoditas: "Padi & Jagung", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Leo Wattimena (Morotai)": [
            { sektor: "Pertanian", komoditas: "Jagung & Kelapa", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Yohanis Kapiyau (Timika)": [
            { sektor: "Pertanian", komoditas: "Sayuran & Perikanan", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud Dumatubun (Langgur)": [
            { sektor: "Pertanian", komoditas: "Umbi-umbian & Sayuran", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ],
        "Lanud IG. Dewanto (Saumlaki)": [
            { sektor: "Pertanian", komoditas: "Jagung & Hortikultura", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, satuan: "Ton", kondisi: "Sesuai", keterangan: "" }
        ]
    }
};

const OPSI_SEKTOR = ["Pertanian", "Perkebunan", "Peternakan", "Perikanan"];
const OPSI_SATUAN = ["Ton", "Ekor"];

const SEKTOR_DEFAULT_EKOR = new Set(["Peternakan", "Perikanan"]);

const KATA_KUNCI_EKOR = [
    "peternakan",
    "perikanan",
    "ikan",
    "lele",
    "nila",
    "gurame",
    "patin",
    "bandeng",
    "udang",
    "sapi",
    "kambing",
    "domba",
    "ayam",
    "bebek",
    "itik",
    "entok",
    "puyuh",
    "kerbau",
    "kelinci",
    "ternak",
    "bibit",
    "benih"
];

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

function deteksiSatuanDefault(sektor, komoditas = "") {
    if (SEKTOR_DEFAULT_EKOR.has(sektor)) return "Ekor";
    const gabungan = `${sektor} ${komoditas}`.toLowerCase();
    return KATA_KUNCI_EKOR.some((k) => gabungan.includes(k)) ? "Ekor" : "Ton";
}

function normalizeSatuan(val, sektor = "", komoditas = "") {
    const clean = String(val ?? "").trim().toLowerCase();
    if (clean === "ekor") return "Ekor";
    if (clean === "ton") return "Ton";
    return deteksiSatuanDefault(sektor, komoditas);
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
    return Number.isInteger(num)
        ? num.toLocaleString("id-ID")
        : num.toLocaleString("id-ID", { maximumFractionDigits: 2 });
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
                const komoditas = item.komoditas || "";
                records.push({
                    id: `${kodau}__${lanud}__${idx}`,
                    tanggal: today,
                    kodau,
                    lanud,
                    sektor,
                    komoditas,
                    masaTanam: normalizeDateInput(item.masaTanam),
                    masaPanen: normalizeDateInput(item.masaPanen),
                    luas: parseNumber(item.luas),
                    hasil: parseNumber(item.hasil),
                    satuan: normalizeSatuan(item.satuan, sektor, komoditas),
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
        if (!Array.isArray(parsed) || !parsed.length) return null;
        return parsed.map((r) => ({
            ...r,
            satuan: normalizeSatuan(r.satuan, r.sektor, r.komoditas)
        }));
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
                const rawList = Array.isArray(val) ? val : Object.values(val);
                stateRecords = rawList.map((r) => ({
                    ...r,
                    satuan: normalizeSatuan(r.satuan, r.sektor, r.komoditas)
                }));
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
            stateRecords = remoteRecords.map((r) => ({
                ...r,
                satuan: normalizeSatuan(r.satuan, r.sektor, r.komoditas)
            }));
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
        if (patchPayload) {
            const res = await fetch(WORKER_API_URL, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(patchPayload)
            });
            if (!res.ok) throw new Error(`PATCH HTTP ${res.status}`);
        } else {
            const res = await fetch(WORKER_API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ records: stateRecords })
            });
            if (!res.ok) throw new Error(`POST HTTP ${res.status}`);
        }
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

function getLabelHasilBySektorAndSatuan(sektor, satuan) {
    if (satuan === "Ekor") {
        if (sektor === "Perikanan") return "Hasil / Bibit (Ekor)";
        return "Hasil Ternak (Ekor)";
    }
    return "Hasil Panen (Ton)";
}

function createBulkCard(item = {}) {
    const card = document.createElement("div");
    const isTidakSesuai = item.kondisi === "Tidak Sesuai";
    const sektorAktif = item.sektor || "Pertanian";
    const komoditasAktif = item.komoditas || "";
    const satuanAktif = normalizeSatuan(item.satuan, sektorAktif, komoditasAktif);
    const isEkor = satuanAktif === "Ekor";

    card.className = [
        "bulk-item-card",
        isEkor ? "is-ekor-card" : "",
        isTidakSesuai ? "is-tidak-sesuai" : ""
    ]
        .filter(Boolean)
        .join(" ");

    const sektorOptions = OPSI_SEKTOR.map(
        (s) => `<option value="${s}" ${sektorAktif === s ? "selected" : ""}>${s}</option>`
    ).join("");

    const satuanOptions = OPSI_SATUAN.map(
        (u) => `<option value="${u}" ${satuanAktif === u ? "selected" : ""}>${u}</option>`
    ).join("");

    card.innerHTML = `
        <div class="bulk-item-top">
            <input type="text" class="bulk-komoditas-nama" placeholder="Nama Komoditas" value="${escapeHtml(komoditasAktif)}" required>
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
                <label>Luas Lahan (M)</label>
                <input type="number" step="any" min="0" class="bulk-luas" value="${parseNumber(item.luas)}">
            </div>
            <div class="bulk-mini-field">
                <div class="bulk-hasil-label-row">
                    <label class="bulk-label-hasil">${escapeHtml(getLabelHasilBySektorAndSatuan(sektorAktif, satuanAktif))}</label>
                    <select class="select-satuan-komoditas ${isEkor ? "is-ekor" : ""}" aria-label="Satuan Hasil (Ton atau Ekor)">
                        ${satuanOptions}
                    </select>
                </div>
                <input type="number" step="any" min="0" class="bulk-hasil" value="${parseNumber(item.hasil)}">
            </div>
        </div>
    `;

    const inpNama = card.querySelector(".bulk-komoditas-nama");
    const selSektor = card.querySelector(".bulk-sektor");
    const selSatuan = card.querySelector(".select-satuan-komoditas");
    const lblHasil = card.querySelector(".bulk-label-hasil");
    const selKondisi = card.querySelector(".bulk-kondisi-lapangan");

    function terapkanSatuan(satuanBaru, sektorPilihan = selSektor.value) {
        const normal = satuanBaru === "Ekor" ? "Ekor" : "Ton";
        selSatuan.value = normal;
        lblHasil.textContent = getLabelHasilBySektorAndSatuan(sektorPilihan, normal);
        selSatuan.classList.toggle("is-ekor", normal === "Ekor");
        card.classList.toggle("is-ekor-card", normal === "Ekor");
        refreshBulkTotalsBar();
    }

    // Saat sektor diubah ke Peternakan atau Perikanan -> otomatis ganti ke Ekor
    selSektor.addEventListener("change", () => {
        const autoSatuan = deteksiSatuanDefault(selSektor.value, inpNama.value);
        terapkanSatuan(autoSatuan, selSektor.value);
    });

    // Saat nama komoditas diketik/diubah -> otomatis sesuaikan jika cocok ternak/ikan
    inpNama.addEventListener("change", () => {
        const autoSatuan = deteksiSatuanDefault(selSektor.value, inpNama.value);
        if (autoSatuan === "Ekor") {
            terapkanSatuan("Ekor", selSektor.value);
        }
    });

    // Jika user mengganti secara manual antara Ton dan Ekor
    selSatuan.addEventListener("change", () => {
        terapkanSatuan(selSatuan.value, selSektor.value);
    });

    selKondisi.addEventListener("change", () => {
        card.classList.toggle("is-tidak-sesuai", selKondisi.value === "Tidak Sesuai");
    });

    card.querySelector(".btn-hapus-baris-bulk").addEventListener("click", () => {
        card.remove();
        refreshBulkTotalsBar();
    });

    card.querySelectorAll(".bulk-luas, .bulk-hasil").forEach((inp) => {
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
    let sumTon = 0;
    let sumEkor = 0;

    cards.forEach((c) => {
        sumLuas += parseNumber(c.querySelector(".bulk-luas")?.value);
        const hasilVal = parseNumber(c.querySelector(".bulk-hasil")?.value);
        const satuanVal = c.querySelector(".select-satuan-komoditas")?.value || "Ton";
        if (satuanVal === "Ekor") {
            sumEkor += hasilVal;
        } else {
            sumTon += hasilVal;
        }
    });

    const bar = totalsBar || document.createElement("div");
    bar.className = "bulk-totals-bar";
    bar.innerHTML = `
        <span>Item: <strong>${cards.length}</strong></span>
        <span>Luas: <strong>${formatNumber(sumLuas)} M</strong></span>
        <span>Hasil: <strong>${formatNumber(sumTon)} Ton</strong> &bull; <strong>${formatNumber(sumEkor)} Ekor</strong></span>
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
        const satuan = normalizeSatuan(card.querySelector(".select-satuan-komoditas")?.value, sektor, komoditas);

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
            satuan,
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
                totalTon: 0,
                totalEkor: 0,
                items: []
            });
        }

        const grp = map.get(key);
        const satuan = normalizeSatuan(rec.satuan, rec.sektor, rec.komoditas);
        const hasilVal = parseNumber(rec.hasil);

        grp.items.push({ ...rec, satuan });
        grp.totalLuas += parseNumber(rec.luas);
        if (satuan === "Ekor") {
            grp.totalEkor += hasilVal;
        } else {
            grp.totalTon += hasilVal;
        }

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
            const satuan = normalizeSatuan(r.satuan, r.sektor, r.komoditas);
            const hay = `${r.kodau} ${r.lanud} ${r.sektor} ${r.komoditas} ${satuan} ${r.pelapor} ${r.keterangan}`.toLowerCase();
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

    el.filterLanud.innerHTML = `<option value="ALL">Semua Lanud</option>`;
    Array.from(lanudSet)
        .sort((a, b) => a.localeCompare(b, "id"))
        .forEach((lanudName) => {
            const opt = document.createElement("option");
            opt.value = lanudName;
            opt.textContent = lanudName;
            if (lanudName === prevLanud) opt.selected = true;
            el.filterLanud.appendChild(opt);
        });
}

function renderKPI(filteredRecords) {
    let sumLuas = 0;
    let sumTon = 0;
    let sumEkor = 0;

    filteredRecords.forEach((r) => {
        sumLuas += parseNumber(r.luas);
        const satuan = normalizeSatuan(r.satuan, r.sektor, r.komoditas);
        const hasil = parseNumber(r.hasil);
        if (satuan === "Ekor") {
            sumEkor += hasil;
        } else {
            sumTon += hasil;
        }
    });

    if (el.kpiJumlah) el.kpiJumlah.textContent = `${filteredRecords.length} Data`;
    if (el.totalLuas) el.totalLuas.textContent = `${formatNumber(sumLuas)} M`;
    if (el.totalHasil) {
        el.totalHasil.textContent = `${formatNumber(sumTon)} Ton • ${formatNumber(sumEkor)} Ekor`;
    }
}

function renderTable(filteredRecords) {
    const groups = groupRecordsByLanud(filteredRecords);
    el.outputTbody.innerHTML = "";

    if (!groups.length) {
        el.outputTbody.innerHTML = `
            <tr>
                <td colspan="11" style="text-align:center; padding:20px; color:#64748b;">
                    Tidak ada data yang cocok dengan filter.
                </td>
            </tr>
        `;
        return;
    }

    groups.forEach((grp, index) => {
        const tr = document.createElement("tr");
        if (grp.key === recentHighlightKey) tr.classList.add("row-recent");
        if (grp.key === editingLanudKey) tr.classList.add("row-editing");

        const chipsHtml = grp.items
            .map((it) => {
                const isTidakSesuai = it.kondisi === "Tidak Sesuai";
                const satuan = normalizeSatuan(it.satuan, it.sektor, it.komoditas);
                const isEkor = satuan === "Ekor";
                const periode =
                    it.masaTanam || it.masaPanen
                        ? ` (${formatDateDMY(it.masaTanam)} s/d ${formatDateDMY(it.masaPanen)})`
                        : "";
                const ket = it.keterangan ? ` — ${escapeHtml(it.keterangan)}` : "";
                const badgeSatuan = `<span class="${isEkor ? "badge-satuan-ekor" : "badge-satuan-ton"}">${satuan}</span>`;
                const badgeKondisi = isTidakSesuai
                    ? `<span class="badge-tidak-sesuai">Tidak Sesuai</span>`
                    : "";

                return `
                    <span class="komoditas-chip ${isEkor ? "komoditas-chip-ekor" : ""} ${isTidakSesuai ? "komoditas-chip-tidak-sesuai" : ""}">
                        <strong>${escapeHtml(it.komoditas)}</strong>
                        <span>[${escapeHtml(it.sektor)}]</span>
                        <span>${formatNumber(it.luas)} M</span>
                        <span>&bull; <strong>${formatNumber(it.hasil)}</strong> ${badgeSatuan}</span>
                        <span>${escapeHtml(periode)}</span>
                        ${badgeKondisi}
                        <span>${ket}</span>
                    </span>
                `;
            })
            .join("");

        const masaTanamList = grp.items.map((it) => formatDateDMY(it.masaTanam)).filter((d) => d !== "-");
        const masaPanenList = grp.items.map((it) => formatDateDMY(it.masaPanen)).filter((d) => d !== "-");

        const ringkasanHasil =
            grp.totalEkor > 0
                ? `${formatNumber(grp.totalTon)} Ton &bull; <strong>${formatNumber(grp.totalEkor)} Ekor</strong>`
                : `${formatNumber(grp.totalTon)} Ton`;

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td class="editable-cell" contenteditable="true" data-group-key="${escapeHtml(grp.key)}" data-field="tanggal">${escapeHtml(formatDateDMY(grp.tanggal))}</td>
            <td><strong>${escapeHtml(grp.kodau)}</strong></td>
            <td><strong>${escapeHtml(grp.lanud)}</strong></td>
            <td>
                <div>${formatNumber(grp.totalLuas)} M</div>
                <div style="font-size:11px; color:#475569;">${ringkasanHasil}</div>
            </td>
            <td><div class="komoditas-chips-wrap">${chipsHtml}</div></td>
            <td>${masaTanamList.length ? escapeHtml(masaTanamList.join(", ")) : "-"}</td>
            <td>${masaPanenList.length ? escapeHtml(masaPanenList.join(", ")) : "-"}</td>
            <td class="editable-cell" contenteditable="true" data-group-key="${escapeHtml(grp.key)}" data-field="pelapor">${escapeHtml(grp.pelapor)}</td>
            <td>${escapeHtml(grp.updateTerakhir)}</td>
            <td>
                <div class="aksi-group">
                    <button type="button" class="btn-aksi-lanud" data-action="edit" data-kodau="${escapeHtml(grp.kodau)}" data-lanud="${escapeHtml(grp.lanud)}">Update Lanud</button>
                    <button type="button" class="btn-hapus-lanud" data-action="delete" data-kodau="${escapeHtml(grp.kodau)}" data-lanud="${escapeHtml(grp.lanud)}">Hapus</button>
                </div>
            </td>
        `;

        el.outputTbody.appendChild(tr);
    });

    el.outputTbody.querySelectorAll(".editable-cell").forEach((cell) => {
        cell.addEventListener("blur", () => {
            const groupKey = cell.dataset.groupKey;
            const field = cell.dataset.field;
            const newVal = (cell.textContent || "").trim();
            const stampWib = getUpdateStampWIB();
            const nowMs = Date.now();
            let targetKodau = "";
            let targetLanud = "";
            const updatedGroup = [];

            stateRecords.forEach((rec) => {
                if (makeLanudKey(rec.kodau, rec.lanud) === groupKey) {
                    targetKodau = rec.kodau;
                    targetLanud = rec.lanud;
                    if (field === "tanggal") {
                        rec.tanggal = normalizeDateInput(newVal) || rec.tanggal;
                    } else if (field === "pelapor" && newVal) {
                        rec.pelapor = newVal;
                    }
                    rec.updateTerakhir = stampWib;
                    rec.isUpdated = true;
                    rec.updatedAtMs = nowMs;
                    updatedGroup.push(rec);
                }
            });

            recentHighlightKey = groupKey;
            persistRecords({ kodau: targetKodau, lanud: targetLanud, lanudRecords: updatedGroup });
            renderAll();
        });
    });

    el.outputTbody.querySelectorAll("button[data-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const action = btn.dataset.action;
            const kodau = btn.dataset.kodau;
            const lanud = btn.dataset.lanud;

            if (action === "edit") {
                editingLanudKey = makeLanudKey(kodau, lanud);
                if (el.judulForm) el.judulForm.textContent = `Update Komoditas — ${lanud}`;
                if (el.btnSimpanForm) el.btnSimpanForm.textContent = "Simpan Perubahan Lanud";
                if (el.btnBatalEdit) el.btnBatalEdit.hidden = false;
                el.kodau.value = kodau;
                populateLanudSelect(kodau, lanud);
                loadBulkKomoditasForLanud(kodau, lanud);
                renderAll();
                document.getElementById("bagian-input")?.scrollIntoView({ behavior: "smooth", block: "start" });
            } else if (action === "delete") {
                if (!confirm(`Hapus seluruh data komoditas untuk ${lanud} (${kodau})?`)) return;
                stateRecords = stateRecords.filter((r) => !(r.kodau === kodau && r.lanud === lanud));
                if (editingLanudKey === makeLanudKey(kodau, lanud)) resetForm();
                persistRecords({ kodau, lanud, lanudRecords: [] });
                renderAll();
            }
        });
    });
}

function renderAll() {
    removeKVWorkerBadge();
    populateFilterLanud();
    const filtered = getFilteredRecords();
    renderKPI(filtered);
    renderTable(filtered);
}

function downloadExcel() {
    if (typeof XLSX === "undefined") {
        alert("Library Excel belum termuat.");
        return;
    }
    const filtered = getFilteredRecords();
    if (!filtered.length) {
        alert("Tidak ada data untuk diunduh.");
        return;
    }

    const rows = filtered.map((r, idx) => {
        const satuan = normalizeSatuan(r.satuan, r.sektor, r.komoditas);
        return {
            No: idx + 1,
            Tanggal: formatDateDMY(r.tanggal),
            KODAU: r.kodau,
            "Satuan / Lanud": r.lanud,
            Sektor: r.sektor,
            Komoditas: r.komoditas,
            "Luas Lahan (M)": parseNumber(r.luas),
            Hasil: parseNumber(r.hasil),
            Satuan: satuan,
            "Masa Tanam": formatDateDMY(r.masaTanam),
            "Masa Panen": formatDateDMY(r.masaPanen),
            Kondisi: r.kondisi || "Sesuai",
            Keterangan: r.keterangan || "-",
            Pelapor: r.pelapor || "-",
            "Update Terakhir": r.updateTerakhir || "-"
        };
    });

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Ketahanan Pangan TNI AU");
    XLSX.writeFile(wb, `Ketahanan_Pangan_TNI_AU_${getTodayDateWIB()}.xlsx`);
}

function bindEvents() {
    el.btnUpdateWaktu?.addEventListener("click", updateClocks);

    el.btnToggleLebar?.addEventListener("click", () => {
        const expanded = el.layoutUtama.classList.toggle("is-expanded");
        el.btnToggleLebar.setAttribute("aria-pressed", String(expanded));
        el.btnToggleLebar.textContent = expanded ? "Kecilkan Tabel" : "Perlebar Tabel";
    });

    el.kodau.addEventListener("change", () => {
        populateLanudSelect(el.kodau.value);
        loadBulkKomoditasForLanud(el.kodau.value, "");
    });

    el.lanud.addEventListener("change", () => {
        loadBulkKomoditasForLanud(el.kodau.value, el.lanud.value);
    });

    el.btnTambahKomoditasRow.addEventListener("click", () => {
        if (!el.kodau.value || !el.lanud.value) {
            alert("Pilih KODAU dan Satuan / Lanud terlebih dahulu.");
            return;
        }
        el.bulkList.querySelector(".bulk-empty")?.remove();
        el.bulkList.appendChild(createBulkCard({ sektor: "Perikanan", satuan: "Ekor", kondisi: "Sesuai" }));
        refreshBulkTotalsBar();
    });

    el.form.addEventListener("submit", handleFormSubmit);
    el.btnBatalEdit?.addEventListener("click", resetForm);

    el.filterKodau.addEventListener("change", () => {
        el.filterLanud.value = "ALL";
        renderAll();
    });
    el.filterLanud.addEventListener("change", renderAll);
    el.filterCari.addEventListener("input", renderAll);
    el.btnDownloadExcel?.addEventListener("click", downloadExcel);
}

updateClocks();
setInterval(updateClocks, 1000);
el.tanggal.value = getTodayDateWIB();
bindEvents();
initStorage();
