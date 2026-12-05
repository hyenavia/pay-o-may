# Changelog / Catatan Riwayat Perubahan 📜

Semua perubahan penting pada proyek gim **Pay o' May** (Gim Novel Visual Edukasi Kesadaran Finansial Mahasiswa Perantauan) akan didokumentasikan di berkas ini.  
*All notable changes to the **Pay o' May** educational financial awareness visual novel project will be documented in this file.*

Format berkas ini mengacu pada [Keep a Changelog](https://keepachangelog.com/id/1.0.0/) dan mengikuti kaidah [Semantic Versioning](https://semver.org/lang/id/).  
*This format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) and adheres to [Semantic Versioning](https://semver.org/).*

---

## [0.3.114] - 2026-12-05

### 🇬🇧 English
#### Added
- **Airy Glassmorphism Panels & Fine Background Grain (`docs/`):**
  - Styled Bento surfaces (`.bento-card`, `.bento-card-tint`, `.surface-band`, `.surface-band-mint`, floating header capsules) with **Airy 42%** semi-transparent Midnight glass (`backdrop-filter: blur(22px) saturate(140%)`), thin `1px` edge strokes, and top specular highlights (`inset 0 1px 0 rgba(255, 255, 255, 0.08)`), backed by soft ambient radial teal/gold/sky lights and `@media (prefers-reduced-transparency: reduce)` solid fallbacks.
  - Added a fine `4.5%`-opacity inline SVG `feTurbulence` grain layer (`.bg-grain`) positioned fixed behind `.page-shell` (`z-index: 1` vs `z-index: 2`, `pointer-events: none`) so it adds subtle texture without obscuring text or intercepting clicks.
  - Brightened `--text-muted` (`#AEBFD8`) and extended `tests/landing-logic.test.js` to verify WCAG AA `>= 4.5:1` contrast on composited Airy 42% glass, and bumped version to `0.3.114`.

---

### 🇮🇩 Bahasa Indonesia
#### Ditambahkan (Added)
- **Panel Glassmorphism Airy 42% & Tekstur Grain Halus (`docs/`):**
  - Mengubah seluruh permukaan Bento (`.bento-card`, `.bento-card-tint`, `.surface-band`, `.surface-band-mint`, dan kapsul header) menjadi gaya kaca semi-transparan **Airy 42%** (`backdrop-filter: blur(22px) saturate(140%)`), garis tepi tipis `1px`, dan pantulan atas halus, lengkap dengan pendaran ambient *teal/gold* lembut di belakang panel serta fallback solid untuk `prefers-reduced-transparency`.
  - Menambahkan tekstur *grain* halus (`opacity: 0.045`) via SVG `feTurbulence` pada `.bg-grain` di belakang `.page-shell` (`z-index: 1` di bawah `z-index: 2`, `pointer-events: none`) agar tidak menutupi teks maupun menghalangi klik.
  - Memperjelas `--text-muted` (`#AEBFD8`), memperbarui uji kontras WCAG AA pada kaca semi-transparan di `tests/landing-logic.test.js`, dan menyelaraskan versi ke `0.3.114`.

---

## [0.3.113] - 2026-12-05

### 🇬🇧 English
#### Fixed
- **Multi-Device Responsive Guardrails (Phone Portrait/Landscape, Tablet Portrait/Landscape, Desktop):**
  - Wrapped `.vn-mama-call`, `.vn-phone-popup`, and `.vn-hud` inside a flex-wrapping `.vn-stage-bar` and moved `.vn-toast` into document flow so stage overlays wrap cleanly and never overlap (specifically resolving the `1024px` Tablet Landscape Step 2 Flash Sale vs. HUD collision).
  - Adjusted the navigation drawer breakpoint to `max-width: 1080px`, kept `.nav-split-grid` on a single `54px` header row down to `641px` (preventing capsule clipping at `1024px` and oversized stacked headers at `768px`–`844px`), stacked `.vn-dialogue-grid` below `1140px`, and un-pinned `.navbar` on short landscape viewports (`max-height: 520px`).
  - Synchronized minor patch version `0.3.113` across `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, `docs/script.js`, and `tests/landing-logic.test.js`.

---

### 🇮🇩 Bahasa Indonesia
#### Diperbaiki (Fixed)
- **Responsivitas Multi-Perangkat & Anti-Tabrakan Panel (HP/Tablet Portrait & Landscape, PC):**
  - Membungkus `.vn-mama-call`, `.vn-phone-popup`, dan `.vn-hud` ke dalam `.vn-stage-bar` berbasis *flex-wrap* serta menempatkan `.vn-toast` secara relatif agar seluruh overlay panggung Mini-VN otomatis turun baris dan tidak pernah saling menimpa (termasuk saat notifikasi Flash Sale di lebar Tablet Landscape `1024px`).
  - Menyesuaikan *breakpoint* menu navigasi drawer ke `max-width: 1080px`, menjaga header `.nav-split-grid` tetap 1 baris hingga `641px`, menumpuk `.vn-dialogue-grid` di bawah `1140px`, serta menonaktifkan `sticky` header pada layar landscape pendek (`max-height: 520px`).
  - Menyelaraskan versi minor patch `0.3.113` pada `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, `docs/script.js`, dan `tests/landing-logic.test.js`.

---

## [0.3.112] - 2026-12-05

### 🇬🇧 English
#### Changed
- **Balanced Widescreen Bento Proportions & Section Breathing Room (`docs/`):**
  - Widened `.page-shell` from `1200px` to `1400px` with fluid side padding (`clamp(1.25rem, 2.8vw, 2.5rem)`), eliminating excess empty outer margins on widescreen desktops.
  - Introduced two-tier spacing (`--bento-gap: 1.5rem` within Bento card groups and `--section-gap: 3rem` between major landing page sections) plus roomier internal panel padding (`1.85rem`–`2rem`) and a `.hero-group` wrapper in `docs/index.html`.
  - Synchronized minor patch version `0.3.112` across `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, `docs/script.js`, and `tests/landing-logic.test.js`.

---

### 🇮🇩 Bahasa Indonesia
#### Diubah (Changed)
- **Proporsi Lebar Bento & Jarak Antar-Panel Lebih Lega (`docs/`):**
  - Memperlebar `.page-shell` dari `1200px` menjadi `1400px` dengan padding sisi fluida (`clamp(1.25rem, 2.8vw, 2.5rem)`) agar tidak menyisakan ruang kosong berlebih di sisi kiri dan kanan layar desktop.
  - Memisahkan jarak dua tingkat (`--bento-gap: 1.5rem` antar-kartu dalam satu grup dan `--section-gap: 3rem` antar-section utama) serta menambah ruang napas padding internal kartu (`1.85rem`–`2rem`) melalui pembungkus `.hero-group` pada `docs/index.html`.
  - Menyelaraskan versi minor patch `0.3.112` pada `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, `docs/script.js`, dan `tests/landing-logic.test.js`.

---

## [0.3.111] - 2026-12-05

### 🇬🇧 English
#### Changed
- **Midnight Gold & Teal Dark Palette Refinement (`docs/`):**
  - Evolved the Minimal Dark landing page palette from neutral charcoal/white to **Midnight Gold & Teal** (`#0B1120` canvas, `#131C31` midnight indigo surfaces, `#13252F` teal-tinted Bento card, `#F4B860` warm coin-gold primary accent, and `#5EEAD4` teal-mint secondary accent) to harmonize with Pay o' May's in-game Midnight theme and financial aesthetic.
  - Added subtle gold accents to the Hero headline (`title-accent`), version chip, `30% Wants` badge, range sliders, and PayLater principal meter while preserving WCAG AA contrast (`>= 4.5:1`).
  - Synchronized minor patch version `0.3.111` across `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, `docs/script.js`, and `tests/landing-logic.test.js`.

---

### 🇮🇩 Bahasa Indonesia
#### Diubah (Changed)
- **Penyesuaian Palet Midnight Gold & Teal (`docs/`):**
  - Memperbarui palet warna Minimal Dark dari abu-abu netral menjadi **Midnight Gold & Teal** (kanvas `#0B1120`, kartu `#131C31`, kartu aksen `#13252F`, aksen utama emas koin hangat `#F4B860`, dan aksen sekunder teal-mint `#5EEAD4`) agar selaras dengan tema *Midnight* di dalam gim dan identitas finansial Pay o' May.
  - Memberi sentuhan emas hangat pada judul Hero (`title-accent`), lencana versi, badge `30% Gaya Hidup`, slider kalkulator, dan bilah pokok PayLater dengan tetap menjaga kontras WCAG AA (`>= 4.5:1`).
  - Menyelaraskan versi minor patch `0.3.111` pada `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, `docs/script.js`, dan `tests/landing-logic.test.js`.

---

## [0.3.11] - 2026-12-05

### 🇬🇧 English
#### Changed
- **Modern Minimalism Dark Landing Page Overhaul (`docs/`):**
  - Redesigned the official landing page into a single **Minimal Dark** (`#0C0E12`) Bento layout featuring a floating split header capsule, asymmetric `7:5` Hero Bento (playable 3-scene Mini-VN stage paired with a sage-tinted mint-orb statement card and quick-download card), and unified Bento modules for the **Student Financial Lab**, **Dorm Contacts**, **Monthly E-Statement**, and platform downloads.
  - Self-hosted the **Manrope** variable clean sans font (`docs/fonts/manrope-latin.woff2` and `docs/fonts/manrope-latin-ext.woff2`) and removed the multi-theme (`Cream`/`Sunset`/`Midnight`) and font (`Fredoka`/`Pixel`) switchers from the landing page while preserving `SFX` and `ID/EN` bilingual controls.
  - Replaced decorative UI emojis with uniform stroke-weight inline SVG icons, refined WCAG AA contrast (`>= 4.5:1`), and updated `tests/landing-logic.test.js` contrast checks for the Minimal Dark palette.
  - Synchronized project version `0.3.11` across `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, and `docs/script.js`.

---

### 🇮🇩 Bahasa Indonesia
#### Diubah (Changed)
- **Perombakan Tema Landing Page ke Modern Minimalism Dark (`docs/`):**
  - Merancang ulang landing page resmi menjadi satu tema **Minimal Dark** (`#0C0E12`) bergaya Bento dengan *floating split header*, Hero Bento asimetris `7:5` (panggung demo Mini-VN 3 adegan di kiri serta kartu pernyataan beraksen *mint orb* dan kartu unduh cepat di kanan), serta modul Bento terpadu untuk **Lab Finansial**, **Kontak Kos**, **Rapor E-Statement**, dan unduhan platform.
  - Menyematkan font lokal clean sans **Manrope** (`docs/fonts/manrope-latin.woff2` dan `docs/fonts/manrope-latin-ext.woff2`) serta menyederhanakan kontrol header dengan menghapus pengalih tema dan font sambil mempertahankan tombol `SFX` dan bahasa `ID/EN`.
  - Mengganti emoji antarmuka dengan ikon SVG garis tipis yang seragam, menyesuaikan kontras WCAG AA (`>= 4.5:1`), dan memperbarui pengujian kontras di `tests/landing-logic.test.js`.
  - Menyelaraskan nomor versi `0.3.11` pada `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, dan `docs/script.js`.

---

## [0.3.10] - 2026-12-05

### 🇬🇧 English
#### Added
- **Interactive Playable Landing Page Redesign (Konsep A — Playable VN + M-Banking Stage):**
  - Replaced the static dark-glassmorphism layout with a game-authentic *Everyday Life UI* interface featuring live theme switching (**Cream** default, **Sunset**, **Midnight**), a **Fredoka / PixelifySans** font toggle, and optional opt-in game SFX (`sfx_click`, `sfx_koin`, `sfx_notif`, `sfx_peringatan`, `sfx_tip`).
  - Added a playable 3-scene Mini-VN hero demo (*Prologue Emergency Fund → Week 1 Viral Cafe → Night Flash Sale PayLater*) with live M-Banking HUD updates, simulated monthly living expense deductions, expression-reactive character sprites, and reachable paths to all 4 Endings (`A`, `B`, `C`, `D`).
  - Unified the **Student Financial Lab** (`#lab`) combining the 50/30/20 allowance slider, two-way `Uang Saku ↔ Dana Darurat` pocket transfers (with `0.25%` weekly digital bank interest preview), and a 1–4 week **PayLater 5% weekly compound interest** simulator.
  - Replaced static character and ending card grids with an interactive **Kontak Hape Kos** mood explorer (4 characters × 4 expressions) and a clickable **Monthly E-Statement** ending previewer, while preserving bilingual `ID`/`EN` localization and GitHub Release asset auto-resolution.
  - Added a pure financial & Mini-VN logic module (`docs/logic.js`) and automated `node:test` suite (`tests/landing-logic.test.js`) verifying state transitions, overdraft handling, financial math, sprite paths, and bilingual parity.
- **Two-Way M-Banking Emergency Fund Transfer with Custom Input (`modal_dana_darurat`):**
  - Replaced the conditional HUD withdrawal-only button with a persistent **⇄ Manage Emergency Fund** button in `screen hud`, allowing players to deposit into (`Uang Saku -> Dana Darurat`) and withdraw from (`Dana Darurat -> Uang Saku`) their emergency fund anytime during active gameplay.
  - Upgraded `modal_tarik_dana` into `screen modal_dana_darurat` with two mode tabs, a live free-amount numeric input (`ScreenVariableInputValue`, supporting shorthand inputs via `baca_nominal_input()`), quick-fill chips (`50k`, `100k`, `200k`, `Max`), real-time post-transfer balance previews, and validation errors (`validasi_transfer_darurat()` / `proses_transfer_darurat()`).
  - Added story-flow guardrails (`transfer_darurat_diizinkan()` and `transfer_terbuka`) locking HUD transfers before Prologue initial allocation completes, during balance-sensitive menu choices, Mom's calls, input/research modals, and after entering the Epilogue.
  - Added a custom withdrawal amount option in `menu_tarik_darurat` (`renpy.input` with safe clamping and `0` cancel support).
  - Updated full English localization in `game/tl/english/script.rpy` and removed obsolete `modal_tarik_dana`-only string entries.
#### Changed
- **Version Bump to Major Patch 0.3.10:**
  - Hardened `pindah_ke_dana()` to ignore non-positive or overflow transfers.
  - Synchronized version `0.3.10` across `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, and `docs/script.js`.

---

### 🇮🇩 Bahasa Indonesia
#### Ditambahkan (Added)
- **Perombakan Total Landing Page Interaktif (Konsep A — Playable VN + M-Banking Stage):**
  - Mengganti tata letak templat *dark glassmorphism* statis menjadi antarmuka khas *Everyday Life UI* lengkap dengan pengalih tema langsung (**Cream** bawaan, **Sunset**, **Midnight**), pengalih font **Fredoka / PixelifySans**, dan efek suara gim opsional (`sfx_click`, `sfx_koin`, `sfx_notif`, `sfx_peringatan`, `sfx_tip`).
  - Menghadirkan **Demo Mini-VN 3 Adegan** yang bisa dimainkan langsung di bagian Hero (*Prolog Dana Darurat → Minggu 1 Kafe Viral → Malam Flash Sale PayLater*) dengan HUD M-Banking real-time, simulasi potongan kebutuhan pokok bulanan, perubahan sprite ekspresi tokoh, dan jalur menuju seluruh 4 Ending (`A`, `B`, `C`, `D`).
  - Menyatukan **Lab Finansial Anak Kos** (`#lab`) yang menggabungkan kalkulator slider 50/30/20, simulator transfer dua arah `Uang Saku ↔ Dana Darurat` (berikut proyeksi bunga bank digital `0,25%/minggu`), dan simulasi bunga majemuk **PayLater 5%/minggu** selama 1–4 minggu.
  - Mengganti grid kartu karakter dan ending statis menjadi **Kontak Hape Kos** interaktif (4 tokoh × 4 ekspresi) serta pratinjau **Rapor Keuangan Bulanan (E-Statement)** 4 Ending, tetap menjaga dukungan dwibahasa `ID`/`EN` dan auto-fetch tautan rilis GitHub terbaru.
  - Menambahkan modul logika murni (`docs/logic.js`) dan suite pengujian `node:test` (`tests/landing-logic.test.js`) untuk menguji alur adegan, defisit PayLater, perhitungan finansial, kelengkapan aset gambar, dan paritas terjemahan.
- **Transfer Dua Arah Dana Darurat M-Banking dengan Input Nominal Bebas (`modal_dana_darurat`):**
  - Mengganti tombol kondisional tarik dana di `screen hud` menjadi satu tombol permanen **⇄ Kelola Dana Darurat**, sehingga pemain dapat menyetor ke dana darurat (`Uang Saku -> Dana Darurat`) maupun menarik kembali ke uang saku (`Dana Darurat -> Uang Saku`) kapan saja sepanjang permainan berjalan.
  - Mengembangkan `modal_tarik_dana` menjadi `screen modal_dana_darurat` dengan tab 2 mode, kolom input nominal bebas (`ScreenVariableInputValue` dengan dukungan singkatan `baca_nominal_input()`), tombol isi cepat (`50rb`, `100rb`, `200rb`, `Maks`), pratinjau saldo setelah transfer, dan validasi batas saldo (`validasi_transfer_darurat()` / `proses_transfer_darurat()`).
  - Menambahkan pengaman alur cerita (`transfer_darurat_diizinkan()` dan `transfer_terbuka`) yang mengunci transfer HUD sebelum alokasi awal Prolog selesai, saat pilihan menu cerita, panggilan Mama, layar input/kuesioner/rapor aktif, serta setelah masuk Epilog.
  - Menambahkan pilihan ketik nominal sendiri pada `menu_tarik_darurat` (mendukung batas saldo dan ketik `0` untuk batal).
  - Melengkapi terjemahan Bahasa Inggris pada `game/tl/english/script.rpy` dan membersihkan string lama yang hanya dipakai `modal_tarik_dana`.
#### Diubah (Changed)
- **Pembaruan Versi ke Major Patch 0.3.10:**
  - Memperketat `pindah_ke_dana()` agar mengabaikan nominal `<= 0` atau melebihi saldo `uang`.
  - Menyelaraskan nomor versi `0.3.10` pada `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, dan `docs/script.js`.

---

## [0.3.9] - 2026-11-07

### 🇬🇧 English
#### Added
- **Interactive Player Input Mechanics Across the Storyline:**
  - **Custom Snack Craving & Price Input (Week 2 Group Study):** During the Saturday group study session at the dorm (featuring the sunset dorm room background `bg kos sore`), Michelle (`sinta`) now appears alongside Axel (`dimas`) and Billa (`billa`). Players type in what snack/drink they are craving (`jajan_nama`) and its price in Rupiah (`jajan_harga`). Choosing `Rp 0` rewards self-control (+2 points, *Needs*), spending `≤ Rp 35,000` represents a measured treat (+1 point, *Wants*), and spending `> Rp 35,000` triggers an impulse snack warning (0 points, *Wants* + Latte Factor reflection).
  - **Custom Emergency Fund Savings Input (Prologue & Week 3):** Players can input their own custom Rupiah amount when setting aside money into the digital bank emergency fund pocket (`baca_nominal_input()` automatically converts shorthand inputs like `250` into `Rp 250,000` and enforces realistic guardrails).
  - **Spending Estimation vs. Reality Challenge with Michelle (Week 2):** Before Michelle introduces expense tracking, the M-Banking HUD temporarily hides and Michelle asks the player to guess their cumulative spending since the start of the month (`tebakan_keluar`). The game compares the player's guess against actual spending (`pengeluaran_asli`) with dynamic dialogue reactions.
  - **Custom Pixel-Art Input Screen (`screen input`) & E-Statement Tracking:** Styled `renpy.input` prompts using the *Everyday Life* `dialogue_wide` frame in `game/ui_custom.rpy` and added a **Custom Snack** (`Jajanan Pilihan`) row to the final Monthly E-Statement report (`screen rekap_finansial`).
  - Full English localization for all new dialogue blocks, prompts, and UI strings in `game/tl/english/script.rpy` and `game/tl/english/ui_custom.rpy`.
#### Changed
- **Version Bump to 0.3.9 & Dynamic Score Scale (24 Points):**
  - Updated base `skor_max` from `22` to `24` (12 core decision points × 2 points, plus +2 when the Week 4 PayLater honesty dilemma triggers) and preserved dynamic `skor_max` calculation in the epilogue and E-Statement.
  - Bumped version number to `0.3.9` across `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, and `docs/script.js`.

---

### 🇮🇩 Bahasa Indonesia
#### Ditambahkan (Added)
- **Mekanika Input Interaktif Pemain di Sepanjang Cerita:**
  - **Input Nama Jajanan & Harga Kustom (Kerja Kelompok Minggu 2):** Saat kerja kelompok di kamar kos pada Sabtu sore (latar `bg kos sore`), Michelle (`sinta`) hadir bersama Axel (`dimas`) dan Billa (`billa`). Pemain mengetik sendiri jajanan/minuman yang sedang diinginkan (`jajan_nama`) beserta harganya (`jajan_harga`). Mengetik `Rp 0` mengapresiasi pengendalian diri (+2 poin, *Needs*), harga `≤ Rp 35.000` dinilai sebagai *self-reward* terukur (+1 poin, *Wants*), dan harga `> Rp 35.000` memicu refleksi belanja impulsif (0 poin, *Wants* + edukasi *Latte Factor*).
  - **Input Nominal Tabungan Dana Darurat Mandiri (Prolog & Minggu 3):** Pemain dapat mengetik sendiri nominal Rupiah yang ingin disisihkan ke kantong Dana Darurat bank digital (dilengkapi fungsi pintar `baca_nominal_input()` yang otomatis mengonversi ketikan singkat seperti `250` menjadi `Rp 250.000` serta menjaga batas aman anggaran).
  - **Tantangan Tebak Pengeluaran vs Realita bersama Michelle (Minggu 2):** Sebelum Michelle memperkenalkan metode pencatatan 50/30/20, HUD M-Banking disembunyikan sementara dan pemain diminta menebak total uang saku yang sudah terpakai sejak awal bulan (`tebakan_keluar`), lalu dibandingkan langsung dengan mutasi pengeluaran asli (`pengeluaran_asli`).
  - **Kustomisasi Kotak Input Pixel-Art (`screen input`) & Baris Rapor E-Statement:** Membungkus tampilan `renpy.input` dengan bingkai dialog *Everyday Life* pada `game/ui_custom.rpy` serta menampilkan riwayat **Jajanan Pilihan** pemain pada layar Rapor Keuangan Bulanan (`screen rekap_finansial`).
  - Terjemahan Bahasa Inggris lengkap untuk seluruh blok dialog, prompt input, dan label UI baru pada `game/tl/english/script.rpy` dan `game/tl/english/ui_custom.rpy`.
#### Diubah (Changed)
- **Pembaruan Versi Gim ke 0.3.9 & Skala Skor Dinamis (24 Poin):**
  - Memperbarui nilai dasar `skor_max` dari `22` menjadi `24` (12 titik keputusan × 2 poin; +2 poin jika dilema kejujuran PayLater muncul di Minggu 4) serta menjaga perhitungan `skor_max` dinamis hingga akhir permainan.
  - Menyelaraskan nomor versi `0.3.9` pada `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, dan `docs/script.js`.

---

## [0.3.8] - 2026-10-24

### 🇬🇧 English
#### Added
- **Story Thread: Group Project Across the Month:**
  - Week 1 assigns a big group project (Billa, Axel, Michelle), Week 2 hosts the group at the player's place (raising the meal decision's stakes), Week 3 ties the charger emergency to the group deadline, and Week 4 opens with the presentation before Axel's trip invitation.
- **Vulnerable Sides of Axel and Michelle:**
  - Michelle admits strict budgeting is exhausting and explains why the 50/30/20 rule reserves 30 percent for wants (Week 3). Axel confesses he follows along out of fear of being excluded (Week 4), with a follow-up line if the player declines the trip.
- **Honesty Dilemma in Mom's Call (Week 4):**
  - When the player has PayLater debt, they choose between telling Mom everything (+2), telling part of it (+1), or claiming everything is fine (0). The choice changes Ending C's closing lines. `skor_max` increases by 2 only when this decision appears.
- Full English translations for all new dialogue, menu choices, and tips in `game/tl/english/script.rpy`.
#### Fixed
- `skor_max` changed from `define` to `default` so the dynamic maximum score is saved and restored correctly.
#### Changed
- **Version Bump to 0.3.8:**
  - Bumped version number in `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, and the hero badge in `docs/index.html`.

---

### 🇮🇩 Bahasa Indonesia
#### Ditambahkan (Added)
- **Benang Merah Cerita: Tugas Kelompok Sepanjang Bulan:**
  - Minggu 1 membagikan tugas besar kelompok (Billa, Axel, Michelle), Minggu 2 kelompok bekerja di kos pemain (menaikkan bobot keputusan makan), Minggu 3 menghubungkan keadaan darurat charger dengan tenggat kelompok, dan Minggu 4 dibuka dengan presentasi sebelum ajakan trip dari Axel.
- **Sisi Rapuh Axel dan Michelle:**
  - Michelle mengaku terlalu ketat menjaga anggaran itu melelahkan dan menjelaskan mengapa aturan 50/30/20 menyisakan 30 persen untuk keinginan (Minggu 3). Axel mengaku sering ikut-ikutan karena takut dijauhi (Minggu 4), dengan dialog lanjutan jika pemain menolak trip.
- **Dilema Kejujuran pada Telepon Mama (Minggu 4):**
  - Jika pemain punya utang PayLater, pemain memilih menceritakan semuanya (+2), sebagian (+1), atau mengaku semuanya aman (0). Pilihan ini memengaruhi kalimat penutup Ending C. `skor_max` bertambah 2 hanya saat keputusan ini muncul.
- Terjemahan Inggris lengkap untuk seluruh dialog, pilihan menu, dan tips baru pada `game/tl/english/script.rpy`.
#### Diperbaiki (Fixed)
- `skor_max` diubah dari `define` menjadi `default` agar skor maksimal dinamis tersimpan dan dipulihkan dengan benar.
#### Diubah (Changed)
- **Pembaruan Versi Gim ke 0.3.8:**
  - Memperbarui nomor versi pada `game/options.rpy`, komentar `game/script.rpy`, `README.md`, `CHANGELOG.md`, dan hero badge `docs/index.html`.

---

## [0.3.72] - 2026-10-24

### 🇬🇧 English
#### Added
- **Emergency Fund Withdrawal to Main Wallet Mechanic:**
  - Implemented the ability to withdraw savings from the digital bank emergency fund (`dana_darurat`) back into the main daily allowance (`uang`) whenever money runs low.
  - Added an interactive **⇄ Withdraw to Allowance** (`screen modal_tarik_dana`) button directly in the M-Banking HUD, enabling players to liquidate custom preset increments (Rp 50,000, Rp 100,000, Rp 200,000, or the full balance) at will.
  - Added in-story narrative financial check-in menus (`menu_tarik_darurat`) at the end of each week and before month-end evaluation, offering timely lifelines to prevent unexpected deficits or unfair starvation endings.
#### Changed
- **Version Bump to Minor Patch 0.3.72:**
  - Synchronized version `0.3.72` across `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, and `docs/script.js`.
  - Added complete bilingual English translations in `game/tl/english/script.rpy` with zero lint errors and zero orphan translations.

---

### 🇮🇩 Bahasa Indonesia
#### Ditambahkan (Added)
- **Mekanik Penarikan Dana Darurat ke Tabungan Utama:**
  - Mengimplementasikan fitur pencairan simpanan dari pos dana darurat bank digital (`dana_darurat`) kembali ke rekening uang saku utama (`uang`) ketika saldo harian menipis.
  - Menambahkan tombol interaktif **⇄ Tarik ke Uang Saku** pada HUD M-Banking yang membuka modal pencairan (`screen modal_tarik_dana`), memungkinkan pemain mencairkan nominal sesuai kebutuhan (Rp 50.000, Rp 100.000, Rp 200.000, atau seluruh saldo).
  - Menghadirkan menu naratif otomatis (`menu_tarik_darurat`) pada akhir minggu dan sebelum evaluasi penutup akhir bulan, memberikan kesempatan bagi pemain menyelamatkan keuangan tanpa harus terjebak defisit jika masih memiliki simpanan darurat.
#### Diubah (Changed)
- **Pembaruan Versi ke Minor Patch 0.3.72:**
  - Menyelaraskan nomor versi `0.3.72` pada `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, dan `docs/script.js`.
  - Melengkapi pelokalan dwibahasa Inggris di `game/tl/english/script.rpy` dengan 0 galat lint dan 0 orphan translations.

---

## [0.3.71] - 2026-10-24

### 🇬🇧 English
#### Added
- **Digital Bank Emergency Fund Interest Yield:**
  - Implemented weekly passive interest payout for emergency savings placed in digital bank pocket (`dana_darurat > 0`). Players receive 0.25% weekly yield (minimum Rp 500) accompanied by audio feedback (`sfx_koin`).
- **Student Financial Crisis Dilemma (Week 3):**
  - Enhanced the Week 3 broken charger crisis by introducing an explicit branching choice between liquidating digital bank emergency fund savings (protecting daily allowance) vs preserving savings yield by sacrificing living allowance (forcing extreme frugality on meals next week). Added partial combination support when emergency funds are partially funded.
- **Narrative Continuity & Watch Party Variation for Billa:**
  - In Week 2, when playing as default character Billa (`pakai_sprite_billa`), the movie watch party scene is set in Michelle's dorm room (`sinta`) with Michelle welcoming Billa, reflecting a natural friendship dynamic between female peers.
  - Michelle's dialogue in Week 3 was updated to warmly reminisce about the cozy girls' movie night in her room.
- **Minor vs Major Patch Versioning Rules:**
  - Updated [AGENTS.md](AGENTS.md) to define standard criteria differentiating Major Patches (`vX.X.(+1)`) from Minor Patches (`vX.X.X(+1)`).
#### Changed
- **Version Bump to Minor Patch 0.3.71:**
  - Synchronized version `0.3.71` across `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, and `docs/script.js`.
  - Updated bilingual English translations in `game/tl/english/script.rpy` with zero lint errors and zero orphan translations.

---

### 🇮🇩 Bahasa Indonesia
#### Ditambahkan (Added)
- **Mekanik Bunga Tabungan Dana Darurat Bank Digital:**
  - Mengimplementasikan keuntungan bunga simpanan pasif mingguan jika pemain mengalokasikan dana darurat di kantong bank digital (`dana_darurat > 0`). Pemain memperoleh imbal hasil 0,25% per minggu (minimal Rp 500) dengan efek suara koin (`sfx_koin`).
- **Dilema Krisis Finansial Mahasiswa Perantauan (Minggu 3):**
  - Memperdalam momen darurat charger rusak di Minggu 3 dengan menghadirkan dilema nyata: memilih mencairkan dana darurat bank digital (uang makan harian aman) atau mempertahankan saldo tabungan demi bunga simpanan namun memangkas uang jajan (minggu depan makan seadanya). Dilengkapi opsi kombinasi jika dana darurat terisi sebagian.
- **Variasi Nobar Kamar Kos Michelle untuk Karakter Billa:**
  - Pada Minggu 2, jika menggunakan karakter default Billa (`pakai_sprite_billa`), kegiatan nonton bareng berpindah ke kamar kos Michelle (`sinta`) yang menyambut Billa dengan hangat, menciptakan dinamika pertemanan sesama mahasiswi yang lebih klop dan natural.
  - Dialog Michelle di Minggu 3 disesuaikan untuk mengingat momen seru nobar di kamarnya bersama Billa.
- **Aturan Pembaruan Patch Minor & Major:**
  - Memperbarui [AGENTS.md](AGENTS.md) dengan panduan resmi pembeda rilis Major Patch (`vX.X.(+1)`) dan Minor Patch (`vX.X.X(+1)`).
#### Diubah (Changed)
- **Pembaruan Versi ke Minor Patch 0.3.71:**
  - Menyelaraskan nomor versi `0.3.71` pada `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, `docs/index.html`, dan `docs/script.js`.
  - Memperbarui pelokalan dwibahasa Inggris di `game/tl/english/script.rpy` dengan 0 galat lint dan 0 orphan translations.

---

## [0.3.7] - 2026-10-24

### 🇬🇧 English
#### Fixed
- **Comprehensive Story Dialogue & In-Game Text Localization:**
  - Translated all remaining 119 story dialogue blocks in `game/tl/english/script.rpy` covering Week 2 through Week 4 storylines, subroutines, and all 4 narrative endings.
  - Fixed HUD calendar week label `text _("Minggu [minggu]")` -> `Week [minggu]` and discretionary spending tracker `text _("Belanja Keinginan: [wants]x")` -> `Wants Spending: [wants]x`.
  - Translated top quick menu button `Opsi` -> `Options` with adjusted button width in `game/everyday_ui/everyday_ui_components.rpy`.
  - Localized all smartphone push notifications (`screen layar_hp`) including app labels (`Toko Online` -> `Online Store`), titles (`FLASH SALE!`, `Promo Paket Tahunan`, `DISKON AKHIR BULAN`, `Tagihan jatuh tempo`), and promotional message bodies.
  - Translated all transaction description tags (`ket`) across wallet, emergency fund, and PayLater records (e.g. `Kebutuhan pokok` -> `Basic needs`, `Nongkrong di kafe` -> `Cafe hangout`, `Sneakers baru` -> `New sneakers`, etc.) and debt status `Rp 0 (Bebas Utang)` -> `Rp 0 (Debt Free)`.
- **Ren'Py String Interpolation Runtime Error:**
  - Resolved `TypeError: %i format: a real number is required, not TagQuotingDict` in `game/tl/english/script.rpy` caused by unescaped percent signs (`0% interest` -> `0 percent interest`).
- **Comprehensive In-Game English Translations:**
  - Added full English translations for all previously untranslated game screens: About screen (`screen about`), How to Play guide (`screen help`), Monthly Financial Report / E-Statement (`screen rekap_finansial`), Pre-Test modal questionnaire (`screen kuesioner_pretest`), Ren'Py quit/return confirmation modals (`layout`), dynamic financial honorific evaluation titles (`hitung_gelar_finansial`), smartphone push banners (`screen layar_hp`), and live transaction notifications (`_lapor`).
- **Complete Landing Page Localization (`docs/`):**
  - Added missing `data-i18n` attributes and comprehensive translations for the 4 Pillars cards and subtitle, 50/30/20 budget slider marks and category cards, Ending cards (badges, conditions, and star ratings), character bios, and hero showcase tabs.
#### Added
- **Bilingual Project Documentation:**
  - Converted both [README.md](README.md) and [CHANGELOG.md](CHANGELOG.md) into comprehensive dual-language editions (English & Bahasa Indonesia).
#### Changed
- **Version Bump to 0.3.7:**
  - Bumped version number across `game/options.rpy`, `game/script.rpy`, `README.md`, `CHANGELOG.md`, and `docs/index.html`.

---

### 🇮🇩 Bahasa Indonesia
#### Diperbaiki (Fixed)
- **Pelokalan Dialog Cerita & Antarmuka Gim Lengkap:**
  - Menerjemahkan 119 blok dialog cerita yang sebelumnya masih berbahasa Indonesia pada `game/tl/english/script.rpy` meliputi seluruh alur narasi Minggu 2 hingga Minggu 4, subrutin akhir minggu, serta ke-4 ending cerita.
  - Memperbaiki label kalender HUD `text _("Minggu [minggu]")` -> `Week [minggu]` dan penghitung belanja keinginan `text _("Belanja Keinginan: [wants]x")` -> `Wants Spending: [wants]x`.
  - Menerjemahkan tombol menu cepat bilah atas `Opsi` -> `Options` beserta penyesuaian lebar tombol pada `game/everyday_ui/everyday_ui_components.rpy`.
  - Melokalisasi seluruh push notification smartphone (`screen layar_hp`) mencakup label aplikasi (`Toko Online` -> `Online Store`), judul penawaran (`FLASH SALE!`, `Promo Paket Tahunan`, `DISKON AKHIR BULAN`, `Tagihan jatuh tempo`), serta isi pesannya.
  - Menerjemahkan seluruh keterangan transaksi (`ket`) pada mutasi saldo uang jajan, dana darurat, dan PayLater (seperti `Kebutuhan pokok` -> `Basic needs`, `Nongkrong di kafe` -> `Cafe hangout`, `Sneakers baru` -> `New sneakers`, dst.) serta status pelunasan `Rp 0 (Bebas Utang)` -> `Rp 0 (Debt Free)`.
- **Galat Format String Ren'Py (Crash Runtime):**
  - Mengatasi `TypeError: %i format: a real number is required, not TagQuotingDict` pada baris 163 `game/tl/english/script.rpy` akibat interpolasi karakter persen (`0% interest` -> `0 percent interest`).
- **Penerjemahan Antarmuka Gim Lengkap:**
  - Menerjemahkan seluruh layar dan komponen yang sebelumnya belum terlokalisasi: layar Tentang (`screen about`), Cara Bermain (`screen help`), Rapor Keuangan Bulanan / E-Statement (`screen rekap_finansial`), modal Pre-Test (`screen kuesioner_pretest`), dialog konfirmasi keluar/kembali Ren'Py (`layout`), gelar evaluasi finansial (`hitung_gelar_finansial`), banner push notification HP (`screen layar_hp`), dan teks notifikasi transaksi langsung (`_lapor`).
- **Pelokalan Menyeluruh Landing Page (`docs/`):**
  - Melengkapi atribut `data-i18n` dan kamus translasi untuk section 4 Pilar Pembelajaran Finansial, penanda slider & kartu kategori kalkulator 50/30/20, kartu cabang ending (lencana, syarat, dan gelar bintang), biografi tokoh, serta tab cuplikan hero.
#### Ditambahkan (Added)
- **Dokumentasi Dwibahasa Proyek:**
  - Menyusun berkas [README.md](README.md) dan [CHANGELOG.md](CHANGELOG.md) dalam format dwibahasa (Bahasa Indonesia & English).
#### Diubah (Changed)
- **Pembaruan Versi Gim ke 0.3.7:**
  - Memperbarui nomor versi pada `game/options.rpy`, komentar `game/script.rpy`, berkas `README.md`, `CHANGELOG.md`, dan landing page `docs/index.html`.

---

## [0.3.6] - 2026-10-24

### Ditambahkan (Added)
- **Dukungan Multi-Bahasa Gim (Bahasa Indonesia & English):**
  - Mengimplementasikan sistem pelokalan bahasa ganda (ID / EN) penuh menggunakan framework translasi bawaan Ren'Py (`Language(None)` untuk Bahasa Indonesia dan `Language("english")` untuk English).
  - Menambahkan baris konfigurasi bahasa (`Bahasa: [ ID ] [ EN ]`) pada layar Pengaturan/Preferensi gim (`game/everyday_ui/everyday_ui_components.rpy`).
  - Menyediakan berkas translasi bahasa Inggris lengkap untuk seluruh dialog cerita, narator, pilihan opsi, dan tips finansial (`game/tl/english/script.rpy`).
- **Dukungan Multi-Bahasa pada Landing Page Resmi (`docs/`):**
  - Menambahkan tombol pengalih bahasa interaktif (`ID / EN`) pada bilah navigasi atas (navbar) landing page.
  - Mengintegrasikan kamus translasi menyeluruh di `docs/script.js` untuk seluruh teks di landing page.
  - Menyesuaikan kalkulator anggaran 50/30/20 dan pesan kutipan cuplikan adegan agar memberikan nasihat finansial yang reaktif sesuai bahasa yang aktif.
  - Menerapkan penyimpanan preferensi bahasa pengguna di `localStorage` peramban.
- **Widget Antarmuka Panggilan Telepon Mama (`screen hud`):**
  - Mengintegrasikan kotak kartu panggilan khusus (*incoming call card*) di pojok kanan atas layar permainan tepat di bawah papan status M-Banking.
  - Menampilkan lencana hijau `📞 PANGGILAN`, status *"Tersambung"*, dan indikator *"● Suara aktif..."*.
  - Menampilkan avatar pixel art wajah Mama (`mama_avatar_[ekspresi].png`) yang reaktif sesuai emosi percakapan (senang, netral, khawatir, kecewa).

### Diubah (Changed)
- **Penyelarasan Tata Letak Kotak Informasi Riset Pre-Test pada Menu Utama (`screen main_menu`):**
  - Memindahkan kotak tooltip informasi riset dari pojok kanan bawah ke posisi tepat di bawah kolom tombol navigasi menu utama di sisi kiri layar.

---

## [0.3.5] - 2026-10-24

### Ditambahkan (Added)
- **Integrasi Aset Sprite Karakter Billa & Mama:**
  - Mengintegrasikan set ekspresi visual lengkap (senang, netral, khawatir, kecewa) untuk karakter utama **Billa** (`game/images/billa [ekspresi].png`) yang diadaptasi dari outfit karakter guru (*teacher*).
  - Mengintegrasikan set ekspresi visual lengkap (senang, netral, khawatir, kecewa) untuk karakter orang tua **Mama** (`game/images/mama [ekspresi].png`) yang diadaptasi dari outfit pemilik toko (*shopkeeper*).
- **Mekanisme Logika Sprite Dinamis untuk Karakter Utama (`pakai_sprite_billa`):**
  - Mengimplementasikan sistem pengenalan nama di `label nama_pemain`:
    1. Jika pemain menggunakan nama bawaan (*default* `Billa`), sprite visual Billa aktif (`pakai_sprite_billa = True`).
    2. Jika pemain menginput nama kustom, gim beralih ke mode visual sudut pandang orang pertama (*first-person point of view*).
- **Visualisasi Sprite Mama dalam Adegan Cerita:**
  - Menampilkan sprite Mama saat panggilan telepon uang saku di Prolog, telepon permohonan dana darurat charger di Minggu ke-3, sesi evaluasi mingguan di Minggu ke-4, serta di adegan penutup Ending A dan Ending D.
- **Tata Letak Dialog Multi-Karakter (`left` & `right`):**
  - Menyesuaikan posisi tampilan sprite saat dialog bersama Axel, Michelle, atau Mama: Billa berada di sisi kiri (`at left`) dan karakter kawan/orang tua di sisi kanan (`at right`).

### Diubah (Changed)
- **Penyelarasan Framing Avatar Karakter pada Landing Page (`docs/`):**
  - Mengoptimalkan framing avatar bundar pada section *Dramatis Personae* (`docs/style.css` - `.char-avatar-img`) dengan penyesuaian `object-position: center 8%` dan `transform-origin: center 14%`.
  - Memperbarui kartu karakter Billa dan Mama pada landing page (`docs/index.html`) dengan foto avatar resmi dari file sprite `billa.png` dan `mama.png`.

---

## [0.3.4] - 2026-10-23

### Ditambahkan (Added)
- **Modal Screen Kuesioner Pre-Test (`screen kuesioner_pretest`):**
  - Mengubah alur pengisian kuesioner Pre-Test di awal permainan dengan modal antarmuka tersendiri berbasis desain *Everyday Life UI*.
  - Menerapkan penguncian tombol konfirmasi (*gating*): tombol *"Saya sudah mengisi Pre-Test"* dinonaktifkan (`sensitive=False`) sampai pemain mengklik *"Buka tautan Pre-Test"*.
- **Aset Visual Latar Nobar (`bg nobar.png`):**
  - Menambahkan gambar latar pixel art baru (1920x1080) bernuansa malam yang menggambarkan kamar kos Dimas saat nobar serial streaming.
- **Aset Logo Judul Kustom & Tipografi Home Screen:**
  - Menambahkan logo plang pixel art Pay O' May berhias ornamen dedaunan dan bunga melati (`images/title_logo.png`) di pojok kanan atas layar menu utama beserta nomor versi di bawahnya.
  - Mengintegrasikan jenis huruf *Cinzel* (`fonts/Cinzel.ttf`) pada seluruh tombol navigasi menu utama, teks nomor versi, dan kotak informasi instrumen riset GDLC.

---

## [0.3.3] - 2026-10-23

### Ditambahkan (Added)
- **Integrasi Penuh Tautan Kuesioner Evaluasi Penelitian GDLC:**
  - Tautan formulir instrumen **Pre-Test** (`https://forms.gle/naX1XzHjQ1eWTvyXA`) pada introduksi cerita permainan.
  - Tautan formulir instrumen **Post-Test** (`https://forms.gle/rdtdaCXnA6eVhbHU8`) pada modal Rapor Finansial akhir bulan.
- Papan status peringatan dan instruksi pengisian kuesioner pada layar Rapor Finansial.

---

## [0.3.2] - 2026-10-23

### Diubah (Changed)
- Peningkatan keterbacaan tipografi teks judul antarmuka *Everyday Life UI*.
- Restrukturisasi panel navigasi *Quick Menu* in-game.

---

## [0.3.1] - 2026-10-23

### Ditambahkan (Added)
- Variasi opsi naratif tambahan pada skenario percabangan Minggu 1 s.d. 4.
- Penyesuaian bobot skor kesadaran finansial edukatif.

---

## [0.3.0] - 2026-10-23

### Ditambahkan (Added)
- Peningkatan alur cerita visual novel dari 8 keputusan menjadi 11 keputusan finansial.
- Skenario baru: ajakan ngopi estetik (Minggu 1), langganan streaming vs nobar kosan (Minggu 2), peminjaman uang darurat kawan sebaya (Minggu 3), dan promo diskon supermarket bulanan (Minggu 4).
- Peningkatan batas skor maksimal (`skor_max = 22`).

---

## [0.2.1] - 2026-10-23

### Ditambahkan (Added)
- Efek animasi partikel cuaca kelopak bunga melayang (`el_weather petals`) pada Menu Utama (Home Screen).
- Efek transisi kustom pixel art Everyday Life (`el_shoreline_sweep`, `el_diamond_iris`, `el_mosaic_tiles`, `el_lantern_glow`).
- Sistem banner notifikasi pop-up transaksi real-time adaptif (+/- saldo uang jajan, dana darurat, dan utang PayLater).
- Pengaturan rendering grafis pixel art tajam (`nearest_neighbor = True`, `mipmap = False`) dengan font retro *Pixelify Sans*.

---

## [0.2.0] - 2026-10-22

### Ditambahkan (Added)
- Integrasi kit antarmuka kustom *Everyday Life Dialogue UI* (DaddyDarko) ke dalam seluruh sistem screen Ren'Py.
- Layar jeda kustom (`pausa_menu`), layar konfirmasi kustom, dan layar slot simpan/muat (`save`/`load`).
- Layar Menu Utama dinamis dengan dukungan pergantian tema warna (`cream`, `midnight`, `sunset`).
- Layar panduan bermain (`screen help`) dan informasi proyek Tugas Akhir GDLC (`screen about`).
- Modal Rapor Keuangan Mahasiswa (`screen rekap_finansial`) sebagai e-statement penutup evaluasi permainan.

---

## [0.1.0] - 2026-10-21

### Ditambahkan (Added)
- Inisialisasi awal proyek gim novel visual edukasi literasi keuangan mahasiswa perantauan *Pay o' May*.
- Mekanisme simulasi anggaran bulanan Rp 2.000.000 selama 4 minggu (alokasi kebutuhan pokok mingguan Rp 250.000/minggu).
- Logika instrumen penelitian GDLC: kuesioner Pre-Test sebelum prolog dan kuesioner Post-Test setelah epilog permainan.
- Sistem 4 cabang ending naratif (Ending A: Bendahara Handal, Ending B: Selamat, Ending C: Terjerat PayLater, Ending D: Defisit/Mie Instan).
- Format angka mata uang Rupiah (`rp()`), sistem BGM/SFX, dan karakter cerita (Billa/Pemain, Axel, Michelle, Mama, Tips Finansial).
