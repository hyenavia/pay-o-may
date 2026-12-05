/**
 * PAY O' MAY - OFFICIAL LANDING PAGE CONTROLLER (Modern Minimalism Dark)
 * Handles bilingual ID/EN localization, SFX preferences, playable 3-scene Mini-VN,
 * unified Financial Lab (50/30/20 + two-way Emergency Fund + PayLater 5% compound),
 * Kontak Hape Kos character mood explorer, E-Statement ending preview, and GitHub Releases fetch.
 */

const translations = {
    id: {
        page_title: "Pay o' May - Gim Visual Novel Edukasi Finansial Mahasiswa",
        skip_link: "Lewati ke konten utama",
        nav_version: "v0.3.114",
        nav_demo: "Demo Mini",
        nav_lab: "Lab Finansial",
        nav_characters: "Kontak Kos",
        nav_ending: "Rapor Ending",
        nav_download: "Unduh Gim",
        nav_download_short: "Unduh",

        sfx_off: "SFX Off",
        sfx_on: "SFX On",

        hero_badge: "Visual Novel Edukasi Finansial • Versi 0.3.114",
        hero_title: "Kelola Uang Saku.<br><span class=\"title-accent\">Bertahan Tanpa Utang.</span>",
        hero_desc: "Kamu menjadi mahasiswa rantau dengan uang saku <strong>Rp 2.000.000</strong> untuk 31 hari. Uji keputusanmu di demo samping—atur dana darurat, hadapi FOMO, dan hindari jebakan PayLater.",
        hero_action_title: "Mulai Simulasi Penuh",
        hero_btn_download: "Unduh Gratis",
        hero_btn_lab: "Coba Lab Finansial",
        hero_btn_gh: "GitHub Repository",

        pill_engine: "Engine Ren'Py 8.6.2",
        pill_platforms: "Windows &amp; Android",
        pill_endings: "4 Variasi Ending",
        pill_bilingual: "Dwibahasa ID / EN",

        vn_window_title: "Demo Interaktif",
        vn_cast_caption: "3 adegan • 4 variasi ending",
        hud_active_balance: "Uang Jajan",
        hud_emergency_fund: "Darurat",
        hud_paylater_label: "PayLater",
        vn_call_tag: "Panggilan Masuk",
        vn_call_name: "Mama (Rumah)",
        vn_phone_store: "Toko Online",
        vn_tip_label: "Tips Finansial",
        vn_next_btn: "Lanjut →",
        vn_replay_btn: "↺ Coba Pilihan Lain",
        vn_dl_cta: "Unduh Versi Lengkap ↓",

        lab_title: "Lab Finansial Anak Kos",
        lab_sub: "Uji formula 50/30/20, praktikkan transfer dua arah Dana Darurat, dan lihat efek bunga majemuk PayLater 5% per minggu.",
        pillar1_title: "Pay Yourself First",
        pillar1_desc: "Sisihkan dana darurat sebelum belanja konsumtif.",
        pillar2_title: "Rumus 50 / 30 / 20",
        pillar2_desc: "Pos kebutuhan, gaya hidup, dan tabungan masa depan.",
        pillar3_title: "Jebakan PayLater",
        pillar3_desc: "Bunga 5% per minggu yang memotong kiriman bulan depan.",
        pillar4_title: "Batasan Pertemanan",
        pillar4_desc: "Berani menolak FOMO tanpa merusak relasi sosial.",

        lab_tab_budget: "50/30/20 &amp; Kantong",
        lab_tab_paylater: "Bunga PayLater (5%)",

        sim_label_allowance: "Nominal Uang Saku Bulanan:",
        sim_mark_1: "Rp 1 Juta",
        sim_mark_2: "Rp 2 Juta (Standar Gim)",
        sim_mark_3: "Rp 3 Juta",
        sim_mark_5: "Rp 5 Juta",
        sim_cat_needs: "Kebutuhan Pokok",
        sim_desc_needs: "Makan harian, kuota kuliah, transportasi, dan perlengkapan kos.",
        sim_cat_wants: "Gaya Hidup",
        sim_desc_wants: "Nongkrong, kopi, hiburan streaming, dan jajan hobi secukupnya.",
        sim_cat_savings: "Tabungan &amp; Darurat",
        sim_desc_savings: "Simpanan awal bulan untuk charger rusak, sakit, atau kondisi tak terduga.",

        pocket_title: "Uji Transfer Kantong Dana Darurat (M-Banking)",
        pocket_sub: "Nominal awal mengikuti slider di atas. Pindahkan ke Dana Darurat untuk mendapat bunga simpanan 0,25%/minggu (min. Rp 500).",
        pocket_reset: "↺ Reset Kantong",
        pocket_lbl_cash: "Uang Saku Aktif",
        pocket_lbl_save: "Dana Darurat",
        pocket_lbl_yield: "Bunga Bank / Minggu",
        pocket_add_50: "+ Setor Rp 50rb",
        pocket_add_100: "+ Setor Rp 100rb",
        pocket_sub_50: "← Cairkan Rp 50rb",
        pocket_sub_100: "← Cairkan Rp 100rb",

        pl_label_principal: "Nominal Checkout PayLater:",
        pl_label_weeks: "Lama Tunggakan (Bunga Majemuk 5%/Minggu):",
        pl_w1: "Minggu 1",
        pl_w2: "Minggu 2",
        pl_w3: "Minggu 3",
        pl_w4: "Minggu 4",
        pl_receipt_title: "ESTIMASI TAGIHAN PAYLATER",
        pl_rate_badge: "5% / mgg",
        pl_row_principal: "Pokok Belanja",
        pl_row_interest: "Akumulasi Bunga",
        pl_row_total: "Total Tagihan Jatuh Tempo",

        tokoh_title: "Kenalan dengan Tokoh &amp; Reaksinya",
        tokoh_sub: "Pilih tokoh dan ubah ekspresinya untuk melihat bagaimana mereka menguji keputusanmu.",
        char_billa_short: "Billa (Kamu)",
        role_player: "Tokoh Utama",
        role_fomo: "Godaan FOMO",
        role_wise: "Mentor 50/30/20",
        role_support: "Dukungan Moral",
        mood_happy: "Senang",
        mood_neutral: "Netral",
        mood_worried: "Khawatir",
        mood_disappointed: "Kecewa",

        ending_title: "4 Cabang Ending &amp; E-Statement",
        ending_sub: "Di akhir permainan, setiap keputusanmu direkap menjadi E-Statement lengkap beserta gelar finansial.",
        end_tab_a: "Ending A",
        end_tab_b: "Ending B",
        end_tab_c: "Ending C",
        end_tab_d: "Ending D",
        estat_kicker: "RAPOR KEUANGAN BULANAN • E-STATEMENT",
        estat_lbl_uang: "Saldo Sisa Uang Jajan",
        estat_lbl_dana: "Simpanan Dana Darurat",
        estat_lbl_hutang: "Sisa Tagihan PayLater",
        estat_lbl_skor: "Skor Kesadaran Finansial",

        dl_win_title: "Windows PC",
        dl_win_badge: "Standalone Desktop (.zip)",
        dl_win_desc: "Untuk laptop dan PC (Windows 7/8/10/11 64-bit). Cukup unduh, ekstrak berkas zip, dan langsung mainkan via <code>PayoMay.exe</code> tanpa instalasi rumit.",
        dl_win_f1: "Resolusi Full HD 1080p Tajam &amp; Audio BGM Stereo",
        dl_win_f2: "Kontrol Keyboard, Mouse &amp; Pintasan Lengkap",
        dl_win_f3: "Berkas Portabel (Simpan save data lokal)",
        dl_win_btn: "Unduh Versi Windows (.zip)",
        dl_win_sub: "Unduh via GitHub Releases",
        dl_and_title: "Android",
        dl_and_badge: "Paket Instalasi (.apk)",
        dl_and_desc: "Untuk smartphone dan tablet (Android 6.0 Marshmallow ke atas). Unduh berkas APK, pasang di ponselmu, dan mainkan di mana saja.",
        dl_and_f1: "Navigasi Layar Sentuh Responsif &amp; Intuitif",
        dl_and_f2: "100% Offline Tanpa Butuh Kuota Internet",
        dl_and_f3: "Ringan, Performa Halus &amp; Hemat Daya",
        dl_and_btn: "Unduh Versi Android (.apk)",
        dl_and_sub: "Unduh via GitHub Releases",
        dl_note_free: "100% Gratis &amp; Bebas Iklan",
        dl_note_safe: "Aman &amp; Tanpa Registrasi",

        footer_desc: "Gim Visual Novel Interaktif Edukasi Finansial untuk Mahasiswa dan Gen-Z. Rasakan serunya mengatur anggaran mandiri dan hadapi berbagai godaan finansial di dunia perantauan.",
        footer_quick_links: "Navigasi Cepat",
        footer_nav_demo: "Demo Mini",
        footer_nav_lab: "Lab Finansial",
        footer_nav_characters: "Kontak Kos",
        footer_nav_ending: "Rapor Ending",
        footer_nav_download: "Unduh Gim",
        footer_credit_heading: "Kredit &amp; Lisensi Aset",
        footer_credit_text: "<strong>Karya Gim Indie:</strong> Dikembangkan oleh Hyenavia.<br><strong>Engine:</strong> Ren'Py Visual Novel Engine.<br><br><strong>Lisensi Aset:</strong> Creative Commons BY 4.0 (Kevin MacLeod) &amp; Everyday Life UI by DadddyDarko.",
        footer_copyright: "&copy; 2026 Pay o' May. Semua hak cipta dilindungi."
    },
    en: {
        page_title: "Pay o' May - Student Financial Literacy Visual Novel",
        skip_link: "Skip to main content",
        nav_version: "v0.3.114",
        nav_demo: "Mini Demo",
        nav_lab: "Financial Lab",
        nav_characters: "Dorm Contacts",
        nav_ending: "Endings",
        nav_download: "Download Game",
        nav_download_short: "Download",

        sfx_off: "SFX Off",
        sfx_on: "SFX On",

        hero_badge: "Financial Education Visual Novel • Version 0.3.114",
        hero_title: "Manage Your Allowance.<br><span class=\"title-accent\">Survive Debt-Free.</span>",
        hero_desc: "Step into the shoes of a college student away from home with a <strong>Rp 2,000,000</strong> monthly allowance. Test your choices in the demo—build your emergency fund and steer clear of PayLater traps.",
        hero_action_title: "Start Full Simulation",
        hero_btn_download: "Download Free",
        hero_btn_lab: "Open Financial Lab",
        hero_btn_gh: "GitHub Repository",

        pill_engine: "Ren'Py 8.6.2 Engine",
        pill_platforms: "Windows &amp; Android",
        pill_endings: "4 Ending Branches",
        pill_bilingual: "Bilingual ID / EN",

        vn_window_title: "Interactive Demo",
        vn_cast_caption: "3 scenes • 4 ending paths",
        hud_active_balance: "Allowance",
        hud_emergency_fund: "Emergency",
        hud_paylater_label: "PayLater",
        vn_call_tag: "Incoming Call",
        vn_call_name: "Mom (Home)",
        vn_phone_store: "Online Store",
        vn_tip_label: "Financial Tip",
        vn_next_btn: "Continue →",
        vn_replay_btn: "↺ Try Another Path",
        vn_dl_cta: "Download Full Game ↓",

        lab_title: "Student Financial Lab",
        lab_sub: "Tune the 50/30/20 rule, practice two-way Emergency Fund transfers, and preview 5% weekly PayLater compound interest.",
        pillar1_title: "Pay Yourself First",
        pillar1_desc: "Ring-fence emergency savings before discretionary spending.",
        pillar2_title: "50 / 30 / 20 Rule",
        pillar2_desc: "Balance essential needs, lifestyle wants, and savings.",
        pillar3_title: "PayLater Trap",
        pillar3_desc: "5% weekly compounding eats into next month's allowance.",
        pillar4_title: "Peer Boundaries",
        pillar4_desc: "Turn down FOMO outings without losing friendships.",

        lab_tab_budget: "50/30/20 &amp; Pocket",
        lab_tab_paylater: "PayLater (5%/Week)",

        sim_label_allowance: "Monthly Allowance Amount:",
        sim_mark_1: "Rp 1M",
        sim_mark_2: "Rp 2M (Game Default)",
        sim_mark_3: "Rp 3M",
        sim_mark_5: "Rp 5M",
        sim_cat_needs: "Essential Needs",
        sim_desc_needs: "Daily meals, internet data, campus commute, and dorm essentials.",
        sim_cat_wants: "Wants &amp; Lifestyle",
        sim_desc_wants: "Hangouts, coffee runs, streaming plans, and hobby treats.",
        sim_cat_savings: "Savings &amp; Emergency",
        sim_desc_savings: "Upfront safety net for broken laptop chargers, clinic visits, or surprises.",

        pocket_title: "Two-Way M-Banking Emergency Transfer",
        pocket_sub: "Starts from the slider allowance above. Move money into your Emergency Fund to earn 0.25% weekly digital bank interest (min. Rp 500).",
        pocket_reset: "↺ Reset Pocket",
        pocket_lbl_cash: "Active Allowance",
        pocket_lbl_save: "Emergency Fund",
        pocket_lbl_yield: "Weekly Interest",
        pocket_add_50: "+ Deposit Rp 50k",
        pocket_add_100: "+ Deposit Rp 100k",
        pocket_sub_50: "← Withdraw Rp 50k",
        pocket_sub_100: "← Withdraw Rp 100k",

        pl_label_principal: "PayLater Checkout Amount:",
        pl_label_weeks: "Delay Duration (5% Weekly Compound):",
        pl_w1: "Week 1",
        pl_w2: "Week 2",
        pl_w3: "Week 3",
        pl_w4: "Week 4",
        pl_receipt_title: "ESTIMATED PAYLATER BILL",
        pl_rate_badge: "5% / wk",
        pl_row_principal: "Checkout Principal",
        pl_row_interest: "Accrued Interest",
        pl_row_total: "Total Amount Due",

        tokoh_title: "Meet the Cast &amp; Their Reactions",
        tokoh_sub: "Pick a character and switch their expression to see how they challenge your spending habits.",
        char_billa_short: "Billa (You)",
        role_player: "Protagonist",
        role_fomo: "FOMO Pressure",
        role_wise: "50/30/20 Mentor",
        role_support: "Moral Support",
        mood_happy: "Happy",
        mood_neutral: "Neutral",
        mood_worried: "Worried",
        mood_disappointed: "Let Down",

        ending_title: "4 Endings &amp; E-Statement",
        ending_sub: "At the end of the month, your choices compile into an E-Statement with an earned financial title.",
        end_tab_a: "Ending A",
        end_tab_b: "Ending B",
        end_tab_c: "Ending C",
        end_tab_d: "Ending D",
        estat_kicker: "MONTHLY FINANCIAL REPORT • E-STATEMENT",
        estat_lbl_uang: "Remaining Allowance",
        estat_lbl_dana: "Emergency Savings",
        estat_lbl_hutang: "Remaining PayLater Bill",
        estat_lbl_skor: "Financial Awareness Score",

        dl_win_title: "Windows PC",
        dl_win_badge: "Standalone Desktop (.zip)",
        dl_win_desc: "For laptops and desktops (Windows 7/8/10/11 64-bit). Extract the zip archive and launch <code>PayoMay.exe</code> right away.",
        dl_win_f1: "Crisp 1080p Full HD Graphics &amp; Stereo BGM",
        dl_win_f2: "Full Keyboard, Mouse &amp; Shortcut Support",
        dl_win_f3: "Portable Folder with Local Save Data",
        dl_win_btn: "Download for Windows (.zip)",
        dl_win_sub: "Download via GitHub Releases",
        dl_and_title: "Android",
        dl_and_badge: "Android Package (.apk)",
        dl_and_desc: "For smartphones and tablets (Android 6.0 Marshmallow or newer). Install the APK and manage your budget anywhere.",
        dl_and_f1: "Responsive &amp; Intuitive Touch Controls",
        dl_and_f2: "100% Offline Playable Without Data",
        dl_and_f3: "Lightweight &amp; Battery-Friendly Performance",
        dl_and_btn: "Download for Android (.apk)",
        dl_and_sub: "Download via GitHub Releases",
        dl_note_free: "100% Free &amp; Ad-Free",
        dl_note_safe: "Safe &amp; No Sign-Up",

        footer_desc: "An interactive financial literacy visual novel for college students and Gen-Z. Experience independent budgeting and navigate everyday financial temptations.",
        footer_quick_links: "Quick Links",
        footer_nav_demo: "Mini Demo",
        footer_nav_lab: "Financial Lab",
        footer_nav_characters: "Dorm Contacts",
        footer_nav_ending: "Endings",
        footer_nav_download: "Download Game",
        footer_credit_heading: "Credits &amp; Licenses",
        footer_credit_text: "<strong>Indie Game:</strong> Developed by Hyenavia.<br><strong>Engine:</strong> Ren'Py Visual Novel Engine.<br><br><strong>Asset Licenses:</strong> Creative Commons BY 4.0 (Kevin MacLeod) &amp; Everyday Life UI by DadddyDarko.",
        footer_copyright: "&copy; 2026 Pay o' May. All rights reserved."
    }
};

const vnScenes = {
    id: [
        {
            stepLabel: "Prolog • 1/3",
            bg: "images/bg kos.png",
            bgAlt: "Latar kamar kos Billa",
            leftSprite: "images/billa netral.png",
            rightSprite: null,
            speaker: "Mama (Telepon)",
            dialogue: "\"Halo Nak, uang saku Rp 2.000.000 sudah Mama kirim ya. Itu untuk makan, transport, dan kuota sebulan penuh. Bagaimana langkah pertamamu mengatur uang ini?\"",
            choices: [
                {
                    id: "save_emergency",
                    label: "1. Sisihkan Rp 300.000 ke kantong Dana Darurat Bank Digital.",
                    tag: "+2 Skor • Aman",
                    toast: "Dipindah ke Dana Darurat: Rp 300.000",
                    speaker: "Billa (Kantong Darurat)",
                    reaction: "Kamu memindahkan Rp 300.000 ke kantong terpisah yang siap sedia dan menghasilkan bunga mingguan.",
                    tip: "Pay Yourself First: sisihkan 10–20% di awal bulan agar tidak terpakai belanja impulsif."
                },
                {
                    id: "keep_one",
                    label: "2. Biarkan semua Rp 2.000.000 di satu rekening dulu.",
                    tag: "+1 Skor • Netral",
                    toast: "Semua saldo tetap di rekening utama",
                    speaker: "Narator",
                    reaction: "Semua uang menumpuk di satu rekening. Terasa aman, tetapi batas antara kebutuhan dan jajan masih samar.",
                    tip: "Uang yang tidak punya pos khusus cenderung habis pelan-pelan tanpa terasa."
                },
                {
                    id: "buy_sneakers",
                    label: "3. Tanggal muda! Beli sneakers incaran seharga Rp 350.000.",
                    tag: "0 Skor • Konsumtif",
                    toast: "Uang jajan -Rp 350.000 (Sneakers baru)",
                    speaker: "Billa",
                    reaction: "Sepatu baru kinclong, tetapi saldo langsung menyusut hampir seperlima di hari pertama.",
                    tip: "Mendahulukan keinginan di awal bulan adalah penyebab tersering krisis tanggal tua."
                }
            ]
        },
        {
            stepLabel: "Minggu 1 • 2/3",
            bg: "images/bg kampus.png",
            bgAlt: "Latar kampus Pay o' May",
            leftSprite: "images/billa netral.png",
            rightSprite: "images/dimas netral.png",
            speaker: "Axel (Kampus)",
            dialogue: "\"Uang saku udah masuk, kan? Ayo nongkrong di kafe viral baru itu! Anak-anak kelas udah pada ke sana, masa cuma kamu yang nggak ikut?\"",
            choices: [
                {
                    id: "cafe_splurge",
                    label: "1. Ikut, pesan makanan & minuman apa saja (Rp 250.000).",
                    tag: "0 Skor • FOMO",
                    toast: "Uang jajan -Rp 250.000 (Kafe Viral)",
                    speaker: "Billa & Axel",
                    reaction: "Suasana seru, tapi struk satu malam langsung tembus Rp 250.000.",
                    tip: "Pengeluaran 'sekali-sekali' yang mahal dapat menggerus anggaran makan satu minggu."
                },
                {
                    id: "cafe_tumbler",
                    label: "2. Ikut, tapi pesan 1 minuman & bawa tumbler dari kos (Rp 40.000).",
                    tag: "+2 Skor • Cerdas",
                    toast: "Uang jajan -Rp 40.000 (Nongkrong Hemat)",
                    speaker: "Billa",
                    reaction: "Kamu tetap akrab bersama teman sekelas tanpa mengorbankan isi dompet!",
                    tip: "Hemat bukan berarti anti-sosial—tetapkan batas belanja sebelum berangkat."
                },
                {
                    id: "cafe_decline",
                    label: "3. Tolak halus dan ajak Axel nongkrong di taman kampus minggu depan.",
                    tag: "+1 Skor • Tegas",
                    toast: "Rp 0 keluar • Menjaga batas finansial",
                    speaker: "Axel",
                    reaction: "\"Yah... oke deh, tapi minggu depan beneran ya!\" Dompetmu aman meski sempat ketinggalan obrolan.",
                    tip: "Menolak ajakan boros itu sah; tawarkan alternatif hangout ramah dompet."
                }
            ]
        },
        {
            stepLabel: "Minggu 3 • 3/3",
            bg: "images/bg malam.png",
            bgAlt: "Latar kamar kos malam hari",
            leftSprite: "images/billa netral.png",
            rightSprite: null,
            speaker: "Notifikasi HP (Malam)",
            phoneText: "FLASH SALE! Headset Bluetooth Rp 399.000 — PayLater 0% bulan pertama!",
            dialogue: "Ponselmu bergetar: Flash Sale Headset Bluetooth Rp 399.000! Headset lamamu sebenarnya masih berfungsi, cuma baterainya agak cepat habis.",
            choices: [
                {
                    id: "flash_paylater",
                    label: "1. Checkout pakai PayLater! Bayarnya kan bulan depan.",
                    tag: "0 Skor • Utang",
                    toast: "Tagihan PayLater +Rp 399.000!",
                    speaker: "Peringatan PayLater",
                    reaction: "Klik! Kamu merasa belum keluar uang, padahal tagihan plus bunga 5%/minggu sudah menanti bulan depan.",
                    tip: "PayLater bukan uang tambahan—rasa 'belum bayar' memicu belanja di luar kemampuan."
                },
                {
                    id: "flash_cash",
                    label: "2. Beli tunai langsung dari sisa uang jajan (Rp 399.000).",
                    tag: "+1 Skor • Tunai",
                    toast: "Pembelian Tunai Rp 399.000",
                    speaker: "Billa",
                    reaction: "Jika saldomu cukup, kamu terhindar dari utang. Jika saldo habis, kekurangannya otomatis menjadi defisit akhir bulan!",
                    tip: "Membayar tunai lebih sehat dari berutang, tetapi tetap tanya: apakah ini kebutuhan mendesak?"
                },
                {
                    id: "flash_wait",
                    label: "3. Simpan di keranjang dulu dan tunggu 3 hari sebelum memutuskan.",
                    tag: "+2 Skor • Bijak",
                    toast: "Keranjang ditunda 3 hari • Saldo aman!",
                    speaker: "Billa",
                    reaction: "Tiga hari kemudian kamu sadar headset lamamu masih cukup. Keranjang dikosongkan tanpa penyesalan!",
                    tip: "Aturan tunggu 24 jam–3 hari sangat ampuh meredam godaan Flash Sale impulsif."
                }
            ]
        }
    ],
    en: [
        {
            stepLabel: "Prologue • 1/3",
            bg: "images/bg kos.png",
            bgAlt: "Billa's dorm room backdrop",
            leftSprite: "images/billa netral.png",
            rightSprite: null,
            speaker: "Mom (Call)",
            dialogue: "\"Hi dear, I've transferred your Rp 2,000,000 allowance for meals, transit, and mobile data this month. How will you organize your money first?\"",
            choices: [
                {
                    id: "save_emergency",
                    label: "1. Set aside Rp 300,000 into the Digital Bank Emergency Pocket.",
                    tag: "+2 Pts • Safe",
                    toast: "Moved to Emergency Fund: Rp 300,000",
                    speaker: "Billa (Emergency Pocket)",
                    reaction: "You lock Rp 300,000 into a separate pocket ready for surprises while earning weekly interest.",
                    tip: "Pay Yourself First: allocate 10–20% upfront before impulse spending kicks in."
                },
                {
                    id: "keep_one",
                    label: "2. Keep all Rp 2,000,000 in a single account for now.",
                    tag: "+1 Pt • Neutral",
                    toast: "Entire balance kept in main account",
                    speaker: "Narrator",
                    reaction: "All your funds sit in one pot. Convenient, yet the boundary between needs and wants stays blurry.",
                    tip: "Money without a specific job tends to disappear quietly."
                },
                {
                    id: "buy_sneakers",
                    label: "3. Payday treat! Buy wishlist sneakers right away (Rp 350,000).",
                    tag: "0 Pts • Impulse",
                    toast: "Allowance -Rp 350,000 (New sneakers)",
                    speaker: "Billa",
                    reaction: "Shiny new sneakers! Your balance drops nearly a fifth on day one.",
                    tip: "Buying wants before securing needs is the #1 cause of late-month cash crises."
                }
            ]
        },
        {
            stepLabel: "Week 1 • 2/3",
            bg: "images/bg kampus.png",
            bgAlt: "Campus courtyard backdrop",
            leftSprite: "images/billa netral.png",
            rightSprite: "images/dimas netral.png",
            speaker: "Axel (Campus)",
            dialogue: "\"Allowance just dropped, right? Let's hit that viral new cafe tonight! Everyone from class is going—you can't be the only one skipping!\"",
            choices: [
                {
                    id: "cafe_splurge",
                    label: "1. Join and order whatever sounds good (Rp 250,000).",
                    tag: "0 Pts • FOMO",
                    toast: "Allowance -Rp 250,000 (Viral Cafe)",
                    speaker: "Billa & Axel",
                    reaction: "Fun night, brutal receipt—a single hangout eats a huge chunk of your weekly food budget.",
                    tip: "'Once in a while' splurges quietly drain a whole week of essentials."
                },
                {
                    id: "cafe_tumbler",
                    label: "2. Join, order one drink & bring a dorm tumbler (Rp 40,000).",
                    tag: "+2 Pts • Smart",
                    toast: "Allowance -Rp 40,000 (Smart Hangout)",
                    speaker: "Billa",
                    reaction: "You enjoy the evening with classmates while keeping your wallet firmly intact!",
                    tip: "Frugality doesn't mean isolation—set a spending cap before you go."
                },
                {
                    id: "cafe_decline",
                    label: "3. Politely decline and invite Axel to hang out at the campus park next week.",
                    tag: "+1 Pt • Firm",
                    toast: "Rp 0 spent • Boundary held",
                    speaker: "Axel",
                    reaction: "\"Aww... alright, next week for real though!\" Wallet safe, though you miss tonight's chatter.",
                    tip: "Saying no is healthy—propose a zero-cost hangout so friendships stay warm."
                }
            ]
        },
        {
            stepLabel: "Week 3 • 3/3",
            bg: "images/bg malam.png",
            bgAlt: "Dorm room at night",
            leftSprite: "images/billa netral.png",
            rightSprite: null,
            speaker: "Phone Alert (Night)",
            phoneText: "FLASH SALE! Bluetooth Headset Rp 399,000 — 0% PayLater first month!",
            dialogue: "Your phone buzzes with a 2-hour Flash Sale! Your old headset still works fine, though its battery drains a bit fast.",
            choices: [
                {
                    id: "flash_paylater",
                    label: "1. Checkout with PayLater—worry about it next month.",
                    tag: "0 Pts • Debt",
                    toast: "PayLater Bill +Rp 399,000!",
                    speaker: "PayLater Warning",
                    reaction: "Tap, done! It feels free tonight, yet a compounding 5%/week bill awaits your next allowance.",
                    tip: "PayLater is debt, not bonus income. 'Pay later' illusions fuel overspending."
                },
                {
                    id: "flash_cash",
                    label: "2. Pay in cash straight from remaining allowance (Rp 399,000).",
                    tag: "+1 Pt • Cash",
                    toast: "Cash Purchase Rp 399,000",
                    speaker: "Billa",
                    reaction: "If your cash covers it, you avoid debt. If cash runs short, you hit a month-end deficit!",
                    tip: "Cash beats debt, yet the core question remains: is it an urgent need or a want?"
                },
                {
                    id: "flash_wait",
                    label: "3. Save to cart and apply the 3-day cooling-off rule.",
                    tag: "+2 Pts • Wise",
                    toast: "3-day wait applied • Balance safe!",
                    speaker: "Billa",
                    reaction: "Three days later, you realize your old headset works fine and clear your cart regret-free!",
                    tip: "A 24-hour to 3-day waiting rule stops most impulse flash-sale buys."
                }
            ]
        }
    ]
};

const vnOutcomes = {
    id: {
        A: {
            badge: "Ending A • ⭐⭐⭐⭐",
            title: "Bendahara Handal",
            summary: "Uang jajan masih longgar, Dana Darurat terjaga, dan bebas utang PayLater! Kamu siap menghadapi krisis tak terduga dengan tenang."
        },
        B: {
            badge: "Ending B • ⭐⭐⭐",
            title: "Selamat Sampai Akhir Bulan",
            summary: "Berhasil melewati bulan tanpa utang PayLater! Masih ada ruang mempertebal Dana Darurat dan menahan jajan impulsif."
        },
        C: {
            badge: "Ending C • ⭐⭐",
            title: "Terjerat PayLater",
            summary: "Saldo masih tersisa, tetapi tagihan PayLater ikut terbawa memotong uang kiriman bulan berikutnya beserta bunga mingguan."
        },
        D: {
            badge: "Ending D • ⭐",
            title: "Mie Instan Akhir Bulan",
            summary: "Belanja konsumtif tanpa cadangan darurat menguras habis uang jajan setelah kebutuhan pokok terbayar. Waktunya evaluasi anggaran!"
        }
    },
    en: {
        A: {
            badge: "Ending A • ⭐⭐⭐⭐",
            title: "Master Treasurer",
            summary: "Healthy allowance left, Emergency Fund intact, and zero PayLater debt! You can handle real-life surprises stress-free."
        },
        B: {
            badge: "Ending B • ⭐⭐⭐",
            title: "Safe Until Month-End",
            summary: "You survived the month debt-free! Strengthening your upfront Emergency Fund will give you even stronger protection."
        },
        C: {
            badge: "Ending C • ⭐⭐",
            title: "PayLater Trap",
            summary: "You still have cash today, yet unpaid PayLater bills will automatically slice into next month's allowance with interest."
        },
        D: {
            badge: "Ending D • ⭐",
            title: "End-of-Month Instant Noodles",
            summary: "Impulse buys without an emergency cushion drained your allowance to Rp 0 after essential bills. Time to rethink the budget!"
        }
    }
};

const contactProfiles = {
    billa: {
        sprites: {
            senang: "images/billa senang.png",
            netral: "images/billa netral.png",
            khawatir: "images/billa khawatir.png",
            kecewa: "images/billa kecewa.png"
        },
        id: {
            name: "Player (Billa)",
            role: "Mahasiswa/i Perantau",
            bio: "Tokoh utama yang memegang kendali penuh atas Rp 2.000.000 per bulan. Setiap keputusanmu menentukan skor literasi dan ending akhir bulan."
        },
        en: {
            name: "Player (Billa)",
            role: "First-Year Dorm Student",
            bio: "The protagonist holding full control over Rp 2,000,000 per month. Every choice shapes your financial literacy score and month-end fate."
        },
        quotes: {
            id: {
                senang: "\"Asyik! Dana darurat aman dan bulan ini tetap bisa jajan sehat tanpa utang.\"",
                netral: "\"Dua juta rupiah untuk sebulan. Rasanya banyak sekali... tapi benarkah begitu?\"",
                khawatir: "\"Saldo mulai menipis padahal baru pertengahan bulan... charger rusak gimana ya?\"",
                kecewa: "\"Salahku sendiri nggak menyisihkan dana darurat dari awal. Akhir bulan tinggal mie instan.\""
            },
            en: {
                senang: "\"Yes! Emergency fund secured and still debt-free this month.\"",
                netral: "\"Two million rupiah for a whole month. Sounds huge... or is it?\"",
                khawatir: "\"Balance is dropping mid-month... what if my laptop charger breaks?\"",
                kecewa: "\"My fault for skipping savings early on. Instant noodles until payday.\""
            }
        }
    },
    axel: {
        sprites: {
            senang: "images/axel.png",
            netral: "images/dimas netral.png",
            khawatir: "images/dimas khawatir.png",
            kecewa: "images/dimas kecewa.png"
        },
        id: {
            name: "Axel",
            role: "Sahabat Impulsif (FOMO)",
            bio: "Teman sekelas yang suka nongkrong viral dan belanja spontan. Menguji ketahananmu menahan godaan FOMO dan menetapkan batasan saat meminjamkan uang."
        },
        en: {
            name: "Axel",
            role: "Impulsive Best Friend (FOMO)",
            bio: "Classmate who loves trendy cafes and spontaneous buys. Tests your resistance to FOMO and your boundaries when friends ask to borrow cash."
        },
        quotes: {
            id: {
                senang: "\"Nah gitu dong! Kapan lagi nongkrong rame-rame sebelum UAS!\"",
                netral: "\"Eh, nanti malam anak-anak ngajak ngopi. Kamu ikut kan?\"",
                khawatir: "\"Waduh, uang jajanku juga abis duluan nih... boleh pinjam dulu nggak?\"",
                kecewa: "\"Yah... masa nggak ikut lagi sih? Oke deh, tapi minggu depan beneran ya.\""
            },
            en: {
                senang: "\"Now we're talking! Best hangout before finals!\"",
                netral: "\"Hey, everyone's grabbing coffee tonight. You coming?\"",
                khawatir: "\"Uh oh, I blew through my allowance already... can I borrow some cash?\"",
                kecewa: "\"Aww... skipping again? Alright, next week for sure then.\""
            }
        }
    },
    michelle: {
        sprites: {
            senang: "images/sinta senang.png",
            netral: "images/sinta netral.png",
            khawatir: "images/sinta khawatir.png",
            kecewa: "images/sinta kecewa.png"
        },
        id: {
            name: "Michelle",
            role: "Mentor Literasi 50/30/20",
            bio: "Mahasiswi disiplin yang memperkenalkan metode pencatatan pengeluaran harian, aturan 50/30/20, dan solusi hemat saat kerja kelompok di kos."
        },
        en: {
            name: "Michelle",
            role: "50/30/20 Literacy Mentor",
            bio: "Disciplined peer who introduces daily expense tracking, the 50/30/20 allocation rule, and smart study-group budgeting tips."
        },
        quotes: {
            id: {
                senang: "\"Hebat! Kamu sudah jadi bendahara untuk dirimu sendiri bulan ini.\"",
                netral: "\"Sejak aku mencatat semua pengeluaran, aku jadi tahu uangku bocor ke mana.\"",
                khawatir: "\"Hati-hati sama biaya kecil seperti ongkir dan kopi harian—kalau ditotal besar lho.\"",
                kecewa: "\"Sayang sekali pakai PayLater buat barang keinginan. Bunga mingguannya cepat menumpuk.\""
            },
            en: {
                senang: "\"Awesome! You've become a true treasurer for your own finances.\"",
                netral: "\"Once I started tracking every expense, I saw exactly where my money leaked.\"",
                khawatir: "\"Watch out for small fees like delivery charges and daily coffee—they add up fast.\"",
                kecewa: "\"Using PayLater for impulse wants hurts—weekly interest snowballs fast.\""
            }
        }
    },
    mama: {
        sprites: {
            senang: "images/mama.png",
            netral: "images/mama netral.png",
            khawatir: "images/mama khawatir.png",
            kecewa: "images/mama kecewa.png"
        },
        id: {
            name: "Mama",
            role: "Orang Tua di Rumah",
            bio: "Pengirim uang saku bulanan yang selalu mendukung kemandirianmu. Reaksinya pada panggilan akhir bulan mencerminkan kejujuran dan hasil usahamu."
        },
        en: {
            name: "Mom",
            role: "Parent Back Home",
            bio: "Sends your monthly allowance and trusts your independence. Her reaction on the month-end call reflects your honesty and budgeting discipline."
        },
        quotes: {
            id: {
                senang: "\"Mama bangga! Bulan depan Mama tetap kirim, dan kamu sekarang sudah paham caranya.\"",
                netral: "\"Mama percaya kamu bisa atur uang saku sendiri. Jangan sampai kehabisan di tanggal tua ya.\"",
                khawatir: "\"Soal tagihan itu, ayo kita selesaikan bareng pelan-pelan. Kamu tidak sendirian, Nak.\"",
                kecewa: "\"Nak, kok sudah kehabisan lagi? Ayo kita bicara dan susun rencana bersama.\""
            },
            en: {
                senang: "\"I'm so proud of you! You truly understand how to manage your money now.\"",
                netral: "\"I trust you to manage your allowance. Don't run dry before payday!\"",
                khawatir: "\"About that bill—let's figure it out slowly together. You're not alone.\"",
                kecewa: "\"Out of money again? Let's talk honestly and build a better plan together.\""
            }
        }
    }
};

const estatementPresets = {
    id: {
        A: {
            badge: "Ending A • ⭐⭐⭐⭐",
            title: "Master Dana Darurat",
            uang: "Rp 610.000",
            dana: "Rp 300.000",
            hutang: "Rp 0 (Bebas Utang)",
            skor: "22 / 24 (91%)",
            note: "Luar biasa! Mampu membangun benteng keamanan finansial yang kokoh dan tetap mandiri 100% tanpa merepotkan orang tua."
        },
        B: {
            badge: "Ending B • ⭐⭐⭐",
            title: "Survivor Tanggal Tua",
            uang: "Rp 211.000",
            dana: "Rp 100.000",
            hutang: "Rp 0 (Bebas Utang)",
            skor: "16 / 24 (66%)",
            note: "Berhasil melewati bulan tanpa utang, meski alokasi dana darurat dan pengendalian belanja keinginan masih bisa ditingkatkan."
        },
        C: {
            badge: "Ending C • ⭐⭐",
            title: "Korban Kemudahan PayLater",
            uang: "Rp 450.000",
            dana: "Rp 0",
            hutang: "Rp 484.987 (Berbunga)",
            skor: "10 / 24 (41%)",
            note: "Tergiur ilusi belanja sekarang bayar nanti. Uang kiriman bulan depan langsung terpotong untuk menutup pokok beserta bunga."
        },
        D: {
            badge: "Ending D • ⭐",
            title: "Sobat Mie Instan Akhir Bulan",
            uang: "Rp 0",
            dana: "Rp 0",
            hutang: "Rp 49.000 (Defisit)",
            skor: "6 / 24 (25%)",
            note: "Uang saku habis sebelum akhir bulan akibat belanja konsumtif tanpa pos darurat. Mulai sisihkan tabungan sejak hari pertama!"
        }
    },
    en: {
        A: {
            badge: "Ending A • ⭐⭐⭐⭐",
            title: "Emergency Fund Master",
            uang: "Rp 610,000",
            dana: "Rp 300,000",
            hutang: "Rp 0 (Debt-Free)",
            skor: "22 / 24 (91%)",
            note: "Outstanding! You built a strong safety net and stayed 100% financially independent all month."
        },
        B: {
            badge: "Ending B • ⭐⭐⭐",
            title: "Payday Survivor",
            uang: "Rp 211,000",
            dana: "Rp 100,000",
            hutang: "Rp 0 (Debt-Free)",
            skor: "16 / 24 (66%)",
            note: "Survived the month debt-free, though your emergency cushion and discretionary limits can still improve."
        },
        C: {
            badge: "Ending C • ⭐⭐",
            title: "PayLater Illusion Victim",
            uang: "Rp 450,000",
            dana: "Rp 0",
            hutang: "Rp 484,987 (With Interest)",
            skor: "10 / 24 (41%)",
            note: "Caught by buy-now-pay-later convenience. Next month's allowance gets docked right away by principal plus interest."
        },
        D: {
            badge: "Ending D • ⭐",
            title: "End-of-Month Noodle Club",
            uang: "Rp 0",
            dana: "Rp 0",
            hutang: "Rp 49,000 (Overdraft)",
            skor: "6 / 24 (25%)",
            note: "Allowance drained before month-end without an emergency buffer. Start setting aside savings on day one!"
        }
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        translations,
        vnScenes,
        vnOutcomes,
        contactProfiles,
        estatementPresets
    };
}

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const Logic = window.PayOMayLogic;
        if (!Logic) return;

        // ------------------------------------------------------------
        // 1. PERSISTED PREFERENCES (SFX, LANGUAGE)
        // ------------------------------------------------------------
        const safeGet = (key, fallback) => {
            try {
                return localStorage.getItem(key) || fallback;
            } catch {
                return fallback;
            }
        };
        const safeSet = (key, val) => {
            try {
                localStorage.setItem(key, val);
            } catch {
                // Ignore blocked storage
            }
        };

        let currentLang = safeGet('payomay_lang', 'id');
        if (!translations[currentLang]) currentLang = 'id';

        let sfxEnabled = safeGet('payomay_sfx', 'off') === 'on';
        const audioCache = {};

        function playSfx(name) {
            if (!sfxEnabled || !name || typeof Audio === 'undefined') return;
            try {
                if (!audioCache[name]) {
                    audioCache[name] = new Audio(`audio/${name}.ogg`);
                }
                const clip = audioCache[name];
                clip.currentTime = 0;
                const playPromise = clip.play();
                if (playPromise && typeof playPromise.catch === 'function') {
                    playPromise.catch(() => {});
                }
            } catch {
                // Graceful no-op when audio codec is unsupported
            }
        }

        const sfxToggleBtn = document.getElementById('sfx-toggle');
        const sfxIconEl = document.getElementById('sfx-icon');
        const sfxLabelEl = document.getElementById('sfx-label');

        const SFX_SVG_OFF = '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
        const SFX_SVG_ON = '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';

        function renderSfxButton() {
            if (!sfxToggleBtn) return;
            sfxToggleBtn.setAttribute('aria-pressed', String(sfxEnabled));
            sfxToggleBtn.classList.toggle('active', sfxEnabled);
            if (sfxIconEl) sfxIconEl.innerHTML = sfxEnabled ? SFX_SVG_ON : SFX_SVG_OFF;
            if (sfxLabelEl) {
                const key = sfxEnabled ? 'sfx_on' : 'sfx_off';
                sfxLabelEl.setAttribute('data-i18n', key);
                sfxLabelEl.textContent = translations[currentLang][key];
            }
        }

        if (sfxToggleBtn) {
            sfxToggleBtn.addEventListener('click', () => {
                sfxEnabled = !sfxEnabled;
                safeSet('payomay_sfx', sfxEnabled ? 'on' : 'off');
                renderSfxButton();
                if (sfxEnabled) playSfx('sfx_click');
            });
        }

        // ------------------------------------------------------------
        // 2. MOBILE NAV DRAWER
        // ------------------------------------------------------------
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                const open = navMenu.classList.toggle('active');
                navToggle.setAttribute('aria-expanded', String(open));
            });
            navMenu.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    navToggle.setAttribute('aria-expanded', 'false');
                });
            });
        }

        // ------------------------------------------------------------
        // 3. PLAYABLE 3-SCENE MINI-VN STAGE
        // ------------------------------------------------------------
        let vnState = Logic.createInitialVnState();
        let vnLastSprites = null;
        let toastTimer = null;

        const vnEls = {
            stepBadge: document.getElementById('vn-step-badge'),
            stepCounter: document.getElementById('vn-step-counter'),
            bg: document.getElementById('vn-bg'),
            toast: document.getElementById('vn-toast'),
            hudUang: document.getElementById('vn-hud-uang'),
            hudDana: document.getElementById('vn-hud-dana'),
            hudHutang: document.getElementById('vn-hud-hutang'),
            mamaCall: document.getElementById('vn-mama-call'),
            phonePopup: document.getElementById('vn-phone-popup'),
            phoneText: document.getElementById('vn-phone-text'),
            spriteLeft: document.getElementById('vn-sprite-left'),
            spriteRight: document.getElementById('vn-sprite-right'),
            speaker: document.getElementById('vn-speaker'),
            scorePill: document.getElementById('vn-score-pill'),
            dialogue: document.getElementById('vn-dialogue'),
            tipBox: document.getElementById('vn-tip-box'),
            tipText: document.getElementById('vn-tip-text'),
            choices: document.getElementById('vn-choices'),
            nextRow: document.getElementById('vn-next-row'),
            nextBtn: document.getElementById('vn-next-btn'),
            resetBtn: document.getElementById('vn-reset-btn'),
            replayBtn: document.getElementById('vn-replay-btn'),
            outcomeCard: document.getElementById('vn-outcome-card'),
            outcomeBadge: document.getElementById('vn-outcome-badge'),
            outcomeScore: document.getElementById('vn-outcome-score'),
            outcomeTitle: document.getElementById('vn-outcome-title'),
            outcomeSummary: document.getElementById('vn-outcome-summary')
        };

        function showVnToast(message) {
            if (!vnEls.toast) return;
            vnEls.toast.textContent = message;
            vnEls.toast.hidden = false;
            if (toastTimer) clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
                vnEls.toast.hidden = true;
            }, 3000);
        }

        function updateVnHud() {
            if (vnEls.hudUang) vnEls.hudUang.textContent = Logic.formatRupiah(vnState.uang);
            if (vnEls.hudDana) vnEls.hudDana.textContent = Logic.formatRupiah(vnState.dana);
            if (vnEls.hudHutang) vnEls.hudHutang.textContent = Logic.formatRupiah(vnState.hutang);
            if (vnEls.scorePill) {
                const label = currentLang === 'en' ? 'Score' : 'Skor';
                vnEls.scorePill.textContent = `${label}: ${vnState.skor} / ${vnState.skorMax}`;
            }
        }

        function renderVnStage() {
            updateVnHud();
            const scenes = vnScenes[currentLang];

            if (vnState.phase === 'outcome') {
                const outcome = Logic.evaluateMiniEnding(vnState);
                const copy = vnOutcomes[currentLang][outcome.id];
                if (vnEls.stepBadge) vnEls.stepBadge.textContent = currentLang === 'en' ? 'Month-End • E-Statement' : 'Akhir Bulan • Rapor';
                if (vnEls.stepCounter) vnEls.stepCounter.textContent = '03 / 03';
                if (vnEls.bg) {
                    vnEls.bg.src = 'images/bg malam.png';
                    vnEls.bg.alt = currentLang === 'en' ? 'End-of-month dorm backdrop' : 'Latar akhir bulan kamar kos';
                }
                if (vnEls.mamaCall) vnEls.mamaCall.hidden = true;
                if (vnEls.phonePopup) vnEls.phonePopup.hidden = true;
                if (vnEls.spriteLeft) {
                    const endSprite = outcome.id === 'A' ? 'billa senang.png' : outcome.id === 'B' ? 'billa netral.png' : outcome.id === 'C' ? 'billa khawatir.png' : 'billa kecewa.png';
                    vnEls.spriteLeft.src = `images/${endSprite}`;
                    vnEls.spriteLeft.hidden = false;
                }
                if (vnEls.spriteRight) vnEls.spriteRight.hidden = true;
                if (vnEls.speaker) vnEls.speaker.textContent = currentLang === 'en' ? 'Monthly E-Statement' : 'Rapor Bulanan';
                if (vnEls.dialogue) {
                    vnEls.dialogue.textContent = currentLang === 'en'
                        ? 'Your 3-scene survival test is complete! Review your month-end standing below.'
                        : 'Simulasi 3 adegan selesai! Cek hasil akhir pengelolaan anggaranmu di bawah ini.';
                }
                if (vnEls.tipBox) vnEls.tipBox.hidden = true;
                if (vnEls.choices) vnEls.choices.hidden = true;
                if (vnEls.nextRow) vnEls.nextRow.hidden = true;
                if (vnEls.outcomeCard) {
                    vnEls.outcomeCard.hidden = false;
                    vnEls.outcomeBadge.textContent = copy.badge;
                    const scoreLabel = currentLang === 'en' ? 'Score' : 'Skor';
                    vnEls.outcomeScore.textContent = `${scoreLabel}: ${vnState.skor} / ${vnState.skorMax} (${outcome.scorePercent}%)`;
                    vnEls.outcomeTitle.textContent = copy.title;
                    vnEls.outcomeSummary.textContent = copy.summary;
                }
                return;
            }

            const scene = scenes[vnState.step];
            if (!scene) return;

            if (vnEls.outcomeCard) vnEls.outcomeCard.hidden = true;
            if (vnEls.stepBadge) vnEls.stepBadge.textContent = scene.stepLabel;
            if (vnEls.stepCounter) vnEls.stepCounter.textContent = `0${vnState.step + 1} / 03`;
            if (vnEls.bg) {
                vnEls.bg.src = scene.bg;
                vnEls.bg.alt = scene.bgAlt;
            }
            if (vnEls.mamaCall) vnEls.mamaCall.hidden = vnState.step !== 0;
            if (vnEls.phonePopup) {
                vnEls.phonePopup.hidden = vnState.step !== 2;
                if (vnEls.phoneText && scene.phoneText) {
                    vnEls.phoneText.textContent = scene.phoneText;
                }
            }

            const activeLeft = (vnState.phase === 'reaction' && vnLastSprites && vnLastSprites.left)
                ? `images/${vnLastSprites.left}`
                : scene.leftSprite;
            const activeRight = (vnState.phase === 'reaction' && vnLastSprites && vnLastSprites.right)
                ? `images/${vnLastSprites.right}`
                : scene.rightSprite;

            if (vnEls.spriteLeft) {
                vnEls.spriteLeft.hidden = !activeLeft;
                if (activeLeft) vnEls.spriteLeft.src = activeLeft;
            }
            if (vnEls.spriteRight) {
                vnEls.spriteRight.hidden = !activeRight;
                if (activeRight) vnEls.spriteRight.src = activeRight;
            }

            if (vnState.phase === 'choice') {
                if (vnEls.speaker) vnEls.speaker.textContent = scene.speaker;
                if (vnEls.dialogue) vnEls.dialogue.textContent = scene.dialogue;
                if (vnEls.tipBox) vnEls.tipBox.hidden = true;
                if (vnEls.nextRow) vnEls.nextRow.hidden = true;
                if (vnEls.choices) {
                    vnEls.choices.hidden = false;
                    vnEls.choices.innerHTML = '';
                    scene.choices.forEach(choice => {
                        const btn = document.createElement('button');
                        btn.type = 'button';
                        btn.className = 'vn-choice-btn';
                        const labelSpan = document.createElement('span');
                        labelSpan.textContent = choice.label;
                        const tagSpan = document.createElement('span');
                        tagSpan.className = 'vn-choice-tag';
                        tagSpan.textContent = choice.tag;
                        btn.append(labelSpan, tagSpan);
                        btn.addEventListener('click', () => handleVnChoice(choice.id));
                        vnEls.choices.appendChild(btn);
                    });
                }
            } else if (vnState.phase === 'reaction') {
                const chosen = scene.choices.find(c => c.id === vnState.lastChoiceId) || scene.choices[0];
                if (vnEls.speaker) vnEls.speaker.textContent = chosen.speaker;
                if (vnEls.dialogue) vnEls.dialogue.textContent = chosen.reaction;
                if (vnEls.tipBox && vnEls.tipText) {
                    vnEls.tipBox.hidden = false;
                    vnEls.tipText.textContent = chosen.tip;
                }
                if (vnEls.choices) vnEls.choices.hidden = true;
                if (vnEls.nextRow) vnEls.nextRow.hidden = false;
            }
        }

        function handleVnChoice(choiceId) {
            const scene = vnScenes[currentLang][vnState.step];
            const choiceCopy = scene.choices.find(c => c.id === choiceId);
            const result = Logic.applyVnChoice(vnState, choiceId);
            vnState = result.state;
            vnLastSprites = result.outcomeMeta.sprites;
            playSfx(result.outcomeMeta.sfx);
            if (result.outcomeMeta.overdraft > 0) {
                const msg = currentLang === 'en'
                    ? `Cash empty! Deficit ${Logic.formatRupiah(result.outcomeMeta.overdraft)} shifted to PayLater`
                    : `Saldo habis! Defisit ${Logic.formatRupiah(result.outcomeMeta.overdraft)} masuk PayLater`;
                showVnToast(msg);
            } else if (choiceCopy) {
                showVnToast(choiceCopy.toast);
            }
            renderVnStage();
        }

        function handleVnAdvance() {
            const { state: next, transitionEvent } = Logic.advanceVnStep(vnState);
            vnState = next;
            vnLastSprites = null;
            if (transitionEvent.needsCost > 0) {
                const needsMsg = currentLang === 'en'
                    ? `Monthly essentials deducted: -${Logic.formatRupiah(transitionEvent.needsCost)}`
                    : `Biaya makan & kuota terpotong: -${Logic.formatRupiah(transitionEvent.needsCost)}`;
                showVnToast(needsMsg);
            }
            if (vnState.step === 2 && vnState.phase === 'choice') {
                playSfx('sfx_notif');
            } else {
                playSfx('sfx_click');
            }
            renderVnStage();
        }

        function resetVnStage() {
            vnState = Logic.createInitialVnState();
            vnLastSprites = null;
            if (vnEls.toast) vnEls.toast.hidden = true;
            playSfx('sfx_click');
            renderVnStage();
        }

        if (vnEls.nextBtn) vnEls.nextBtn.addEventListener('click', handleVnAdvance);
        if (vnEls.resetBtn) vnEls.resetBtn.addEventListener('click', resetVnStage);
        if (vnEls.replayBtn) vnEls.replayBtn.addEventListener('click', resetVnStage);

        // ------------------------------------------------------------
        // 4. LAB FINANSIAL (UNIFIED BUDGET + 2-WAY POCKET + PAYLATER)
        // ------------------------------------------------------------
        const labTabs = [...document.querySelectorAll('.lab-tab-btn')];
        const labPanels = {
            budget: document.getElementById('lab-panel-budget'),
            paylater: document.getElementById('lab-panel-paylater')
        };

        function selectLabTab(tabKey, moveFocus = false) {
            labTabs.forEach(tab => {
                const active = tab.getAttribute('data-tab') === tabKey;
                tab.setAttribute('aria-selected', String(active));
                tab.tabIndex = active ? 0 : -1;
                if (active && moveFocus) tab.focus();
            });
            Object.entries(labPanels).forEach(([key, panel]) => {
                if (panel) panel.hidden = key !== tabKey;
            });
        }

        function bindTablistKeyboard(tabs, onSelect) {
            tabs.forEach((tab, idx) => {
                tab.addEventListener('keydown', e => {
                    let nextIdx = null;
                    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
                    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
                    else if (e.key === 'Home') nextIdx = 0;
                    else if (e.key === 'End') nextIdx = tabs.length - 1;
                    if (nextIdx !== null) {
                        e.preventDefault();
                        onSelect(tabs[nextIdx], true);
                    }
                });
            });
        }

        labTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                selectLabTab(tab.getAttribute('data-tab'));
                playSfx('sfx_click');
            });
        });
        bindTablistKeyboard(labTabs, (tab, moveFocus) => {
            selectLabTab(tab.getAttribute('data-tab'), moveFocus);
        });

        const budgetSlider = document.getElementById('budget-slider');
        const budgetDisplay = document.getElementById('budget-display');
        const valNeeds = document.getElementById('val-needs');
        const valWants = document.getElementById('val-wants');
        const valSavings = document.getElementById('val-savings');
        const calcAdvice = document.getElementById('calc-advice');

        const pocketUangEl = document.getElementById('pocket-uang');
        const pocketDanaEl = document.getElementById('pocket-dana');
        const pocketInterestEl = document.getElementById('pocket-interest');
        const pocketStatusEl = document.getElementById('pocket-status');
        const pocketResetBtn = document.getElementById('pocket-reset');

        const plPrincipalSlider = document.getElementById('pl-principal-slider');
        const plPrincipalDisplay = document.getElementById('pl-principal-display');
        const plWeeksSlider = document.getElementById('pl-weeks-slider');
        const plWeeksDisplay = document.getElementById('pl-weeks-display');
        const plPrincipalVal = document.getElementById('pl-principal-val');
        const plInterestEl = document.getElementById('pl-interest');
        const plTotalEl = document.getElementById('pl-total');
        const plBarPrincipal = document.getElementById('pl-bar-principal');
        const plBarInterest = document.getElementById('pl-bar-interest');
        const plImpactNote = document.getElementById('pl-impact-note');

        let activeAllowance = budgetSlider ? parseInt(budgetSlider.value, 10) : 2000000;
        let pocketState = { uangSaku: activeAllowance, danaDarurat: 0 };
        let lastPocketNoticeKey = null;

        function renderBudgetAdvice(budget) {
            if (!calcAdvice) return;
            let text = '';
            if (currentLang === 'en') {
                if (budget.allowance <= 1500000) {
                    text = `<strong>Michelle's Advice:</strong> On ${Logic.formatRupiah(budget.allowance)}, keep wants strictly below ${Logic.formatRupiah(budget.wants)}. Cooking in your dorm is your best defense!`;
                } else if (budget.allowance <= 2500000) {
                    text = `<strong>Michelle's Advice:</strong> ${Logic.formatRupiah(budget.allowance)} fits 50/30/20 cleanly. Ring-fencing ${Logic.formatRupiah(budget.savings)} upfront protects you from mid-month emergencies!`;
                } else {
                    text = `<strong>Michelle's Advice:</strong> With ${Logic.formatRupiah(budget.allowance)}, saving ${Logic.formatRupiah(budget.savings)} monthly lets you build both emergency cash and starter investments!`;
                }
            } else {
                if (budget.allowance <= 1500000) {
                    text = `<strong>Nasihat Michelle:</strong> Dengan uang saku ${Logic.formatRupiah(budget.allowance)}, batasi gaya hidup di ${Logic.formatRupiah(budget.wants)}. Masak di kos adalah penyelamat utama!`;
                } else if (budget.allowance <= 2500000) {
                    text = `<strong>Nasihat Michelle:</strong> ${Logic.formatRupiah(budget.allowance)} ideal untuk aturan 50/30/20. Menyisihkan ${Logic.formatRupiah(budget.savings)} di awal bulan menjagamu dari musibah dadakan!`;
                } else {
                    text = `<strong>Nasihat Michelle:</strong> Dengan ${Logic.formatRupiah(budget.allowance)}, tabungan ${Logic.formatRupiah(budget.savings)}/bulan sudah cukup untuk dana darurat sekaligus mulai investasi!`;
                }
            }
            const ADVICE_SVG = '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';
            calcAdvice.innerHTML = `${ADVICE_SVG}<span>${text}</span>`;
        }

        function renderPocket() {
            if (pocketUangEl) pocketUangEl.textContent = Logic.formatRupiah(pocketState.uangSaku);
            if (pocketDanaEl) pocketDanaEl.textContent = Logic.formatRupiah(pocketState.danaDarurat);
            if (pocketInterestEl) {
                pocketInterestEl.textContent = Logic.formatRupiah(Logic.calculateEmergencyInterest(pocketState.danaDarurat));
            }
            if (pocketStatusEl && lastPocketNoticeKey) {
                const messages = {
                    id: {
                        deposited: 'Berhasil menyetor ke kantong Dana Darurat!',
                        withdrawn: 'Berhasil mencairkan Dana Darurat ke Uang Saku.',
                        insufficient_allowance: 'Saldo Uang Saku aktif tidak mencukupi!',
                        insufficient_emergency: 'Saldo Dana Darurat belum cukup untuk ditarik!',
                        reset: 'Kantong direset mengikuti nominal slider aktif.'
                    },
                    en: {
                        deposited: 'Moved into your Emergency Fund pocket!',
                        withdrawn: 'Withdrew Emergency Fund back to Active Allowance.',
                        insufficient_allowance: 'Active Allowance balance is too low!',
                        insufficient_emergency: 'Emergency Fund balance is not enough to withdraw!',
                        reset: 'Pocket reset to match active allowance slider.'
                    }
                };
                pocketStatusEl.textContent = messages[currentLang][lastPocketNoticeKey] || '';
            }
        }

        function renderPayLaterLab() {
            const principal = plPrincipalSlider ? parseInt(plPrincipalSlider.value, 10) : 399000;
            const weeks = plWeeksSlider ? parseInt(plWeeksSlider.value, 10) : 1;
            const res = Logic.calculatePayLater(principal, weeks, activeAllowance);

            if (plPrincipalDisplay) plPrincipalDisplay.textContent = Logic.formatRupiah(res.principal);
            if (plWeeksDisplay) {
                plWeeksDisplay.textContent = currentLang === 'en'
                    ? `${res.weeks} Week${res.weeks > 1 ? 's' : ''}`
                    : `${res.weeks} Minggu`;
            }
            if (plPrincipalVal) plPrincipalVal.textContent = Logic.formatRupiah(res.principal);
            if (plInterestEl) plInterestEl.textContent = `+${Logic.formatRupiah(res.interest)}`;
            if (plTotalEl) plTotalEl.textContent = Logic.formatRupiah(res.total);

            if (plBarPrincipal && plBarInterest && res.total > 0) {
                const pPct = (res.principal / res.total) * 100;
                plBarPrincipal.style.width = `${pPct}%`;
                plBarInterest.style.width = `${100 - pPct}%`;
            }

            if (plImpactNote) {
                plImpactNote.innerHTML = currentLang === 'en'
                    ? `Eats up <strong id="pl-impact-pct">${res.allowancePercent}%</strong> of your next monthly allowance.`
                    : `Menyedot <strong id="pl-impact-pct">${res.allowancePercent}%</strong> dari uang saku bulan depanmu.`;
            }
        }

        function syncLabFromSlider(resetPocket = true) {
            activeAllowance = budgetSlider ? parseInt(budgetSlider.value, 10) : 2000000;
            const b = Logic.calculateBudget(activeAllowance);
            if (budgetDisplay) budgetDisplay.textContent = Logic.formatRupiah(b.allowance);
            if (valNeeds) valNeeds.textContent = Logic.formatRupiah(b.needs);
            if (valWants) valWants.textContent = Logic.formatRupiah(b.wants);
            if (valSavings) valSavings.textContent = Logic.formatRupiah(b.savings);

            if (resetPocket) {
                pocketState = { uangSaku: activeAllowance, danaDarurat: 0 };
                lastPocketNoticeKey = null;
                if (pocketStatusEl) pocketStatusEl.textContent = '';
            }

            renderBudgetAdvice(b);
            renderPocket();
            renderPayLaterLab();
        }

        if (budgetSlider) {
            budgetSlider.addEventListener('input', () => syncLabFromSlider(true));
        }
        if (plPrincipalSlider) {
            plPrincipalSlider.addEventListener('input', renderPayLaterLab);
        }
        if (plWeeksSlider) {
            plWeeksSlider.addEventListener('input', renderPayLaterLab);
        }

        document.querySelectorAll('.pocket-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const delta = parseInt(btn.getAttribute('data-delta'), 10);
                const result = Logic.transferPocket(pocketState, delta);
                pocketState = result.state;
                lastPocketNoticeKey = result.reason;
                playSfx(result.ok ? 'sfx_koin' : 'sfx_peringatan');
                renderPocket();
            });
        });

        if (pocketResetBtn) {
            pocketResetBtn.addEventListener('click', () => {
                pocketState = { uangSaku: activeAllowance, danaDarurat: 0 };
                lastPocketNoticeKey = 'reset';
                playSfx('sfx_click');
                renderPocket();
            });
        }

        // ------------------------------------------------------------
        // 5. KONTAK HAPE KOS (CHARACTER & MOOD EXPLORER)
        // ------------------------------------------------------------
        let activeChar = 'billa';
        let activeMood = 'senang';

        const contactEls = {
            portrait: document.getElementById('contact-portrait'),
            name: document.getElementById('contact-name'),
            role: document.getElementById('contact-role'),
            quote: document.getElementById('contact-quote'),
            bio: document.getElementById('contact-bio')
        };

        function renderContactExplorer() {
            const profile = contactProfiles[activeChar];
            if (!profile) return;
            const info = profile[currentLang];
            if (contactEls.portrait) {
                contactEls.portrait.src = profile.sprites[activeMood];
                contactEls.portrait.alt = `${info.name} (${activeMood})`;
            }
            if (contactEls.name) contactEls.name.textContent = info.name;
            if (contactEls.role) contactEls.role.textContent = info.role;
            if (contactEls.quote) contactEls.quote.textContent = profile.quotes[currentLang][activeMood];
            if (contactEls.bio) contactEls.bio.textContent = info.bio;

            document.querySelectorAll('.contact-btn').forEach(btn => {
                const on = btn.getAttribute('data-char') === activeChar;
                btn.classList.toggle('active', on);
                btn.setAttribute('aria-pressed', String(on));
            });
            document.querySelectorAll('.mood-btn').forEach(btn => {
                const on = btn.getAttribute('data-mood') === activeMood;
                btn.classList.toggle('active', on);
                btn.setAttribute('aria-pressed', String(on));
            });
        }

        document.querySelectorAll('.contact-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                activeChar = btn.getAttribute('data-char');
                playSfx('sfx_click');
                renderContactExplorer();
            });
        });

        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                activeMood = btn.getAttribute('data-mood');
                playSfx('sfx_click');
                renderContactExplorer();
            });
        });

        // ------------------------------------------------------------
        // 6. RAPOR E-STATEMENT & 4 ENDING EXPLORER
        // ------------------------------------------------------------
        let activeEnding = 'A';
        const endingTabs = [...document.querySelectorAll('.ending-tab-btn')];
        const estatementCard = document.getElementById('estatement-card');

        function renderEstatementExplorer(moveFocus = false) {
            const preset = estatementPresets[currentLang][activeEnding];
            if (!preset) return;
            endingTabs.forEach(tab => {
                const active = tab.getAttribute('data-ending') === activeEnding;
                tab.setAttribute('aria-selected', String(active));
                tab.tabIndex = active ? 0 : -1;
                if (active && moveFocus) tab.focus();
                if (active && estatementCard) {
                    estatementCard.setAttribute('aria-labelledby', tab.id);
                }
            });

            const setText = (id, val) => {
                const el = document.getElementById(id);
                if (el) el.textContent = val;
            };
            setText('estatement-badge', preset.badge);
            setText('estatement-title', preset.title);
            setText('estatement-uang', preset.uang);
            setText('estatement-dana', preset.dana);
            setText('estatement-hutang', preset.hutang);
            setText('estatement-skor', preset.skor);
            setText('estatement-note', preset.note);
        }

        endingTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                activeEnding = tab.getAttribute('data-ending');
                playSfx('sfx_click');
                renderEstatementExplorer(false);
            });
        });
        bindTablistKeyboard(endingTabs, (tab, moveFocus) => {
            activeEnding = tab.getAttribute('data-ending');
            renderEstatementExplorer(moveFocus);
        });

        // ------------------------------------------------------------
        // 7. GITHUB RELEASE ASSET RESOLUTION (.zip & .apk)
        // ------------------------------------------------------------
        const dlWinLink = document.getElementById('dl-win-link');
        const dlAndLink = document.getElementById('dl-and-link');
        const dlWinSub = document.getElementById('dl-win-sub');
        const dlAndSub = document.getElementById('dl-and-sub');
        const RELEASE_DOWNLOAD_PREFIX = 'https://github.com/hyenavia/pay-o-may/releases/download/';
        let latestReleaseLabels = null;

        function formatSizeMb(bytes) {
            if (typeof bytes !== 'number' || bytes <= 0) return '';
            return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
        }

        function applyLatestReleaseLabels() {
            if (!latestReleaseLabels) return;
            const prefix = currentLang === 'en' ? 'Download' : 'Unduh';
            if (dlWinSub && latestReleaseLabels.win) {
                dlWinSub.textContent = `${prefix} ${latestReleaseLabels.win}`;
            }
            if (dlAndSub && latestReleaseLabels.and) {
                dlAndSub.textContent = `${prefix} ${latestReleaseLabels.and}`;
            }
        }

        async function loadLatestReleaseAssets() {
            if (!dlWinLink && !dlAndLink) return;
            try {
                const fetchOptions = {
                    headers: { Accept: 'application/vnd.github+json' },
                    priority: 'low'
                };
                if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
                    fetchOptions.signal = AbortSignal.timeout(5000);
                }

                const response = await fetch('https://api.github.com/repos/hyenavia/pay-o-may/releases/latest', fetchOptions);
                if (!response.ok) return;

                const release = await response.json();
                const assets = Array.isArray(release.assets) ? release.assets : [];
                const tag = typeof release.tag_name === 'string' ? release.tag_name : '';

                const winAsset = assets.find(
                    (a) => typeof a?.name === 'string' && a.name.endsWith('-pc.zip') &&
                        typeof a.browser_download_url === 'string' && a.browser_download_url.startsWith(RELEASE_DOWNLOAD_PREFIX)
                );
                const andAsset = assets.find(
                    (a) => typeof a?.name === 'string' && a.name.endsWith('.apk') &&
                        typeof a.browser_download_url === 'string' && a.browser_download_url.startsWith(RELEASE_DOWNLOAD_PREFIX)
                );

                latestReleaseLabels = {};
                if (winAsset && dlWinLink) {
                    dlWinLink.href = winAsset.browser_download_url;
                    const size = formatSizeMb(winAsset.size);
                    latestReleaseLabels.win = [tag, size ? `(${size})` : ''].filter(Boolean).join(' ');
                }
                if (andAsset && dlAndLink) {
                    dlAndLink.href = andAsset.browser_download_url;
                    const size = formatSizeMb(andAsset.size);
                    latestReleaseLabels.and = [tag, size ? `(${size})` : ''].filter(Boolean).join(' ');
                }

                applyLatestReleaseLabels();
            } catch {
                // Keep default fallback href pointing to GitHub Releases latest page
            }
        }

        // ------------------------------------------------------------
        // 8. LANGUAGE SWITCHER & INITIALIZATION
        // ------------------------------------------------------------
        function setLanguage(lang) {
            if (!translations[lang]) return;
            currentLang = lang;
            safeSet('payomay_lang', lang);
            document.documentElement.lang = lang;

            if (translations[lang].page_title) {
                document.title = translations[lang].page_title;
            }

            document.querySelectorAll('.lang-btn').forEach(btn => {
                const active = btn.getAttribute('data-lang') === lang;
                btn.classList.toggle('active', active);
                btn.setAttribute('aria-pressed', String(active));
            });

            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[lang][key] !== undefined) {
                    el.innerHTML = translations[lang][key];
                }
            });

            renderSfxButton();
            renderVnStage();
            syncLabFromSlider(false);
            renderContactExplorer();
            renderEstatementExplorer(false);
            applyLatestReleaseLabels();
        }

        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                setLanguage(btn.getAttribute('data-lang'));
                playSfx('sfx_click');
            });
        });

        selectLabTab('budget', false);
        syncLabFromSlider(true);
        setLanguage(currentLang);
        loadLatestReleaseAssets();
    });
}
