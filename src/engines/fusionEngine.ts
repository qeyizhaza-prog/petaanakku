import { FACE_SHAPE_META } from './faceShapeAnalyzer';
import { analyzeNumerology } from './numerologyEngine';
import { PALM_META } from './palmAnalyzer';
import { buildSkillCareerPlan } from './skillCareerEngine';
import type {
  ArchetypeProfile,
  ChildFormInput,
  DimensionKey,
  DimensionScores,
  FaceShapeType,
  FullAnalysisReport,
  LearningStyle,
  PalmType,
  ParentingGuide,
} from './types';

const FACE_VECTORS: Record<FaceShapeType, DimensionScores> = {
  oval: { analitis: 72, kreativitas: 74, kepemimpinan: 68, sosial: 84, ketelitian: 72 },
  bulat: { analitis: 62, kreativitas: 76, kepemimpinan: 64, sosial: 92, ketelitian: 66 },
  kotak: { analitis: 76, kreativitas: 64, kepemimpinan: 92, sosial: 66, ketelitian: 78 },
  hati: { analitis: 70, kreativitas: 92, kepemimpinan: 72, sosial: 78, ketelitian: 64 },
  persegi_panjang: { analitis: 88, kreativitas: 66, kepemimpinan: 70, sosial: 62, ketelitian: 90 },
};

const PALM_VECTORS: Record<PalmType, DimensionScores> = {
  bumi: { analitis: 78, kreativitas: 66, kepemimpinan: 72, sosial: 70, ketelitian: 94 },
  udara: { analitis: 92, kreativitas: 76, kepemimpinan: 68, sosial: 86, ketelitian: 78 },
  api: { analitis: 70, kreativitas: 84, kepemimpinan: 94, sosial: 76, ketelitian: 66 },
  air: { analitis: 68, kreativitas: 94, kepemimpinan: 64, sosial: 92, ketelitian: 70 },
};

function numerologyVector(n: number): DimensionScores {
  const base: Record<number, DimensionScores> = {
    1: { analitis: 74, kreativitas: 72, kepemimpinan: 94, sosial: 66, ketelitian: 70 },
    2: { analitis: 66, kreativitas: 72, kepemimpinan: 60, sosial: 94, ketelitian: 76 },
    3: { analitis: 64, kreativitas: 95, kepemimpinan: 72, sosial: 86, ketelitian: 60 },
    4: { analitis: 82, kreativitas: 60, kepemimpinan: 72, sosial: 64, ketelitian: 96 },
    5: { analitis: 72, kreativitas: 88, kepemimpinan: 82, sosial: 80, ketelitian: 62 },
    6: { analitis: 68, kreativitas: 74, kepemimpinan: 70, sosial: 92, ketelitian: 78 },
    7: { analitis: 96, kreativitas: 74, kepemimpinan: 64, sosial: 60, ketelitian: 84 },
    8: { analitis: 82, kreativitas: 66, kepemimpinan: 95, sosial: 68, ketelitian: 82 },
    9: { analitis: 74, kreativitas: 86, kepemimpinan: 76, sosial: 90, ketelitian: 68 },
    11: { analitis: 78, kreativitas: 94, kepemimpinan: 74, sosial: 88, ketelitian: 70 },
    22: { analitis: 88, kreativitas: 78, kepemimpinan: 88, sosial: 70, ketelitian: 94 },
    33: { analitis: 72, kreativitas: 86, kepemimpinan: 76, sosial: 96, ketelitian: 76 },
  };
  return base[n] ?? base[1];
}

export const ARCHETYPES: Record<DimensionKey, ArchetypeProfile> = {
  analitis: {
    dimension: 'analitis',
    title: 'Sang Pemikir Analitis',
    tagline: 'Kritis, Observatif & Pemecah Masalah',
    description:
      'Memiliki rasa ingin tahu mendalam, suka menanyakan cara kerja sesuatu, dan kuat dalam logika serta analisa pola.',
    badgeColor: '#0284c7',
  },
  kreativitas: {
    dimension: 'kreativitas',
    title: 'Sang Eksplorator Kreatif',
    tagline: 'Imajinatif, Ekspresif & Kaya Ide',
    description:
      'Cepat melihat kemungkinan baru, senang berkarya secara visual maupun cerita, dan antusias saat diberi ruang bereksperimen.',
    badgeColor: '#9333ea',
  },
  kepemimpinan: {
    dimension: 'kepemimpinan',
    title: 'Sang Penggerak Aktif',
    tagline: 'Berani, Berinisiatif & Berorientasi Aksi',
    description:
      'Memiliki energi penggerak yang kuat, percaya diri mengambil peran, dan belajar paling cepat lewat tantangan nyata.',
    badgeColor: '#ea580c',
  },
  sosial: {
    dimension: 'sosial',
    title: 'Sang Komunikator Hangat',
    tagline: 'Empatik, Kooperatif & Mudah Bergaul',
    description:
      'Peka terhadap suasana dan perasaan sekitar, pandai membangun hubungan, serta bersinar dalam kerja sama tim.',
    badgeColor: '#059669',
  },
  ketelitian: {
    dimension: 'ketelitian',
    title: 'Sang Perancang Teliti',
    tagline: 'Terstruktur, Tekun & Rapi pada Detail',
    description:
      'Menyukai langkah yang jelas, sabar merangkai detail hingga tuntas, dan dapat diandalkan dalam tugas terstruktur.',
    badgeColor: '#4f46e5',
  },
};

function buildParentingGuide(
  learningStyle: LearningStyle,
  primary: DimensionKey,
  ageStage: string
): ParentingGuide {
  const labels: Record<LearningStyle, string> = {
    visual: 'Visual (Belajar lewat Gambar, Warna & Pola)',
    auditori: 'Auditori (Belajar lewat Cerita, Diskusi & Suara)',
    kinestetik: 'Kinestetik (Belajar lewat Praktik & Gerakan)',
  };

  const tipsByVak: Record<LearningStyle, string[]> = {
    visual: [
      'Gunakan mind-map berwarna, flashcard bergambar, atau video animasi singkat saat menemani belajar.',
      'Buat jadwal belajar atau checklist harian berbentuk poster visual yang ditempel di meja belajar.',
      'Minta anak menggambar atau membuat diagram singkat untuk merangkum materi yang baru dipelajari.',
    ],
    auditori: [
      'Gunakan metode bercerita, diskusi dua arah, atau nyanyian/irama untuk menghafal konsep baru.',
      'Biarkan anak menjelaskan kembali pelajaran dengan bahasanya sendiri ("ajarkan ke Ayah/Bunda").',
      'Jaga suasana belajar tetap nyaman dari suara bising yang mengganggu konsentrasi pendengarannya.',
    ],
    kinestetik: [
      'Libatkan benda nyata, eksperimen sederhana, atau permainan gerak saat mengenalkan konsep baru.',
      'Bagi sesi belajar menjadi blok singkat 15–20 menit diselingi peregangan atau aktivitas fisik ringan.',
      'Berikan proyek praktik ("belajar sambil membuat sesuatu") ketimbang hanya membaca buku teks.',
    ],
  };

  const praiseByDim: Record<DimensionKey, string[]> = {
    analitis: [
      'Puji proses berpikirnya: "Cara kamu memecah masalah ini tadi keren banget!"',
      'Ajak anak mencari tahu jawabannya bersama ketimbang langsung memberi tahu hasil akhirnya.',
    ],
    kreativitas: [
      'Apresiasi keunikan idenya: "Bunda suka banget ide unikmu di bagian ini!"',
      'Berikan kebebasan memilih warna, cerita, atau cara menyelesaikan proyeknya sendiri.',
    ],
    kepemimpinan: [
      'Berikan kepercayaan & peran: "Ayah percaya kamu bisa jadi kapten proyek ini."',
      'Ubah tugas rutin menjadi tantangan seru dengan target waktu atau level pencapaian.',
    ],
    sosial: [
      'Puji kepeduliannya: "Terima kasih ya sudah membantu dan menyemangati temanmu tadi."',
      'Ciptakan momen belajar bersama teman atau diskusi hangat bersama keluarga.',
    ],
    ketelitian: [
      'Apresiasi ketekunan dan kerapiannya: "Wah, detail sekali dan tuntas sampai selesai!"',
      'Berikan instruksi bertahap yang jelas agar anak merasa tenang dan percaya diri.',
    ],
  };

  const hobbiesByDim: Record<DimensionKey, string[]> = {
    analitis: ['Catur & Board Game Strategi', 'Coding Anak / Robotika', 'Eksperimen Sains Mini'],
    kreativitas: ['Menggambar & Ilustrasi Digital', 'Musik / Teater / Tari', 'Kriya & Desain Mini'],
    kepemimpinan: ['Olahraga Tim (Futsal/Basket)', 'Pramuka & Outbound', 'Bela Diri / Market Day'],
    sosial: ['Public Speaking & Storytelling', 'Paduan Suara / Drama', 'Klub Bahasa & Relawan Cilik'],
    ketelitian: ['Merakit Lego / Model Kit', 'Origami & Berkebun Terjadwal', 'Elektronika / Puzzle Presisi'],
  };

  return {
    learningStyle,
    learningStyleLabel: labels[learningStyle],
    homeLearningTips: [
      ...tipsByVak[learningStyle],
      ageStage === 'balita'
        ? 'Pastikan seluruh stimulasi dikemas sebagai permainan tanpa tekanan akademik.'
        : 'Berikan jeda istirahat singkat dan refleksi positif setiap selesai sesi belajar.',
    ],
    praiseAndMotivation: praiseByDim[primary],
    recommendedHobbies: hobbiesByDim[primary],
  };
}

function deriveLearningStyleFromPillars(
  input: ChildFormInput,
  primaryDim: DimensionKey
): LearningStyle {
  const scores: Record<LearningStyle, number> = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  // Palm contribution
  if (input.palmType === 'bumi' || input.palmType === 'api') scores.kinestetik += 2;
  else if (input.palmType === 'udara') scores.auditori += 2;
  else scores.visual += 2;

  // Face shape contribution
  if (input.faceShape === 'hati' || input.faceShape === 'persegi_panjang') {
    scores.visual += 2;
  } else if (input.faceShape === 'bulat' || input.faceShape === 'oval') {
    scores.auditori += 2;
  } else {
    scores.kinestetik += 2;
  }

  // Primary dimension contribution
  if (primaryDim === 'kreativitas' || primaryDim === 'ketelitian') {
    scores.visual += 2;
  } else if (primaryDim === 'sosial' || primaryDim === 'analitis') {
    scores.auditori += 2;
  } else {
    scores.kinestetik += 2;
  }

  return (Object.entries(scores) as Array<[LearningStyle, number]>).sort(
    (a, b) => b[1] - a[1]
  )[0][0];
}

/**
 * Deterministic 5-Pillar Weighted Fusion Engine (100% tanpa wawancara):
 * - Bentuk Wajah: 20%
 * - Analisa Telapak Tangan (AI Hand Geometry): 25%
 * - Tanggal Lahir (Life Path): 20%
 * - Nama Lengkap (Expression): 18%
 * - Nama Panggilan (Daily Persona): 17%
 */
export function runFullAnalysis(input: ChildFormInput): FullAnalysisReport {
  const numerology = analyzeNumerology(input.fullName, input.nickname, input.birthDate);

  const vFace = FACE_VECTORS[input.faceShape];
  const vPalm = PALM_VECTORS[input.palmType];
  const vBirth = numerologyVector(numerology.lifePathNumber);
  const vFull = numerologyVector(numerology.expressionNumber);
  const vNick = numerologyVector(numerology.dailyPersonaNumber);

  const keys: DimensionKey[] = [
    'analitis',
    'kreativitas',
    'kepemimpinan',
    'sosial',
    'ketelitian',
  ];

  const dimensions = {} as DimensionScores;
  for (const k of keys) {
    const raw =
      vFace[k] * 0.2 +
      vPalm[k] * 0.25 +
      vBirth[k] * 0.2 +
      vFull[k] * 0.18 +
      vNick[k] * 0.17;
    dimensions[k] = Math.min(98, Math.max(45, Math.round(raw)));
  }

  const sortedDims = (Object.entries(dimensions) as Array<[DimensionKey, number]>).sort(
    (a, b) => b[1] - a[1]
  );

  const primaryArchetype = ARCHETYPES[sortedDims[0][0]];
  const secondaryArchetype = ARCHETYPES[sortedDims[1][0]];
  const dominantVak = deriveLearningStyleFromPillars(input, primaryArchetype.dimension);

  const skillCareerPlan = buildSkillCareerPlan(
    dimensions,
    numerology.ageStage,
    dominantVak
  );

  const parentingGuide = buildParentingGuide(
    dominantVak,
    primaryArchetype.dimension,
    numerology.ageStage
  );

  // Deterministic report ID based on child's core inputs
  const idSeed = `${input.fullName.trim().toLowerCase()}-${input.nickname.trim().toLowerCase()}-${input.birthDate}-${input.faceShape}-${input.palmType}`;
  let hash = 0;
  for (let i = 0; i < idSeed.length; i++) {
    hash = (hash * 31 + idSeed.charCodeAt(i)) >>> 0;
  }

  return {
    id: `pa-${hash.toString(36)}`,
    createdAt: new Date().toISOString(),
    input,
    numerology,
    dimensions,
    primaryArchetype,
    secondaryArchetype,
    faceShapeInsight: {
      label: FACE_SHAPE_META[input.faceShape].label,
      traits: FACE_SHAPE_META[input.faceShape].traits,
    },
    palmInsight: {
      label: PALM_META[input.palmType].label,
      traits: PALM_META[input.palmType].traits,
    },
    parentingGuide,
    skillCareerPlan,
  };
}
