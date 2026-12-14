/* ============================================================================
   DASHBOARD KETAHANAN PANGAN TNI AU — SWA BHUWANA PAKSA
   Presidential State Briefing & Aesthetic Edition (style.css)
   ============================================================================ */

:root {
    --sp-obsidian: #030b14;
    --sp-navy-950: #061629;
    --sp-navy-900: #0b2545;
    --sp-navy-800: #133863;
    --sp-slate-blue: #1d4e89;

    --sp-gold-bright: #fde68a;
    --sp-gold-champagne: #e5b94c;
    --sp-gold-muted: #9e7622;
    --sp-gold-tint: #fffbeb;

    --sp-emerald: #0f766e;
    --sp-emerald-tint: #f0fdfa;
    --sp-crimson: #991b1b;
    --sp-crimson-tint: #fef2f2;
    --sp-crimson-border: #fecaca;

    --sp-canvas: #eef2f6;
    --sp-paper: #ffffff;
    --sp-paper-subtle: #f8fafc;
    --sp-line: #d6dee8;
    --sp-line-light: #e8eef5;

    --sp-ink-primary: #0b192c;
    --sp-ink-secondary: #334155;
    --sp-ink-muted: #64748b;

    --radius-sm: 6px;
    --radius-md: 10px;
    --radius-lg: 14px;

    --shadow-subtle: 0 2px 8px rgba(3, 11, 20, 0.04);
    --shadow-card: 0 10px 28px -6px rgba(6, 22, 41, 0.08), 0 2px 6px -1px rgba(6, 22, 41, 0.03);
    --shadow-header: 0 14px 34px -8px rgba(3, 11, 20, 0.34);
    --ease-state: cubic-bezier(0.22, 1, 0.36, 1);
}

#kv-status-badge,
.kv-badge,
.badge-kv-worker,
[data-kv-worker] {
    display: none !important;
}

*,
*::before,
*::after {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

body.tniau-dashboard {
    margin: 0;
    font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, "Helvetica Neue", Arial, sans-serif;
    background-color: var(--sp-canvas);
    background-image: linear-gradient(180deg, #e5ebf2 0%, var(--sp-canvas) 260px);
    color: var(--sp-ink-primary);
    line-height: 1.55;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

::-webkit-scrollbar {
    width: 7px;
    height: 7px;
}

::-webkit-scrollbar-track {
    background: var(--sp-paper-subtle);
}

::-webkit-scrollbar-thumb {
    background: #bcc8d6;
    border-radius: 999px;
}

::-webkit-scrollbar-thumb:hover {
    background: var(--sp-navy-800);
}

.wrapper {
    width: 100%;
    max-width: 1460px;
    margin: 0 auto;
    padding: 0 28px;
}

/* TOP BAR */
.au-topbar {
    background: var(--sp-obsidian);
    color: #e2e8f0;
    border-bottom: 1px solid rgba(229, 185, 76, 0.25);
    font-size: 11.5px;
}

.topbar-inner {
    min-height: 44px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    padding-top: 6px;
    padding-bottom: 6px;
}

.topbar-unit {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    font-weight: 700;
    letter-spacing: 1.4px;
    color: var(--sp-gold-bright);
    text-transform: uppercase;
    font-size: 11px;
}

.topbar-unit::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--sp-gold-champagne);
}

.topbar-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.waktu-wilayah-strip {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
}

.jam-chip {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(229, 185, 76, 0.22);
    border-radius: var(--radius-sm);
    padding: 4px 10px;
    font-size: 11.5px;
    color: #f8fafc;
    font-variant-numeric: tabular-nums;
}

.jam-chip strong {
    color: var(--sp-gold-bright);
    font-weight: 700;
}

.status-badge {
    background: rgba(229, 185, 76, 0.12);
    color: var(--sp-gold-bright);
    border: 1px solid rgba(229, 185, 76, 0.4);
    border-radius: var(--radius-sm);
    padding: 4px 10px;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.7px;
    text-transform: uppercase;
}

.status-badge.online {
    background: rgba(15, 118, 110, 0.22);
    color: #99f6e4;
    border-color: rgba(45, 212, 191, 0.45);
}

.btn-sync-top {
    background: var(--sp-navy-800);
    color: #ffffff;
    border: 1px solid rgba(229, 185, 76, 0.35);
    border-radius: var(--radius-sm);
    padding: 5px 12px;
    font-size: 11.5px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s var(--ease-state), border-color 0.2s var(--ease-state);
}

.btn-sync-top:hover {
    background: var(--sp-slate-blue);
    border-color: var(--sp-gold-champagne);
}

/* HEADER */
.au-header {
    position: relative;
    background:
        radial-gradient(circle at 92% 15%, rgba(229, 185, 76, 0.12), transparent 36%),
        linear-gradient(135deg, var(--sp-obsidian) 0%, var(--sp-navy-950) 48%, var(--sp-navy-900) 100%);
    color: #ffffff;
    padding: 28px 0;
    border-bottom: 2.5px solid var(--sp-gold-champagne);
    box-shadow: var(--shadow-header);
}

.header-flex {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    flex-wrap: wrap;
}

.header-brand {
    display: flex;
    align-items: center;
    gap: 22px;
}

.emblem-ring {
    width: 90px;
    height: 90px;
    flex-shrink: 0;
    border-radius: 50%;
    padding: 3.5px;
    background: linear-gradient(145deg, var(--sp-gold-bright), var(--sp-gold-champagne), var(--sp-gold-muted));
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.28s var(--ease-state);
}

.emblem-ring:hover {
    transform: scale(1.03);
}

.emblem-frame {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    box-shadow: inset 0 0 0 1px rgba(6, 22, 41, 0.12);
}

.emblem-img {
    display: none;
    width: 78%;
    height: 78%;
    object-fit: contain;
    mix-blend-mode: multiply;
    filter: contrast(1.05) saturate(1.1);
}

.emblem-img.is-loaded {
    display: block;
}

.sbp-fallback-svg {
    display: block;
}

.emblem-img.is-loaded + .sbp-fallback-svg {
    display: none;
}

.tag-mabes {
    display: inline-block;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 1.5px;
    color: var(--sp-gold-bright);
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(229, 185, 76, 0.35);
    padding: 4px 12px;
    border-radius: var(--radius-sm);
    margin-bottom: 8px;
}

.header-kiri h1 {
    margin: 0;
    font-size: clamp(22px, 2.5vw, 29px);
    font-weight: 800;
    letter-spacing: 0.8px;
    line-height: 1.22;
    color: #ffffff;
}

.header-kiri p {
    margin: 6px 0 0;
    font-size: 13px;
    color: #cbd5e1;
    font-weight: 400;
    letter-spacing: 0.2px;
}

.header-kanan {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.badge-kodau-top {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 8px 14px;
    border-radius: var(--radius-sm);
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.8px;
    color: #f8fafc;
    border: 1px solid rgba(229, 185, 76, 0.32);
    background: rgba(255, 255, 255, 0.05);
    transition: border-color 0.2s var(--ease-state), background-color 0.2s var(--ease-state);
}

.badge-kodau-top:hover {
    border-color: var(--sp-gold-champagne);
    background: rgba(255, 255, 255, 0.1);
}

.badge-kodau-top img {
    width: 22px;
    height: 22px;
    object-fit: contain;
    border-radius: 50%;
    background: #ffffff;
    padding: 1.5px;
}

/* NAVIGASI */
.au-nav {
    background: var(--sp-navy-950);
    border-bottom: 1px solid rgba(229, 185, 76, 0.2);
    position: sticky;
    top: 0;
    z-index: 30;
    box-shadow: 0 4px 14px rgba(3, 11, 20, 0.16);
}

.nav-inner {
    overflow-x: auto;
}

.nav-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    gap: 4px;
}

.nav-list a {
    display: block;
    padding: 12px 16px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.4px;
    color: #cbd5e1;
    text-decoration: none;
    white-space: nowrap;
    border-bottom: 2.5px solid transparent;
    transition: color 0.18s var(--ease-state), border-color 0.18s var(--ease-state);
}

.nav-list a:hover {
    color: var(--sp-gold-bright);
    border-bottom-color: var(--sp-gold-champagne);
}

/* MAIN & KOMANDO WILAYAH */
main.wrapper {
    flex: 1;
    padding-top: 26px;
    padding-bottom: 44px;
}

.visual-showcase {
    background: var(--sp-paper);
    border: 1px solid var(--sp-line);
    border-top: 3.5px solid var(--sp-navy-900);
    border-radius: var(--radius-lg);
    padding: 22px 24px;
    box-shadow: var(--shadow-card);
    margin-bottom: 22px;
}

.visual-showcase-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    flex-wrap: wrap;
    margin-bottom: 18px;
}

.visual-showcase-head h2 {
    margin: 0;
    font-size: 15px;
    font-weight: 800;
    letter-spacing: 0.6px;
    color: var(--sp-ink-primary);
    border-left: 3.5px solid var(--sp-gold-champagne);
    padding-left: 12px;
    text-transform: uppercase;
}

.tag-gold-solid {
    background: var(--sp-navy-950);
    color: var(--sp-gold-bright);
    border: 1px solid rgba(229, 185, 76, 0.45);
    padding: 5px 13px;
    border-radius: var(--radius-sm);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.7px;
}

.emblem-strip {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
}

.emblem-box {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 16px 18px;
    border-radius: var(--radius-md);
    background: var(--sp-paper-subtle);
    border: 1px solid var(--sp-line);
    border-left: 3.5px solid var(--sp-navy-800);
    box-shadow: var(--shadow-subtle);
    transition: transform 0.22s var(--ease-state), border-left-color 0.22s var(--ease-state), box-shadow 0.22s var(--ease-state);
}

.emblem-box:hover {
    transform: translateY(-2px);
    border-left-color: var(--sp-gold-champagne);
    box-shadow: var(--shadow-card);
}

.emblem-box img {
    width: 48px;
    height: 48px;
    object-fit: contain;
    flex-shrink: 0;
}

.emblem-info strong {
    display: block;
    font-size: 13.5px;
    font-weight: 700;
    color: var(--sp-ink-primary);
}

.emblem-info span {
    display: block;
    font-size: 12px;
    color: var(--sp-ink-muted);
    margin-top: 2px;
}

.emblem-clock {
    margin-top: 7px;
    display: inline-block;
    font-size: 11.5px;
    color: var(--sp-navy-800);
    background: #ffffff;
    border: 1px solid var(--sp-line);
    padding: 2px 9px;
    border-radius: var(--radius-sm);
    font-weight: 600;
    font-variant-numeric: tabular-nums;
}

/* KPI */
.kpi-strip {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
    margin-bottom: 24px;
}

.kpi-card {
    background: var(--sp-paper);
    border: 1px solid var(--sp-line);
    border-top: 3.5px solid var(--sp-navy-900);
    border-radius: var(--radius-md);
    padding: 18px 20px;
    box-shadow: var(--shadow-card);
    transition: transform 0.22s var(--ease-state), box-shadow 0.22s var(--ease-state);
}

.kpi-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 30px -8px rgba(6, 22, 41, 0.12);
}

.kpi-card.kpi-sky { border-top-color: var(--sp-slate-blue); }
.kpi-card.kpi-gold { border-top-color: var(--sp-gold-champagne); }
.kpi-card.kpi-emerald { border-top-color: var(--sp-emerald); }

.kpi-label {
    display: block;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.9px;
    color: var(--sp-ink-muted);
}

.kpi-value {
    display: block;
    font-size: 26px;
    font-weight: 800;
    color: var(--sp-ink-primary);
    margin: 7px 0 4px;
    letter-spacing: -0.3px;
    font-variant-numeric: tabular-nums;
}

.kpi-sub {
    display: inline-block;
    font-size: 11.5px;
    color: var(--sp-ink-secondary);
}

/* GRID & PANEL */
.grid-layout {
    display: grid;
    grid-template-columns: 395px minmax(0, 1fr);
    gap: 24px;
    align-items: start;
}

.grid-layout.is-expanded {
    grid-template-columns: minmax(0, 1fr);
}

.grid-layout.is-expanded .kolom-kiri {
    display: none;
}

.kolom-kiri {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.panel {
    background: var(--sp-paper);
    border: 1px solid var(--sp-line);
    border-top: 3.5px solid var(--sp-navy-900);
    border-radius: var(--radius-lg);
    padding: 22px;
    box-shadow: var(--shadow-card);
}

.panel-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 16px;
}

.panel-head h2 {
    margin: 0;
    font-size: 15px;
    font-weight: 800;
    color: var(--sp-ink-primary);
    border-left: 3.5px solid var(--sp-gold-champagne);
    padding-left: 11px;
}

.panel-tag {
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.6px;
    padding: 4px 10px;
    border-radius: var(--radius-sm);
    white-space: nowrap;
}

.tag-gold { background: var(--sp-gold-tint); color: #785206; border: 1px solid #f3d27a; }
.tag-sky { background: #eff6ff; color: var(--sp-slate-blue); border: 1px solid #bfdbfe; }
.tag-navy { background: var(--sp-paper-subtle); color: var(--sp-navy-900); border: 1px solid var(--sp-line); }

/* FORM & KOMODITAS */
.field-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 12px;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.field label {
    font-size: 12px;
    font-weight: 600;
    color: var(--sp-ink-primary);
}

.field input,
.field select,
.filter-row select,
.filter-row input {
    width: 100%;
    padding: 9px 11px;
    border: 1px solid var(--sp-line);
    border-radius: var(--radius-sm);
    font-size: 12.5px;
    font-family: inherit;
    background: #ffffff;
    color: var(--sp-ink-primary);
    transition: border-color 0.18s var(--ease-state), box-shadow 0.18s var(--ease-state);
}

.field input:focus,
.field select:focus,
.filter-row select:focus,
.filter-row input:focus {
    outline: none;
    border-color: var(--sp-navy-800);
    box-shadow: 0 0 0 3px rgba(19, 56, 99, 0.12);
}

.field select:disabled {
    background: var(--sp-paper-subtle);
    color: var(--sp-ink-muted);
    cursor: not-allowed;
}

.bulk-komoditas-box {
    border: 1px solid var(--sp-line);
    background: var(--sp-paper-subtle);
    border-radius: var(--radius-md);
    padding: 14px;
    margin: 14px 0;
}

.bulk-komoditas-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 12px;
}

.bulk-komoditas-header strong {
    font-size: 13px;
    color: var(--sp-ink-primary);
}

.bulk-komoditas-list {
    display: flex;
    flex-direction: column;
    gap: 9px;
    max-height: 410px;
    overflow-y: auto;
    padding-right: 2px;
}

.bulk-empty {
    margin: 12px 0;
    font-size: 12.5px;
    color: var(--sp-ink-muted);
    text-align: center;
}

.bulk-item-card {
    background: #ffffff;
    border: 1px solid var(--sp-line);
    border-left: 3px solid var(--sp-navy-800);
    border-radius: var(--radius-sm);
    padding: 11px;
    box-shadow: var(--shadow-subtle);
}

.bulk-item-card.is-tidak-sesuai {
    border-left-color: var(--sp-crimson);
    background: #fffdfd;
}

.bulk-item-top,
.bulk-kondisi-row {
    display: flex;
    align-items: center;
    gap: 8px;
}

.bulk-kondisi-row {
    margin-top: 8px;
}

.bulk-item-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin-top: 8px;
}

.bulk-mini-field label {
    display: block;
    font-size: 11px;
    font-weight: 600;
    color: var(--sp-ink-muted);
    margin-bottom: 3px;
}

.bulk-item-card input,
.bulk-item-card select {
    width: 100%;
    padding: 6px 9px;
    font-size: 12px;
    border: 1px solid var(--sp-line);
    border-radius: var(--radius-sm);
    background: #ffffff;
    color: var(--sp-ink-primary);
}

.bulk-totals-bar {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    background: #eff6ff;
    color: var(--sp-ink-primary);
    border: 1px solid #bfdbfe;
    padding: 7px 11px;
    border-radius: var(--radius-sm);
    font-variant-numeric: tabular-nums;
}

.btn-hapus-baris-bulk {
    background: var(--sp-crimson-tint);
    color: var(--sp-crimson);
    border: 1px solid var(--sp-crimson-border);
    border-radius: var(--radius-sm);
    padding: 5px 9px;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
}

.form-actions {
    display: flex;
    gap: 9px;
    margin-top: 12px;
}

.btn-submit {
    flex: 1;
    background: linear-gradient(135deg, var(--sp-navy-950) 0%, var(--sp-navy-800) 100%);
    color: #ffffff;
    border: 1px solid rgba(229, 185, 76, 0.45);
    border-radius: var(--radius-sm);
    padding: 11px 16px;
    font-size: 12.5px;
    font-weight: 700;
    letter-spacing: 0.4px;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(6, 22, 41, 0.22);
    transition: transform 0.18s var(--ease-state), filter 0.18s var(--ease-state);
}

.btn-submit:hover {
    transform: translateY(-1px);
    filter: brightness(1.08);
}

.btn-batal {
    background: var(--sp-paper-subtle);
    color: var(--sp-ink-primary);
    border: 1px solid var(--sp-line);
    border-radius: var(--radius-sm);
    padding: 11px 14px;
    font-size: 12.5px;
    font-weight: 600;
    cursor: pointer;
}

/* KONTAK */
.kontak-item {
    padding: 12px 14px;
    border-radius: var(--radius-sm);
    background: var(--sp-paper-subtle);
    border: 1px solid var(--sp-line);
    border-left: 3px solid var(--sp-gold-champagne);
    margin-bottom: 10px;
}

.kontak-item:last-child { margin-bottom: 0; }

.kontak-item strong {
    display: block;
    font-size: 13px;
    font-weight: 700;
    color: var(--sp-ink-primary);
}

.kontak-item a {
    display: inline-block;
    margin-top: 2px;
    font-size: 12.5px;
    color: var(--sp-slate-blue);
    text-decoration: none;
    font-weight: 600;
}

/* TABEL */
.output-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
}

.output-actions {
    display: flex;
    gap: 9px;
    flex-wrap: wrap;
}

.btn-lebar,
.btn-excel {
    border-radius: var(--radius-sm);
    padding: 8px 14px;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    transition: background-color 0.18s var(--ease-state), transform 0.18s var(--ease-state);
}

.btn-lebar {
    background: var(--sp-paper-subtle);
    color: var(--sp-ink-primary);
    border: 1px solid var(--sp-line);
}

.btn-lebar:hover { background: #e2e8f0; }

.btn-excel {
    background: var(--sp-emerald);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.15);
}

.btn-excel:hover {
    transform: translateY(-1px);
    filter: brightness(1.06);
}

.aktivitas-bar {
    background: var(--sp-paper-subtle);
    border: 1px solid var(--sp-line);
    border-left: 3.5px solid var(--sp-navy-800);
    color: var(--sp-ink-primary);
    border-radius: var(--radius-sm);
    padding: 10px 14px;
    font-size: 12.5px;
    margin: 14px 0;
}

.filter-row {
    display: grid;
    grid-template-columns: 160px 235px minmax(0, 1fr);
    gap: 10px;
    margin-bottom: 8px;
}

.hint-text {
    font-size: 12px;
    color: var(--sp-ink-muted);
    margin: 6px 0 14px;
}

.table-wrap {
    width: 100%;
    overflow-x: auto;
    border: 1px solid var(--sp-line);
    border-radius: var(--radius-md);
    background: #ffffff;
}

.sheet-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12px;
    min-width: 980px;
}

.sheet-table thead th {
    background: linear-gradient(180deg, var(--sp-navy-900) 0%, var(--sp-navy-950) 100%);
    color: #ffffff;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-align: left;
    padding: 11px 11px;
    white-space: nowrap;
    border-right: 1px solid rgba(255, 255, 255, 0.1);
    border-bottom: 2px solid var(--sp-gold-champagne);
}

.sheet-table thead th:last-child { border-right: none; }

.sheet-table tbody td {
    padding: 10px 11px;
    border-bottom: 1px solid var(--sp-line-light);
    border-right: 1px solid #f1f5f9;
    vertical-align: middle;
    color: var(--sp-ink-primary);
}

.sheet-table tbody td:last-child { border-right: none; }
.sheet-table tbody tr:nth-child(even) { background: #fafbfd; }
.sheet-table tbody tr:hover { background: #f1f6fc; }

.row-recent td { background: var(--sp-emerald-tint) !important; }
.row-editing td { background: var(--sp-gold-tint) !important; }

.komoditas-chips-wrap {
    display: flex;
    flex-direction: column;
    gap: 5px;
    min-width: 220px;
}

.komoditas-chip {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 5px;
    background: var(--sp-paper-subtle);
    border: 1px solid var(--sp-line);
    border-left: 3px solid var(--sp-navy-800);
    border-radius: var(--radius-sm);
    padding: 4px 9px;
    font-size: 11.5px;
    line-height: 1.4;
}

.komoditas-chip-tidak-sesuai {
    background: var(--sp-crimson-tint);
    border-color: var(--sp-crimson-border);
    border-left-color: var(--sp-crimson);
}

.badge-tidak-sesuai {
    background: var(--sp-crimson);
    color: #ffffff;
    font-size: 10px;
    font-weight: 700;
    padding: 1px 7px;
    border-radius: 999px;
}

.editable-cell {
    cursor: text;
    border-radius: var(--radius-sm);
    font-variant-numeric: tabular-nums;
}

.editable-cell:hover {
    background: var(--sp-gold-tint);
    outline: 1px dashed var(--sp-gold-muted);
}

.editable-cell:focus {
    background: #ffffff;
    outline: 2px solid var(--sp-navy-800);
}

.aksi-group {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: nowrap;
}

.btn-aksi-lanud {
    background: #ffffff;
    color: var(--sp-ink-primary);
    border: 1px solid #cbd5e1;
    border-radius: var(--radius-sm);
    padding: 5px 9px;
    font-size: 11.5px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
}

.btn-aksi-lanud:hover {
    background: #eff6ff;
    border-color: var(--sp-navy-800);
}

.btn-hapus-lanud {
    background: #ffffff;
    color: var(--sp-crimson);
    border: 1px solid var(--sp-crimson-border);
    border-radius: var(--radius-sm);
    padding: 5px 9px;
    font-size: 11.5px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
}

.btn-hapus-lanud:hover { background: var(--sp-crimson-tint); }

/* TATA CARA & FOOTER */
.tatacara-box {
    margin-top: 22px;
    padding: 18px 20px;
    background: var(--sp-paper-subtle);
    border: 1px solid var(--sp-line);
    border-left: 3.5px solid var(--sp-navy-900);
    border-radius: var(--radius-md);
}

.tatacara-box h3 {
    margin: 0 0 10px;
    font-size: 14px;
    font-weight: 800;
    color: var(--sp-ink-primary);
}

.tatacara-list {
    margin: 0;
    padding-left: 20px;
    font-size: 12.5px;
    color: var(--sp-ink-secondary);
}

.tatacara-list li { margin-bottom: 6px; }

.au-footer {
    background: var(--sp-obsidian);
    color: #cbd5e1;
    padding: 18px 0;
    font-size: 12px;
    border-top: 2px solid var(--sp-gold-champagne);
    margin-top: auto;
}

.footer-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
}

.footer-inner strong {
    color: var(--sp-gold-bright);
    letter-spacing: 1px;
}

@media (max-width: 1120px) {
    .grid-layout { grid-template-columns: minmax(0, 1fr); }
    .kpi-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .emblem-strip { grid-template-columns: minmax(0, 1fr); }
}

@media (max-width: 640px) {
    .wrapper { padding: 0 16px; }
    .field-row, .bulk-item-grid, .filter-row, .kpi-strip {
        grid-template-columns: minmax(0, 1fr);
    }
    .header-kiri h1 { font-size: 19px; }
}
