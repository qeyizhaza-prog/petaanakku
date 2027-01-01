import type {
  AgeRoadmapPhase,
  AgeStage,
  CareerSuggestion,
  DimensionKey,
  DimensionScores,
  LearningStyle,
  SkillCareerPlan,
  SkillItem,
  WeeklyChallenge,
} from './types';

export const DIMENSION_LABELS: Record<DimensionKey, string> = {
  analitis: 'Analitis & Logika',
  kreativitas: 'Kreativitas & Imajinasi',
  kepemimpinan: 'Kepemimpinan & Aksi',
  sosial: 'Sosial & Empati',
  ketelitian: 'Ketelitian & Struktur',
};

const CORE_SKILLS_BY_DIM: Record<DimensionKey, SkillItem[]> = {
  analitis: [
    {
      name: 'Problem Solving & Berpikir Kritis',
      category: 'Soft Skill',
      why: 'Mengoptimalkan naluri anak dalam memecahkan teka-teki dan mencari sebab-akibat.',
    },
    {
      name: 'Berpikir Komputasional & Logika',
      category: 'Hard Skill',
      why: 'Melatih kemampuan memecah masalah kompleks menjadi langkah sistematis.',
    },
    {
      name: 'Riset & Eksperimen Sederhana',
      category: 'Hard Skill',
      why: 'Menyalurkan rasa ingin tahu mendalam menjadi temuan berbasis bukti.',
    },
    {
      name: 'Analisis Data & Pola',
      category: 'Hard Skill',
      why: 'Mengasah kepekaan membaca angka, grafik, dan hubungan antar konsep.',
    },
  ],
  kreativitas: [
    {
      name: 'Desain Visual & Estetika',
      category: 'Hard Skill',
      why: 'Menyalurkan imajinasi anak ke dalam karya visual, sketsa, dan komposisi warna.',
    },
    {
      name: 'Storytelling & Ekspresi Ide',
      category: 'Soft Skill',
      why: 'Membantu anak menuangkan gagasan orisinal lewat cerita, tulisan, atau media kreatif.',
    },
    {
      name: 'Berpikir Divergen (Design Thinking)',
      category: 'Soft Skill',
      why: 'Mengasah kemampuan menemukan banyak solusi unik untuk satu tantangan.',
    },
    {
      name: 'Produksi Karya Digital / Kriya',
      category: 'Hard Skill',
      why: 'Mengubah ide abstrak menjadi karya nyata (ilustrasi, video, kerajinan, prototipe).',
    },
  ],
  kepemimpinan: [
    {
      name: 'Pengambilan Keputusan & Inisiatif',
      category: 'Soft Skill',
      why: 'Mengarahkan keberanian anak agar terlatih menimbang risiko dan solusi.',
    },
    {
      name: 'Manajemen Proyek & Target',
      category: 'Hard Skill',
      why: 'Melatih anak menyusun langkah kerja, membagi peran, dan menuntaskan target.',
    },
    {
      name: 'Negosiasi & Komunikasi Asertif',
      category: 'Soft Skill',
      why: 'Membantu anak memimpin dengan mengajak dan meyakinkan, bukan memaksa.',
    },
    {
      name: 'Literasi Kewirausahaan Dasar',
      category: 'Hard Skill',
      why: 'Mengenalkan konsep nilai, peluang, dan pengelolaan sumber daya sejak dini.',
    },
  ],
  sosial: [
    {
      name: 'Komunikasi Persuasif & Public Speaking',
      category: 'Hard Skill',
      why: 'Mengasah kemampuan berbicara di depan umum secara hangat dan meyakinkan.',
    },
    {
      name: 'Kecerdasan Emosional & Empati',
      category: 'Soft Skill',
      why: 'Memperkuat kepekaan anak dalam memahami perasaan diri sendiri dan orang lain.',
    },
    {
      name: 'Kolaborasi & Mediasi Tim',
      category: 'Soft Skill',
      why: 'Menjadikan anak perekat tim yang mampu menjembatani perbedaan pendapat.',
    },
    {
      name: 'Bahasa Asing & Komunikasi Lintas Budaya',
      category: 'Hard Skill',
      why: 'Memperluas jangkauan komunikasi anak dengan dunia global.',
    },
  ],
  ketelitian: [
    {
      name: 'Perencanaan Sistematis & Manajemen Waktu',
      category: 'Soft Skill',
      why: 'Memaksimalkan kekuatan anak dalam menyusun jadwal, urutan, dan prioritas.',
    },
    {
      name: 'Akurasi Detail & Kontrol Kualitas',
      category: 'Hard Skill',
      why: 'Mengasah ketajaman mengecek detail kecil dan memastikan hasil kerja rapi.',
    },
    {
      name: 'Literasi Finansial & Pengelolaan Data',
      category: 'Hard Skill',
      why: 'Melatih kebiasaan mencatat, menghitung, dan mengelola anggaran sederhana.',
    },
    {
      name: 'Ketekunan & Dokumentasi Terstruktur',
      category: 'Soft Skill',
      why: 'Membantu anak menyelesaikan proyek jangka panjang dengan standar tinggi.',
    },
  ],
};

const BALANCING_SKILLS_BY_DIM: Record<DimensionKey, SkillItem[]> = {
  analitis: [
    {
      name: 'Latihan Logika & Sebab-Akibat Ringan',
      category: 'Penyeimbang',
      why: 'Membantu anak melatih pertimbangan logis lewat teka-teki atau permainan strategi ringan.',
    },
    {
      name: 'Bertanya "Mengapa & Bagaimana"',
      category: 'Penyeimbang',
      why: 'Menumbuhkan kebiasaan mengamati cara kerja benda di sekitar tanpa tekanan.',
    },
  ],
  kreativitas: [
    {
      name: 'Eksplorasi Imajinasi Bebas (Tanpa Aturan Kaku)',
      category: 'Penyeimbang',
      why: 'Memberi ruang aman bagi anak untuk mencoba cara baru dan tidak takut salah.',
    },
    {
      name: 'Menggambar atau Membuat Cerita Versi Sendiri',
      category: 'Penyeimbang',
      why: 'Melenturkan pola pikir agar lebih kreatif saat menghadapi kebuntuan.',
    },
  ],
  kepemimpinan: [
    {
      name: 'Keberanian Memilih & Mengambil Keputusan Kecil',
      category: 'Penyeimbang',
      why: 'Melatih rasa percaya diri anak mulai dari pilihan sehari-hari di rumah.',
    },
    {
      name: 'Memimpin Aktivitas Keluarga Mini',
      category: 'Penyeimbang',
      why: 'Memberi pengalaman menyenangkan menjadi penanggung jawab tugas sederhana.',
    },
  ],
  sosial: [
    {
      name: 'Mendengarkan Aktif & Berbagi Cerita',
      category: 'Penyeimbang',
      why: 'Memperkuat koneksi anak dengan teman sebaya dan anggota keluarga.',
    },
    {
      name: 'Kerja Kelompok Kecil (2–3 Orang)',
      category: 'Penyeimbang',
      why: 'Membiasakan kolaborasi dengan nyaman tanpa membuat anak kewalahan.',
    },
  ],
  ketelitian: [
    {
      name: 'Checklist Harian & Merapikan Karya',
      category: 'Penyeimbang',
      why: 'Membantu anak menuntaskan ide-ide hebatnya hingga tahap akhir dengan rapi.',
    },
    {
      name: 'Latihan Fokus 10–15 Menit (Single-Tasking)',
      category: 'Penyeimbang',
      why: 'Melatih konsistensi perhatian secara bertahap agar tidak mudah terdistraksi.',
    },
  ],
};

const AGE_ROADMAPS_BY_DIM: Record<DimensionKey, AgeRoadmapPhase[]> = {
  analitis: [
    {
      stage: 'balita',
      stageLabel: 'Balita (2–5 thn)',
      focusTitle: 'Eksplorasi Pola & Sebab-Akibat',
      activities: [
        'Bermain menyortir bentuk, ukuran, warna, dan puzzle 6–24 keping.',
        'Eksperimen air sederhana (tenggelam vs mengapung) sambil diajak menebak hasilnya.',
        'Membaca buku bergambar bertema alam, binatang, dan cara kerja benda.',
      ],
      parentRole: 'Jawab pertanyaan "kenapa?" anak dengan antusias dan ajak menebak bersama.',
    },
    {
      stage: 'sd_awal',
      stageLabel: 'SD Awal (6–9 thn)',
      focusTitle: 'Logika Permainan & Sains Mini',
      activities: [
        'Permainan catur dasar, tangram, rubik pemula, atau coding unplugged (kartu langkah).',
        'Proyek sains dapur sederhana (gunung meletus soda kue, menanam kecambah dengan catatan harian).',
        'Mengenal logika blok visual seperti ScratchJr atau Lego konstruksi.',
      ],
      parentRole: 'Apresiasi proses berpikir anak, bukan hanya jawaban benar/salah.',
    },
    {
      stage: 'sd_akhir',
      stageLabel: 'SD Akhir (10–12 thn)',
      focusTitle: 'Komputasi, Riset & Proyek Terstruktur',
      activities: [
        'Belajar coding visual/teks awal (Scratch, Python dasar, atau robotika kit).',
        'Ikut klub sains, olimpiade matematika/IPA, atau proyek riset mini bertema lingkungan.',
        'Melatih presentasi data sederhana menggunakan tabel dan grafik.',
      ],
      parentRole: 'Bantu anak memetakan masalah nyata di sekitar untuk dipecahkan lewat proyek mini.',
    },
    {
      stage: 'remaja',
      stageLabel: 'Remaja (13–17 thn)',
      focusTitle: 'Portofolio Teknologi, Riset & Pemetaan Jurusan',
      activities: [
        'Membangun portofolio aplikasi, analisis data, atau karya ilmiah remaja (KIR).',
        'Mengikuti bootcamp coding/AI, lomba inovasi teknologi, atau mentoring praktisi STEM.',
        'Eksplorasi jurusan SMA/SMK & kuliah: Informatika, Data Science, Kedokteran, Teknik, Aktuaria.',
      ],
      parentRole: 'Berperan sebagai teman diskusi kritis dan fasilitator mentor/komunitas.',
    },
  ],
  kreativitas: [
    {
      stage: 'balita',
      stageLabel: 'Balita (2–5 thn)',
      focusTitle: 'Bermain Sensorik & Imajinasi Bebas',
      activities: [
        'Menggambar bebas, finger painting, plastisin/playdough, dan bermain peran (pretend play).',
        'Mendongeng interaktif: minta anak melanjutkan akhir cerita versinya sendiri.',
        'Eksplorasi musik ritmis dan gerakan bebas mengikuti lagu.',
      ],
      parentRole: 'Hindari mengoreksi bentuk gambar anak; tanyakan cerita di balik karyanya.',
    },
    {
      stage: 'sd_awal',
      stageLabel: 'SD Awal (6–9 thn)',
      focusTitle: 'Karya Mini & Ekspresi Visual',
      activities: [
        'Membuat komik strip 4 kotak, origami, kerajinan daur ulang, atau diorama kardus.',
        'Mengenal alat gambar, fotografi sederhana pakai HP, atau alat musik dasar.',
        'Ekskul menggambar, tari, teater anak, atau kelas kriya kreatif.',
      ],
      parentRole: 'Sediakan "pojok karya" di rumah untuk memajang hasil kreativitas anak.',
    },
    {
      stage: 'sd_akhir',
      stageLabel: 'SD Akhir (10–12 thn)',
      focusTitle: 'Desain Digital & Storytelling Terarah',
      activities: [
        'Belajar desain poster/presentasi (Canva), ilustrasi digital, stop-motion, atau editing video ringan.',
        'Menulis cerpen, blog anak, atau merancang konsep board game buatan sendiri.',
        'Mengikuti lomba desain, karya tulis, atau klub seni/multimedia sekolah.',
      ],
      parentRole: 'Ajarkan anak menggabungkan kreativitas dengan ketuntasan menyelesaikan karya.',
    },
    {
      stage: 'remaja',
      stageLabel: 'Remaja (13–17 thn)',
      focusTitle: 'Portofolio Kreatif & Industri Desain',
      activities: [
        'Membangun portofolio desain UI/UX, ilustrasi, film pendek, arsitektur mini, atau musik.',
        'Mengikuti kelas desain (Figma/Blender/editing) dan proyek kolaborasi tim kreatif.',
        'Eksplorasi jurusan: DKV, Arsitektur, Desain Produk, Film & Animasi, Game Design.',
      ],
      parentRole: 'Dukung anak memahami sisi profesional & nilai ekonomi dari karya kreatif.',
    },
  ],
  kepemimpinan: [
    {
      stage: 'balita',
      stageLabel: 'Balita (2–5 thn)',
      focusTitle: 'Kemandirian & Pilihan Positif',
      activities: [
        'Memberi 2 pilihan terarah setiap hari (mis. pilih baju atau buku cerita sendiri).',
        'Permainan motorik aktif & halang rintang aman di rumah atau taman.',
        'Memberi peran "kapten kecil" untuk merapikan mainan bersama.',
      ],
      parentRole: 'Salurkan energi aktif anak ke tugas konkret agar merasa dipercaya.',
    },
    {
      stage: 'sd_awal',
      stageLabel: 'SD Awal (6–9 thn)',
      focusTitle: 'Inisiatif, Sportivitas & Kerja Tim',
      activities: [
        'Olahraga tim (futsal, basket, bela diri, pramuka) untuk melatih sportivitas dan strategi.',
        'Proyek "market day" mini di rumah/sekolah: merencanakan produk dan menawarkannya.',
        'Melatih memimpin doa, yel-yel, atau permainan kelompok.',
      ],
      parentRole: 'Ajarkan bahwa pemimpin hebat juga mau mendengarkan dan menerima kekalahan dengan lapang.',
    },
    {
      stage: 'sd_akhir',
      stageLabel: 'SD Akhir (10–12 thn)',
      focusTitle: 'Manajemen Proyek Mini & Organisasi',
      activities: [
        'Aktif di kepengurusan kelas, pramuka penggalang, atau panitia acara sekolah.',
        'Menjalankan proyek sosial/kewirausahaan mini bersama teman (mis. bazar atau kampanye kebersihan).',
        'Latihan presentasi ide dan negosiasi win-win.',
      ],
      parentRole: 'Bantu anak mengevaluasi setiap proyek: apa yang berhasil dan apa yang bisa ditingkatkan.',
    },
    {
      stage: 'remaja',
      stageLabel: 'Remaja (13–17 thn)',
      focusTitle: 'Kepemimpinan Organisasi & Kewirausahaan',
      activities: [
        'Terlibat di OSIS, klub debat, kepemimpinan komunitas, atau merintis proyek bisnis/startup pelajar.',
        'Belajar manajemen produk, pitching ide, dan dasar kepemimpinan tim.',
        'Eksplorasi jurusan: Manajemen Bisnis, Kewirausahaan, Hukum, Hubungan Internasional, Ilmu Politik.',
      ],
      parentRole: 'Berikan ruang otonomi bertahap sambil tetap menjadi sparring partner strategis.',
    },
  ],
  sosial: [
    {
      stage: 'balita',
      stageLabel: 'Balita (2–5 thn)',
      focusTitle: 'Pengenalan Emosi & Interaksi Hangat',
      activities: [
        'Bermain tebak ekspresi wajah dan menamai perasaan (senang, sedih, marah, bangga).',
        'Playdate terarah untuk melatih berbagi, bergantian, dan menyapa teman.',
        'Membaca buku cerita tentang persahabatan dan empati.',
      ],
      parentRole: 'Jadilah teladan komunikasi yang hangat dan validasi perasaan anak.',
    },
    {
      stage: 'sd_awal',
      stageLabel: 'SD Awal (6–9 thn)',
      focusTitle: 'Ekspresi Verbal & Kerja Sama',
      activities: [
        'Latihan bercerita ulang pengalaman hari ini di meja makan (story sharing).',
        'Ekskul paduan suara, drama, pramuka, atau klub bahasa.',
        'Melibatkan anak menyapa tamu atau memesan makanan sendiri dengan sopan.',
      ],
      parentRole: 'Beri pujian spesifik saat anak menunjukkan empati atau komunikasi yang santun.',
    },
    {
      stage: 'sd_akhir',
      stageLabel: 'SD Akhir (10–12 thn)',
      focusTitle: 'Public Speaking, Bahasa & Kolaborasi',
      activities: [
        'Kelas public speaking anak, MC acara sekolah, podcast mini, atau klub bahasa asing.',
        'Kegiatan relawan/bakti sosial ringan bersama keluarga.',
        'Belajar menjadi mediator atau tutor sebaya bagi adik/teman.',
      ],
      parentRole: 'Latih anak menjaga batas diri (assertive) agar tetap nyaman saat membantu orang lain.',
    },
    {
      stage: 'remaja',
      stageLabel: 'Remaja (13–17 thn)',
      focusTitle: 'Komunikasi Profesional & Dampak Sosial',
      activities: [
        'Mengikuti debat, Model UN, organisasi sosial, mentoring adik kelas, atau konten edukasi.',
        'Mengasah bahasa asing dan kemampuan wawancara/negosiasi.',
        'Eksplorasi jurusan: Psikologi, Ilmu Komunikasi, Pendidikan, Kedokteran/Kesehatan Masyarakat, HR.',
      ],
      parentRole: 'Dukung jejaring komunitas positif dan diskusi isu kemanusiaan secara terbuka.',
    },
  ],
  ketelitian: [
    {
      stage: 'balita',
      stageLabel: 'Balita (2–5 thn)',
      focusTitle: 'Rutinitas Rapi & Motorik Halus',
      activities: [
        'Meronce manik besar, menyusun balok bertingkat, dan mengelompokkan mainan sesuai kotak.',
        'Menggunakan jadwal gambar harian (bangun, makan, main, tidur).',
        'Aktivitas menuang air/biji-bijian untuk melatih koordinasi dan fokus.',
      ],
      parentRole: 'Buat rutinitas yang konsisten namun tetap hangat dan fleksibel.',
    },
    {
      stage: 'sd_awal',
      stageLabel: 'SD Awal (6–9 thn)',
      focusTitle: 'Perencanaan Mini & Ketekunan Detail',
      activities: [
        'Merakit model kit/Lego sesuai buku panduan langkah demi langkah.',
        'Membuat celengan target dan buku catatan tabungan sederhana.',
        'Permainan "cari perbedaan gambar", sudoku anak, atau merawat tanaman terjadwal.',
      ],
      parentRole: 'Apresiasi kerapian dan kesabaran anak menyelesaikan tugas hingga tuntas.',
    },
    {
      stage: 'sd_akhir',
      stageLabel: 'SD Akhir (10–12 thn)',
      focusTitle: 'Sistem Kerja, Finansial & Akurasi',
      activities: [
        'Membuat planner belajar mingguan dan checklist proyek sekolah secara mandiri.',
        'Mengenal spreadsheet sederhana untuk mencatat hobi, koleksi, atau anggaran uang saku.',
        'Ekskul elektronika dasar, robotika presisi, perpustakaan, atau koperasi siswa.',
      ],
      parentRole: 'Ajarkan bahwa kesalahan kecil adalah bahan belajar, bukan alasan untuk takut mencoba.',
    },
    {
      stage: 'remaja',
      stageLabel: 'Remaja (13–17 thn)',
      focusTitle: 'Standar Kualitas, Sistem & Spesialisasi Teknis',
      activities: [
        'Mengelola keuangan proyek/organisasi, belajar QA testing, akuntansi dasar, atau desain teknik CAD.',
        'Membangun kebiasaan dokumentasi kerja dan manajemen waktu berbasis target.',
        'Eksplorasi jurusan: Akuntansi, Teknik Sipil/Elektro/Industri, Farmasi, Keamanan Siber, Perencanaan Wilayah.',
      ],
      parentRole: 'Bantu anak menyeimbangkan perfeksionisme dengan keberanian berinovasi.',
    },
  ],
};

const VAK_TIPS: Record<LearningStyle, string> = {
  visual: 'Gunakan peta pikiran berwarna, gambar langkah, atau video singkat agar anak cepat menangkap.',
  auditori: 'Ajak diskusi tanya-jawab, jelaskan dengan cerita lisan, atau minta anak menjelaskan ulang dengan suaranya.',
  kinestetik: 'Libatkan praktik langsung, alat peraga nyata, dan gerakan fisik agar anak antusias.',
};

const THIRTY_DAY_BASE: Record<DimensionKey, Array<{ title: string; activity: string }>> = {
  analitis: [
    { title: 'Minggu 1 — Detektif Sebab-Akibat', activity: 'Pilih 1 fenomena harian di rumah (mis. es mencair atau lampu menyala) lalu ajak anak menebak & menguji cara kerjanya.' },
    { title: 'Minggu 2 — Tantangan Teka-Teki Logika', activity: 'Mainkan permainan pola/strategi (puzzle, catur, tangram, atau teka-teki urutan) selama 20 menit bersama.' },
    { title: 'Minggu 3 — Mini Riset & Grafik', activity: 'Catat data sederhana selama 3 hari (mis. jumlah langkah, cuaca, atau menu favorit keluarga) lalu buat grafik kecil.' },
    { title: 'Minggu 4 — Presentasi Temuan', activity: 'Minta anak mempresentasikan 1 hal menarik yang baru ia pelajari bulan ini kepada keluarga.' },
  ],
  kreativitas: [
    { title: 'Minggu 1 — Tantangan 1 Benda 5 Fungsi', activity: 'Ambil 1 benda sederhana (kardus/botol/sendok) lalu berlomba mencari 5 ide fungsi baru yang unik.' },
    { title: 'Minggu 2 — Cerita Sambung Keluarga', activity: 'Buat cerita bergambar atau lisan secara bergantian; biarkan anak menentukan tokoh dan akhir ceritanya.' },
    { title: 'Minggu 3 — Proyek Karya Akhir Pekan', activity: 'Wujudkan 1 karya nyata sesuai usia (komik mini, diorama, poster digital, atau kerajinan daur ulang).' },
    { title: 'Minggu 4 — Pameran Mini di Rumah', activity: 'Pajang hasil karya anak dan minta ia menceritakan inspirasi di balik karyanya.' },
  ],
  kepemimpinan: [
    { title: 'Minggu 1 — Kapten Aktivitas Keluarga', activity: 'Beri anak peran memimpin 1 kegiatan akhir pekan (menentukan rute jalan pagi atau aturan permainan keluarga).' },
    { title: 'Minggu 2 — Misi Target 3 Langkah', activity: 'Tentukan 1 proyek mini bersama, minta anak memecahnya menjadi 3 langkah dan membagi tugas.' },
    { title: 'Minggu 3 — Latihan Negosiasi Positif', activity: 'Simulasikan tawar-menawar atau diskusi menentukan menu makan malam dengan argumen yang sopan.' },
    { title: 'Minggu 4 — Refleksi Pemimpin Hebat', activity: 'Diskusikan bersama: hal apa yang paling dibanggakan dan apa yang ingin diperbaiki pada proyek berikutnya.' },
  ],
  sosial: [
    { title: 'Minggu 1 — Lingkaran Cerita & Empati', activity: 'Sesi 15 menit berbagi "1 hal paling seru dan 1 hal yang menantang hari ini" sambil saling mendengarkan penuh.' },
    { title: 'Minggu 2 — Latihan Presenter Cilik', activity: 'Minta anak membacakan berita ringan, mereview buku/film favorit, atau mewawancarai orang tua.' },
    { title: 'Minggu 3 — Aksi Kebaikan Kecil', activity: 'Rancang 1 aksi peduli bersama (menulis kartu terima kasih, berbagi mainan, atau membantu tetangga).' },
    { title: 'Minggu 4 — Kolaborasi Tim Keluarga', activity: 'Kerjakan 1 misi kelompok (memasak sederhana atau membuat proyek bersama) dengan fokus saling mendukung.' },
  ],
  ketelitian: [
    { title: 'Minggu 1 — Peta Jadwal Rapi', activity: 'Susun papan checklist harian/mingguan bersama anak dengan stiker atau warna penanda progres.' },
    { title: 'Minggu 2 — Proyek Langkah demi Langkah', activity: 'Kerjakan aktivitas presisi (merakit Lego/origami/resep memasak) dengan mengikuti urutan instruksi dengan teliti.' },
    { title: 'Minggu 3 — Misi Cek Kualitas', activity: 'Ajak anak memeriksa kembali hasil karyanya menggunakan 3 kriteria sederhana: lengkap, rapi, dan tuntas.' },
    { title: 'Minggu 4 — Jurnal Pencapaian', activity: 'Catat bersama semua misi yang berhasil diselesaikan bulan ini untuk menumbuhkan rasa bangga pada ketekunan.' },
  ],
};

const CAREERS_BY_DIM: Record<
  DimensionKey,
  Array<{
    title: string;
    cluster: string;
    whyItFits: string;
    extracurriculars: string[];
    majorTrack: string;
  }>
> = {
  analitis: [
    {
      title: 'Software / AI Engineer',
      cluster: 'Teknologi & Rekayasa',
      whyItFits: 'Kuat dalam logika terstruktur, pemecahan masalah, dan menyusun solusi berbasis teknologi.',
      extracurriculars: ['Klub Coding / Robotika', 'Olimpiade Matematika'],
      majorTrack: 'Informatika / Ilmu Komputer / Rekayasa AI',
    },
    {
      title: 'Data Scientist / Analis Riset',
      cluster: 'Sains & Analitika',
      whyItFits: 'Senang menemukan pola tersembunyi dari data dan menjawab pertanyaan mendalam secara objektif.',
      extracurriculars: ['Klub Sains (KIR)', 'Catur & Logika'],
      majorTrack: 'Sains Data / Statistika / Matematika Terapan',
    },
    {
      title: 'Dokter / Peneliti Medis',
      cluster: 'Kesehatan & Sains Hayati',
      whyItFits: 'Memadukan ketajaman diagnosa, rasa ingin tahu ilmiah, dan dedikasi memecahkan persoalan nyata.',
      extracurriculars: ['PMR (Palang Merah Remaja)', 'Klub Biologi & Sains'],
      majorTrack: 'Kedokteran / Biomedis / Bioteknologi',
    },
    {
      title: 'Arsitek Sistem / Analis Keuangan',
      cluster: 'Strategi & Keuangan',
      whyItFits: 'Mampu memetakan variabel kompleks secara rasional dan merancang keputusan jangka panjang.',
      extracurriculars: ['Klub Ekonomi / Catur', 'Debat Ilmiah'],
      majorTrack: 'Aktuaria / Teknik Sistem / Keuangan Kuantitatif',
    },
  ],
  kreativitas: [
    {
      title: 'UI/UX & Product Designer',
      cluster: 'Desain & Produk Digital',
      whyItFits: 'Menghubungkan imajinasi visual dengan solusi yang memudahkan kehidupan sehari-hari.',
      extracurriculars: ['Desain Grafis & Multimedia', 'Klub Seni Rupa'],
      majorTrack: 'Desain Komunikasi Visual (DKV) / Desain Produk',
    },
    {
      title: 'Arsitek / Desainer Interior',
      cluster: 'Arsitektur & Ruang',
      whyItFits: 'Kaya imajinasi spasial dan senang mewujudkan ide ruang yang indah sekaligus fungsional.',
      extracurriculars: ['Menggambar / Sketsa', 'Lego & Konstruksi'],
      majorTrack: 'Arsitektur / Desain Interior',
    },
    {
      title: 'Animator / Sutradara / Game Designer',
      cluster: 'Media, Film & Gim',
      whyItFits: 'Punya daya storytelling tinggi dan mampu membangun dunia imajinatif yang memikat.',
      extracurriculars: ['Teater & Film Pendek', 'Animasi / Ilustrasi Digital'],
      majorTrack: 'Film & Animasi / Desain Gim / Seni Media',
    },
    {
      title: 'Creative Director / Penulis & Kreator',
      cluster: 'Industri Kreatif & Konten',
      whyItFits: 'Orisinal dalam melahirkan gagasan segar dan lihai mengekspresikannya lewat berbagai media.',
      extracurriculars: ['Jurnalistik Sekolah', 'Klub Sastra & Konten'],
      majorTrack: 'Ilmu Komunikasi Kreatif / Sastra / Branding',
    },
  ],
  kepemimpinan: [
    {
      title: 'Entrepreneur / Startup Founder',
      cluster: 'Bisnis & Inovasi',
      whyItFits: 'Berani mengambil inisiatif, tangguh menghadapi tantangan, dan cepat melihat peluang baru.',
      extracurriculars: ['Kewirausahaan / Market Day', 'OSIS & Organisasi'],
      majorTrack: 'Kewirausahaan / Manajemen Bisnis',
    },
    {
      title: 'Product / Project Manager',
      cluster: 'Manajemen & Teknologi',
      whyItFits: 'Terampil mengarahkan tim lintas bidang dan menuntaskan target secara terukur.',
      extracurriculars: ['Pramuka', 'Kepanitiaan Sekolah'],
      majorTrack: 'Manajemen / Teknik Industri / Sistem Informasi',
    },
    {
      title: 'Diplomat / Pengacara / Pemimpin Publik',
      cluster: 'Hukum & Kebijakan',
      whyItFits: 'Tegas, persuasif, berani membela kebenaran, dan kuat dalam negosiasi strategis.',
      extracurriculars: ['Klub Debat', 'Model UN / Organisasi'],
      majorTrack: 'Ilmu Hukum / Hubungan Internasional / Ilmu Politik',
    },
    {
      title: 'Atlet / Pelatih / Manajer Olahraga',
      cluster: 'Olahraga & Performa',
      whyItFits: 'Energi aksi tinggi, kompetitif secara sehat, dan mampu memotivasi rekan satu tim.',
      extracurriculars: ['Olahraga Tim (Futsal/Basket)', 'Bela Diri'],
      majorTrack: 'Ilmu Keolahragaan / Manajemen Olahraga',
    },
  ],
  sosial: [
    {
      title: 'Psikolog / Konselor Pendidikan',
      cluster: 'Psikologi & Kemanusiaan',
      whyItFits: 'Peka membaca emosi orang lain, pendengar yang baik, dan terpanggil membantu sesama bertumbuh.',
      extracurriculars: ['Peer Counselor / PMR', 'Klub Sosial'],
      majorTrack: 'Psikologi / Bimbingan & Konseling',
    },
    {
      title: 'Pendidik / Dosen / Mentor Kreatif',
      cluster: 'Pendidikan & Pengembangan SDM',
      whyItFits: 'Mampu menjelaskan hal sulit menjadi mudah dipahami dengan pendekatan hangat dan sabar.',
      extracurriculars: ['Tutor Sebaya', 'Public Speaking / Pramuka'],
      majorTrack: 'Pendidikan / Teknologi Pendidikan / Pedagogi',
    },
    {
      title: 'PR / Brand & Community Strategist',
      cluster: 'Komunikasi & Media',
      whyItFits: 'Luwes membangun jejaring, komunikatif, dan pandai menjaga citra positif sebuah komunitas.',
      extracurriculars: ['MC / Broadcasting Sekolah', 'Klub Bahasa Asing'],
      majorTrack: 'Ilmu Komunikasi / Hubungan Masyarakat',
    },
    {
      title: 'Dokter Anak / Tenaga Kesehatan',
      cluster: 'Kesehatan & Layanan Sosial',
      whyItFits: 'Menggabungkan kepedulian tulus dengan ketenangan dalam mendampingi pasien dan keluarga.',
      extracurriculars: ['PMR', 'Kegiatan Relawan Sosial'],
      majorTrack: 'Kedokteran / Keperawatan / Kesehatan Masyarakat',
    },
  ],
  ketelitian: [
    {
      title: 'Cybersecurity / Quality Assurance Analyst',
      cluster: 'Teknologi & Keamanan Sistem',
      whyItFits: 'Jeli mendeteksi celah kecil, disiplin pada standar, dan menjaga keandalan sistem.',
      extracurriculars: ['Klub Komputer / Coding', 'Catur & Teka-Teki'],
      majorTrack: 'Keamanan Siber / Teknik Informatika / Sistem Informasi',
    },
    {
      title: 'Akuntan / Auditor / Perencana Keuangan',
      cluster: 'Keuangan & Tata Kelola',
      whyItFits: 'Akurat dengan angka, rapi dalam pencatatan, dan dapat diandalkan menjaga integritas.',
      extracurriculars: ['Koperasi Siswa', 'Olimpiade Ekonomi / Matematika'],
      majorTrack: 'Akuntansi / Manajemen Keuangan',
    },
    {
      title: 'Insinyur Sipil / Elektro / Industri',
      cluster: 'Teknik & Infrastruktur',
      whyItFits: 'Sistematis, sabar merancang detail teknis, dan memastikan hasil kerja aman serta presisi.',
      extracurriculars: ['Robotika & Elektronika', 'Klub Sains'],
      majorTrack: 'Teknik Sipil / Teknik Elektro / Teknik Industri',
    },
    {
      title: 'Apoteker / Perencana Kota (Urban Planner)',
      cluster: 'Sains Terapan & Perencanaan',
      whyItFits: 'Teliti pada takaran, aturan, dan tata letak jangka panjang yang berdampak bagi banyak orang.',
      extracurriculars: ['Klub Kimia / Sains', 'Pecinta Lingkungan'],
      majorTrack: 'Farmasi / Perencanaan Wilayah & Kota (PWK)',
    },
  ],
};

function getHybridCareer(
  primary: DimensionKey,
  secondary: DimensionKey
): CareerSuggestion {
  const pair = [primary, secondary].sort().join('+');
  const map: Record<
    string,
    { title: string; cluster: string; why: string; ex: string[]; major: string }
  > = {
    'analitis+kreativitas': {
      title: 'Product Designer / Game Developer / Arsitek',
      cluster: 'Profesi Hibrida (Logika × Kreativitas)',
      why: 'Kombinasi langka antara ketajaman analisa dan daya imajinasi memungkinkan anak merancang produk digital, gim, atau bangunan yang estetik sekaligus cerdas.',
      ex: ['Coding & Game Dev', 'Desain Visual / Sketsa', 'Robotika Kreatif'],
      major: 'Desain Produk / Arsitektur / Teknik Informatika Multimedia',
    },
    'analitis+kepemimpinan': {
      title: 'Tech Founder / Chief Product Officer',
      cluster: 'Profesi Hibrida (Logika × Kepemimpinan)',
      why: 'Mampu memadukan keputusan berbasis data dengan keberanian memimpin inovasi dan membangun tim teknologi.',
      ex: ['Klub Coding & Bisnis', 'Debat Strategi', 'OSIS'],
      major: 'Teknik Industri / Manajemen Bisnis Teknologi / Sistem Informasi',
    },
    'analitis+sosial': {
      title: 'Dokter / UX Researcher / Konsultan Strategi',
      cluster: 'Profesi Hibrida (Logika × Empati)',
      why: 'Ketajaman berpikir kritis bertemu dengan kepekaan memahami manusia — ideal untuk profesi yang memecahkan masalah manusia secara ilmiah.',
      ex: ['PMR & Klub Sains', 'Debat / Riset Sosial'],
      major: 'Kedokteran / Psikologi Industri / UX Research',
    },
    'analitis+ketelitian': {
      title: 'AI & Cybersecurity Architect / Data Engineer',
      cluster: 'Profesi Hibrida (Logika × Presisi)',
      why: 'Perpaduan analisa mendalam dan ketelitian tinggi sangat cocok untuk merancang sistem berstandar akurasi dan keamanan tinggi.',
      ex: ['Olimpiade Komputer/Matematika', 'Klub Robotika'],
      major: 'Ilmu Komputer / Keamanan Siber / Aktuaria',
    },
    'kepemimpinan+kreativitas': {
      title: 'Creative Entrepreneur / Brand Founder',
      cluster: 'Profesi Hibrida (Kreativitas × Aksi)',
      why: 'Tidak hanya punya ide orisinal, tetapi juga memiliki energi eksekusi untuk mengubah gagasan kreatif menjadi brand atau karya nyata.',
      ex: ['Market Day / Kewirausahaan', 'Desain & Produksi Video'],
      major: 'Kewirausahaan Kreatif / Manajemen Brand / DKV',
    },
    'kreativitas+sosial': {
      title: 'Creative Educator / Film & Campaign Director',
      cluster: 'Profesi Hibrida (Kreativitas × Empati)',
      why: 'Lihai menyentuh emosi audiens melalui cerita, visual, atau metode belajar kreatif yang menginspirasi banyak orang.',
      ex: ['Teater & Public Speaking', 'Jurnalistik / Konten Edukasi'],
      major: 'Ilmu Komunikasi / Film & Media / Teknologi Pendidikan',
    },
    'ketelitian+kreativitas': {
      title: 'Arsitek / Industrial & Fashion Designer',
      cluster: 'Profesi Hibrida (Kreativitas × Detail)',
      why: 'Imajinasi artistik yang ditopang ketelitian teknis menghasilkan karya desain yang rapi, presisi, dan bernilai tinggi.',
      ex: ['Desain 3D / Sketsa', 'Kriya & Kerajinan Presisi'],
      major: 'Arsitektur / Desain Industri / Desain Interior',
    },
    'kepemimpinan+sosial': {
      title: 'Social Entrepreneur / Diplomat / Educator Leader',
      cluster: 'Profesi Hibrida (Kepemimpinan × Empati)',
      why: 'Bakat memimpin yang hangat dan empatik membuat anak mudah menggerakkan komunitas dan membawa dampak sosial positif.',
      ex: ['OSIS / Pramuka', 'Klub Debat & Relawan'],
      major: 'Hubungan Internasional / Manajemen / Ilmu Komunikasi',
    },
    'kepemimpinan+ketelitian': {
      title: 'Operations Director / Project Engineer',
      cluster: 'Profesi Hibrida (Kepemimpinan × Struktur)',
      why: 'Berani mengambil kendali sekaligus rapi mengatur sistem, anggaran, dan jadwal — kunci sukses memimpin proyek skala besar.',
      ex: ['Kepanitiaan & Organisasi', 'Robotika / Koperasi Siswa'],
      major: 'Teknik Industri / Manajemen Operasional / Teknik Sipil',
    },
    'ketelitian+sosial': {
      title: 'HR People Operations / Apoteker Klinis / Konsultan Pendidikan',
      cluster: 'Profesi Hibrida (Empati × Struktur)',
      why: 'Menggabungkan pelayanan hangat kepada orang lain dengan ketertiban sistem dan akurasi prosedur.',
      ex: ['PMR / Koperasi Siswa', 'Public Speaking'],
      major: 'Psikologi Organisasi / Farmasi / Manajemen SDM',
    },
  };

  const chosen = map[pair] ?? map['analitis+kreativitas'];
  return {
    title: chosen.title,
    cluster: chosen.cluster,
    isHybrid: true,
    matchScore: 96,
    whyItFits: chosen.why,
    extracurriculars: chosen.ex,
    majorTrack: chosen.major,
  };
}

export function buildSkillCareerPlan(
  dimensions: DimensionScores,
  ageStage: AgeStage,
  learningStyle: LearningStyle
): SkillCareerPlan {
  const sorted = (Object.entries(dimensions) as Array<[DimensionKey, number]>).sort(
    (a, b) => b[1] - a[1]
  );

  const primaryDimension = sorted[0][0];
  const secondaryDimension = sorted[1][0];
  const lowestDimension = sorted[sorted.length - 1][0];

  // 3 core skills from primary + 1 complementary core skill from secondary
  const coreSkills: SkillItem[] = [
    ...CORE_SKILLS_BY_DIM[primaryDimension].slice(0, 3),
    CORE_SKILLS_BY_DIM[secondaryDimension][0],
  ];

  const balancingSkills = BALANCING_SKILLS_BY_DIM[lowestDimension];

  const allAgeRoadmaps = AGE_ROADMAPS_BY_DIM[primaryDimension];
  const currentAgeRoadmap =
    allAgeRoadmaps.find((r) => r.stage === ageStage) ?? allAgeRoadmaps[1];

  const vakTip = VAK_TIPS[learningStyle];
  const thirtyDayChallenge: WeeklyChallenge[] = THIRTY_DAY_BASE[primaryDimension].map(
    (item, idx) => ({
      week: idx + 1,
      title: item.title,
      duration: '15–30 menit / sesi',
      activity: item.activity,
      vakTip,
    })
  );

  const hybridCareer = getHybridCareer(primaryDimension, secondaryDimension);

  const primaryCareers = CAREERS_BY_DIM[primaryDimension].slice(0, 3).map((c, i) => ({
    ...c,
    isHybrid: false,
    matchScore: 92 - i * 3,
  }));

  const secondaryCareers = CAREERS_BY_DIM[secondaryDimension].slice(0, 2).map((c, i) => ({
    ...c,
    isHybrid: false,
    matchScore: 84 - i * 3,
  }));

  const topCareers: CareerSuggestion[] = [...primaryCareers, ...secondaryCareers];

  const recommendedExtracurriculars = Array.from(
    new Set([
      ...hybridCareer.extracurriculars,
      ...primaryCareers.flatMap((c) => c.extracurriculars),
    ])
  ).slice(0, 6);

  const majorDirectionSummary =
    ageStage === 'sd_akhir' || ageStage === 'remaja'
      ? `Fokus eksplorasi minat jurusan yang selaras dengan kombinasi ${DIMENSION_LABELS[primaryDimension]} & ${DIMENSION_LABELS[secondaryDimension]}: ${hybridCareer.majorTrack}, atau jalur ${primaryCareers[0].majorTrack}.`
      : undefined;

  return {
    primaryDimension,
    secondaryDimension,
    lowestDimension,
    coreSkills,
    balancingSkills,
    currentAgeRoadmap,
    allAgeRoadmaps,
    thirtyDayChallenge,
    hybridCareer,
    topCareers,
    recommendedExtracurriculars,
    majorDirectionSummary,
  };
}
