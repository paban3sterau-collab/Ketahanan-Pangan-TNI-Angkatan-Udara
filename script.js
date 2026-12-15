/* ============================================================================
- DASHBOARD KETAHANAN PANGAN TNI ANGKATAN UDARA — MARKAS BESAR TNI ANGKATAN UDARA
- File: script.js (Multi-User Sync, Tabel Bergaris Terpisah & Kolom Hapus)
- ============================================================================ */

const WORKER_API_URL = "https://ketahananpangantniangkatanudara.paban3sterau.workers.dev";
const REMOTE_POLL_INTERVAL_MS = 4000;

const FIREBASE_CONFIG = {
    // apiKey: "YOUR_API_KEY",
    // authDomain: "YOUR_PROJECT.firebaseapp.com",
    // databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
    // projectId: "YOUR_PROJECT_ID",
    // storageBucket: "YOUR_PROJECT.appspot.com",
    // messagingSenderId: "YOUR_SENDER_ID",
    // appId: "YOUR_APP_ID"
};
const FIREBASE_DB_PATH = "ketahanan_pangan_tniau_v3";
const LOCAL_STORAGE_KEY = "ketahanan_pangan_tniau_data_v3";
const LOCAL_INITIALIZED_KEY = "ketahanan_pangan_tniau_initialized_v3";
const LOCAL_CLEARED_KEY = "ketahanan_pangan_tniau_cleared_v3";

const RUNNING_TEXT_SLOGAN = "STAF TERITORIAL TNI ANGKATAN UDARA";
const LEGACY_SLOGAN_TEXT =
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

const PHRASES_TO_REMOVE = [
    "TABEL KOMODITAS TERPISAH",
    "Setiap Lanud memegang 1 nomor urut utama dengan cabang komoditas yang mengiringi di sisinya agar nomor tidak mencar.",
    "Setiap Lanud memegang 1 nomor urut utama dengan cabang komoditas yang mengiringi di sisinya agar nomor tidak mencar"
];

const DEFAULT_AKTIVITAS_TEXT =
    "Rekapitulasi data komoditas dalam tabel bergaris terpisah per satuan / Lanud.";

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
    btnUpdateWaktu: document.getElementById("btn-update-waktu"),
    layoutUtama: document.getElementById("layout-utama"),
    btnExpandAll: document.getElementById("btn-expand-all"),
    btnCollapseAll: document.getElementById("btn-collapse-all"),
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
    lanudTablesContainer: document.getElementById("lanud-tables-container"),
    btnDownloadExcel: document.getElementById("btn-download-excel")
};

let dbRef = null;
let stateRecords = [];
let isClearedAll = false;
let lastKnownRevision = "";
let editingLanudKey = null;
let recentHighlightKey = null;
let isSaving = false;
let isSyncing = false;
let isRunningTextInitialized = false;
let isTableDelegationBound = false;
let pollTimerId = null;
const collapsedLanudKeys = new Set();
const processedLogoUrls = new Map();

/* ============================================================================
- PENYERAGAMAN BACKGROUND LOGO & ANTI-PECAH
- ============================================================================ */
function processLogoForUniformBackground(img) {
    if (!img || img.dataset.logoProcessed === "1") return;
    if (!img.complete || img.naturalWidth === 0 || img.naturalHeight === 0) return;

    const src = img.currentSrc || img.getAttribute("src") || "";
    if (!src) return;

    if (processedLogoUrls.has(src)) {
        const cached = processedLogoUrls.get(src);
        if (cached) {
            img.dataset.logoProcessed = "1";
            img.src = cached;
        }
        img.classList.add("is-loaded");
        return;
    }

    try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const targetSize = Math.max(256, Math.min(512, Math.max(w, h)));

        const canvas = document.createElement("canvas");
        canvas.width = targetSize;
        canvas.height = targetSize;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
            img.classList.add("is-loaded");
            return;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        const scale = Math.min(targetSize / w, targetSize / h);
        const drawW = Math.round(w * scale);
        const drawH = Math.round(h * scale);
        const offsetX = Math.round((targetSize - drawW) / 2);
        const offsetY = Math.round((targetSize - drawH) / 2);

        ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

        const imgData = ctx.getImageData(0, 0, targetSize, targetSize);
        const data = imgData.data;

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const a = data[i + 3];

            if (a === 0) {
                data[i] = 255;
                data[i + 1] = 255;
                data[i + 2] = 255;
                data[i + 3] = 255;
                continue;
            }

            const minC = Math.min(r, g, b);
            const maxC = Math.max(r, g, b);
            const isNearWhite = minC >= 232 && maxC - minC <= 22;

            if (isNearWhite) {
                const t = Math.min(1, Math.max(0, (255 - minC) / 23));
                data[i] = Math.round(255 * (1 - t) + r * t);
                data[i + 1] = Math.round(255 * (1 - t) + g * t);
                data[i + 2] = Math.round(255 * (1 - t) + b * t);
                data[i + 3] = 255;
            } else if (a < 255) {
                const alphaNorm = a / 255;
                data[i] = Math.round(r * alphaNorm + 255 * (1 - alphaNorm));
                data[i + 1] = Math.round(g * alphaNorm + 255 * (1 - alphaNorm));
                data[i + 2] = Math.round(b * alphaNorm + 255 * (1 - alphaNorm));
                data[i + 3] = 255;
            }
        }

        ctx.putImageData(imgData, 0, 0);

        const cleanDataUrl = canvas.toDataURL("image/png");
        processedLogoUrls.set(src, cleanDataUrl);
        img.dataset.logoProcessed = "1";
        img.src = cleanDataUrl;
        img.classList.add("is-loaded");
    } catch (_) {
        processedLogoUrls.set(src, null);
        img.classList.add("is-loaded");
    }
}

function initUniformLogos() {
    const logoImgs = Array.from(
        document.querySelectorAll(
            ".topbar-tniau-icon, .emblem-img, .mini-emblem-box img, .emblem-card-media img, .footer-sterau-logo"
        )
    );

    logoImgs.forEach((img) => {
        if (!img.getAttribute("decoding")) {
            img.setAttribute("decoding", "async");
        }
        img.removeAttribute("loading");

        if (img.complete && img.naturalWidth > 0) {
            processLogoForUniformBackground(img);
        } else {
            img.addEventListener("load", () => processLogoForUniformBackground(img), { once: true });
            img.addEventListener("error", () => {
                img.classList.remove("is-loaded");
            }, { once: true });
        }
    });
}

function isSektorEkor(sektor) {
    return SEKTOR_BER_EKOR.has(String(sektor || "").trim());
}

function isSektorTanpaEkor(sektor) {
    return SEKTOR_TANPA_EKOR.has(String(sektor || "").trim());
}

function parseNumber(val) {
    const num = parseFloat(String(val ?? "").replace(",", "."));
    return Number.isFinite(num) && num >= 0 ? num : 0;
}

function sanitizeEkorBySektor(sektor, ekorVal) {
    if (isSektorTanpaEkor(sektor)) return 0;
    return Math.round(parseNumber(ekorVal));
}

function isRecordDeleted(rec) {
    return Boolean(rec && rec.isDeleted === true);
}

function sanitizeRecordsList(records) {
    if (!Array.isArray(records)) return [];
    const cleaned = records.map((rec, idx) => {
        const sektor = String(rec.sektor || "Pertanian").trim();
        return {
            ...rec,
            id: rec.id || `rec_${Date.now()}_${idx}`,
            sektor,
            luas: parseNumber(rec.luas),
            hasil: parseNumber(rec.hasil),
            ekor: sanitizeEkorBySektor(sektor, rec.ekor),
            isDeleted: Boolean(rec.isDeleted === true)
        };
    });
    const activeCount = cleaned.filter((r) => !isRecordDeleted(r)).length;
    return activeCount === 0 ? [] : cleaned;
}

function computeDatasetSignature(records, clearedFlag) {
    const clean = sanitizeRecordsList(records).map((r) => ({
        id: r.id,
        tanggal: r.tanggal,
        kodau: r.kodau,
        lanud: r.lanud,
        sektor: r.sektor,
        komoditas: r.komoditas,
        masaTanam: r.masaTanam,
        masaPanen: r.masaPanen,
        luas: r.luas,
        hasil: r.hasil,
        ekor: r.ekor,
        kondisi: r.kondisi,
        keterangan: r.keterangan,
        pelapor: r.pelapor,
        isDeleted: r.isDeleted,
        updatedAtMs: r.updatedAtMs
    }));
    const effectiveCleared = Boolean(clearedFlag) || clean.length === 0;
    return `${effectiveCleared ? "1" : "0"}:${JSON.stringify(clean)}`;
}

function escapeHtml(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function getSektorClass(sektor) {
    const s = String(sektor || "").toLowerCase().trim();
    if (s.includes("pertanian")) return "sektor-pertanian";
    if (s.includes("perkebunan")) return "sektor-perkebunan";
    if (s.includes("peternakan")) return "sektor-peternakan";
    if (s.includes("perikanan")) return "sektor-perikanan";
    return "";
}

function stripKetahananPanganText(input) {
    let out = String(input ?? "");
    if (out.includes(LEGACY_SLOGAN_TEXT)) {
        out = out.split(LEGACY_SLOGAN_TEXT).join(RUNNING_TEXT_SLOGAN);
    }
    PHRASES_TO_REMOVE.forEach((phrase) => {
        if (out.includes(phrase)) {
            out = out.split(phrase).join("");
        }
    });
    return out
        .replace(/\s*[•·|]\s*(?=[•·|]|$)/g, " ")
        .replace(/^\s*[•·|]\s*/g, "")
        .replace(/\s{2,}/g, " ")
        .trim();
}

function cleanDomTextsOnce() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let current;
    while ((current = walker.nextNode())) {
        textNodes.push(current);
    }

    textNodes.forEach((node) => {
        const parentTag = node.parentElement ? node.parentElement.tagName : "";
        if (parentTag === "SCRIPT" || parentTag === "STYLE") return;
        const orig = node.nodeValue;
        if (!orig || !orig.trim()) return;
        const cleaned = stripKetahananPanganText(orig);
        if (cleaned !== orig.trim()) {
            node.nodeValue = cleaned;
        }
    });
}

function lockTablesReadOnly() {
    if (!el.lanudTablesContainer) return;
    el.lanudTablesContainer.setAttribute("contenteditable", "false");
    el.lanudTablesContainer.querySelectorAll("[contenteditable]").forEach((node) => {
        node.removeAttribute("contenteditable");
    });
}

function initRunningText() {
    const wrap = el.runningTextWrap;
    const track = el.runningTextTrack;
    if (!wrap || !track || isRunningTextInitialized) return;
    isRunningTextInitialized = true;

    while (wrap.children.length > 1) {
        wrap.removeChild(wrap.lastElementChild);
    }

    track.textContent = RUNNING_TEXT_SLOGAN;
    track.style.display = "inline-block";
    track.style.whiteSpace = "nowrap";
    track.style.willChange = "transform";

    let x = wrap.clientWidth || window.innerWidth || 800;
    let paused = false;
    let lastTime = performance.now();
    const speedPxPerSec = 70;

    wrap.addEventListener("mouseenter", () => { paused = true; });
    wrap.addEventListener("mouseleave", () => {
        paused = false;
        lastTime = performance.now();
    });

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
            lastTime = performance.now();
        }
    });

    window.addEventListener("resize", () => {
        const containerW = wrap.clientWidth || window.innerWidth || 800;
        if (x > containerW) {
            x = containerW;
        }
    });

    function step(now) {
        if (document.hidden) {
            lastTime = now;
            requestAnimationFrame(step);
            return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        if (!paused) {
            const containerW = wrap.clientWidth || window.innerWidth || 800;
            const textW = track.scrollWidth || 300;
            x -= speedPxPerSec * dt;
            if (x < -textW) {
                x = containerW;
            }
            track.style.transform = `translate3d(${x}px, 0, 0)`;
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

function normalizeLanudName(lanud) {
    return String(lanud || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function makeLanudKey(_kodau, lanud) {
    return normalizeLanudName(lanud);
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
                    pelapor: "Tim Satgas Satuan",
                    updateTerakhir: getInitialStampWIB(),
                    isUpdated: false,
                    isDeleted: false,
                    updatedAtMs: 0
                });
            });
        });
    });
    return records;
}

function saveLocal() {
    try {
        const sanitized = sanitizeRecordsList(stateRecords);
        const activeCount = sanitized.filter((r) => !isRecordDeleted(r)).length;
        const clearedFlag = isClearedAll || activeCount === 0;
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(sanitized));
        localStorage.setItem(LOCAL_INITIALIZED_KEY, "1");
        if (clearedFlag) {
            localStorage.setItem(LOCAL_CLEARED_KEY, "1");
        } else {
            localStorage.removeItem(LOCAL_CLEARED_KEY);
        }
    } catch (_) {}
}

function loadLocal() {
    try {
        const cleared = localStorage.getItem(LOCAL_CLEARED_KEY) === "1";
        const initialized = localStorage.getItem(LOCAL_INITIALIZED_KEY) === "1";
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);

        if (cleared) {
            return { records: [], isCleared: true, hasLocal: true };
        }

        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                const clean = sanitizeRecordsList(parsed);
                const activeCount = clean.filter((r) => !isRecordDeleted(r)).length;
                if (activeCount === 0) {
                    return { records: [], isCleared: true, hasLocal: true };
                }
                return { records: clean, isCleared: false, hasLocal: true };
            }
        }

        if (initialized) {
            return { records: [], isCleared: true, hasLocal: true };
        }

        return null;
    } catch (_) {
        return null;
    }
}

function applyRemoteState(remoteRecords, remoteCleared, { isManual = false } = {}) {
    if (!Array.isArray(remoteRecords)) return false;

    const cleanRecords = sanitizeRecordsList(remoteRecords);
    const activeCount = cleanRecords.filter((r) => !isRecordDeleted(r)).length;
    const cleanCleared = Boolean(remoteCleared) || activeCount === 0;
    const sig = computeDatasetSignature(cleanRecords, cleanCleared);

    if (sig === lastKnownRevision && !isManual) {
        return false;
    }

    lastKnownRevision = sig;
    isClearedAll = cleanCleared;
    stateRecords = cleanCleared ? [] : cleanRecords;
    if (cleanCleared) {
        recentHighlightKey = null;
    }
    saveLocal();
    renderAll();

    if (editingLanudKey) {
        const stillExists = stateRecords.some(
            (r) => makeLanudKey(r.kodau, r.lanud) === editingLanudKey && !isRecordDeleted(r)
        );
        if (!stillExists) {
            resetFormState();
        }
    }
    return true;
}

async function syncFromWorker({ isManual = false } = {}) {
    if (!WORKER_API_URL || isSaving) return { ok: false };
    if (isSyncing && !isManual) return { ok: false };

    isSyncing = true;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    try {
        const res = await fetch(`${WORKER_API_URL}?t=${Date.now()}`, {
            method: "GET",
            cache: "no-store",
            signal: controller.signal
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const remoteRecords = Array.isArray(data) ? data : data?.records;
        const remoteCleared = Boolean(data?.clearedAll);

        if (Array.isArray(remoteRecords) && !isSaving) {
            const hasRemoteData = remoteCleared || remoteRecords.length > 0;
            if (hasRemoteData) {
                applyRemoteState(remoteRecords, remoteCleared, { isManual });
            } else if (isManual && stateRecords.length === 0) {
                const initial = buildInitialRecords();
                stateRecords = initial;
                isClearedAll = false;
                saveLocal();
                renderAll();
                await persistRecords();
            }
        }
        return { ok: true, data };
    } catch (err) {
        console.warn("Gagal sinkronisasi dari Worker:", err);
        return { ok: false, error: err };
    } finally {
        clearTimeout(timeoutId);
        isSyncing = false;
    }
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
        dbRef.on("value", (snap) => {
            if (isSaving) return;
            const val = snap.val();
            if (val) {
                const rawList = Array.isArray(val) ? val : Object.values(val);
                const sanitized = sanitizeRecordsList(rawList);
                const activeCount = sanitized.filter((r) => !isRecordDeleted(r)).length;
                applyRemoteState(sanitized, activeCount === 0);
            }
        });
        return true;
    } catch (_) {
        return false;
    }
}

async function initStorage() {
    const localResult = loadLocal();
    if (localResult) {
        stateRecords = localResult.records;
        isClearedAll = localResult.isCleared;
    } else {
        stateRecords = buildInitialRecords();
        isClearedAll = false;
        saveLocal();
    }
    lastKnownRevision = computeDatasetSignature(stateRecords, isClearedAll);
    renderAll();

    if (initFirebaseIfConfigured()) return;
    await syncFromWorker({ isManual: false });
}

function startMultiUserPolling() {
    if (pollTimerId) clearInterval(pollTimerId);

    pollTimerId = setInterval(() => {
        if (!document.hidden && !isSaving && editingLanudKey === null) {
            syncFromWorker({ isManual: false });
        }
    }, REMOTE_POLL_INTERVAL_MS);

    document.addEventListener("visibilitychange", () => {
        if (!document.hidden && !isSaving) {
            updateClocks();
            syncFromWorker({ isManual: true });
        }
    });
}

async function persistRecords(patchPayload = null) {
    stateRecords = sanitizeRecordsList(stateRecords);
    const activeCount = stateRecords.filter((r) => !isRecordDeleted(r)).length;
    const nextCleared = stateRecords.length === 0 || activeCount === 0;
    if (nextCleared) {
        stateRecords = [];
        recentHighlightKey = null;
    }
    const nextSig = computeDatasetSignature(stateRecords, nextCleared);

    isClearedAll = nextCleared;
    lastKnownRevision = nextSig;
    saveLocal();

    if (dbRef) {
        dbRef.set(stateRecords).catch(() => {});
    }
    if (!WORKER_API_URL) return { ok: true, localOnly: true };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
        const isLanudPatch = Boolean(
            patchPayload &&
            patchPayload.kodau &&
            patchPayload.lanud &&
            Array.isArray(patchPayload.lanudRecords)
        );

        const method = isLanudPatch ? "PATCH" : "POST";
        const body = isLanudPatch
            ? JSON.stringify({
                ...patchPayload,
                clearedAll: isClearedAll
            })
            : JSON.stringify({
                records: stateRecords,
                clearedAll: isClearedAll
            });

        const res = await fetch(WORKER_API_URL, {
            method,
            headers: { "Content-Type": "application/json" },
            body,
            signal: controller.signal
        });

        const data = await res.json().catch(() => null);
        if (!res.ok) {
            throw new Error(data?.error || `HTTP ${res.status}`);
        }

        if (Array.isArray(data?.records) && !isSaving) {
            const respRecords = sanitizeRecordsList(data.records);
            const respActive = respRecords.filter((r) => !isRecordDeleted(r)).length;
            const respCleared = Boolean(data?.clearedAll) || respActive === 0;
            const cleanRespRecords = respCleared ? [] : respRecords;
            const respSig = computeDatasetSignature(cleanRespRecords, respCleared);

            if (respSig !== lastKnownRevision) {
                isClearedAll = respCleared;
                stateRecords = cleanRespRecords;
                if (respCleared) recentHighlightKey = null;
                lastKnownRevision = respSig;
                saveLocal();
                renderAll();
            }
        }

        return { ok: true, data };
    } catch (err) {
        console.warn("Gagal menyimpan ke Worker KV:", err);
        return { ok: false, error: err };
    } finally {
        clearTimeout(timeoutId);
    }
}

function populateLanudSelect(kodauValue, selectedLanud = "") {
    if (!el.lanud) return;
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

    const lanudMapSeen = new Map();
    if (kodauValue && kodauValue !== "ALL" && DATA_WILAYAH_LANUD[kodauValue]) {
        Object.keys(DATA_WILAYAH_LANUD[kodauValue]).forEach((l) => {
            const k = normalizeLanudName(l);
            if (!lanudMapSeen.has(k)) lanudMapSeen.set(k, l);
        });
    } else {
        Object.values(DATA_WILAYAH_LANUD).forEach((mapPerKodau) => {
            Object.keys(mapPerKodau).forEach((l) => {
                const k = normalizeLanudName(l);
                if (!lanudMapSeen.has(k)) lanudMapSeen.set(k, l);
            });
        });
    }

    Array.from(lanudMapSeen.values()).forEach((lanudName) => {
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
    const sektor = sektorSelect ? sektorSelect.value : "Pertanian";
    const ekorWrap = card.querySelector(".bulk-ekor-wrap");
    const ekorInput = card.querySelector(".bulk-ekor");
    const ekorHint = card.querySelector(".bulk-ekor-hint");
    const allowEkor = isSektorEkor(sektor);

    if (ekorWrap) {
        ekorWrap.classList.toggle("is-ekor-disabled", !allowEkor);
    }
    if (ekorInput) {
        ekorInput.disabled = !allowEkor;
        if (!allowEkor) {
            ekorInput.value = "0";
        }
    }
    if (ekorHint) {
        ekorHint.textContent = allowEkor
            ? "Aktif untuk Peternakan & Perikanan"
            : "Tidak berlaku untuk Pertanian & Perkebunan (0)";
    }
}

function updateBulkTotalsBar() {
    if (!el.bulkList) return;
    const cards = Array.from(el.bulkList.querySelectorAll(".bulk-item-card"));
    let totalLuas = 0;
    let totalHasil = 0;
    let totalEkor = 0;

    cards.forEach((card) => {
        const sektor = card.querySelector(".bulk-sektor")?.value || "Pertanian";
        const luas = parseNumber(card.querySelector(".bulk-luas")?.value);
        const hasil = parseNumber(card.querySelector(".bulk-hasil")?.value);
        const ekorRaw = parseNumber(card.querySelector(".bulk-ekor")?.value);
        const ekor = sanitizeEkorBySektor(sektor, ekorRaw);

        totalLuas += luas;
        totalHasil += hasil;
        totalEkor += ekor;
    });

    let totalsBar = el.bulkList.querySelector(".bulk-totals-bar");
    if (!cards.length) {
        if (totalsBar) totalsBar.remove();
        return;
    }

    if (!totalsBar) {
        totalsBar = document.createElement("div");
        totalsBar.className = "bulk-totals-bar";
        el.bulkList.appendChild(totalsBar);
    }

    totalsBar.innerHTML = `
        <span>Item: <strong>${cards.length}</strong></span>
        <span>Luas: <strong>${escapeHtml(formatNumber(totalLuas))} M</strong></span>
        <span>Hasil: <strong>${escapeHtml(formatNumber(totalHasil))} Ton</strong></span>
        <span>Ekor: <strong>${escapeHtml(formatNumber(totalEkor))}</strong></span>
    `;
}

function createBulkItemCard(item = {}) {
    const sektorVal = OPSI_SEKTOR.includes(item.sektor) ? item.sektor : "Pertanian";
    const kondisiVal = item.kondisi === "Tidak Sesuai" ? "Tidak Sesuai" : "Sesuai";
    const luasVal = item.luas !== undefined && item.luas !== null ? parseNumber(item.luas) : 0;
    const hasilVal = item.hasil !== undefined && item.hasil !== null ? parseNumber(item.hasil) : 0;
    const ekorVal = sanitizeEkorBySektor(sektorVal, item.ekor ?? 0);
    const mtVal = normalizeDateInput(item.masaTanam);
    const mpVal = normalizeDateInput(item.masaPanen);

    const card = document.createElement("div");
    card.className = "bulk-item-card";

    const sektorOptionsHtml = OPSI_SEKTOR.map(
        (s) => `<option value="${escapeHtml(s)}" ${s === sektorVal ? "selected" : ""}>${escapeHtml(s)}</option>`
    ).join("");

    card.innerHTML = `
        <div class="bulk-item-top">
            <input
                type="text"
                class="bulk-komoditas-nama"
                placeholder="Nama Komoditas *"
                value="${escapeHtml(item.komoditas || "")}"
                required
            >
            <select class="bulk-sektor" aria-label="Sektor Komoditas">
                ${sektorOptionsHtml}
            </select>
            <button type="button" class="btn-hapus-baris-bulk" title="Hapus Komoditas" aria-label="Hapus Komoditas">&times;</button>
        </div>
        <div class="bulk-item-grid">
            <div class="bulk-mini-field">
                <label>Masa Tanam</label>
                <input type="date" class="bulk-mt" value="${escapeHtml(mtVal)}">
            </div>
            <div class="bulk-mini-field">
                <label>Masa Panen</label>
                <input type="date" class="bulk-mp" value="${escapeHtml(mpVal)}">
            </div>
            <div class="bulk-mini-field">
                <label>Luas Lahan (M)</label>
                <input type="number" step="any" min="0" class="bulk-luas" value="${escapeHtml(String(luasVal))}">
            </div>
            <div class="bulk-mini-field">
                <label>Hasil Panen (Ton)</label>
                <input type="number" step="any" min="0" class="bulk-hasil" value="${escapeHtml(String(hasilVal))}">
            </div>
        </div>
        <div class="bulk-kondisi-row">
            <div class="bulk-mini-field bulk-ekor-wrap" style="min-width: 120px;">
                <label>Populasi (Ekor)</label>
                <input type="number" step="1" min="0" class="bulk-ekor" value="${escapeHtml(String(ekorVal))}">
                <span class="bulk-ekor-hint"></span>
            </div>
            <div class="bulk-mini-field" style="min-width: 115px;">
                <label>Kondisi</label>
                <select class="bulk-kondisi-lapangan" aria-label="Kondisi Lapangan">
                    <option value="Sesuai" ${kondisiVal === "Sesuai" ? "selected" : ""}>Sesuai</option>
                    <option value="Tidak Sesuai" ${kondisiVal === "Tidak Sesuai" ? "selected" : ""}>Tidak Sesuai</option>
                </select>
            </div>
            <div class="bulk-mini-field" style="flex: 1; min-width: 140px;">
                <label>Keterangan</label>
                <input type="text" class="bulk-keterangan-lapangan" placeholder="Catatan / kendala..." value="${escapeHtml(item.keterangan || "")}">
            </div>
        </div>
    `;

    const sektorSelect = card.querySelector(".bulk-sektor");
    const btnDel = card.querySelector(".btn-hapus-baris-bulk");

    sektorSelect?.addEventListener("change", () => {
        syncCardSektorUI(card);
        updateBulkTotalsBar();
    });

    card.querySelectorAll("input, select").forEach((inp) => {
        inp.addEventListener("input", updateBulkTotalsBar);
        inp.addEventListener("change", updateBulkTotalsBar);
    });

    btnDel?.addEventListener("click", () => {
        const cards = el.bulkList.querySelectorAll(".bulk-item-card");
        if (cards.length <= 1) {
            alert("Minimal harus ada 1 komoditas pada Lanud.");
            return;
        }
        card.remove();
        updateBulkTotalsBar();
    });

    syncCardSektorUI(card);
    return card;
}

function renderBulkItems(items = []) {
    if (!el.bulkList) return;
    el.bulkList.innerHTML = "";
    const list = Array.isArray(items) && items.length ? items : [
        { sektor: "Pertanian", komoditas: "", masaTanam: "", masaPanen: "", luas: 0, hasil: 0, ekor: 0, kondisi: "Sesuai", keterangan: "" }
    ];
    list.forEach((item) => {
        el.bulkList.appendChild(createBulkItemCard(item));
    });
    updateBulkTotalsBar();
}

function getRecordsForLanud(kodau, lanud) {
    const targetKey = makeLanudKey(kodau, lanud);
    return stateRecords.filter((r) => makeLanudKey(r.kodau, r.lanud) === targetKey && !isRecordDeleted(r));
}

function loadLanudIntoForm(kodau, lanud, { isEditMode = false, scrollToForm = false } = {}) {
    if (!kodau || !lanud) {
        if (el.kodau) el.kodau.value = kodau || "";
        populateLanudSelect(kodau || "", "");
        if (el.bulkList) {
            el.bulkList.innerHTML = `<p class="bulk-empty">Silakan pilih <strong>KODAU</strong> dan <strong>Satuan / Lanud</strong> terlebih dahulu.</p>`;
        }
        editingLanudKey = null;
        if (el.btnBatalEdit) el.btnBatalEdit.hidden = true;
        if (el.judulForm) el.judulForm.textContent = "Update Semua Komoditas Lanud";
        renderAll();
        return;
    }

    if (el.kodau) el.kodau.value = kodau;
    populateLanudSelect(kodau, lanud);

    const existing = getRecordsForLanud(kodau, lanud);
    const defaultList = DATA_WILAYAH_LANUD[kodau]?.[lanud] || [];
    const sourceItems = existing.length ? existing : defaultList;

    const firstRec = existing[0] || {};
    if (el.tanggal) {
        el.tanggal.value = normalizeDateInput(firstRec.tanggal) || getTodayDateWIB();
    }
    if (el.pelapor) {
        el.pelapor.value = firstRec.pelapor && firstRec.pelapor !== "Tim Satgas Satuan" ? firstRec.pelapor : "";
    }

    renderBulkItems(sourceItems);

    if (isEditMode) {
        const key = makeLanudKey(kodau, lanud);
        editingLanudKey = key;
        collapsedLanudKeys.delete(key);
        if (el.btnBatalEdit) el.btnBatalEdit.hidden = false;
        if (el.judulForm) el.judulForm.textContent = `Update Komoditas: ${lanud}`;
    } else {
        editingLanudKey = null;
        if (el.btnBatalEdit) el.btnBatalEdit.hidden = true;
        if (el.judulForm) el.judulForm.textContent = "Update Semua Komoditas Lanud";
    }

    renderAll();

    if (scrollToForm && el.form) {
        el.form.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

function resetFormState() {
    editingLanudKey = null;
    if (el.form) el.form.reset();
    populateLanudSelect("", "");
    if (el.tanggal) el.tanggal.value = getTodayDateWIB();
    if (el.btnBatalEdit) el.btnBatalEdit.hidden = true;
    if (el.judulForm) el.judulForm.textContent = "Update Semua Komoditas Lanud";
    if (el.bulkList) {
        el.bulkList.innerHTML = `<p class="bulk-empty">Silakan pilih <strong>KODAU</strong> dan <strong>Satuan / Lanud</strong> terlebih dahulu.</p>`;
    }
    renderAll();
}

function buildDeletedPlaceholderForLanud(targetRec) {
    const stampWIB = getUpdateStampWIB();
    const nowMs = Date.now();
    return {
        id: `${makeLanudKey(targetRec.kodau, targetRec.lanud)}__deleted__${nowMs}`,
        tanggal: targetRec.tanggal || getTodayDateWIB(),
        kodau: targetRec.kodau,
        lanud: targetRec.lanud,
        sektor: targetRec.sektor || "Pertanian",
        komoditas: targetRec.komoditas || "(Komoditas Dihapus)",
        masaTanam: "",
        masaPanen: "",
        luas: 0,
        hasil: 0,
        ekor: 0,
        kondisi: targetRec.kondisi || "Sesuai",
        keterangan: "Data komoditas telah dihapus",
        pelapor: targetRec.pelapor || "Tim Satgas Satuan",
        updateTerakhir: stampWIB,
        isUpdated: true,
        isDeleted: true,
        updatedAtMs: nowMs
    };
}

async function handleDeleteRecordRow(recordId) {
    if (!recordId || isSaving) return;
    const targetRec = stateRecords.find((r) => String(r.id) === String(recordId));
    if (!targetRec) return;

    const labelKomoditas = targetRec.komoditas || "komoditas ini";
    const confirmed = confirm(`Hapus baris "${labelKomoditas}" pada ${targetRec.lanud}?`);
    if (!confirmed) return;

    isSaving = true;
    const targetKey = makeLanudKey(targetRec.kodau, targetRec.lanud);

    try {
        const remainingActiveForLanud = stateRecords.filter(
            (r) => makeLanudKey(r.kodau, r.lanud) === targetKey && String(r.id) !== String(recordId) && !isRecordDeleted(r)
        );
        const otherRecords = stateRecords.filter((r) => makeLanudKey(r.kodau, r.lanud) !== targetKey);
        const remainingActiveElsewhere = otherRecords.some((r) => !isRecordDeleted(r));
        const allActiveDeleted = remainingActiveForLanud.length === 0 && !remainingActiveElsewhere;

        let updatedLanudRecords;
        if (allActiveDeleted) {
            updatedLanudRecords = [];
            stateRecords = [];
            isClearedAll = true;
            recentHighlightKey = null;
        } else if (remainingActiveForLanud.length > 0) {
            updatedLanudRecords = remainingActiveForLanud;
            stateRecords = otherRecords.concat(updatedLanudRecords);
            recentHighlightKey = targetKey;
        } else {
            updatedLanudRecords = [buildDeletedPlaceholderForLanud(targetRec)];
            stateRecords = otherRecords.concat(updatedLanudRecords);
            recentHighlightKey = targetKey;
        }

        if (editingLanudKey === targetKey) {
            if (remainingActiveForLanud.length > 0) {
                renderBulkItems(remainingActiveForLanud);
            } else {
                resetFormState();
            }
        }

        renderAll();

        const syncResult = await persistRecords({
            kodau: targetRec.kodau,
            lanud: targetRec.lanud,
            lanudRecords: updatedLanudRecords,
            clearedAll: allActiveDeleted
        });

        if (!syncResult?.ok) {
            alert("Baris terhapus di perangkat ini, namun gagal tersinkronkan ke server Worker.");
        }
    } finally {
        isSaving = false;
    }
}

function getFilteredRecords() {
    if (isClearedAll) return [];
    const kodauFilter = el.filterKodau?.value || "ALL";
    const lanudFilter = el.filterLanud?.value || "ALL";
    const cariFilter = String(el.filterCari?.value || "").trim().toLowerCase();
    const keywords = cariFilter ? cariFilter.split(/\s+/).filter(Boolean) : [];

    return stateRecords.filter((rec) => {
        if (isRecordDeleted(rec)) return false;
        if (kodauFilter !== "ALL" && rec.kodau !== kodauFilter) return false;
        if (lanudFilter !== "ALL" && normalizeLanudName(rec.lanud) !== normalizeLanudName(lanudFilter)) {
            return false;
        }
        if (keywords.length) {
            const haystack = [
                rec.kodau,
                rec.lanud,
                rec.sektor,
                rec.komoditas,
                rec.pelapor,
                rec.kondisi,
                rec.keterangan
            ]
                .join(" ")
                .toLowerCase();

            const matchAll = keywords.every((kw) => haystack.includes(kw));
            if (!matchAll) return false;
        }
        return true;
    });
}

function updateKpiSummary(records) {
    const list = (Array.isArray(records) ? records : []).filter((r) => !isRecordDeleted(r));
    let totalLuas = 0;
    let totalHasil = 0;
    let totalEkor = 0;

    list.forEach((r) => {
        const sektor = r.sektor || "Pertanian";
        totalLuas += parseNumber(r.luas);
        totalHasil += parseNumber(r.hasil);
        totalEkor += sanitizeEkorBySektor(sektor, r.ekor);
    });

    if (el.kpiJumlah) el.kpiJumlah.textContent = `${list.length} Data`;
    if (el.totalLuas) el.totalLuas.textContent = `${formatNumber(totalLuas)} M`;
    if (el.totalHasil) el.totalHasil.textContent = `${formatNumber(totalHasil)} Ton`;
    if (el.totalEkor) el.totalEkor.textContent = `${formatNumber(totalEkor)} Ekor`;
}

function updateAktivitasBar() {
    if (!el.aktivitasTerbaru) return;

    const activeUpdated = stateRecords.filter(
        (r) => !isRecordDeleted(r) && r.isUpdated && Number(r.updatedAtMs) > 0
    );

    if (isClearedAll || !activeUpdated.length) {
        el.aktivitasTerbaru.textContent = DEFAULT_AKTIVITAS_TEXT;
        return;
    }

    const latest = activeUpdated.sort((a, b) => Number(b.updatedAtMs) - Number(a.updatedAtMs))[0];
    el.aktivitasTerbaru.innerHTML = `Update terakhir: <strong>${escapeHtml(latest.lanud)}</strong> (${escapeHtml(latest.kodau)}) &bull; Pelapor: <strong>${escapeHtml(latest.pelapor)}</strong> &bull; <span>${escapeHtml(latest.updateTerakhir)}</span>`;
}

function groupRecordsByLanud(records) {
    const groups = [];
    const indexByKey = new Map();

    records.forEach((rec) => {
        if (isRecordDeleted(rec)) return;
        const key = makeLanudKey(rec.kodau, rec.lanud);
        if (!indexByKey.has(key)) {
            const grp = {
                key,
                kodau: rec.kodau,
                lanud: rec.lanud,
                tanggal: rec.tanggal,
                pelapor: rec.pelapor,
                updateTerakhir: rec.updateTerakhir,
                isUpdated: Boolean(rec.isUpdated),
                totalLuas: 0,
                totalHasil: 0,
                totalEkor: 0,
                activeCount: 0,
                items: []
            };
            indexByKey.set(key, groups.length);
            groups.push(grp);
        }

        const grp = groups[indexByKey.get(key)];
        const sektor = rec.sektor || "Pertanian";
        const ekorClean = sanitizeEkorBySektor(sektor, rec.ekor);

        grp.items.push(rec);
        grp.activeCount += 1;
        grp.totalLuas += parseNumber(rec.luas);
        grp.totalHasil += parseNumber(rec.hasil);
        grp.totalEkor += ekorClean;
        if (rec.tanggal) grp.tanggal = rec.tanggal;
        if (rec.pelapor) grp.pelapor = rec.pelapor;
        if (rec.updateTerakhir) grp.updateTerakhir = rec.updateTerakhir;
        if (rec.isUpdated) grp.isUpdated = true;
    });

    return groups;
}

function bindTableContainerDelegation() {
    if (!el.lanudTablesContainer || isTableDelegationBound) return;
    isTableDelegationBound = true;

    el.lanudTablesContainer.addEventListener("click", (evt) => {
        const toggleBtn = evt.target.closest(".btn-toggle-card");
        if (toggleBtn) {
            const key = toggleBtn.getAttribute("data-key") || "";
            if (!key) return;
            if (collapsedLanudKeys.has(key)) {
                collapsedLanudKeys.delete(key);
            } else {
                collapsedLanudKeys.add(key);
            }
            renderAll();
            return;
        }

        const editBtn = evt.target.closest(".btn-edit-lanud");
        if (editBtn) {
            const k = editBtn.getAttribute("data-kodau") || "";
            const l = editBtn.getAttribute("data-lanud") || "";
            loadLanudIntoForm(k, l, { isEditMode: true, scrollToForm: true });
            return;
        }

        const deleteBtn = evt.target.closest(".btn-hapus-row-table");
        if (deleteBtn) {
            const recordId = deleteBtn.getAttribute("data-id") || "";
            handleDeleteRecordRow(recordId);
        }
    });
}

function renderSeparateLanudTables(records) {
    if (!el.lanudTablesContainer) return;
    bindTableContainerDelegation();

    const groups = groupRecordsByLanud(records);

    if (!groups.length) {
        el.lanudTablesContainer.innerHTML = `
            <div class="empty-state-box">
                Tidak ada data komoditas atau satuan Lanud yang sesuai dengan filter saat ini.
            </div>
        `;
        return;
    }

    const htmlChunks = groups.map((grp, groupIdx) => {
        const mainNo = groupIdx + 1;
        const itemCount = grp.activeCount;
        const isEditing = editingLanudKey === grp.key;
        const isRecent = recentHighlightKey === grp.key;
        const isCollapsed = collapsedLanudKeys.has(grp.key);

        const cardStateClass = isEditing
            ? "is-editing"
            : (isRecent ? "is-recent" : "");

        const activeItems = grp.items.filter((it) => !isRecordDeleted(it));
        const rowsHtml = activeItems.length
            ? activeItems.map((item, itemIdx) => {
                const isLast = itemIdx === activeItems.length - 1;
                const glyph = isLast ? "└─" : "├─";
                const sektor = item.sektor || "Pertanian";
                const sektorClass = getSektorClass(sektor);
                const ekorNum = sanitizeEkorBySektor(sektor, item.ekor);
                const ekorText = isSektorEkor(sektor)
                    ? `${escapeHtml(formatNumber(ekorNum))} Ekor`
                    : "-";
                const isSesuai = item.kondisi !== "Tidak Sesuai";
                const kondisiClass = isSesuai ? "is-ok" : "is-alert";

                return `
                    <tr>
                        <td>
                            <div class="branch-connector-wrap">
                                <span class="branch-tree-glyph" aria-hidden="true">${glyph}</span>
                                <span class="komoditas-num">${itemIdx + 1}</span>
                            </div>
                        </td>
                        <td><span class="sektor-badge ${sektorClass}">${escapeHtml(sektor)}</span></td>
                        <td><span class="komoditas-name">${escapeHtml(item.komoditas || "-")}</span></td>
                        <td><span class="date-pill-val">${escapeHtml(formatDateDMY(item.masaTanam))}</span></td>
                        <td><span class="date-pill-val">${escapeHtml(formatDateDMY(item.masaPanen))}</span></td>
                        <td><span class="num-val">${escapeHtml(formatNumber(item.luas))} M</span></td>
                        <td><span class="num-val">${escapeHtml(formatNumber(item.hasil))} Ton</span></td>
                        <td><span class="num-val">${ekorText}</span></td>
                        <td><span class="status-pill ${kondisiClass}">${escapeHtml(item.kondisi || "Sesuai")}</span></td>
                        <td>${escapeHtml(item.keterangan || "-")}</td>
                        <td class="td-hapus">
                            <button
                                type="button"
                                class="btn-hapus-row-table"
                                data-id="${escapeHtml(item.id)}"
                                title="Hapus komoditas ${escapeHtml(item.komoditas || "")}"
                                aria-label="Hapus komoditas ${escapeHtml(item.komoditas || "")}"
                            >Hapus</button>
                        </td>
                    </tr>
                `;
            }).join("")
            : `
                <tr>
                    <td colspan="11" style="text-align: center; color: #64748b; font-style: italic; padding: 14px;">
                        Semua baris komoditas pada satuan ini telah dihapus. Klik <strong>Update Lanud</strong> untuk mengisi kembali.
                    </td>
                </tr>
            `;

        return `
            <article class="lanud-card-block ${cardStateClass}" data-lanud-key="${escapeHtml(grp.key)}">
                <div class="lanud-card-header">
                    <div class="lanud-card-identity">
                        <span class="lanud-main-no" title="Nomor Urut Lanud">${mainNo}</span>
                        <div class="lanud-heading-group">
                            <div class="lanud-title-line">
                                <span class="lanud-title">${escapeHtml(grp.lanud)}</span>
                                <span class="kodau-pill">${escapeHtml(grp.kodau)}</span>
                                <span class="lanud-komoditas-count">${itemCount} Komoditas</span>
                            </div>
                            <div class="lanud-meta-line">
                                <span>Tgl: <strong>${escapeHtml(formatDateDMY(grp.tanggal))}</strong></span>
                                <span>&bull;</span>
                                <span>Pelapor: <strong>${escapeHtml(grp.pelapor || "-")}</strong></span>
                                <span>&bull;</span>
                                <span>Update: ${escapeHtml(grp.updateTerakhir || "-")}</span>
                            </div>
                        </div>
                    </div>
                    <div class="lanud-card-actions">
                        <button
                            type="button"
                            class="btn-toggle-card"
                            data-key="${escapeHtml(grp.key)}"
                            aria-expanded="${String(!isCollapsed)}"
                        >${isCollapsed ? "Buka Tabel" : "Lipat Tabel"}</button>
                        <button
                            type="button"
                            class="btn-edit-lanud"
                            data-kodau="${escapeHtml(grp.kodau)}"
                            data-lanud="${escapeHtml(grp.lanud)}"
                        >Update Lanud</button>
                    </div>
                </div>
                <div class="lanud-card-body ${isCollapsed ? "is-collapsed" : ""}">
                    <div class="lanud-table-scroll">
                        <table class="lanud-separate-table">
                            <thead>
                                <tr>
                                    <th style="width: 74px;">Cabang</th>
                                    <th style="width: 122px;">Sektor</th>
                                    <th>Komoditas</th>
                                    <th style="width: 112px;">Masa Tanam</th>
                                    <th style="width: 112px;">Masa Panen</th>
                                    <th style="width: 105px;">Luas Lahan</th>
                                    <th style="width: 110px;">Hasil Panen</th>
                                    <th style="width: 110px;">Populasi</th>
                                    <th style="width: 115px;">Kondisi</th>
                                    <th>Keterangan</th>
                                    <th class="th-hapus" style="width: 88px;">Hapus</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${rowsHtml}
                            </tbody>
                        </table>
                    </div>
                    <div class="lanud-card-footer">
                        <span>Satuan: <strong>${escapeHtml(grp.lanud)}</strong></span>
                        <div class="lanud-subtotal-strip">
                            <span>Luas: <strong>${escapeHtml(formatNumber(grp.totalLuas))} M</strong></span>
                            <span>|</span>
                            <span>Hasil: <strong>${escapeHtml(formatNumber(grp.totalHasil))} Ton</strong></span>
                            <span>|</span>
                            <span>Populasi: <strong>${escapeHtml(formatNumber(grp.totalEkor))} Ekor</strong></span>
                        </div>
                    </div>
                </div>
            </article>
        `;
    });

    el.lanudTablesContainer.innerHTML = htmlChunks.join("");

    lockTablesReadOnly();
    cleanDomTextsOnce();
}

function renderAll() {
    const filtered = getFilteredRecords();
    updateKpiSummary(filtered);
    updateAktivitasBar();
    renderSeparateLanudTables(filtered);
}

function exportToExcel(records) {
    if (typeof XLSX === "undefined") {
        alert("Library Excel (SheetJS) belum termuat. Periksa koneksi internet.");
        return;
    }

    const activeRecords = (Array.isArray(records) ? records : []).filter((r) => !isRecordDeleted(r));
    const rows = activeRecords.map((r, i) => {
        const sektor = r.sektor || "Pertanian";
        return {
            "No": i + 1,
            "Tanggal Update": formatDateDMY(r.tanggal),
            "KODAU": r.kodau || "",
            "Satuan / Lanud": r.lanud || "",
            "Sektor": sektor,
            "Komoditas": r.komoditas || "",
            "Masa Tanam": formatDateDMY(r.masaTanam),
            "Masa Panen": formatDateDMY(r.masaPanen),
            "Luas Lahan (M)": parseNumber(r.luas),
            "Hasil Panen (Ton)": parseNumber(r.hasil),
            "Populasi (Ekor)": sanitizeEkorBySektor(sektor, r.ekor),
            "Kondisi": r.kondisi || "Sesuai",
            "Keterangan": r.keterangan || "",
            "Pelapor": r.pelapor || "",
            "Update Terakhir": r.updateTerakhir || ""
        };
    });

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, "Ketahanan Pangan TNI AU");
    XLSX.writeFile(wb, `Rekap_Ketahanan_Pangan_TNIAU_${getTodayDateWIB()}.xlsx`);
}

function bindEvents() {
    el.btnUpdateWaktu?.addEventListener("click", async () => {
        updateClocks();
        await syncFromWorker({ isManual: true });
    });

    el.btnExpandAll?.addEventListener("click", () => {
        collapsedLanudKeys.clear();
        renderAll();
    });

    el.btnCollapseAll?.addEventListener("click", () => {
        const groups = groupRecordsByLanud(getFilteredRecords());
        groups.forEach((g) => collapsedLanudKeys.add(g.key));
        renderAll();
    });

    el.btnToggleLebar?.addEventListener("click", () => {
        if (!el.layoutUtama) return;
        const expanded = el.layoutUtama.classList.toggle("is-expanded");
        el.btnToggleLebar.setAttribute("aria-pressed", String(expanded));
        el.btnToggleLebar.textContent = expanded ? "Tampilkan Form" : "Perlebar Area";
    });

    el.kodau?.addEventListener("change", () => {
        const kodauVal = el.kodau.value;
        populateLanudSelect(kodauVal, "");
        editingLanudKey = null;
        if (el.btnBatalEdit) el.btnBatalEdit.hidden = true;
        if (el.judulForm) el.judulForm.textContent = "Update Semua Komoditas Lanud";
        if (el.bulkList) {
            el.bulkList.innerHTML = `<p class="bulk-empty">Silakan pilih <strong>Satuan / Lanud</strong> untuk memuat daftar komoditas.</p>`;
        }
        renderAll();
    });

    el.lanud?.addEventListener("change", () => {
        const kodauVal = el.kodau?.value || "";
        const lanudVal = el.lanud?.value || "";
        if (kodauVal && lanudVal) {
            loadLanudIntoForm(kodauVal, lanudVal, { isEditMode: false, scrollToForm: false });
        }
    });

    el.btnTambahKomoditasRow?.addEventListener("click", () => {
        if (!el.bulkList) return;
        const emptyMsg = el.bulkList.querySelector(".bulk-empty");
        if (emptyMsg) emptyMsg.remove();
        const card = createBulkItemCard({
            sektor: "Pertanian",
            komoditas: "",
            masaTanam: "",
            masaPanen: "",
            luas: 0,
            hasil: 0,
            ekor: 0,
            kondisi: "Sesuai",
            keterangan: ""
        });
        const totalsBar = el.bulkList.querySelector(".bulk-totals-bar");
        if (totalsBar) {
            el.bulkList.insertBefore(card, totalsBar);
        } else {
            el.bulkList.appendChild(card);
        }
        updateBulkTotalsBar();
        card.querySelector(".bulk-komoditas-nama")?.focus();
    });

    el.btnBatalEdit?.addEventListener("click", () => {
        resetFormState();
    });

    el.form?.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (isSaving) return;

        const kodau = (el.kodau?.value || "").trim();
        const lanud = (el.lanud?.value || "").trim();
        const tanggal = normalizeDateInput(el.tanggal?.value) || getTodayDateWIB();
        const pelapor = (el.pelapor?.value || "").trim();

        if (!kodau || !lanud) {
            alert("Pilih KODAU dan Satuan / Lanud terlebih dahulu.");
            return;
        }
        if (!pelapor) {
            alert("Isi nama / pangkat / NRP pelapor terlebih dahulu.");
            el.pelapor?.focus();
            return;
        }

        const cards = Array.from(el.bulkList?.querySelectorAll(".bulk-item-card") || []);
        if (!cards.length) {
            alert("Tambahkan minimal 1 komoditas.");
            return;
        }

        const stampWIB = getUpdateStampWIB();
        const nowMs = Date.now();
        const targetKey = makeLanudKey(kodau, lanud);
        const newLanudRecords = [];

        for (let i = 0; i < cards.length; i += 1) {
            const card = cards[i];
            const komoditas = (card.querySelector(".bulk-komoditas-nama")?.value || "").trim();
            if (!komoditas) {
                alert(`Nama komoditas pada baris ke-${i + 1} wajib diisi.`);
                card.querySelector(".bulk-komoditas-nama")?.focus();
                return;
            }
            const sektor = card.querySelector(".bulk-sektor")?.value || "Pertanian";
            const masaTanam = normalizeDateInput(card.querySelector(".bulk-mt")?.value);
            const masaPanen = normalizeDateInput(card.querySelector(".bulk-mp")?.value);
            const luas = parseNumber(card.querySelector(".bulk-luas")?.value);
            const hasil = parseNumber(card.querySelector(".bulk-hasil")?.value);
            const ekorRaw = parseNumber(card.querySelector(".bulk-ekor")?.value);
            const ekor = sanitizeEkorBySektor(sektor, ekorRaw);
            const kondisi = card.querySelector(".bulk-kondisi-lapangan")?.value || "Sesuai";
            const keterangan = (card.querySelector(".bulk-keterangan-lapangan")?.value || "").trim();

            newLanudRecords.push({
                id: `${targetKey}__${nowMs}__${i}`,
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
                updateTerakhir: stampWIB,
                isUpdated: true,
                isDeleted: false,
                updatedAtMs: nowMs
            });
        }

        isSaving = true;
        if (el.btnSimpanForm) el.btnSimpanForm.disabled = true;

        try {
            stateRecords = stateRecords
                .filter((r) => makeLanudKey(r.kodau, r.lanud) !== targetKey && !isRecordDeleted(r))
                .concat(newLanudRecords);

            isClearedAll = false;
            recentHighlightKey = targetKey;
            collapsedLanudKeys.delete(targetKey);
            renderAll();

            const syncResult = await persistRecords({
                kodau,
                lanud,
                lanudRecords: newLanudRecords,
                clearedAll: false
            });

            if (!syncResult?.ok) {
                alert("Data tersimpan di perangkat ini, namun gagal tersinkronkan ke server Worker. Periksa koneksi atau binding KV.");
            }

            resetFormState();
        } finally {
            isSaving = false;
            if (el.btnSimpanForm) el.btnSimpanForm.disabled = false;
        }
    });

    el.filterKodau?.addEventListener("change", () => {
        populateFilterLanudSelect(el.filterKodau.value);
        renderAll();
    });

    el.filterLanud?.addEventListener("change", () => {
        renderAll();
    });

    el.filterCari?.addEventListener("input", () => {
        renderAll();
    });

    el.btnDownloadExcel?.addEventListener("click", () => {
        exportToExcel(getFilteredRecords());
    });
}

document.addEventListener("DOMContentLoaded", () => {
    if (el.tanggal) {
        el.tanggal.value = getTodayDateWIB();
    }
    populateLanudSelect("", "");
    populateFilterLanudSelect("ALL");
    updateClocks();
    setInterval(updateClocks, 1000);
    initUniformLogos();
    initRunningText();
    bindEvents();
    initStorage().then(() => {
        startMultiUserPolling();
    });
});
