# 🟧 Portal TI Terpadu & Web-GIS - Kantor SAR Kelas B Cilacap (BASARNAS) ⬜

![Basarnas Official](https://img.shields.io/badge/BASARNAS-Kantor%20SAR%20Cilacap-FF6600?style=for-the-badge&logo=id-indonesia&logoColor=white)
![Status Proyek](https://img.shields.io/badge/Status-Siaga_24_Jam_Operasi-10b981?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Tech_Stack-HTML5%20_%20Vanilla_JS%20_%20Leaflet.js%20_%20Chart.js-0284c7?style=for-the-badge)
![Developer](https://img.shields.io/badge/Developer-Chris%20Teper%20Ferdiyanto-eb5600?style=for-the-badge)

Aplikasi berbasis web modern (*Single Page Application / SPA*) yang dikembangkan oleh **Chris Teper Ferdiyanto** sebagai **Proyek Inovasi Akhir Program Magang Bidang Teknologi Informasi (Bulan ke-6)** di **Kantor Pencarian dan Pertolongan (BASARNAS) Kelas B Cilacap**. 

Portal ini mengintegrasikan pemeliharaan perangkat kantor (Helpdesk), inventarisasi berbasis QR Code (E-Asset), pemantauan jaringan komputer & server (*Network Management System / NMS*), pemetaan telemetri operasi SAR (*Web-GIS*), serta pameran hasil evaluasi kompetensi magang ke dalam satu layar interaktif bergaya **Executive Basarnas Orange & White Theme**.

---

## ✨ Fitur Unggulan & 7 Modul Utama

| No | Modul / Layanan | Deskripsi Keterampilan & Fungsi Utama |
|---|---|---|
| **1** | **📊 Dashboard TI Live** | Pusat statistik KPI real-time memantau total aset, laporan tiket gangguan, persentase keandalan jaringan (99.8%), dan grafik trafik bandwidth LAN menggunakan *Chart.js*. |
| **2** | **📦 E-Asset (Inventaris QR)** | Pendataan digital seluruh server, radio genggam (HT), dan drone SAR. Dilengkapi fitur *QR Code Generator* instan untuk pencetakan stiker label inventaris fisik. |
| **3** | **🎧 Helpdesk & Ticketing** | Layanan penanganan masalah perangkat keras & lunak kantor (*troubleshooting*), memungkinkan pegawai dari divisi TU maupun Operasi melayangkan laporan dengan pelacakan status (*Baru -> Proses -> Selesai*). |
| **4** | **🌐 NMS & Topologi Jaringan** | Simulator monitoring denyut latensi *ping (ms)* secara live pada Router MikroTik, Core Switch Cisco, Server Active Directory, serta diagram topologi jaringan kantor interaktif. |
| **5** | **🗺️ Web-GIS Operasi SAR** | Peta interaktif berbasis *Leaflet.js / OpenStreetMap* yang menjejak koordinat Command Center Cilacap, Pos SAR Majenang & Kebumen, hingga posisi kapal patroli laut **KN SAR Setyaki 224** dan jangkauan *Radio over IP (RoIP)*. |
| **6** | **📖 Buku Saku Digital SOP** | Repositori panduan teknis operasional (*Knowledge Base*) bersistem *accordion & instant search* untuk penanganan koneksi Wi-Fi, cadangan server Linux, serta pengaturan *Video Conference (VCF)* ke Pusdalops Jakarta. |
| **7** | **🧑‍🏫 Presentasi & Laporan Magang** | Modul khusus evaluasi bersama Mentor TI (Bulan ke-6), menampilkan **Salindia Presentasi Interaktif (*Slide Deck*)** yang dapat DINAVIGASI via tombol keyboard, serta **Draf Laporan Resmi Magang (Bab I - V)** siap cetak ber-KOP resmi Basarnas Cilacap. |

---

## 🔊 Fitur Eksklusif v2.0 (Executive Basarnas Mode)
* **Vibrant Orange & Pure White Aesthetics:** Antarmuka dengan kontras tinggi berstandar korporat yang selaras dengan kombinasi warna resmi lambang Negara Republik Indonesia untuk BASARNAS.
* **Web Audio API Sirene Kedaruratan:** Tombol sakelar **SIAGA DARURAT** di bilah atas memancarkan frekuensi audio kedaruratan *Command Center* secara sintetis (*realtime harmonic frequencies*) tanpa memerlukan unduhan berkas MP3 eksternal!
* **Ekspor Berkas CSV & Excel:** Kemampuan mengunduh rekapitulasi data aset inventaris dan log riwayat tiket helpdesk dalam format `.csv` dengan sekali klik.
* **Official Print View:** Media cetak CSS terdedikasi (@media print) yang menyalin tampilan data menjadi lembar resmi ber-KOP Garuda/Basarnas siap tanda tangan Kepala Kantor dan Mentor TI.

---

## 🚀 Cara Menjalankan Secara Lokal (*Quick Start*)

Proyek ini tidak memerlukan proses compile atau dependensi server backend kompleks (*Zero Dependency Setup*), sangat stabil dijalankan pada lingkungan komputer kantor apapun.

1. **Clone repositori ini:**
   ```bash
   git clone https://github.com/christeperferdiyanto571/portal-ti-basarnas-cilacap.git
   ```
2. **Buka direktori folder proyek:**
   ```bash
   cd portal-ti-basarnas-cilacap
   ```
3. **Jalankan Aplikasi:**
   * Cukup klik ganda pada berkas `index.html` menggunakan browser modern (Google Chrome, Microsoft Edge, atau Firefox).
   * Atau gunakan Live Server pada Visual Studio Code untuk pengalaman pengujian terbaik.

---

## 🏛️ Kredit & Identitas Proyek Magang
* **Pengembang / Peserta Magang:** **Chris Teper Ferdiyanto**
* **Instansi Tempat Magang:** Kantor Pencarian dan Pertolongan Kelas B Cilacap (Basarnas)
* **Alamat Kantor:** Jl. Raya Wangon - Cilacap Km 10, Kabupaten Cilacap, Jawa Tengah
* **Unit Kerja Magang:** Bidang Teknologi Informasi & Komunikasi Radio
* **Durasi Pelaksanaan:** Program Magang 6 Bulan (Orientasi Sistem -> Evaluasi Proyek Akhir)
* **Tujuan Akhir:** *Proyek Peningkatan Layanan TI (Proyek Inovasi Bulan ke-6)*

---
*Dibuat oleh Chris Teper Ferdiyanto untuk dedikasi kemanusiaan dan keandalan sistem Teknologi Informasi Pertolongan dan Pencarian Nasional - AVIGNAM JAGAT SAMAGRAM.*
