import type { AgeStage, NumerologyResult } from './types';

const PYTHAGOREAN_MAP: Record<string, number> = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

const MASTER_NUMBERS = new Set([11, 22, 33]);

export function reduceNumber(num: number): number {
  let current = Math.abs(Math.floor(num));
  while (current > 9 && !MASTER_NUMBERS.has(current)) {
    current = String(current)
      .split('')
      .reduce((sum, digit) => sum + Number(digit), 0);
  }
  return current || 1;
}

export function calculateNameNumber(name: string): number {
  const cleaned = name.toUpperCase().replace(/[^A-Z]/g, '');
  if (!cleaned) return 1;
  const total = cleaned.split('').reduce((acc, ch) => acc + (PYTHAGOREAN_MAP[ch] ?? 0), 0);
  return reduceNumber(total);
}

export function calculateLifePath(birthDate: string): number {
  const parts = birthDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return 1;
  const [year, month, day] = parts;
  const y = reduceNumber(
    String(year)
      .split('')
      .reduce((s, d) => s + Number(d), 0)
  );
  const m = reduceNumber(month);
  const d = reduceNumber(day);
  return reduceNumber(y + m + d);
}

export function calculateAgeAndStage(birthDate: string): {
  ageYears: number;
  ageStage: AgeStage;
  ageStageLabel: string;
} {
  const birth = new Date(birthDate);
  const now = new Date();
  if (Number.isNaN(birth.getTime())) {
    return { ageYears: 7, ageStage: 'sd_awal', ageStageLabel: 'SD Awal (6–9 thn)' };
  }

  let age = now.getFullYear() - birth.getFullYear();
  const monthDiff = now.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) {
    age--;
  }
  age = Math.max(1, Math.min(25, age));

  if (age <= 5) {
    return { ageYears: age, ageStage: 'balita', ageStageLabel: 'Balita (2–5 thn)' };
  }
  if (age <= 9) {
    return { ageYears: age, ageStage: 'sd_awal', ageStageLabel: 'SD Awal (6–9 thn)' };
  }
  if (age <= 12) {
    return { ageYears: age, ageStage: 'sd_akhir', ageStageLabel: 'SD Akhir (10–12 thn)' };
  }
  return { ageYears: age, ageStage: 'remaja', ageStageLabel: 'Remaja (13–17 thn)' };
}

const NUMBER_PROFILES: Record<number, { title: string; summary: string }> = {
  1: {
    title: 'Perintis Mandiri',
    summary: 'Berani memulai hal baru, punya inisiatif tinggi, dan suka mengambil peran memimpin.',
  },
  2: {
    title: 'Penyeimbang Harmonis',
    summary: 'Peka terhadap perasaan sekitar, suka bekerja sama, dan mudah membangun pertemanan.',
  },
  3: {
    title: 'Ekspresif & Imajinatif',
    summary: 'Ceria, kaya ide kreatif, senang bercerita, menggambar, atau mengekspresikan karya.',
  },
  4: {
    title: 'Perancang Terstruktur',
    summary: 'Tekun, rapi, menyukai aturan yang jelas, dan kuat membangun sesuatu langkah demi langkah.',
  },
  5: {
    title: 'Penjelajah Adaptif',
    summary: 'Rasa ingin tahu besar, cepat beradaptasi, dan belajar paling baik lewat pengalaman langsung.',
  },
  6: {
    title: 'Pengayom Hangat',
    summary: 'Penuh perhatian, bertanggung jawab, dan senang membantu teman maupun keluarga.',
  },
  7: {
    title: 'Pemikir Mendalam',
    summary: 'Kritis, observatif, suka bertanya "mengapa", dan gemar menganalisa cara kerja sesuatu.',
  },
  8: {
    title: 'Penggerak Visioner',
    summary: 'Berorientasi pada target, percaya diri, dan punya naluri mengatur proyek atau tim.',
  },
  9: {
    title: 'Humanis Berwawasan Luas',
    summary: 'Empati tinggi, berpikiran terbuka, kreatif, dan terpanggil untuk memberi manfaat luas.',
  },
  11: {
    title: 'Inspirator Intuitif (Master 11)',
    summary: 'Memiliki kepekaan tinggi, imajinasi kuat, dan mampu menginspirasi teman sebayanya.',
  },
  22: {
    title: 'Arsitek Karya Besar (Master 22)',
    summary: 'Memadukan visi kreatif dengan ketelitian praktis untuk mewujudkan ide besar.',
  },
  33: {
    title: 'Pembimbing Penuh Empati (Master 33)',
    summary: 'Hangat, komunikatif, dan memiliki bakat alami dalam mengayomi serta mengajar orang lain.',
  },
};

function baseDigit(n: number): number {
  if (n === 11) return 2;
  if (n === 22) return 4;
  if (n === 33) return 6;
  return n;
}

export function calculateHarmonyScore(
  lifePath: number,
  expression: number,
  dailyPersona: number
): { score: number; label: string } {
  const lp = baseDigit(lifePath);
  const ex = baseDigit(expression);
  const dp = baseDigit(dailyPersona);

  // Harmonic triads in Pythagorean numerology
  const triads = [
    [1, 5, 7],
    [2, 4, 8],
    [3, 6, 9],
  ];

  const sameTriad = (a: number, b: number) =>
    triads.some((group) => group.includes(a) && group.includes(b));

  let score = 68;
  if (dp === lp) score += 14;
  else if (sameTriad(dp, lp)) score += 10;
  else if (Math.abs(dp - lp) <= 2) score += 5;

  if (dp === ex) score += 14;
  else if (sameTriad(dp, ex)) score += 10;
  else if (Math.abs(dp - ex) <= 2) score += 5;

  if (lp === ex || sameTriad(lp, ex)) score += 4;
  score = Math.min(99, Math.max(62, score));

  let label = 'Cukup Selaras & Dinamis';
  if (score >= 90) label = 'Sangat Harmonis & Menguatkan';
  else if (score >= 80) label = 'Selaras & Saling Melengkapi';

  return { score, label };
}

export function analyzeNumerology(
  fullName: string,
  nickname: string,
  birthDate: string
): NumerologyResult {
  const { ageYears, ageStage, ageStageLabel } = calculateAgeAndStage(birthDate);
  const lifePathNumber = calculateLifePath(birthDate);
  const expressionNumber = calculateNameNumber(fullName);
  const dailyPersonaNumber = calculateNameNumber(nickname || fullName.split(' ')[0] || 'A');

  const lpProfile = NUMBER_PROFILES[lifePathNumber] ?? NUMBER_PROFILES[1];
  const exProfile = NUMBER_PROFILES[expressionNumber] ?? NUMBER_PROFILES[1];
  const dpProfile = NUMBER_PROFILES[dailyPersonaNumber] ?? NUMBER_PROFILES[1];

  const { score, label } = calculateHarmonyScore(
    lifePathNumber,
    expressionNumber,
    dailyPersonaNumber
  );

  return {
    ageYears,
    ageStage,
    ageStageLabel,
    lifePathNumber,
    lifePathTitle: lpProfile.title,
    lifePathSummary: lpProfile.summary,
    expressionNumber,
    expressionTitle: exProfile.title,
    expressionSummary: exProfile.summary,
    dailyPersonaNumber,
    dailyPersonaTitle: dpProfile.title,
    dailyPersonaSummary: dpProfile.summary,
    harmonyScore: score,
    harmonyLabel: label,
  };
}
