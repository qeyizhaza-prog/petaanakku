# PRD v1.0 — Peta Anakku
**Tagline:** *Kenali Karakter, Gaya Belajar & Potensi Unik Anak Anda Lewat HP*  
**Arsitektur:** Mobile-First Web App (Privacy-First, 100% Client-Side Processing)  
**Target Deployment:** Vercel, Cloudflare Pages, atau Shared Hosting (cPanel Static Build)

---

## 1. Ringkasan Produk & Tujuan
**Peta Anakku** adalah Web App berbasis browser HP yang membantu orang tua mengenali kecenderungan karakter, gaya belajar, dan potensi bakat anak secara cepat, visual, dan menyenangkan menggunakan pendekatan **Multi-Method Fusion** (gabungan 4 pilar + kalibrasi observasi singkat):

1. **Bentuk Wajah (AI Face Geometry — 100% Lokal di HP)**
2. **Scan Pola Sidik Jari / Dermatoglifi (Kamera Belakang HP + Auto Anti-Blur & Panduan Jarak/Cahaya)**
3. **Tanggal Lahir (Numerologi *Life Path* + Tahap Usia Tumbuh Kembang)**
4. **Nama Lengkap (*Expression / Destiny Profile*)**
5. **Nama Panggilan (*Daily Persona & Harmony Score*)**
6. *(Kalibrasi Cepat)* **6 Pertanyaan Visual Observasi Orang Tua (Gaya Belajar VAK)**

> [!IMPORTANT]
> **Keunggulan Privasi Utama:** Foto wajah dan scan sidik jari anak diproses **100% lokal di browser HP** (WASM/WebGL). Tidak ada data biometrik yang diunggah atau disimpan di server — gambar langsung dibuang dari memori setelah pola selesai diekstrak.

---

## 2. Alur Pengguna (*Mobile-First User Flow*)

```mermaid
flowchart LR
    A["1. Beranda & Privasi"] --> B["2. Data Anak\n(Nama Lengkap, Panggilan, Tgl Lahir)"]
    B --> C["3. Foto Wajah Anak\n(Kamera HP / Galeri + Deteksi Bentuk Wajah)"]
    C --> D["4. Cek Cepat Orang Tua\n(6 Pilihan Visual 1 Menit)"]
    D --> E["5. Hasil Peta Anakku\n(Radar 5 Dimensi + Saran Skill & Profesi + Download PNG/PDF)"]
```

1. **Layar 1 — Beranda:** Penjelasan singkat 4 pilar, badge privasi *"Foto diproses lokal di HP"*, dan tombol utama **Mulai Petakan Potensi Anak**.
2. **Layar 2 — Identitas Anak:**
   * Input **Nama Lengkap Anak**
   * Input **Nama Panggilan Sehari-hari**
   * Input **Tanggal Lahir** (otomatis menghitung usia & kategori tahap perkembangan: *Balita 2–5 thn*, *SD Awal 6–9 thn*, *SD Akhir 10–12 thn*, *Remaja 13–17 thn*)
   * Pilih **Jenis Kelamin** (untuk penyesuaian tema warna kartu laporan)
3. **Layar 3 — Scan / Upload Foto Wajah Anak:**
   * Opsi **Ambil dari Kamera HP** atau **Pilih dari Galeri** (dengan bingkai panduan oval wajah).
   * **MediaPipe Face Landmarker** berjalan lokal di browser HP, mendeteksi 468 titik wajah, dan mengukur 4 rasio utama:
     * Lebar Dahi (*forehead width*)
     * Lebar Tulang Pipi (*cheekbone width*)
     * Lebar Rahang (*jawline width*)
     * Panjang Wajah (*face length*)
   * Mengklasifikasikan bentuk wajah menjadi salah satu dari 5 kategori: **Oval**, **Bulat**, **Kotak**, **Hati (Segitiga)**, atau **Persegi Panjang**.
   * *Fallback:* Jika foto kurang jelas atau orang tua memilih melewati foto, pengguna tetap bisa memilih bentuk wajah secara manual atau melanjutkan dengan pilar lainnya.
4. **Layar 3B — Scan Pola Sidik Jari / Dermatoglifi (Kamera Belakang HP + Auto Quality Check):**
   * **Deteksi Blur Otomatis (*Laplacian Variance*):** Menganalisa ketajaman area ujung jari secara real-time di Canvas dengan indikator warna live: *Merah (Buram — tahan jari & atur jarak)* → *Kuning (Hampir Fokus)* → *Hijau (Tajam — Auto-Capture / Siap Jepret)*.
   * **Panduan Jarak Ideal (8–12 cm):** Overlay bingkai jari (*Finger Guide Frame*) di tengah layar + pengecekan proporsi area jari agar kamera fokus tajam (tidak terlalu dekat/jauh).
   * **Panduan Cahaya & Lampu Flash/Torch:** Sensor *Luminance* real-time memberi peringatan jika terlalu gelap (`< 65 luma`) atau terlalu silau (`> 215 luma`), lengkap dengan tombol **Flash/Torch** agar alur sidik jari anak yang halus terlihat kontras.
   * **Klasifikasi & Fallback:** Klasifikasi pola dasar **Arch**, **Loop**, **Whorl** (dengan opsi pilih manual / lewati jika kamera HP tidak mendukung fokus dekat).
4. **Layar 4 — Kalibrasi Cepat Orang Tua (6 Pertanyaan Visual, ~1 Menit):**
   * 6 pertanyaan ringan bergambar tentang kebiasaan anak (cara mengingat pelajaran, gaya bermain, reaksi saat diberi tugas baru) untuk menentukan **Gaya Belajar Dominan (Visual, Auditori, atau Kinestetik)** agar rekomendasi belajar sangat akurat.
5. **Layar 5 — Halaman Hasil & Kartu Laporan Peta Anakku:**
   * **Profil Arketipe Utama & Pendukung** (mis. *Sang Eksplorator Kreatif*, *Sang Pemikir Analitis*, *Sang Penggerak Aktif*, *Sang Komunikator Hangat*, *Sang Perancang Teliti*).
   * **Grafik Radar 5 Dimensi Potensi:**
     1. Analitis & Logika
     2. Kreativitas & Imajinasi
     3. Kepemimpinan & Aksi
     4. Sosial & Empati
     5. Ketelitian & Struktur
   * **Rincian 4 Pilar Analisa:**
     * Hasil Bentuk Wajah & kesan karakter visual
     * Hasil Tanggal Lahir (*Life Path* + fase usia)
     * Hasil Nama Lengkap (*Expression Number* & arah bakat)
     * Hasil Nama Panggilan (*Daily Energy* + **Harmony Score %** kecocokan nama panggilan dengan nama lengkap & tanggal lahir)
   * **Panduan Praktis Orang Tua (Sesuai Usia):**
     * Gaya belajar paling efektif di rumah
     * Cara memuji & memotivasi anak
     * Rekomendasi hobi / kegiatan / ekstrakurikuler
   * **Saran Mengasah Skill & Arah Profesi (*Skill Roadmap & Career Pathway*):**
     * **Prioritas Skill untuk Diasah:** 3–5 *core skills* (hard & soft skills) sesuai dimensi terkuat + 1–2 *balancing skills* dari dimensi terendah agar tumbuh kembang tetap seimbang.
     * **Rekomendasi Latihan Bertahap Sesuai Usia:** Panduan stimulasi konkret berdasarkan fase usia (*Balita*, *SD Awal*, *SD Akhir*, *Remaja*) dan gaya belajar (VAK), termasuk **Tantangan 30 Hari di Rumah** (aktivitas mikro 15–30 menit/minggu).
     * **Eksplorasi Arah Profesi (Top 5 + Profesi Hibrida):** Pemetaan klaster karier & contoh profesi masa depan yang selaras dengan kombinasi 2 dimensi terkuat anak, lengkap dengan alasan kecocokan (*"Kenapa cocok?"*) serta rekomendasi ekstrakurikuler / minat jurusan (untuk SD Akhir & Remaja).
   * **Tombol Download Kartu Profil (PNG) & Laporan Lengkap (PDF)** dengan foto anak yang sudah di-crop rapi (termasuk ringkasan peta skill & arah profesi).

---

## 3. Mesin Perhitungan (*Deterministic Scoring Engine*)

Agar hasil selalu **konsisten** (input yang sama selalu menghasilkan laporan yang sama, bukan acak):

| Pilar | Metode Perhitungan | Bobot ke 5 Dimensi |
| :--- | :--- | :---: |
| **Bentuk Wajah** | Rasio 468 landmark wajah (MediaPipe) → 5 tipe bentuk wajah | 15% |
| **Pola Sidik Jari (Dermatoglifi)** | Scan kamera belakang (auto anti-blur + panduan jarak/cahaya) → *Arch / Loop / Whorl* | 20% |
| **Tanggal Lahir** | Pythagorean *Life Path Number* (1–9, 11, 22, 33) + tahap usia | 20% |
| **Nama Lengkap** | Pythagorean *Expression Number* (seluruh huruf A–Z) | 15% |
| **Nama Panggilan** | Pythagorean *Daily Energy* + *Harmony Score* (0%–100%) | 15% |
| **Observasi Orang Tua** | 6 pertanyaan kebiasaan & gaya belajar (VAK) | 15% |

* **Harmony Score Nama (`0% – 100%`):** Mengukur keselarasan elemen angka antara **Nama Panggilan**, **Nama Lengkap**, dan **Tanggal Lahir**.

---

## 3B. Fitur Saran Mengasah Skill & Arah Profesi (*Skill & Career Engine*)

Modul `skillCareerEngine.ts` mengolah **Top 2 Dimensi Potensi (Primer + Sekunder)**, **Arketipe Utama**, **Gaya Belajar (VAK)**, dan **Fase Usia Anak** secara deterministik untuk menghasilkan rekomendasi pengembangan diri yang praktis dan bertahap:

### 1. Pemetaan Dimensi ke Skill & Arah Profesi
| Dimensi Dominan (Arketipe) | Skill Inti untuk Diasah | Contoh Arah Profesi & Karier |
| :--- | :--- | :--- |
| **Analitis & Logika** (*Sang Pemikir Analitis*) | *Problem solving*, berpikir komputasional, riset, analisis data & logika | Software / AI Engineer, Data Scientist, Dokter / Peneliti, Arsitek Sistem, Analis Keuangan |
| **Kreativitas & Imajinasi** (*Sang Eksplorator Kreatif*) | Desain visual, *storytelling*, berpikir divergen, eksplorasi karya | UI/UX & Product Designer, Arsitek, Animator / Sutradara, Game Designer, Kreator Konten |
| **Kepemimpinan & Aksi** (*Sang Penggerak Aktif*) | Pengambilan keputusan, manajemen proyek, negosiasi, kewirausahaan | Entrepreneur / Founder, Product / Project Manager, Diplomat / Pengacara, Pelatih / Atlet |
| **Sosial & Empati** (*Sang Komunikator Hangat*) | Komunikasi persuasif, *public speaking*, kolaborasi, kecerdasan emosional | Psikolog / Konselor, Pendidik / Dosen, Tenaga Kesehatan, PR / Community Strategist, People Leader |
| **Ketelitian & Struktur** (*Sang Perancang Teliti*) | Perencanaan sistematis, akurasi detail, manajemen kualitas, literasi finansial | Akuntan / Auditor, Insinyur Sipil / Elektro, Cybersecurity / QA Analyst, Apoteker, Perencana Kota |

* **Profesi Hibrida (*Cross-Dimension Matching*):** Sistem menggabungkan dimensi #1 dan #2 untuk memunculkan profesi lintas-bidang (contoh: *Analitis + Kreativitas* → Product Designer / Game Developer / Arsitek; *Kepemimpinan + Sosial* → Social Entrepreneur / Educator Leader; *Analitis + Ketelitian* → Cybersecurity / Data Engineer).
* **Skill Penyeimbang (*Balancing Skill*):** Mengambil 1–2 skill dari dimensi dengan skor terendah agar orang tua tetap menstimulasi area yang perlu diperkuat tanpa menekan anak.

### 2. Penyesuaian Saran Mengasah Skill per Fase Usia
* **Balita (2–5 thn):** Fokus bermain sensorik, eksplorasi motorik halus/kasar, bercerita, dan pembiasaan rasa ingin tahu (tanpa beban akademik).
* **SD Awal (6–9 thn):** Eksperimen sederhana di rumah, proyek kreatif mini, permainan logika/strategi, dan pengenalan ekstrakurikuler dasar.
* **SD Akhir (10–12 thn):** Proyek mandiri terstruktur, klub/komunitas minat, literasi digital/teknis dasar, dan latihan presentasi/kolaborasi.
* **Remaja (13–17 thn):** Pembuatan portofolio mini, kursus/bootcamp terarah, *mentoring* profesi, serta pemetaan minat jurusan SMA/SMK hingga perguruan tinggi.
* **Tantangan 30 Hari di Rumah (*30-Day Skill Challenge*):** 4 misi mingguan praktis (15–30 menit/sesi) yang disesuaikan dengan gaya belajar dominan anak (Visual, Auditori, atau Kinestetik).

---

## 4. Tech Stack & Struktur Proyek (Siap Vercel & Shared Hosting)

* **Framework:** Vite + React + TypeScript (menghasilkan static bundle di `dist/` — bisa langsung jalan di **Vercel** maupun di-upload ke `public_html/` **Shared Hosting cPanel** tanpa butuh VPS!).
* **Styling:** Tailwind CSS (desain mobile-first modern, cerah, ramah keluarga).
* **AI Deteksi Wajah Lokal:** `@mediapipe/tasks-vision` (*FaceLandmarker*).
* **Visualisasi Grafik:** SVG Radar Chart custom (ringan, tajam saat di-export ke PNG/PDF).
* **Export Kartu & Laporan:** `html2canvas` + `jsPDF`.
* **Penyimpanan Riwayat Lokal (Opsional):** `localStorage` di browser HP orang tua (tanpa database server, atau bisa dihubungkan ke Supabase nanti jika ingin fitur akun/pembayaran).

---

## 5. Etika, Privasi & Disclaimer Wajib
1. **Badge Privasi Transparan:** Menampilkan keterangan jelas di layar upload foto bahwa *"Foto anak diproses 100% di HP Anda, tidak diunggah dan tidak disimpan di server mana pun."*
2. **Disclaimer Edukatif & Arah Profesi:** Dicantumkan di bagian bawah halaman hasil dan PDF bahwa *Peta Anakku adalah alat bantu pengenalan potensi, inspirasi mengasah skill, dan eksplorasi arah profesi anak — bukan diagnosis medis/psikologis klinis maupun batasan kaku atas cita-cita anak, karena bakat terus berkembang seiring usia dan stimulasi.*
3. **Tanpa Merek Terdaftar:** Tidak menggunakan nama atau istilah milik merek pihak ketiga (seperti STIFIn).

---

## 6. Rencana Implementasi (MVP Phase 1)
1. Inisialisasi proyek `peta-anakku` (Vite + React + TypeScript + Tailwind).
2. Buat modul `numerologyEngine.ts` (Tanggal Lahir, Nama Lengkap, Nama Panggilan, Harmony Score, Fase Usia), `fusionEngine.ts` (5 Dimensi & Arketipe), dan `skillCareerEngine.ts` (Saran Mengasah Skill per usia, Tantangan 30 Hari, & Pemetaan Arah Profesi + Profesi Hibrida).
3. Integrasikan `faceShapeAnalyzer.ts` berbasis MediaPipe Face Landmarker di browser HP (dengan panduan kamera + fallback manual).
4. Bangun 5 layar mobile-first + SVG Radar Chart + Kartu Laporan siap download PNG/PDF.
5. Uji responsivitas di viewport HP (`390×844`) dan verifikasi `npm run build`.
