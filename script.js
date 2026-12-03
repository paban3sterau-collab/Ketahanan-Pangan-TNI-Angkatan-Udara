document.addEventListener("DOMContentLoaded", () => {
    const lanudPerKodau = {
        "KODAU I": [
            "Lanud Halim Perdanakusuma",
            "Lanud Atang Sendjaja",
            "Lanud Roesmin Nurjadin",
            "Lanud Supadio",
            "Lanud R. Suryadi Suryadarma",
            "Lanud Sulaiman",
            "Lanud Husein Sastranegara",
            "Lanud Soewondo",
            "Lanud Raden Sadjad",
            "Lanud Sultan Iskandar Muda",
            "Lanud Sri Mulyono Herlambang",
            "Lanud Sultan Sjahrir",
            "Lanud Raja Haji Fisabilillah",
            "Lanud Wiriadinata",
            "Lanud Maimun Saleh",
            "Lanud H. Abdullah Sanusi Hanandjoeddin",
            "Lanud Pangeran M. Bun Yamin",
            "Lanud Harry Hadisoemantri",
            "Lanud Sukani",
            "Lanud Hang Nadim",
            "Lanud Iskandar",
            "Lanud Gorda",
            "Lanud Rumpin"
        ],
        "KODAU II": [
            "Lanud Iswahjudi",
            "Lanud Abdulrachman Saleh",
            "Lanud Sultan Hasanuddin",
            "Lanud Sam Ratulangi",
            "Lanud El Tari",
            "Lanud Adisutjipto",
            "Lanud Adi Soemarmo",
            "Lanud Anang Busra",
            "Lanud Muljono",
            "Lanud Dhomber",
            "Lanud I Gusti Ngurah Rai",
            "Lanud Tuan Guru KH. Muhammad Zainudin Abdul Madjid",
            "Lanud Sjamsuddin Noor",
            "Lanud Haluoleo",
            "Lanud Jenderal Besar Soedirman"
        ],
        "KODAU III": [
            "Lanud Manuhua",
            "Lanud Silas Papare",
            "Lanud Leo Wattimena",
            "Lanud Pattimura",
            "Lanud Johannes Abraham Dimara",
            "Lanud Yohanis Kapiyau",
            "Lanud Dumatubun",
            "Lanud IG Dewanto",
            "Lanud Corinus Krey Wamena"
        ]
    };

    // URL Cloudflare Worker yang sudah terhubung ke KV PANGAN_KV:
    const CLOUD_API_URL = "https://pangan-tniau-api.paban3sterau.workers.dev";
    const POLL_INTERVAL_MS = 6000;

    // Opsional: konfigurasi Firebase Realtime Database jika tidak menggunakan CLOUD_API_URL
    const firebaseConfig = {
        apiKey: "",
        authDomain: "",
        databaseURL: "",
        projectId: "",
        storageBucket: "",
        messagingSenderId: "",
        appId: ""
    };

    const STORAGE_KEY = "input_output_pangan_tniau_shared_v4";
    const DB_PATH = "ketahanan_pangan_tniau/records";

    let records = [];
    try {
        records = normalizeRecords(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []);
    } catch (err) {
        console.warn("Gagal membaca localStorage:", err);
        records = [];
    }

    let editingId = null;
    let highlightedId = null;
    let dbRef = null;
    let isFirebaseActive = false;
    let isApplyingRemoteUpdate = false;
    let pendingCloudSave = null;
    let lastSerializedRecords = JSON.stringify(records);

    const statusSinkron = document.getElementById("status-sinkron");
    const btnRefreshSync = document.getElementById("btn-refresh-sync");
    const aktivitasBar = document.getElementById("aktivitas-terbaru");
    const kodauSelect = document.getElementById("kodau");
    const lanudSelect = document.getElementById("lanud");
    const tanggalInput = document.getElementById("tanggal");
    const sektorInput = document.getElementById("sektor");
    const komoditasInput = document.getElementById("komoditas");
    const masaTanamInput = document.getElementById("masa-tanam");
    const masaPanenInput = document.getElementById("masa-panen");
    const luasInput = document.getElementById("luas");
    const hasilInput = document.getElementById("hasil");
    const pelaporInput = document.getElementById("pelapor");

    const form = document.getElementById("form-pangan");
    const judulForm = document.getElementById("judul-form");
    const btnSimpanForm = document.getElementById("btn-simpan-form");
    const btnBatalEdit = document.getElementById("btn-batal-edit");
    const btnDownloadExcel = document.getElementById("btn-download-excel");

    const tbody = document.getElementById("output-tbody");
    const filterKodau = document.getElementById("filter-kodau");
    const filterCari = document.getElementById("filter-cari");

    function formatJamSekarang() {
        return new Date().toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
    }

    function formatWaktuLabel(isoOrText) {
        if (!isoOrText) return "-";
        const parsed = new Date(isoOrText);
        if (!Number.isNaN(parsed.getTime())) {
            return parsed.toLocaleString("id-ID", {
                day: "2-digit",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            });
        }
        return String(isoOrText);
    }

    function setStatusBadge(teks, online = false) {
        if (!statusSinkron) return;
        statusSinkron.textContent = teks || "";
        statusSinkron.classList.toggle("online", online);
    }

    function setAktivitas(pesan, isUpdate = false) {
        if (!aktivitasBar) return;
        aktivitasBar.textContent = pesan;
        aktivitasBar.classList.toggle("terupdate", isUpdate);
    }

    function setDefaultDates() {
        const today = new Date().toISOString().slice(0, 10);
        tanggalInput.value = today;
        masaTanamInput.value = today;
        masaPanenInput.value = today;
    }

    setDefaultDates();

    function parseAngka(val) {
        if (typeof val === "number") return Number.isFinite(val) && val >= 0 ? val : 0;
        let bersih = String(val ?? "").trim().replace(/\s+/g, "");
        if (!bersih) return 0;

        if (bersih.includes(",") && bersih.includes(".")) {
            bersih = bersih.replace(/\./g, "").replace(",", ".");
        } else if (bersih.includes(",")) {
            bersih = bersih.replace(",", ".");
        } else if (/^\d{1,3}(\.\d{3})+$/.test(bersih)) {
            bersih = bersih.replace(/\./g, "");
        }

        const angka = parseFloat(bersih);
        return Number.isFinite(angka) && angka >= 0 ? angka : 0;
    }

    function escapeHtml(teks) {
        return String(teks ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function normalizeRecords(rawList) {
        if (!Array.isArray(rawList)) return [];
        const today = new Date().toISOString().slice(0, 10);
        const nowIso = new Date().toISOString();
        return rawList
            .filter((item) => item && typeof item === "object")
            .map((item, i) => ({
                id: Number(item.id) || Date.now() + i,
                kodau: ["KODAU I", "KODAU II", "KODAU III"].includes(item.kodau) ? item.kodau : "KODAU I",
                lanud: String(item.lanud || "").trim(),
                tanggal: String(item.tanggal || today).trim(),
                sektor: ["Pertanian", "Perikanan", "Peternakan", "Perkebunan"].includes(item.sektor)
                    ? item.sektor
                    : "Pertanian",
                komoditas: String(item.komoditas || "").trim(),
                masaTanam: String(item.masaTanam || "").trim(),
                masaPanen: String(item.masaPanen || "").trim(),
                luas: parseAngka(item.luas),
                hasil: parseAngka(item.hasil),
                pelapor: String(item.pelapor || "").trim(),
                updatedAt: String(item.updatedAt || nowIso).trim(),
                updateAksi: ["Baru", "Diedit"].includes(item.updateAksi) ? item.updateAksi : "Baru"
            }));
    }

    function isiDropdownLanud(kodauVal, lanudTerpilih = "") {
        lanudSelect.innerHTML = "";
        if (!kodauVal) {
            lanudSelect.disabled = true;
            lanudSelect.innerHTML = '<option value="">-- Pilih KODAU Terlebih Dahulu --</option>';
            return;
        }
        lanudSelect.disabled = false;
        lanudSelect.innerHTML = '<option value="">-- Pilih Lanud --</option>';
        const daftar = lanudPerKodau[kodauVal] || [];
        daftar.forEach((nama) => {
            const opt = document.createElement("option");
            opt.value = nama;
            opt.textContent = nama;
            if (nama === lanudTerpilih) opt.selected = true;
            lanudSelect.appendChild(opt);
        });
        if (lanudTerpilih && !daftar.includes(lanudTerpilih)) {
            const optCustom = document.createElement("option");
            optCustom.value = lanudTerpilih;
            optCustom.textContent = lanudTerpilih;
            optCustom.selected = true;
            lanudSelect.appendChild(optCustom);
        }
    }

    kodauSelect.addEventListener("change", () => {
        isiDropdownLanud(kodauSelect.value);
    });

    function resetModeForm() {
        editingId = null;
        judulForm.textContent = "Input Laporan";
        btnSimpanForm.textContent = "Simpan Laporan";
        btnBatalEdit.hidden = true;
        form.reset();
        setDefaultDates();
        isiDropdownLanud("");
    }

    btnBatalEdit.addEventListener("click", resetModeForm);

    async function pushToCloudApi(cleanRecords) {
        if (!CLOUD_API_URL) return;
        setStatusBadge("Menyimpan ke Cloud...", true);
        pendingCloudSave = fetch(CLOUD_API_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ records: cleanRecords })
        })
            .then(async (res) => {
                const data = await res.json();
                if (!res.ok || !data.ok) {
                    throw new Error(data.error || "Gagal menyimpan ke cloud");
                }
                lastSerializedRecords = JSON.stringify(cleanRecords);
                setStatusBadge(`Cloud Aktif • Tersimpan ${formatJamSekarang()}`, true);
            })
            .catch((err) => {
                console.error("Gagal simpan ke Cloud API:", err);
                setStatusBadge("Gangguan Cloud (Tersimpan Lokal)", false);
            })
            .finally(() => {
                pendingCloudSave = null;
            });

        await pendingCloudSave;
    }

    function detectChangedRecordId(prevList, nextList) {
        const prevMap = new Map(prevList.map((r) => [r.id, JSON.stringify(r)]));
        for (const item of nextList) {
            if (!prevMap.has(item.id) || prevMap.get(item.id) !== JSON.stringify(item)) {
                return item.id;
            }
        }
        return nextList[0]?.id || null;
    }

    async function pullFromCloudApi(manual = false) {
        if (!CLOUD_API_URL || isApplyingRemoteUpdate) return;
        if (!manual && pendingCloudSave) return;

        const activeCell = document.activeElement;
        if (!manual && activeCell && activeCell.matches(".cell-edit")) return;

        try {
            const res = await fetch(`${CLOUD_API_URL}?t=${Date.now()}`, { cache: "no-store" });
            const data = await res.json();
            if (!res.ok || !data.ok) return;

            const remoteNormalized = normalizeRecords(data.records);
            const remoteSerialized = JSON.stringify(remoteNormalized);

            if (remoteSerialized !== lastSerializedRecords) {
                const changedId = detectChangedRecordId(records, remoteNormalized);
                const changedItem = remoteNormalized.find((r) => r.id === changedId);

                isApplyingRemoteUpdate = true;
                records = remoteNormalized;
                lastSerializedRecords = remoteSerialized;
                highlightedId = changedId;
                localStorage.setItem(STORAGE_KEY, remoteSerialized);
                renderOutput();
                isApplyingRemoteUpdate = false;

                if (changedItem) {
                    setAktivitas(
                        `Perubahan terbaru terdeteksi (${changedItem.updateAksi}): ${changedItem.lanud || changedItem.kodau} — ${changedItem.komoditas || "-"} (${formatWaktuLabel(changedItem.updatedAt)}).`,
                        true
                    );
                } else {
                    setAktivitas(`Data diperbarui pada ${formatJamSekarang()} (${remoteNormalized.length} laporan).`, true);
                }
            } else if (manual) {
                setAktivitas(`Data sudah sinkron dengan versi terbaru (${formatJamSekarang()}).`, false);
            }
            setStatusBadge(`Cloud Aktif • Sinkron ${formatJamSekarang()}`, true);
        } catch (err) {
            console.warn("Polling Cloud API tertunda:", err);
        }
    }

    if (btnRefreshSync) {
        btnRefreshSync.addEventListener("click", () => {
            if (CLOUD_API_URL) {
                pullFromCloudApi(true);
            } else {
                const saved = normalizeRecords(JSON.parse(localStorage.getItem(STORAGE_KEY)) || []);
                records = saved;
                renderOutput();
                setAktivitas(`Tampilan data diperbarui (${formatJamSekarang()}).`, true);
            }
        });
    }

    function syncRecords(keteranganAksi = "") {
        const cleanRecords = normalizeRecords(records);
        records = cleanRecords;
        const serialized = JSON.stringify(cleanRecords);
        localStorage.setItem(STORAGE_KEY, serialized);

        if (keteranganAksi) {
            setAktivitas(
                `${keteranganAksi} (${formatJamSekarang()}). Semua yang membuka atau memuat ulang akan melihat hasilnya.`,
                true
            );
        }

        if (isApplyingRemoteUpdate) return;

        if (CLOUD_API_URL) {
            pushToCloudApi(cleanRecords);
        } else if (isFirebaseActive && dbRef) {
            setStatusBadge("Menyimpan ke Cloud...", true);
            dbRef
                .set(cleanRecords)
                .then(() => {
                    lastSerializedRecords = serialized;
                    setStatusBadge(`Cloud Aktif • Tersimpan ${formatJamSekarang()}`, true);
                })
                .catch((err) => {
                    console.error("Gagal sinkronisasi Firebase:", err);
                    setStatusBadge("Offline / Gagal Cloud (Tersimpan Lokal)", false);
                });
        } else {
            lastSerializedRecords = serialized;
            setStatusBadge("", false);
        }
    }

    function updateRingkasan(filtered) {
        const totalLuas = filtered.reduce((sum, r) => sum + parseAngka(r.luas), 0);
        const totalHasil = filtered.reduce((sum, r) => sum + parseAngka(r.hasil), 0);

        document.getElementById("kpi-jumlah").textContent = `${filtered.length} Data`;
        document.getElementById("total-luas").textContent = `${totalLuas.toLocaleString("id-ID", { maximumFractionDigits: 2 })} M`;
        document.getElementById("total-hasil").textContent = `${totalHasil.toLocaleString("id-ID", { maximumFractionDigits: 2 })} Ton`;
    }

    function getFilteredRecords() {
        const fKodau = filterKodau.value;
        const fCari = filterCari.value.toLowerCase().trim();

        return records.filter((item) => {
            const okKodau = fKodau === "ALL" || item.kodau === fKodau;
            const okCari =
                !fCari ||
                String(item.lanud || "").toLowerCase().includes(fCari) ||
                String(item.komoditas || "").toLowerCase().includes(fCari) ||
                String(item.sektor || "").toLowerCase().includes(fCari) ||
                String(item.masaTanam || "").toLowerCase().includes(fCari) ||
                String(item.masaPanen || "").toLowerCase().includes(fCari) ||
                String(item.pelapor || "").toLowerCase().includes(fCari);
            return okKodau && okCari;
        });
    }

    function downloadExcel() {
        const filtered = getFilteredRecords();
        if (filtered.length === 0) {
            alert("Tidak ada data laporan untuk diunduh.");
            return;
        }

        const totalLuas = filtered.reduce((sum, r) => sum + parseAngka(r.luas), 0);
        const totalHasil = filtered.reduce((sum, r) => sum + parseAngka(r.hasil), 0);
        const tanggalCetak = new Date().toISOString().slice(0, 10);
        const namaFile = `Ketahanan_Pangan_TNI_AU_${tanggalCetak}`;

        const rows = filtered.map((item, idx) => ({
            "No": idx + 1,
            "Tanggal": item.tanggal || "",
            "KODAU": item.kodau || "",
            "Lanud": item.lanud || "",
            "Sektor": item.sektor || "",
            "Komoditas": item.komoditas || "",
            "Masa Tanam": item.masaTanam || "",
            "Masa Panen": item.masaPanen || "",
            "Luas (M)": Number(parseAngka(item.luas).toFixed(2)),
            "Hasil (Ton)": Number(parseAngka(item.hasil).toFixed(2)),
            "Pelapor": item.pelapor || "",
            "Status": item.updateAksi || "Baru",
            "Update Terakhir": formatWaktuLabel(item.updatedAt)
        }));

        rows.push({
            "No": "",
            "Tanggal": "",
            "KODAU": "",
            "Lanud": "",
            "Sektor": "",
            "Komoditas": "",
            "Masa Tanam": "",
            "Masa Panen": "TOTAL",
            "Luas (M)": Number(totalLuas.toFixed(2)),
            "Hasil (Ton)": Number(totalHasil.toFixed(2)),
            "Pelapor": "",
            "Status": "",
            "Update Terakhir": ""
        });

        if (typeof XLSX !== "undefined") {
            const ws = XLSX.utils.json_to_sheet(rows);
            ws["!cols"] = [
                { wch: 6 },
                { wch: 13 },
                { wch: 12 },
                { wch: 34 },
                { wch: 14 },
                { wch: 20 },
                { wch: 14 },
                { wch: 14 },
                { wch: 14 },
                { wch: 15 },
                { wch: 26 },
                { wch: 10 },
                { wch: 22 }
            ];
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Laporan Ketahanan Pangan");
            XLSX.writeFile(wb, `${namaFile}.xlsx`);
            return;
        }

        const headers = Object.keys(rows[0]);
        const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
        const csvLines = [
            headers.map(escapeCsv).join(","),
            ...rows.map((r) => headers.map((h) => escapeCsv(r[h])).join(","))
        ];
        const blob = new Blob(["\uFEFF" + csvLines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${namaFile}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    btnDownloadExcel.addEventListener("click", downloadExcel);

    function renderOutput() {
        const activeCell = document.activeElement;
        const activeRowId = activeCell ? activeCell.closest("tr")?.dataset.id : null;
        const activeField = activeCell?.dataset?.field || null;

        const filtered = getFilteredRecords();
        updateRingkasan(filtered);

        tbody.innerHTML = "";
        if (filtered.length === 0) {
            tbody.innerHTML =
                '<tr><td colspan="13" style="text-align:center; padding:16px;">Belum ada data laporan. Siapa saja dapat menambah, mengedit, atau menghapus data.</td></tr>';
            return;
        }

        filtered.forEach((item, idx) => {
            const tr = document.createElement("tr");
            tr.dataset.id = item.id;
            if (item.id === editingId) tr.classList.add("row-editing");
            if (item.id === highlightedId) tr.classList.add("row-recent");

            const luasAngka = parseAngka(item.luas);
            const hasilAngka = parseAngka(item.hasil);
            const isRecent = item.id === highlightedId;

            tr.innerHTML = `
                <td>${idx + 1}</td>
                <td class="cell-edit" contenteditable="true" data-field="tanggal">${escapeHtml(item.tanggal)}</td>
                <td>
                    <select class="cell-select" data-field="kodau" aria-label="KODAU baris ${idx + 1}">
                        <option value="KODAU I" ${item.kodau === "KODAU I" ? "selected" : ""}>KODAU I</option>
                        <option value="KODAU II" ${item.kodau === "KODAU II" ? "selected" : ""}>KODAU II</option>
                        <option value="KODAU III" ${item.kodau === "KODAU III" ? "selected" : ""}>KODAU III</option>
                    </select>
                </td>
                <td class="cell-edit" contenteditable="true" data-field="lanud">${escapeHtml(item.lanud)}</td>
                <td>
                    <select class="cell-select" data-field="sektor" aria-label="Sektor baris ${idx + 1}">
                        <option value="Pertanian" ${item.sektor === "Pertanian" ? "selected" : ""}>Pertanian</option>
                        <option value="Perikanan" ${item.sektor === "Perikanan" ? "selected" : ""}>Perikanan</option>
                        <option value="Peternakan" ${item.sektor === "Peternakan" ? "selected" : ""}>Peternakan</option>
                        <option value="Perkebunan" ${item.sektor === "Perkebunan" ? "selected" : ""}>Perkebunan</option>
                    </select>
                </td>
                <td class="cell-edit" contenteditable="true" data-field="komoditas">${escapeHtml(item.komoditas)}</td>
                <td class="cell-edit" contenteditable="true" data-field="masaTanam">${escapeHtml(item.masaTanam)}</td>
                <td class="cell-edit" contenteditable="true" data-field="masaPanen">${escapeHtml(item.masaPanen)}</td>
                <td class="cell-edit cell-num" contenteditable="true" data-field="luas">${luasAngka.toLocaleString("id-ID", { maximumFractionDigits: 2 })}</td>
                <td class="cell-edit cell-num" contenteditable="true" data-field="hasil">${hasilAngka.toLocaleString("id-ID", { maximumFractionDigits: 2 })}</td>
                <td class="cell-edit" contenteditable="true" data-field="pelapor">${escapeHtml(item.pelapor)}</td>
                <td>
                    <span class="badge-riwayat ${isRecent ? "terbaru" : ""}">${escapeHtml(item.updateAksi || "Baru")} &bull; ${escapeHtml(formatWaktuLabel(item.updatedAt))}</span>
                </td>
                <td class="aksi-cell">
                    <button type="button" class="btn-edit" data-id="${item.id}">Edit</button>
                    <button type="button" class="btn-hapus" data-id="${item.id}">Hapus</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        if (activeRowId && activeField) {
            const targetCell = tbody.querySelector(`tr[data-id="${activeRowId}"] [data-field="${activeField}"]`);
            if (targetCell && targetCell.matches(".cell-edit")) {
                targetCell.focus();
            }
        }
    }

    function commitCellEdit(el) {
        const tr = el.closest("tr");
        if (!tr || !tr.dataset.id) return;
        const id = Number(tr.dataset.id);
        const field = el.dataset.field;
        if (!field) return;

        const target = records.find((r) => r.id === id);
        if (!target) return;

        if (el.tagName === "SELECT") {
            if (target[field] !== el.value) {
                target[field] = el.value;
                target.updatedAt = new Date().toISOString();
                target.updateAksi = "Diedit";
                highlightedId = target.id;
                syncRecords(`Data ${target.lanud || target.kodau} (${target.komoditas || "-"}) diedit pada kolom ${field}`);
                renderOutput();
            }
            return;
        }

        const rawText = el.textContent.trim();
        if (field === "luas" || field === "hasil") {
            const nilai = parseAngka(rawText);
            const formatted = nilai.toLocaleString("id-ID", { maximumFractionDigits: 2 });
            if (target[field] !== nilai || el.textContent !== formatted) {
                target[field] = nilai;
                el.textContent = formatted;
                target.updatedAt = new Date().toISOString();
                target.updateAksi = "Diedit";
                highlightedId = target.id;
                syncRecords(`Nilai ${field} untuk ${target.lanud || target.kodau} (${target.komoditas || "-"}) diedit menjadi ${formatted}`);
                renderOutput();
            }
        } else if (target[field] !== rawText) {
            target[field] = rawText;
            target.updatedAt = new Date().toISOString();
            target.updateAksi = "Diedit";
            highlightedId = target.id;
            syncRecords(`Data ${target.lanud || target.kodau} (${target.komoditas || "-"}) diedit`);
            renderOutput();
        }
    }

    tbody.addEventListener("focusout", (e) => {
        if (e.target.matches(".cell-edit, .cell-select")) {
            commitCellEdit(e.target);
        }
    });

    tbody.addEventListener("change", (e) => {
        if (e.target.matches(".cell-select")) {
            commitCellEdit(e.target);
        }
    });

    tbody.addEventListener("keydown", (e) => {
        if (e.target.matches(".cell-edit") && e.key === "Enter") {
            e.preventDefault();
            e.target.blur();
        }
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nowIso = new Date().toISOString();
        const payload = {
            kodau: kodauSelect.value,
            lanud: lanudSelect.value,
            tanggal: tanggalInput.value,
            sektor: sektorInput.value,
            komoditas: komoditasInput.value.trim(),
            masaTanam: masaTanamInput.value,
            masaPanen: masaPanenInput.value,
            luas: parseAngka(luasInput.value),
            hasil: parseAngka(hasilInput.value),
            pelapor: pelaporInput.value.trim(),
            updatedAt: nowIso
        };

        if (editingId !== null) {
            const idx = records.findIndex((r) => r.id === editingId);
            if (idx !== -1) {
                records[idx] = {
                    ...records[idx],
                    ...payload,
                    updateAksi: "Diedit"
                };
                highlightedId = records[idx].id;
            }
            resetModeForm();
            syncRecords(`Laporan ${payload.lanud} (${payload.komoditas}) berhasil di-update`);
        } else {
            const newId = Date.now() + Math.floor(Math.random() * 1000);
            records.unshift({
                id: newId,
                ...payload,
                updateAksi: "Baru"
            });
            highlightedId = newId;
            form.reset();
            setDefaultDates();
            isiDropdownLanud("");
            syncRecords(`Laporan baru ditambahkan: ${payload.lanud} — ${payload.komoditas}`);
        }

        renderOutput();
    });

    tbody.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-edit")) {
            const id = Number(e.target.dataset.id);
            const target = records.find((r) => r.id === id);
            if (!target) return;

            const today = new Date().toISOString().slice(0, 10);
            editingId = id;
            judulForm.textContent = "Update Laporan";
            btnSimpanForm.textContent = "Update Laporan";
            btnBatalEdit.hidden = false;

            kodauSelect.value = target.kodau || "";
            isiDropdownLanud(target.kodau || "", target.lanud || "");
            tanggalInput.value = target.tanggal || today;
            sektorInput.value = target.sektor || "Pertanian";
            komoditasInput.value = target.komoditas || "";
            masaTanamInput.value = target.masaTanam || today;
            masaPanenInput.value = target.masaPanen || today;
            luasInput.value = parseAngka(target.luas);
            hasilInput.value = parseAngka(target.hasil);
            pelaporInput.value = target.pelapor || "";

            renderOutput();
            document.getElementById("bagian-input").scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (e.target.classList.contains("btn-hapus")) {
            const id = Number(e.target.dataset.id);
            const dihapus = records.find((r) => r.id === id);
            if (editingId === id) resetModeForm();
            if (highlightedId === id) highlightedId = null;
            records = records.filter((r) => r.id !== id);
            syncRecords(
                dihapus
                    ? `Laporan dihapus: ${dihapus.lanud || dihapus.kodau} — ${dihapus.komoditas || "-"}`
                    : "Satu laporan dihapus"
            );
            renderOutput();
        }
    });

    filterKodau.addEventListener("change", renderOutput);
    filterCari.addEventListener("input", renderOutput);

    renderOutput();

    if (CLOUD_API_URL) {
        setStatusBadge("Menghubungkan ke Cloud...", true);
        pullFromCloudApi(true);
        setInterval(() => pullFromCloudApi(false), POLL_INTERVAL_MS);
    } else if (
        typeof firebase !== "undefined" &&
        firebaseConfig.apiKey &&
        firebaseConfig.databaseURL
    ) {
        try {
            firebase.initializeApp(firebaseConfig);
            dbRef = firebase.database().ref(DB_PATH);
            isFirebaseActive = true;
            setStatusBadge("Terhubung Cloud Real-Time", true);

            dbRef.on(
                "value",
                (snapshot) => {
                    const prevList = records;
                    isApplyingRemoteUpdate = true;
                    const val = snapshot.val();
                    let nextList = [];
                    if (Array.isArray(val)) {
                        nextList = normalizeRecords(val);
                    } else if (val && typeof val === "object") {
                        nextList = normalizeRecords(Object.values(val));
                    }

                    const nextSerialized = JSON.stringify(nextList);
                    const hasDiff = nextSerialized !== lastSerializedRecords;
                    const changedId = hasDiff ? detectChangedRecordId(prevList, nextList) : null;
                    const changedItem = nextList.find((r) => r.id === changedId);

                    records = nextList;
                    lastSerializedRecords = nextSerialized;
                    if (changedId) highlightedId = changedId;
                    localStorage.setItem(STORAGE_KEY, lastSerializedRecords);
                    renderOutput();
                    setStatusBadge(`Cloud Aktif • Sinkron ${formatJamSekarang()}`, true);

                    if (hasDiff && changedItem) {
                        setAktivitas(
                            `Perubahan terbaru (${changedItem.updateAksi}): ${changedItem.lanud || changedItem.kodau} — ${changedItem.komoditas || "-"} (${formatWaktuLabel(changedItem.updatedAt)}).`,
                            true
                        );
                    }
                    isApplyingRemoteUpdate = false;
                },
                (err) => {
                    console.error("Listener Firebase error:", err);
                    setStatusBadge("", false);
                    isApplyingRemoteUpdate = false;
                }
            );
        } catch (err) {
            console.error("Inisialisasi Firebase gagal:", err);
            setStatusBadge("", false);
        }
    } else {
        setStatusBadge("", false);
    }
});