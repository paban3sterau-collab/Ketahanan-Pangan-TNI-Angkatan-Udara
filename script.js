/* ============================================================================
 * DASHBOARD KETAHANAN PANGAN TNI AU — MARKAS BESAR TNI ANGKATAN UDARA
 * File: script.js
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

const INSTANSI_UTAMA = "Markas Besar TNI Angkatan Udara";
const RUNNING_TEXT_SLOGAN =
    "Wujud Nyata Bakti TNI Angkatan Udara dalam Mendukung Swasembada Pangan Nasional dan Pengendalian Inflasi Daerah";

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
    runningTextWrap: document.getElementById("running-text-wrap"),
    runningTextTrack: document.getElementById("running-text-track"),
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

function escapeHtml(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function initRunningText() {
    const wrap = el.runningTextWrap;
    const track = el.runningTextTrack;
    if (!wrap || !track) return;

    const safeText = escapeHtml(RUNNING_TEXT_SLOGAN);
    const sep = `<span class="ticker-sep" aria-hidden="true" style="color:#e5b94c;font-size:14px;">&bull;</span>`;
    const unitHtml = `<span data-ticker-unit style="display:inline-flex;align-items:center;gap:36px;white-space:nowrap;"><span>${safeText}</span>${sep}</span>`;

    track.style.animation = "none";
    track.style.display = "inline-flex";
    track.style.alignItems = "center";
    track.style.whiteSpace = "nowrap";
    track.style.willChange = "transform";
    track.innerHTML = unitHtml + unitHtml + unitHtml + unitHtml;

    let offset = 0;
    let paused = false;
    let lastTime = performance.now();
    const speedPxPerSec = 65;

    wrap.addEventListener("mouseenter", () => { paused = true; });
    wrap.addEventListener("mouseleave", () => {
        paused = false;
        lastTime = performance.now();
    });

    function getCycleWidth() {
        const firstUnit = track.querySelector("[data-ticker-unit]");
        const w = firstUnit ? firstUnit.getBoundingClientRect().width : 0;
        return w > 0 ? w : Math.max(track.scrollWidth / 4, 200);
    }

    function step(now) {
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        if (!paused) {
            const cycleW = getCycleWidth();
            offset += speedPxPerSec * dt;
            if (offset >= cycleW) {
                offset -= cycleW;
            }
            track.style.transform = `translate3d(${-offset}px, 0, 0)`;
        }

        requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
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

function startEditLanud(kodau, lanud) {
    editingLanudKey = makeLanudKey(kodau, lanud);
    if (el.judulForm) el.judulForm.textContent = `Update Komoditas — ${lanud}`;
    if (el.btnSimpanForm) el.btnSimpanForm.textContent = "Simpan Perubahan Lanud";
    if (el.btnBatalEdit) el.btnBatalEdit.hidden = false;

    if (el.layoutUtama) {
        el.layoutUtama.classList.remove("is-expanded", "table-expanded");
    }
    if (el.btnToggleLebar) {
        el.btnToggleLebar.textContent = "Perlebar Tabel";
        el.btnToggleLebar.setAttribute("aria-pressed", "false");
    }

    el.kodau.value = kodau;
    populateLanudSelect(kodau, lanud);
    loadBulkKomoditasForLanud(kodau, lanud);
    renderAll();
    el.form?.scrollIntoView({ behavior: "smooth", block: "start" });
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
                updatedAtMs: parseNumber(rec.updatedAtMs),
                items: []
            });
        }
        const grp = map.get(key);
        grp.items.push(rec);
        if (parseNumber(rec.updatedAtMs) > grp.updatedAtMs) {
            grp.updatedAtMs = parseNumber(rec.updatedAtMs);
            grp.updateTerakhir = rec.updateTerakhir || grp.updateTerakhir;
            grp.isUpdated = Boolean(rec.isUpdated) || grp.isUpdated;
            if (rec.tanggal) grp.tanggal = rec.tanggal;
            if (rec.pelapor) grp.pelapor = rec.pelapor;
        }
    });
    return Array.from(map.values());
}

function getFilteredRecords() {
    const fKodau = el.filterKodau ? el.filterKodau.value : "ALL";
    const fLanud = el.filterLanud ? el.filterLanud.value : "ALL";
    const q = (el.filterCari ? el.filterCari.value : "").trim().toLowerCase();

    return stateRecords.filter((rec) => {
        if (fKodau && fKodau !== "ALL" && rec.kodau !== fKodau) return false;
        if (fLanud && fLanud !== "ALL" && rec.lanud !== fLanud) return false;
        if (!q) return true;
        const hay = [
            rec.kodau,
            rec.lanud,
            rec.sektor,
            rec.komoditas,
            rec.kondisi,
            rec.keterangan,
            rec.pelapor,
            formatDateDMY(rec.masaTanam),
            formatDateDMY(rec.masaPanen)
        ]
            .join(" ")
            .toLowerCase();
        return hay.includes(q);
    });
}

function updateKPI(filteredRecords) {
    const groups = groupRecordsByLanud(filteredRecords);
    let sumLuas = 0;
    let sumHasil = 0;
    let sumEkor = 0;

    filteredRecords.forEach((rec) => {
        sumLuas += parseNumber(rec.luas);
        sumHasil += parseNumber(rec.hasil);
        sumEkor += sanitizeEkorBySektor(rec.sektor, rec.ekor);
    });

    if (el.kpiJumlah) el.kpiJumlah.textContent = `${filteredRecords.length} Data (${groups.length} Lanud)`;
    if (el.totalLuas) el.totalLuas.textContent = `${formatNumber(sumLuas)} M`;
    if (el.totalHasil) el.totalHasil.textContent = `${formatNumber(sumHasil)} Ton`;
    if (el.totalEkor) el.totalEkor.textContent = `${formatNumber(sumEkor)} Ekor`;
}

function updateActivityBar(filteredRecords) {
    if (!el.aktivitasTerbaru) return;
    const updatedOnly = stateRecords.filter((r) => r.isUpdated && parseNumber(r.updatedAtMs) > 0);
    if (!updatedOnly.length) {
        el.aktivitasTerbaru.innerHTML = `<strong>Aktivitas Terbaru:</strong> Belum ada pembaruan data lapangan terbaru hari ini. Menampilkan ${filteredRecords.length} item komoditas.`;
        return;
    }
    updatedOnly.sort((a, b) => parseNumber(b.updatedAtMs) - parseNumber(a.updatedAtMs));
    const latest = updatedOnly[0];
    el.aktivitasTerbaru.innerHTML = `<strong>Aktivitas Terbaru:</strong> <strong>${escapeHtml(latest.lanud)}</strong> (${escapeHtml(latest.kodau)}) — <em>${escapeHtml(latest.komoditas)}</em> oleh <strong>${escapeHtml(latest.pelapor || "Satgas")}</strong> (${escapeHtml(latest.updateTerakhir || "")}).`;
}

function renderTable(filteredRecords) {
    if (!el.outputTbody) return;
    const groups = groupRecordsByLanud(filteredRecords);

    if (!groups.length) {
        el.outputTbody.innerHTML = `
            <tr>
                <td colspan="11" style="text-align:center; padding:24px; color:#5b6d82;">
                    Tidak ada data komoditas yang sesuai dengan filter atau kata kunci pencarian.
                </td>
            </tr>
        `;
        return;
    }

    el.outputTbody.innerHTML = groups
        .map((grp, idx) => {
            const isRecent = recentHighlightKey && grp.key === recentHighlightKey;
            const isEditing = editingLanudKey && grp.key === editingLanudKey;
            const rowClass = isEditing ? "row-editing" : isRecent ? "row-recent" : "";

            const sektorHtml = grp.items
                .map((item) => {
                    const slug = getSektorSlug(item.sektor);
                    return `
                        <div class="aligned-row-slot sektor-slot">
                            <span class="sektor-badge-row ${slug}">${escapeHtml(item.sektor || "Pertanian")}</span>
                        </div>
                    `;
                })
                .join("");

            const komoditasHtml = grp.items
                .map((item, iIdx) => {
                    const slug = getSektorSlug(item.sektor);
                    const ekorClean = sanitizeEkorBySektor(item.sektor, item.ekor);
                    const showEkorChip = isSektorEkor(item.sektor) || ekorClean > 0;
                    const kondisiText = item.kondisi || "Sesuai";
                    const ketText = item.keterangan ? ` • ${escapeHtml(item.keterangan)}` : "";

                    return `
                        <div class="aligned-row-slot komoditas-slot ${slug}">
                            <div class="komoditas-head-row">
                                <div class="komoditas-name-wrap">
                                    <span class="komoditas-num">${iIdx + 1}</span>
                                    <span class="komoditas-name">${escapeHtml(item.komoditas || "-")}</span>
                                </div>
                                <span class="komoditas-sektor-pill">${escapeHtml(item.sektor || "Pertanian")}</span>
                            </div>
                            <div class="komoditas-metrics-row">
                                <span class="metric-chip editable-cell" contenteditable="true" data-id="${escapeHtml(item.id)}" data-field="luas" title="Klik untuk edit Luas (M)">Luas: ${formatNumber(item.luas)} M</span>
                                <span class="metric-chip editable-cell" contenteditable="true" data-id="${escapeHtml(item.id)}" data-field="hasil" title="Klik untuk edit Hasil (Ton)">Hasil: ${formatNumber(item.hasil)} Ton</span>
                                ${
                                    showEkorChip
                                        ? `<span class="metric-chip editable-cell" contenteditable="true" data-id="${escapeHtml(item.id)}" data-field="ekor" title="Klik untuk edit Populasi (Ekor)">Populasi: ${formatNumber(ekorClean)} Ekor</span>`
                                        : ""
                                }
                                <span class="metric-chip" title="Kondisi Lapangan">${escapeHtml(kondisiText)}${ketText}</span>
                            </div>
                        </div>
                    `;
                })
                .join("");

            const masaTanamHtml = grp.items
                .map((item) => {
                    const tanam = formatDateDMY(item.masaTanam);
                    return `
                        <div class="aligned-row-slot date-slot">
                            <span class="date-pill-val">${escapeHtml(tanam)}</span>
                        </div>
                    `;
                })
                .join("");

            const masaPanenHtml = grp.items
                .map((item) => {
                    const panen = formatDateDMY(item.masaPanen);
                    return `
                        <div class="aligned-row-slot date-slot">
                            <span class="date-pill-val">${escapeHtml(panen)}</span>
                        </div>
                    `;
                })
                .join("");

            return `
                <tr class="${rowClass}">
                    <td class="col-no">${idx + 1}</td>
                    <td>${escapeHtml(formatDateDMY(grp.tanggal))}</td>
                    <td><span class="kodau-pill">${escapeHtml(grp.kodau)}</span></td>
                    <td>
                        <span class="lanud-title">${escapeHtml(grp.lanud)}</span>
                        <span class="lanud-sub-count">${grp.items.length} Komoditas</span>
                    </td>
                    <td class="td-aligned-stack"><div class="aligned-stack">${sektorHtml}</div></td>
                    <td class="td-aligned-stack"><div class="aligned-stack">${komoditasHtml}</div></td>
                    <td class="td-aligned-stack"><div class="aligned-stack">${masaTanamHtml}</div></td>
                    <td class="td-aligned-stack"><div class="aligned-stack">${masaPanenHtml}</div></td>
                    <td>
                        <div class="editable-pelapor" contenteditable="true" data-key="${escapeHtml(grp.key)}" title="Klik untuk edit Pelapor">${escapeHtml(grp.pelapor)}</div>
                    </td>
                    <td>${escapeHtml(grp.updateTerakhir)}</td>
                    <td class="col-aksi">
                        <button type="button" class="btn-edit-lanud" data-kodau="${escapeHtml(grp.kodau)}" data-lanud="${escapeHtml(grp.lanud)}">Update Lanud</button>
                    </td>
                </tr>
            `;
        })
        .join("");
}

function renderAll() {
    removeHiddenBadges();
    const filtered = getFilteredRecords();
    updateKPI(filtered);
    updateActivityBar(filtered);
    renderTable(filtered);
}

function bindEvents() {
    if (el.btnUpdateWaktu) {
        el.btnUpdateWaktu.addEventListener("click", () => {
            updateClocks();
            renderAll();
        });
    }

    if (el.btnToggleLebar && el.layoutUtama) {
        el.btnToggleLebar.addEventListener("click", () => {
            const expanded = el.layoutUtama.classList.toggle("is-expanded");
            el.layoutUtama.classList.toggle("table-expanded", expanded);
            el.btnToggleLebar.textContent = expanded ? "Tampilkan Form" : "Perlebar Tabel";
            el.btnToggleLebar.setAttribute("aria-pressed", String(expanded));
        });
    }

    if (el.kodau) {
        el.kodau.addEventListener("change", () => {
            populateLanudSelect(el.kodau.value, "");
            loadBulkKomoditasForLanud(el.kodau.value, "");
        });
    }

    if (el.lanud) {
        el.lanud.addEventListener("change", () => {
            loadBulkKomoditasForLanud(el.kodau.value, el.lanud.value);
        });
    }

    if (el.btnTambahKomoditasRow && el.bulkList) {
        el.btnTambahKomoditasRow.addEventListener("click", () => {
            const emptyMsg = el.bulkList.querySelector(".bulk-empty");
            if (emptyMsg) emptyMsg.remove();
            const newCard = createBulkCard({
                sektor: "Pertanian",
                komoditas: "",
                kondisi: "Sesuai",
                keterangan: "",
                masaTanam: "",
                masaPanen: "",
                luas: 0,
                hasil: 0,
                ekor: 0
            });
            el.bulkList.appendChild(newCard);
            refreshBulkTotalsBar();
            newCard.querySelector(".bulk-komoditas-nama")?.focus();
        });
    }

    if (el.btnBatalEdit) {
        el.btnBatalEdit.addEventListener("click", resetForm);
    }

    if (el.form) {
        el.form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const kodau = el.kodau.value.trim();
            const lanud = el.lanud.value.trim();
            const tanggal = normalizeDateInput(el.tanggal.value) || getTodayDateWIB();
            const pelapor = (el.pelapor.value || "").trim() || "Tim Satgas Hanpangan Satuan";

            if (!kodau || !lanud) {
                alert("Silakan pilih KODAU dan Satuan / Lanud terlebih dahulu.");
                return;
            }

            const cards = Array.from(el.bulkList.querySelectorAll(".bulk-item-card"));
            if (!cards.length) {
                alert("Tambahkan minimal satu komoditas sebelum menyimpan.");
                return;
            }

            const nowMs = Date.now();
            const stamp = getUpdateStampWIB();
            const newLanudItems = [];

            for (let i = 0; i < cards.length; i += 1) {
                const c = cards[i];
                const komoditas = (c.querySelector(".bulk-komoditas-nama")?.value || "").trim();
                const sektor = c.querySelector(".bulk-sektor")?.value || "Pertanian";
                const kondisi = c.querySelector(".bulk-kondisi-lapangan")?.value || "Sesuai";
                const keterangan = (c.querySelector(".bulk-keterangan-lapangan")?.value || "").trim();
                const masaTanam = normalizeDateInput(c.querySelector(".bulk-masa-tanam")?.value);
                const masaPanen = normalizeDateInput(c.querySelector(".bulk-masa-panen")?.value);
                const luas = parseNumber(c.querySelector(".bulk-luas")?.value);
                const hasil = parseNumber(c.querySelector(".bulk-hasil")?.value);
                const ekor = sanitizeEkorBySektor(sektor, c.querySelector(".bulk-ekor")?.value);

                if (!komoditas) {
                    alert(`Nama komoditas pada baris ke-${i + 1} wajib diisi.`);
                    c.querySelector(".bulk-komoditas-nama")?.focus();
                    return;
                }

                newLanudItems.push({
                    id: `${kodau}__${lanud}__${i}__${nowMs}`,
                    tanggal,
                    kodau,
                    lanud,
                    sektor,
                    komoditas,
                    masaTanam,
                    masaPanen,
                    luas,
                    hasil,
                    ekor,
                    kondisi,
                    keterangan,
                    pelapor,
                    updateTerakhir: stamp,
                    isUpdated: true,
                    updatedAtMs: nowMs
                });
            }

            stateRecords = stateRecords.filter((r) => !(r.kodau === kodau && r.lanud === lanud));
            stateRecords.push(...newLanudItems);
            recentHighlightKey = makeLanudKey(kodau, lanud);

            await persistRecords({
                kodau,
                lanud,
                records: newLanudItems
            });

            resetForm();
        });
    }

    if (el.filterKodau) {
        el.filterKodau.addEventListener("change", () => {
            populateFilterLanudSelect(el.filterKodau.value);
            renderAll();
        });
    }

    if (el.filterLanud) {
        el.filterLanud.addEventListener("change", renderAll);
    }

    if (el.filterCari) {
        el.filterCari.addEventListener("input", renderAll);
    }

    if (el.outputTbody) {
        el.outputTbody.addEventListener("click", (e) => {
            const btn = e.target.closest(".btn-edit-lanud");
            if (!btn) return;
            startEditLanud(btn.dataset.kodau, btn.dataset.lanud);
        });

        el.outputTbody.addEventListener(
            "blur",
            async (e) => {
                const cell = e.target.closest(".editable-cell");
                if (cell) {
                    const id = cell.dataset.id;
                    const field = cell.dataset.field;
                    const rec = stateRecords.find((r) => String(r.id) === String(id));
                    if (!rec || !field) return;

                    const rawText = (cell.textContent || "").replace(/[^0-9.,-]/g, "");
                    const parsedNum = parseNumber(rawText);
                    const nowMs = Date.now();
                    const stamp = getUpdateStampWIB();

                    if (field === "luas") rec.luas = parsedNum;
                    if (field === "hasil") rec.hasil = parsedNum;
                    if (field === "ekor") rec.ekor = sanitizeEkorBySektor(rec.sektor, parsedNum);

                    rec.updateTerakhir = stamp;
                    rec.isUpdated = true;
                    rec.updatedAtMs = nowMs;
                    recentHighlightKey = makeLanudKey(rec.kodau, rec.lanud);

                    await persistRecords();
                    renderAll();
                    return;
                }

                const pelaporCell = e.target.closest(".editable-pelapor");
                if (pelaporCell) {
                    const key = pelaporCell.dataset.key;
                    const newPelapor = (pelaporCell.textContent || "").trim() || "Tim Satgas Hanpangan Satuan";
                    const nowMs = Date.now();
                    const stamp = getUpdateStampWIB();
                    let touched = false;

                    stateRecords.forEach((r) => {
                        if (makeLanudKey(r.kodau, r.lanud) === key) {
                            r.pelapor = newPelapor;
                            r.updateTerakhir = stamp;
                            r.isUpdated = true;
                            r.updatedAtMs = nowMs;
                            touched = true;
                        }
                    });

                    if (touched) {
                        recentHighlightKey = key;
                        await persistRecords();
                        renderAll();
                    }
                }
            },
            true
        );

        el.outputTbody.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && (e.target.classList.contains("editable-cell") || e.target.classList.contains("editable-pelapor"))) {
                e.preventDefault();
                e.target.blur();
            }
        });
    }

    if (el.btnDownloadExcel) {
        el.btnDownloadExcel.addEventListener("click", () => {
            const rows = getFilteredRecords();
            const headers = [
                "No",
                "Tanggal Update",
                "KODAU",
                "Satuan / Lanud",
                "Sektor",
                "Komoditas",
                "Masa Tanam",
                "Masa Panen",
                "Luas (M)",
                "Hasil (Ton)",
                "Populasi (Ekor)",
                "Kondisi",
                "Keterangan",
                "Pelapor",
                "Update Terakhir"
            ];

            const dataRows = rows.map((r, idx) => [
                idx + 1,
                formatDateDMY(r.tanggal),
                r.kodau,
                r.lanud,
                r.sektor,
                r.komoditas,
                formatDateDMY(r.masaTanam),
                formatDateDMY(r.masaPanen),
                parseNumber(r.luas),
                parseNumber(r.hasil),
                sanitizeEkorBySektor(r.sektor, r.ekor),
                r.kondisi || "Sesuai",
                r.keterangan || "",
                r.pelapor || "",
                r.updateTerakhir || ""
            ]);

            if (typeof XLSX !== "undefined") {
                const wb = XLSX.utils.book_new();
                const ws = XLSX.utils.aoa_to_sheet([headers, ...dataRows]);
                XLSX.utils.book_append_sheet(wb, ws, "Ketahanan Pangan TNI AU");
                XLSX.writeFile(wb, `Ketahanan_Pangan_TNI_AU_${getTodayDateWIB()}.xlsx`);
                return;
            }

            const csvLines = [
                headers.map((h) => `"${h}"`).join(";"),
                ...dataRows.map((r) =>
                    r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(";")
                )
            ];

            const blob = new Blob(["\uFEFF" + csvLines.join("\r\n")], {
                type: "text/csv;charset=utf-8;"
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `Ketahanan_Pangan_TNI_AU_${getTodayDateWIB()}.csv`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    removeHiddenBadges();
    initRunningText();
    updateClocks();
    setInterval(updateClocks, 1000);
    if (el.tanggal && !el.tanggal.value) {
        el.tanggal.value = getTodayDateWIB();
    }
    populateLanudSelect("");
    populateFilterLanudSelect("ALL");
    bindEvents();
    initStorage();
});
