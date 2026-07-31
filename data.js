// data.js - Pangkalan Data Statis Observasi Kantor SAR Kelas B Cilacap

const BASARNAS_DATA = {
    // 1. DATA INFORMASI UMUM & STATISTIK DASBOR
    office: {
        name: "Kantor Pencarian dan Pertolongan Kelas B Cilacap",
        shortName: "BASARNAS CILACAP",
        address: "Jl. Raya Cilacap - Wangon, Cilacap, Jawa Tengah",
        siagaState: "NORMAL_SIAGA_24", // or "SIAGA_DARURAT"
        networkHealth: "99.8%",
        activeIncidents: 1,
        resolvedTicketsToday: 14
    },

    // 2. DATA ASET TI & INVENTARIS (Bulan ke-1 & ke-6)
    assets: [
        {
            id: "SAR-CLP-SRV-001",
            name: "HP ProLiant DL380 Gen10 Server",
            category: "Server & Jaringan",
            brand: "Hewlett Packard Enterprise",
            location: "Ruang Server Utama (Lantai 2)",
            ipAddress: "192.168.10.10",
            status: "Baik",
            lastMaintenance: "2026-07-15",
            notes: "Domain Controller & File Server Internal"
        },
        {
            id: "SAR-CLP-RTR-002",
            name: "MikroTik Cloud Core Router CCR1036",
            category: "Server & Jaringan",
            brand: "MikroTik",
            location: "Ruang Server Utama (Lantai 2)",
            ipAddress: "192.168.10.1",
            status: "Baik",
            lastMaintenance: "2026-07-20",
            notes: "Gateway Internet & Firewall Utama Kantor"
        },
        {
            id: "SAR-CLP-SWI-003",
            name: "Cisco Catalyst 2960-X 48 Port Switch",
            category: "Server & Jaringan",
            brand: "Cisco",
            location: "Rack Server Komunikasi Command Center",
            ipAddress: "192.168.10.5",
            status: "Baik",
            lastMaintenance: "2026-07-10",
            notes: "Distribusi VLAN Jaringan Command Center"
        },
        {
            id: "SAR-CLP-RAD-004",
            name: "Motorola SLR 1000 Repeater Portable",
            category: "Komunikasi & Radio",
            brand: "Motorola Solutions",
            location: "Gudang Peralatan Komunikasi SAR",
            ipAddress: "192.168.20.15",
            status: "Siaga Operasi",
            lastMaintenance: "2026-07-28",
            notes: "Unit Repeater UHF/VHF Portable untuk Operasi Hutan & Perairan"
        },
        {
            id: "SAR-CLP-RAD-005",
            name: "Icom IC-M804 Marine SSB Radio",
            category: "Komunikasi & Radio",
            brand: "Icom",
            location: "Kapal KN SAR Setyaki 224 (Dermaga Cilacap)",
            ipAddress: "N/A (Marine Band)",
            status: "Baik",
            lastMaintenance: "2026-07-18",
            notes: "Komunikasi Jarak Jauh Maritim Selatan Jawa"
        },
        {
            id: "SAR-CLP-DRN-006",
            name: "DJI Matrice 300 RTK + Thermal Camera",
            category: "Command Center & GIS",
            brand: "DJI Enterprise",
            location: "Ruang Command Center",
            ipAddress: "192.168.50.22",
            status: "Siaga Operasi",
            lastMaintenance: "2026-07-25",
            notes: "Drone Pencarian Udara dengan Pencitraan Termal malam hari"
        },
        {
            id: "SAR-CLP-GPS-007",
            name: "Garmin GPSMAP 66i (InReach Satellite)",
            category: "Command Center & GIS",
            brand: "Garmin",
            location: "Pos SAR Majenang",
            ipAddress: "Satellite Link",
            status: "Baik",
            lastMaintenance: "2026-07-12",
            notes: "Alat navigasi koordinat personel darurat daratan"
        },
        {
            id: "SAR-CLP-PC-008",
            name: "Workstation Dell OptiPlex 7080 Micro",
            category: "Perkantoran",
            brand: "Dell",
            location: "Ruang Bidang Operasi & Siaga",
            ipAddress: "192.168.15.44",
            status: "Baik",
            lastMaintenance: "2026-06-30",
            notes: "Komputer Staf Pembuat Laporan Operasi Harian"
        },
        {
            id: "SAR-CLP-PRT-009",
            name: "Epson EcoTank L5290 Multifunction",
            category: "Perkantoran",
            brand: "Epson",
            location: "Ruang Tata Usaha (TU)",
            ipAddress: "192.168.15.80",
            status: "Perlu Servis",
            lastMaintenance: "2026-05-14",
            notes: "Roller pemanas kertas mulai aus, dalam antrean servis"
        },
        {
            id: "SAR-CLP-VCF-010",
            name: "Poly Studio X50 Video Bar System",
            category: "Command Center & GIS",
            brand: "Polycom / HP",
            location: "Ruang Rapat & Command Center",
            ipAddress: "192.168.30.12",
            status: "Baik",
            lastMaintenance: "2026-07-29",
            notes: "Perangkat Video Conference Siaga dengan Pusat (Pusdalops)"
        }
    ],

    // 3. DATA TIKET HELPDESK (Bulan ke-2 & ke-6)
    tickets: [
        {
            id: "TKT-202607-01",
            reporter: "Bpk. Heriyanto",
            department: "Bidang Operasi & Siaga",
            title: "Koneksi Wi-Fi Lantai 2 Terputus-putus",
            description: "Saat briefing online, koneksi AP_CommandCenter turun frekuensi dan rilis DHCP terus menerus.",
            priority: "Tinggi",
            status: "Proses",
            createdAt: "2026-07-31 08:30 WIB",
            assignedTo: "Tim TI Magang & Teknisi",
            resolution: "Sedang dijadwalkan ulang frekuensi channel pada Access Point Wi-Fi 6 untuk menghindari overlap."
        },
        {
            id: "TKT-202607-02",
            reporter: "Ibu Ratna Dewi",
            department: "Subbagian Administrasi & TU",
            title: "Printer Epson L5290 Tidak Menarik Kertas (Paper Jam)",
            description: "Kertas tersangkut di roller tengah saat mencetak surat surat rekap kepegawaian.",
            priority: "Sedang",
            status: "Baru",
            createdAt: "2026-07-31 10:15 WIB",
            assignedTo: "Tim Helpdesk TI",
            resolution: "-"
        },
        {
            id: "TKT-202607-03",
            reporter: "Kapten M. Irvan",
            department: "Komandan KN SAR Setyaki 224",
            title: "Update Peta Bathymetry Navigasi di PC Anjungan",
            description: "Mohon instalasi dan pembaruan database peta laut terbaru pada komputer operasional kapal.",
            priority: "Tinggi",
            status: "Selesai",
            createdAt: "2026-07-30 14:00 WIB",
            assignedTo: "Spesialis GIS & Komunikasi",
            resolution: "Database peta NOAA & Dishidros telah di-copy dan diuji berhasil pada PC Anjungan."
        },
        {
            id: "TKT-202607-04",
            reporter: "Agus Setyawan",
            department: "Pos SAR Majenang",
            title: "Akses VPN ke File Server Pusat Cilacap Terhalang",
            description: "Tidak bisa membuka folder //192.168.10.10/DataOperasional dari koneksi modem remote Pos Majenang.",
            priority: "Sedang",
            status: "Selesai",
            createdAt: "2026-07-29 09:20 WIB",
            assignedTo: "Administrator Jaringan & Server",
            resolution: "IP Public modem Pos Majenang mengalami dinamisasi; protokol kredensial VPN PPTP/L2TP telah diperbarui."
        }
    ],

    // 4. DATA MONITORING JARINGAN & SERVER (Bulan ke-3 & ke-4)
    networkNodes: [
        {
            id: "ROUTER_MAIN",
            name: "Router MikroTik CCR1036 (Gateway)",
            ip: "192.168.10.1",
            type: "Router",
            uptime: "48 Hari, 14 Jam",
            basePing: 2,
            status: "ONLINE",
            load: "28%",
            desc: "Pintu gerbang internet Fiber Optic 200 Mbps + Backup Radio Wireless"
        },
        {
            id: "SERVER_DC",
            name: "Server Windows AD & File Sharing",
            ip: "192.168.10.10",
            type: "Server",
            uptime: "120 Hari, 5 Jam",
            basePing: 3,
            status: "ONLINE",
            load: "45%",
            desc: "Pengelolaan otorisasi pengguna kantor & backup repositori file magang"
        },
        {
            id: "SERVER_GIS",
            name: "Server Linux Ubuntu (GIS & Web Ops)",
            ip: "192.168.10.15",
            type: "Server",
            uptime: "65 Hari, 19 Jam",
            basePing: 2,
            status: "ONLINE",
            load: "32%",
            desc: "Menjalankan database koordinat SAR dan pemantauan maritim lokal"
        },
        {
            id: "CORE_SWITCH",
            name: "Switch Core Cisco Catalyst 2960",
            ip: "192.168.10.5",
            type: "Switch",
            uptime: "180 Hari, 2 Jam",
            basePing: 1,
            status: "ONLINE",
            load: "18%",
            desc: "Pusat transmisi LAN kabel 1 Gbps menuju seluruh divisi kantor"
        },
        {
            id: "AP_CMD_CENTER",
            name: "Access Point Wi-Fi Command Center",
            ip: "192.168.10.30",
            type: "Wireless",
            uptime: "14 Hari, 8 Jam",
            basePing: 6,
            status: "ONLINE",
            load: "64%",
            desc: "Jaringan nirkabel kecepatan tinggi untuk staf siaga 24 jam & monitor konferensi"
        },
        {
            id: "AP_KANTOR_UTAMA",
            name: "Access Point Wi-Fi Gedung Utama",
            ip: "192.168.10.31",
            type: "Wireless",
            uptime: "14 Hari, 8 Jam",
            basePing: 5,
            status: "ONLINE",
            load: "40%",
            desc: "Layanan konektivitas untuk ruang staf Administrasi, TU, dan tamu"
        },
        {
            id: "RADIO_IP_TOWER",
            name: "RoIP Gateway Repeater Tower Cilacap",
            ip: "192.168.20.1",
            type: "Telemetry",
            uptime: "30 Hari, 11 Jam",
            basePing: 12,
            status: "ONLINE",
            load: "22%",
            desc: "Penghubung komunikasi pancar ulang Radio VHF/UHF menuju sistem jaringan komputer (RoIP)"
        }
    ],

    // 5. DATA TITIK GEOGRAFIS WILAYAH SAR CILACAP (Bulan ke-5)
    gisLocations: [
        {
            id: "HQ_CLP",
            name: "Kantor SAR Kelas B Cilacap (Command Center)",
            coords: [-7.674987, 109.053896],
            type: "HQ",
            status: "SIAGA 24 JAM",
            description: "Markas Komando & Pusat Data TI Basarnas Cilacap. Fasilitas Command Center terintegrasi RoIP & Web-GIS.",
            signalStrength: "99% (Excellent)"
        },
        {
            id: "POS_MAJENANG",
            name: "Pos SAR Majenang (Wilayah Barat/Daratan)",
            coords: [-7.297430, 108.761024],
            type: "POS_SAR",
            status: "SIAGA DARATAN",
            description: "Unit merespon kedaruratan di wilayah Majenang, Brebes Selatan, dan Cilacap Barat. Terhubung via VPN & Radio Repeater.",
            signalStrength: "88% (Good)"
        },
        {
            id: "POS_KEBUMEN",
            name: "Pos SAR Kebumen (Wilayah Timur/Pantai Selatan)",
            coords: [-7.669894, 109.658252],
            type: "POS_SAR",
            status: "SIAGA MARITIM & DARAT",
            description: "Posko pemantau pesisir pantai timur Cilacap hingga Kebumen. Dilengakapi mobile repeater dan sarana evakuasi.",
            signalStrength: "91% (Good)"
        },
        {
            id: "SHIP_SETYAKI",
            name: "KN SAR Setyaki 224 (Kapal Patroli & Evakuasi)",
            coords: [-7.745421, 109.012543], // Sekitar Pelabuhan Tanjung Inten / Teluk Penyu
            type: "SHIP",
            status: "BERSANDAR (READY TO DEPLOY)",
            description: "Kapal Negara (KN) khusus pencarian maritim di pesisir peselatan Samudra Hindia. Terpasang Marine SSB Radio & AIS Tracker.",
            signalStrength: "95% (VHF Marine Band)"
        },
        {
            id: "SIM_INCIDENT_01",
            name: "Titik Pemantauan & Siaga Operasi (Nusa Kambangan Selatan)",
            coords: [-7.785210, 108.914561],
            type: "INCIDENT_ALERT",
            status: "SIMULASI LATIHAN GABUNGAN",
            description: "Titik koordinat pemantauan arus pasang laut dan gelombang tinggi. Pemantauan via Drone DJI Matrice 300 RTK.",
            signalStrength: "76% (Repeater Portable Link)"
        }
    ],

    // 6. BUKU SAKU SOP / KNOWLEDGE BASE (Bulan ke-6 / Proyek Akhir)
    sops: [
        {
            id: "SOP-KOM-01",
            title: "SOP Pengoperasian dan Pemasangan Repeater Portable di Lapangan (Operasi SAR)",
            category: "Komunikasi & Radio (Bulan ke-5)",
            author: "Tim TI & Komunikasi Basarnas Cilacap",
            updatedAt: "Juli 2026",
            steps: [
                "<b>1. Pemeriksaan Fisik & Daya:</b> Pastikan baterai aki dry-cell / baterai lithium portable terisi minimal 85% sebelum keberangkatan dari gudang komunikasi Kantor SAR Cilacap.",
                "<b>2. Pemilihan Lokasi Elevasi:</b> Di lokasi operasi (misal hutan atau pesisir), letakkan tiang antena repeater pada titik tertinggi yang bebas dari penghalang tebing atau struktur logam padat.",
                "<b>3. Perakitan Antena Omnidirectional / Yagi:</b> Sambungkan konektor kabel koaksial N-Male ke port antena pada modul Repeater Motorola SLR 1000. Kencangkan baut pengaman agar tahan angin.",
                "<b>4. Sinkronisasi Frekuensi Operasi:</b> Nyalakan power switch. Verifikasi indikator lampu hijau menyala tenang (solid green). Lakukan uji panggilan (Radio Check) pada channel frekuensi Basarnas Lokal bersama Command Center Cilacap atau KN SAR Setyaki.",
                "<b>5. Pemantauan Suhu & Baterai:</b> Selama operasi berlangsung 24 jam, cek tegangan voltmeter repeater secara berkala. Jika turun di bawah 11.8V, hubungkan generator solar panel atau ganti aki cadangan."
            ]
        },
        {
            id: "SOP-NET-02",
            title: "SOP Troubleshooting Gangguan Jaringan LAN dan Wireless (Helpdesk TI)",
            category: "Administrasi Jaringan (Bulan ke-2 & ke-3)",
            author: "Divisi Helpdesk & Infrastruktur TI",
            updatedAt: "Juli 2026",
            steps: [
                "<b>1. Diagnosis Awal (L2/L3 Check):</b> Ketika pegawai melaporkan putus koneksi, lakukan periksa lampu indikator port Ethernet pada PC atau status signal Wi-Fi pada laptop pelapor.",
                "<b>2. Pengujian Ping ke Gateway:</b> Buka terminal/CMD, jalankan perintah <code>ping 192.168.10.1</code> (Router MikroTik) dan <code>ping 8.8.8.8</code>. Jika ke router putus, masalah ada di segmen lokal/switch.",
                "<b>3. Verifikasi Alokasi DHCP IP:</b> Jalankan perintah <code>ipconfig /renew</code> atau pastikan IP address pegawai masuk ke dalam range subnet yang benar sesuai VLAN ruangan (misal 192.168.10.x atau 15.x).",
                "<b>4. Pemeriksaan Load Access Point:</b> Jika gangguan terjadi serentak di satu ruangan (misal Command Center), buka halaman NMS / dasbor pengelola Aruba/Cisco. Lakukan restart lembut (soft reboot) pada titik Access Point yang bermasalah atau mengalami kelebihan koneksi aktif.",
                "<b>5. Pencatatan Tiket Solusi:</b> Update status laporan pada aplikasi Portal TI Terpadu dari 'Diproses' menjadi 'Selesai', tulis resep penanganan untuk rekam jejak bulanan magang."
            ]
        },
        {
            id: "SOP-SRV-03",
            title: "SOP Prosedur Pencadangan (Backup) Data Operasional & Server Windows/Linux",
            category: "Server & Keamanan Informasi (Bulan ke-4)",
            author: "Administrator Server Kantor SAR Cilacap",
            updatedAt: "Juni 2026",
            steps: [
                "<b>1. Penjadwalan Otomatis (Cron / Task Scheduler):</b> Sistem cadangan dijatuhkan setiap hari Jumat pukul 21:00 WIB untuk folder repositori laporan operasi SAR dan dokumen administrasi kantor.",
                "<b>2. Eksekusi Script Backup Kriptografi:</b> Backup dilakukan dengan kompresi ZIP berenkripsi menuju External NAS storage dan salinan sekunder di Server Linux Debian (192.168.10.15).",
                "<b>3. Verifikasi Integritas File (Checksum):</b> Setelah proses selesai, operator TI wajib menguji pembuktian bongkar ulang (restore test) pada minimal 2 file secara acak untuk mencegah korupsi data cadangan.",
                "<b>4. Manajemen Retensi Arsip:</b> File backup mingguan disimpan selama 6 bulan berlalu. Data tahunan diarsip ke dalam cold storage / Blu-Ray Disc standar pemerintahan (ARSIP NASIONAL).",
                "<b>5. Pemeriksaan Firewall & Audit Log:</b> Bersamaan dengan rutinitas backup, tinjau catatan akses ilegal pada Firewall MikroTik (Port Scan / Brute Force RDP) dan blokir IP luar yang meragukan."
            ]
        },
        {
            id: "SOP-VCF-04",
            title: "SOP Konfigurasi Cepat Video Conference Darurat Command Center dengan Pusdalops Pusat",
            category: "Dukungan Operasi SAR (Bulan ke-5)",
            author: "Tim Command Center & Siaga",
            updatedAt: "Juli 2026",
            steps: [
                "<b>1. Menyalakan Sistem Utama Ruang Rapat:</b> Aktifkan TV Monitor Layar Ganda 75 inch dan sistem Poly Studio X50 Video Bar di ruang Command Center Cilacap 15 menit sebelum rapat koordinasi dimulai.",
                "<b>2. Pengecekan Jalur Audio & Mikrofon Meja:</b> Pastikan lampu indikator pada sistem mikrofon gantung dan gooseneck meja siaga berwarna biru jernih (tidak bisu/mute) serta tes kejernihan suara speaker akustik.",
                "<b>3. Konektivitas Khusus Kecepatan Tinggi:</b> Gunakan jalur kabel LAN dedicated (VLAN Command Center 192.168.30.x) yang memiliki aturan Prioritas Bandwidth (QoS) pada Router MikroTik agar video tidak patah-patah saat koordinasi dengan Basarnas Pusat di Jakarta.",
                "<b>4. Uji Integrasi Kamera Telekonferensi & Peta GIS:</b> Sambungkan output display dari komputer GIS ke saluran masukan HDMI Content Share pada sistem video conference agar pimpinan SAR dapat menayang pilar peta operasi terumbu/perairan secara akurat kepada Pusdalops.",
                "<b>5. Siaga Petugas Magang TI Selama Rapat:</b> Satu personel magang/teknisi TI wajib bersiap di ruang kontrol belakang selama telekonferensi berjalan untuk mengatasi potensi ketidakstabilan koneksi secara instan."
            ]
        }
    ]
};
