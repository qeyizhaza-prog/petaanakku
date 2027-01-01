import { jsPDF } from 'jspdf';
import { DIMENSION_LABELS } from '../engines/skillCareerEngine';
import type { DimensionKey, FullAnalysisReport } from '../engines/types';

type RGB = [number, number, number];

const PALETTE = {
  navy: [15, 23, 42] as RGB,
  slate: [51, 65, 85] as RGB,
  muted: [100, 116, 139] as RGB,
  white: [255, 255, 255] as RGB,
  creamBg: [252, 251, 255] as RGB,
  sky: [14, 165, 233] as RGB,
  skySoft: [224, 242, 254] as RGB,
  violet: [124, 58, 237] as RGB,
  violetSoft: [237, 233, 254] as RGB,
  pink: [236, 72, 153] as RGB,
  pinkSoft: [252, 231, 243] as RGB,
  emerald: [16, 185, 129] as RGB,
  emeraldSoft: [209, 250, 229] as RGB,
  amber: [245, 158, 11] as RGB,
  amberSoft: [254, 243, 199] as RGB,
  lime: [190, 242, 100] as RGB,
  limeDark: [77, 124, 15] as RGB,
  coral: [251, 113, 133] as RGB,
  borderSoft: [226, 232, 240] as RGB,
};

// ---------------- VECTOR KIDS-WORLD ILLUSTRATIONS ----------------

function drawStar(doc: jsPDF, cx: number, cy: number, outerR: number, color: RGB) {
  const innerR = outerR * 0.45;
  const points: Array<[number, number]> = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / 5 - Math.PI / 2;
    points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  doc.setFillColor(...color);
  const deltas: Array<[number, number]> = [];
  for (let i = 1; i < points.length; i++) {
    deltas.push([points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]]);
  }
  doc.lines(deltas, points[0][0], points[0][1], [1, 1], 'F', true);
}

function drawCuteSun(doc: jsPDF, cx: number, cy: number, r: number) {
  // Warm rays
  doc.setDrawColor(253, 224, 71);
  doc.setLineWidth(0.9);
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8;
    const x1 = cx + (r + 1.5) * Math.cos(a);
    const y1 = cy + (r + 1.5) * Math.sin(a);
    const x2 = cx + (r + 4.2) * Math.cos(a);
    const y2 = cy + (r + 4.2) * Math.sin(a);
    doc.line(x1, y1, x2, y2);
  }
  // Sun body
  doc.setFillColor(253, 224, 71);
  doc.circle(cx, cy, r, 'F');
  doc.setFillColor(250, 204, 21);
  doc.circle(cx, cy, r * 0.82, 'F');
  // Cute smiling face
  doc.setFillColor(120, 53, 15);
  doc.circle(cx - r * 0.28, cy - r * 0.1, 0.7, 'F');
  doc.circle(cx + r * 0.28, cy - r * 0.1, 0.7, 'F');
  // Rosy cheeks
  doc.setFillColor(251, 113, 133);
  doc.circle(cx - r * 0.45, cy + r * 0.15, 0.85, 'F');
  doc.circle(cx + r * 0.45, cy + r * 0.15, 0.85, 'F');
  // Smile
  doc.setDrawColor(120, 53, 15);
  doc.setLineWidth(0.5);
  doc.line(cx - r * 0.2, cy + r * 0.22, cx, cy + r * 0.36);
  doc.line(cx, cy + r * 0.36, cx + r * 0.2, cy + r * 0.22);
}

function drawCuteCloud(doc: jsPDF, x: number, y: number, scale = 1, color: RGB = [255, 255, 255]) {
  doc.setFillColor(...color);
  doc.circle(x, y, 4.5 * scale, 'F');
  doc.circle(x + 4.5 * scale, y - 1.5 * scale, 5.5 * scale, 'F');
  doc.circle(x + 9.5 * scale, y, 4.2 * scale, 'F');
  doc.roundedRect(x - 1 * scale, y - 1 * scale, 11.5 * scale, 5.5 * scale, 2 * scale, 2 * scale, 'F');
}

function drawCuteRocket(doc: jsPDF, cx: number, cy: number, scale = 1) {
  // Flame
  doc.setFillColor(251, 146, 60);
  doc.triangle(
    cx - 2.2 * scale, cy + 7.5 * scale,
    cx + 2.2 * scale, cy + 7.5 * scale,
    cx, cy + 12.5 * scale,
    'F'
  );
  doc.setFillColor(253, 224, 71);
  doc.triangle(
    cx - 1.2 * scale, cy + 7.5 * scale,
    cx + 1.2 * scale, cy + 7.5 * scale,
    cx, cy + 10.5 * scale,
    'F'
  );
  // Fins
  doc.setFillColor(244, 63, 94);
  doc.triangle(
    cx - 3.6 * scale, cy + 2 * scale,
    cx - 3.6 * scale, cy + 7.5 * scale,
    cx - 7 * scale, cy + 8.5 * scale,
    'F'
  );
  doc.triangle(
    cx + 3.6 * scale, cy + 2 * scale,
    cx + 3.6 * scale, cy + 7.5 * scale,
    cx + 7 * scale, cy + 8.5 * scale,
    'F'
  );
  // Body
  doc.setFillColor(255, 255, 255);
  doc.ellipse(cx, cy + 1 * scale, 4.2 * scale, 7.5 * scale, 'F');
  // Nose cone
  doc.setFillColor(244, 63, 94);
  doc.triangle(
    cx - 3.3 * scale, cy - 3.2 * scale,
    cx + 3.3 * scale, cy - 3.2 * scale,
    cx, cy - 9 * scale,
    'F'
  );
  // Window
  doc.setFillColor(56, 189, 248);
  doc.circle(cx, cy + 0.2 * scale, 2 * scale, 'F');
  doc.setFillColor(224, 242, 254);
  doc.circle(cx - 0.5 * scale, cy - 0.3 * scale, 0.7 * scale, 'F');
}

function drawCuteTrophy(doc: jsPDF, cx: number, cy: number, scale = 1) {
  // Handles
  doc.setDrawColor(250, 204, 21);
  doc.setLineWidth(1.1 * scale);
  doc.circle(cx - 4.2 * scale, cy - 1 * scale, 2.2 * scale, 'S');
  doc.circle(cx + 4.2 * scale, cy - 1 * scale, 2.2 * scale, 'S');
  // Cup body
  doc.setFillColor(250, 204, 21);
  doc.roundedRect(cx - 4 * scale, cy - 4.5 * scale, 8 * scale, 6.5 * scale, 2 * scale, 2 * scale, 'F');
  // Stem & Base
  doc.rect(cx - 1.2 * scale, cy + 1.8 * scale, 2.4 * scale, 3 * scale, 'F');
  doc.setFillColor(217, 119, 6);
  doc.roundedRect(cx - 3.5 * scale, cy + 4.5 * scale, 7 * scale, 2 * scale, 0.8 * scale, 0.8 * scale, 'F');
  // Star on cup
  drawStar(doc, cx, cy - 1.2 * scale, 1.8 * scale, [255, 255, 255]);
}

function drawRainbowStripe(doc: jsPDF, x: number, y: number, w: number, h: number) {
  const colors: RGB[] = [
    [244, 63, 94],
    [251, 146, 60],
    [250, 204, 21],
    [52, 211, 153],
    [56, 189, 248],
    [167, 139, 250],
  ];
  const segW = w / colors.length;
  colors.forEach((c, idx) => {
    doc.setFillColor(...c);
    doc.rect(x + idx * segW, y, segW + 0.3, h, 'F');
  });
}

function drawVectorRadarChart(
  doc: jsPDF,
  cx: number,
  cy: number,
  radius: number,
  dimensions: FullAnalysisReport['dimensions'],
  accent: RGB
) {
  const axes: Array<{ key: DimensionKey; label: string }> = [
    { key: 'analitis', label: 'Analitis' },
    { key: 'kreativitas', label: 'Kreatif' },
    { key: 'kepemimpinan', label: 'Leader' },
    { key: 'sosial', label: 'Sosial' },
    { key: 'ketelitian', label: 'Teliti' },
  ];

  const getPt = (idx: number, pct: number): [number, number] => {
    const angle = (Math.PI * 2 * idx) / axes.length - Math.PI / 2;
    const r = (pct / 100) * radius;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  // Concentric grids
  [100, 75, 50, 25].forEach((lvl) => {
    const pts = axes.map((_, i) => getPt(i, lvl));
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(lvl === 100 ? 0.45 : 0.25);
    if (lvl === 100) {
      doc.setFillColor(248, 250, 252);
    }
    const deltas: Array<[number, number]> = [];
    for (let i = 1; i < pts.length; i++) {
      deltas.push([pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]]);
    }
    doc.lines(deltas, pts[0][0], pts[0][1], [1, 1], lvl === 100 ? 'FD' : 'S', true);
  });

  // Spokes
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.25);
  axes.forEach((_, i) => {
    const [ox, oy] = getPt(i, 100);
    doc.line(cx, cy, ox, oy);
  });

  // Data polygon (soft pastel fill + vivid stroke)
  const dataPts = axes.map((a, i) => getPt(i, dimensions[a.key]));
  const deltas: Array<[number, number]> = [];
  for (let i = 1; i < dataPts.length; i++) {
    deltas.push([dataPts[i][0] - dataPts[i - 1][0], dataPts[i][1] - dataPts[i - 1][1]]);
  }
  // Soft tinted fill
  const softFill: RGB = [
    Math.round(accent[0] * 0.25 + 255 * 0.75),
    Math.round(accent[1] * 0.25 + 255 * 0.75),
    Math.round(accent[2] * 0.25 + 255 * 0.75),
  ];
  doc.setFillColor(...softFill);
  doc.setDrawColor(...accent);
  doc.setLineWidth(0.9);
  doc.lines(deltas, dataPts[0][0], dataPts[0][1], [1, 1], 'FD', true);

  // Dots & labels
  axes.forEach((a, i) => {
    const [dx, dy] = dataPts[i];
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...accent);
    doc.setLineWidth(0.8);
    doc.circle(dx, dy, 1.5, 'FD');

    const [lx, ly] = getPt(i, 128);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...PALETTE.navy);
    doc.text(a.label, lx, ly - 1, { align: 'center' });
    doc.setTextColor(...accent);
    doc.setFontSize(7.5);
    doc.text(`${dimensions[a.key]}%`, lx, ly + 2.6, { align: 'center' });
  });
}

async function createCircularPhotoDataUrl(dataUrl: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const size = 240;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(null);
        return;
      }
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2 - 6, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

      ctx.strokeStyle = '#bef264';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2 - 5, 0, Math.PI * 2);
      ctx.stroke();

      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

function addPageFooter(doc: jsPDF, pageNum: number, totalPages: number, nickname: string) {
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  drawRainbowStripe(doc, 14, pageH - 12, pageW - 28, 1.2);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...PALETTE.muted);
  doc.text(`Peta Anakku • Laporan Personal ${nickname}`, 14, pageH - 6.5);
  doc.text(`Halaman ${pageNum} dari ${totalPages}`, pageW - 14, pageH - 6.5, { align: 'right' });
}

function drawSectionBadge(doc: jsPDF, x: number, y: number, title: string, bg: RGB, fg: RGB) {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  const tw = doc.getTextWidth(title);
  doc.setFillColor(...bg);
  doc.roundedRect(x, y - 4.8, tw + 8, 6.8, 3.2, 3.2, 'F');
  doc.setTextColor(...fg);
  doc.text(title, x + 4, y);
}

// ---------------- MAIN COLORFUL 3-PAGE PDF GENERATOR ----------------

export async function generateColorfulChildReportPdfBlob(
  report: FullAnalysisReport
): Promise<{ blob: Blob; filename: string }> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentW = pageW - margin * 2;
  const nick = report.input.nickname || report.input.fullName.split(' ')[0] || 'Ananda';
  const isGirl = report.input.gender === 'perempuan';

  const heroPrimary: RGB = isGirl ? [190, 24, 93] : [67, 56, 202];
  const accentColor: RGB = isGirl ? PALETTE.pink : PALETTE.violet;

  const circularPhoto = report.input.photoDataUrl
    ? await createCircularPhotoDataUrl(report.input.photoDataUrl)
    : null;

  // =========================================================================
  // HALAMAN 1: SAMPUL DUNIA ANAK, RADAR 5D & 5 PILAR
  // =========================================================================
  doc.setFillColor(...PALETTE.creamBg);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Colorful Hero Banner with Kids-World Vector Art
  doc.setFillColor(...heroPrimary);
  doc.roundedRect(margin, 11, contentW, 48, 7, 7, 'F');
  drawRainbowStripe(doc, margin + 8, 11, contentW - 16, 2.2);

  // Decorative animated-feel kids illustrations inside banner
  drawCuteSun(doc, pageW - margin - 14, 24, 5.5);
  drawCuteCloud(doc, pageW - margin - 34, 48, 0.85, [255, 255, 255]);
  drawCuteCloud(doc, margin + 6, 52, 0.65, [224, 242, 254]);
  drawStar(doc, pageW - margin - 27, 20, 2.4, [190, 242, 100]);
  drawStar(doc, pageW - margin - 9, 41, 2, [253, 224, 71]);
  drawStar(doc, margin + 108, 18, 1.8, [244, 114, 182]);

  // Avatar / Photo
  if (circularPhoto) {
    doc.addImage(circularPhoto, 'PNG', margin + 7, 20, 26, 26);
  } else {
    doc.setFillColor(255, 255, 255);
    doc.circle(margin + 20, 33, 13, 'F');
    doc.setDrawColor(...PALETTE.lime);
    doc.setLineWidth(1.4);
    doc.circle(margin + 20, 33, 13, 'S');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(...heroPrimary);
    doc.text(nick.charAt(0).toUpperCase(), margin + 20, 35.5, { align: 'center' });
  }

  // Hero Text
  const textX = margin + 38;
  doc.setFillColor(...PALETTE.lime);
  doc.roundedRect(textX, 18, 52, 5.6, 2.8, 2.8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...PALETTE.navy);
  doc.text(`PETA POTENSI • ${report.numerology.ageStageLabel.toUpperCase()}`, textX + 3, 21.8);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...PALETTE.white);
  doc.text(`Halo Ayah & Bunda! Ini Peta ${nick}`, textX, 30.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text(
    `${report.input.fullName}  |  Usia ${report.numerology.ageYears} Tahun`,
    textX,
    36.8
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...PALETTE.lime);
  doc.text(
    `Superpower Utama: ${report.primaryArchetype.title}`,
    textX,
    44.5
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(241, 245, 249);
  doc.text(
    `Didukung karakter: ${report.secondaryArchetype.title}  •  Harmony Nama ${report.numerology.harmonyScore}%`,
    textX,
    50.2
  );

  // Archetype Story Box
  let y = 65;
  doc.setFillColor(...PALETTE.white);
  doc.setDrawColor(...PALETTE.borderSoft);
  doc.setLineWidth(0.4);
  doc.roundedRect(margin, y, contentW, 20, 5, 5, 'FD');
  drawCuteTrophy(doc, margin + 10, y + 10, 0.95);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...accentColor);
  doc.text(`Mengenal Dunia ${nick} (${report.primaryArchetype.tagline})`, margin + 20, y + 6.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...PALETTE.slate);
  const archLines = doc.splitTextToSize(
    `${nick} adalah sosok yang ${report.primaryArchetype.description.charAt(0).toLowerCase()}${report.primaryArchetype.description.slice(1)} Cara terbaik mendukungnya adalah dengan menyalurkan keunggulannya lewat aktivitas seru setiap hari.`,
    contentW - 25
  ) as string[];
  doc.text(archLines, margin + 20, y + 11.5);

  // Radar Chart (Left) + 5 Dimension Bars (Right)
  y = 91;
  const leftW = 84;
  const rightX = margin + leftW + 5;
  const rightW = contentW - leftW - 5;

  // Left card: Vector Radar
  doc.setFillColor(...PALETTE.white);
  doc.setDrawColor(...PALETTE.borderSoft);
  doc.roundedRect(margin, y, leftW, 74, 5, 5, 'FD');
  drawSectionBadge(doc, margin + 5, y + 8.5, 'Grafik Radar 5 Dimensi', PALETTE.violetSoft, PALETTE.violet);
  drawVectorRadarChart(doc, margin + leftW / 2, y + 43, 21.5, report.dimensions, accentColor);

  // Right card: 5 Colorful Progress Bars
  doc.setFillColor(...PALETTE.white);
  doc.setDrawColor(...PALETTE.borderSoft);
  doc.roundedRect(rightX, y, rightW, 74, 5, 5, 'FD');
  drawSectionBadge(doc, rightX + 5, y + 8.5, 'Skor Kekuatan Utama', PALETTE.skySoft, PALETTE.sky);

  const dimBarColors: Record<DimensionKey, RGB> = {
    analitis: [14, 165, 233],
    kreativitas: [168, 85, 247],
    kepemimpinan: [249, 115, 22],
    sosial: [16, 185, 129],
    ketelitian: [99, 102, 241],
  };

  let barY = y + 17;
  (Object.entries(report.dimensions) as Array<[DimensionKey, number]>).forEach(([k, score]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...PALETTE.navy);
    doc.text(DIMENSION_LABELS[k], rightX + 5, barY);
    doc.setTextColor(...dimBarColors[k]);
    doc.text(`${score}%`, rightX + rightW - 5, barY, { align: 'right' });

    // Bar track
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(rightX + 5, barY + 1.8, rightW - 10, 3.6, 1.8, 1.8, 'F');
    // Bar fill
    doc.setFillColor(...dimBarColors[k]);
    doc.roundedRect(
      rightX + 5,
      barY + 1.8,
      Math.max(6, ((rightW - 10) * score) / 100),
      3.6,
      1.8,
      1.8,
      'F'
    );
    barY += 11.2;
  });

  // 5 Pillars Pastel Cards Grid
  y = 171;
  drawSectionBadge(doc, margin, y + 3, 'Ringkasan 5 Pilar Unik ' + nick, PALETTE.amberSoft, [180, 83, 9]);
  y += 7;

  const pillars: Array<{ title: string; body: string; bg: RGB; accent: RGB }> = [
    {
      title: `1. Bentuk Wajah: ${report.faceShapeInsight.label}`,
      body: report.faceShapeInsight.traits,
      bg: PALETTE.skySoft,
      accent: PALETTE.sky,
    },
    {
      title: `2. Telapak Tangan: ${report.palmInsight.label}`,
      body: report.palmInsight.traits,
      bg: PALETTE.violetSoft,
      accent: PALETTE.violet,
    },
    {
      title: `3. Tanggal Lahir: Life Path ${report.numerology.lifePathNumber} (${report.numerology.lifePathTitle})`,
      body: report.numerology.lifePathSummary,
      bg: PALETTE.amberSoft,
      accent: [180, 83, 9],
    },
    {
      title: `4. Nama Lengkap: Expression ${report.numerology.expressionNumber} (${report.numerology.expressionTitle})`,
      body: report.numerology.expressionSummary,
      bg: PALETTE.pinkSoft,
      accent: PALETTE.pink,
    },
  ];

  const colW = (contentW - 4) / 2;
  pillars.forEach((p, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const px = margin + col * (colW + 4);
    const py = y + row * 28;

    doc.setFillColor(...p.bg);
    doc.roundedRect(px, py, colW, 25, 4.5, 4.5, 'F');
    doc.setFillColor(...p.accent);
    doc.roundedRect(px, py, 2.4, 25, 1.2, 1.2, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...PALETTE.navy);
    doc.text(p.title, px + 5, py + 6.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...PALETTE.slate);
    const lines = doc.splitTextToSize(p.body, colW - 8) as string[];
    doc.text(lines.slice(0, 3), px + 5, py + 11.5);
  });

  // Pillar 5: Harmony Score Wide Card
  const hY = y + 56;
  doc.setFillColor(...PALETTE.emeraldSoft);
  doc.roundedRect(margin, hY, contentW, 24, 5, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(6, 95, 70);
  doc.text(
    `5. Nama Panggilan (${report.input.nickname}) • Keselarasan Nama: ${report.numerology.harmonyScore}% (${report.numerology.harmonyLabel})`,
    margin + 5,
    hY + 7
  );
  // Harmony progress bar
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margin + 5, hY + 9.5, contentW - 10, 3.6, 1.8, 1.8, 'F');
  doc.setFillColor(...PALETTE.emerald);
  doc.roundedRect(
    margin + 5,
    hY + 9.5,
    ((contentW - 10) * report.numerology.harmonyScore) / 100,
    3.6,
    1.8,
    1.8,
    'F'
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(...PALETTE.slate);
  const hLines = doc.splitTextToSize(
    `Energi panggilan sehari-hari (${report.numerology.dailyPersonaTitle}): ${report.numerology.dailyPersonaSummary}`,
    contentW - 10
  ) as string[];
  doc.text(hLines.slice(0, 2), margin + 5, hY + 17.5);

  addPageFooter(doc, 1, 3, nick);

  // =========================================================================
  // HALAMAN 2: PETA MENGASAH SKILL & MISI SERU 30 HARI DI RUMAH
  // =========================================================================
  doc.addPage();
  doc.setFillColor(...PALETTE.creamBg);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Colorful Emerald/Teal Banner
  doc.setFillColor(5, 150, 105);
  doc.roundedRect(margin, 11, contentW, 30, 7, 7, 'F');
  drawRainbowStripe(doc, margin + 8, 11, contentW - 16, 2);
  drawCuteTrophy(doc, pageW - margin - 14, 26, 1.1);
  drawStar(doc, pageW - margin - 28, 19, 2.2, [190, 242, 100]);
  drawStar(doc, pageW - margin - 6, 18, 1.7, [253, 224, 71]);
  drawCuteCloud(doc, pageW - margin - 42, 35, 0.7, [209, 250, 229]);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.lime);
  doc.text(`PANDUAN APLIKATIF • FASE ${report.numerology.ageStageLabel.toUpperCase()}`, margin + 7, 19.5);
  doc.setFontSize(15);
  doc.setTextColor(...PALETTE.white);
  doc.text(`Cara Seru Mengasah Skill ${nick}`, margin + 7, 27.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(209, 250, 229);
  doc.text(
    `Fokus pada kekuatan alami ${nick} sambil melatih skill penyeimbang tanpa paksaan.`,
    margin + 7,
    34.5
  );

  // Core Skills (2x2 colorful grid)
  let y2 = 48;
  drawSectionBadge(doc, margin, y2 + 2, '1. Empat Skill Utama yang Paling Cocok Diasah', PALETTE.violetSoft, PALETTE.violet);
  y2 += 6;

  const skillCardColors: Array<{ bg: RGB; badge: RGB }> = [
    { bg: PALETTE.skySoft, badge: PALETTE.sky },
    { bg: PALETTE.violetSoft, badge: PALETTE.violet },
    { bg: PALETTE.pinkSoft, badge: PALETTE.pink },
    { bg: PALETTE.emeraldSoft, badge: PALETTE.emerald },
  ];

  report.skillCareerPlan.coreSkills.forEach((s, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const sx = margin + col * (colW + 4);
    const sy = y2 + row * 26;
    const theme = skillCardColors[idx % skillCardColors.length];

    doc.setFillColor(...theme.bg);
    doc.roundedRect(sx, sy, colW, 23, 4.5, 4.5, 'F');
    doc.setFillColor(...theme.badge);
    doc.roundedRect(sx + 4, sy + 4, 20, 4.6, 2.3, 2.3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.8);
    doc.setTextColor(...PALETTE.white);
    doc.text(s.category.toUpperCase(), sx + 14, sy + 7.2, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(...PALETTE.navy);
    doc.text(s.name, sx + 4, sy + 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...PALETTE.slate);
    const lines = doc.splitTextToSize(s.why, colW - 8) as string[];
    doc.text(lines.slice(0, 2), sx + 4, sy + 17.5);
  });

  // Balancing Skills Warm Card
  y2 += 54;
  doc.setFillColor(...PALETTE.amberSoft);
  doc.roundedRect(margin, y2, contentW, 25, 5, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(146, 64, 14);
  doc.text(
    `Skill Penyeimbang (Agar Tumbuh Kembang ${nick} Makin Seimbang — Area ${DIMENSION_LABELS[report.skillCareerPlan.lowestDimension]})`,
    margin + 5,
    y2 + 6.5
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(...PALETTE.slate);
  report.skillCareerPlan.balancingSkills.slice(0, 2).forEach((bs, i) => {
    const bLines = doc.splitTextToSize(`• ${bs.name}: ${bs.why}`, contentW - 10) as string[];
    doc.text(bLines[0], margin + 5, y2 + 12.5 + i * 5.8);
  });

  // Age-Adapted Action Plan Card
  y2 += 31;
  drawSectionBadge(
    doc,
    margin,
    y2 + 2,
    `2. Aktivitas Praktis Sesuai Usia (${report.skillCareerPlan.currentAgeRoadmap.stageLabel})`,
    PALETTE.skySoft,
    PALETTE.sky
  );
  y2 += 6;

  doc.setFillColor(...PALETTE.white);
  doc.setDrawColor(...PALETTE.borderSoft);
  doc.roundedRect(margin, y2, contentW, 43, 5, 5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...PALETTE.violet);
  doc.text(
    `Fokus Usia Ini: ${report.skillCareerPlan.currentAgeRoadmap.focusTitle}`,
    margin + 5,
    y2 + 7.5
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.slate);
  let actY = y2 + 13.5;
  report.skillCareerPlan.currentAgeRoadmap.activities.forEach((act) => {
    const lines = doc.splitTextToSize(`• ${act}`, contentW - 10) as string[];
    doc.text(lines.slice(0, 2), margin + 5, actY);
    actY += lines.slice(0, 2).length * 4.2 + 1.5;
  });

  doc.setFillColor(...PALETTE.emeraldSoft);
  doc.roundedRect(margin + 4, y2 + 32.5, contentW - 8, 7.5, 2.5, 2.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.6);
  doc.setTextColor(6, 95, 70);
  doc.text(
    `Peran Ayah & Bunda: ${report.skillCareerPlan.currentAgeRoadmap.parentRole}`,
    margin + 7,
    y2 + 37.3
  );

  // 30-Day Printable Quest Board (2x2 with checkboxes!)
  y2 += 49;
  drawSectionBadge(
    doc,
    margin,
    y2 + 2,
    `3. Papan Misi Seru 30 Hari Bersama ${nick} (Cukup 15-30 Menit / Minggu!)`,
    PALETTE.pinkSoft,
    PALETTE.pink
  );
  y2 += 6;

  report.skillCareerPlan.thirtyDayChallenge.forEach((ch, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = margin + col * (colW + 4);
    const cy = y2 + row * 31;

    doc.setFillColor(...PALETTE.white);
    doc.setDrawColor(...skillCardColors[idx % skillCardColors.length].badge);
    doc.setLineWidth(0.5);
    doc.roundedRect(cx, cy, colW, 28, 4.5, 4.5, 'FD');

    // Printable Checkbox!
    doc.setDrawColor(...PALETTE.navy);
    doc.setLineWidth(0.45);
    doc.roundedRect(cx + 4, cy + 4.5, 4.2, 4.2, 1, 1, 'S');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...PALETTE.navy);
    doc.text(ch.title, cx + 10.5, cy + 7.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...PALETTE.slate);
    const lines = doc.splitTextToSize(ch.activity, colW - 8) as string[];
    doc.text(lines.slice(0, 3), cx + 4, cy + 13.5);
  });

  // VAK Tip Strip at bottom of Page 2
  const vakY = y2 + 64;
  doc.setFillColor(...PALETTE.navy);
  doc.roundedRect(margin, vakY, contentW, 13, 4, 4, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(...PALETTE.lime);
  doc.text(
    `TIPS GAYA BELAJAR ${report.parentingGuide.learningStyle.toUpperCase()}:`,
    margin + 5,
    vakY + 5.2
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  doc.setTextColor(...PALETTE.white);
  doc.text(
    report.skillCareerPlan.thirtyDayChallenge[0]?.vakTip ?? '',
    margin + 5,
    vakY + 10.2
  );

  addPageFooter(doc, 2, 3, nick);

  // =========================================================================
  // HALAMAN 3: PETUALANGAN ARAH PROFESI & CHEAT SHEET AYAH-BUNDA
  // =========================================================================
  doc.addPage();
  doc.setFillColor(...PALETTE.creamBg);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Space / Future Career Banner with Cute Rocket Illustration!
  doc.setFillColor(49, 46, 129);
  doc.roundedRect(margin, 11, contentW, 32, 7, 7, 'F');
  drawRainbowStripe(doc, margin + 8, 11, contentW - 16, 2);
  drawCuteRocket(doc, pageW - margin - 15, 27, 1.05);
  drawStar(doc, pageW - margin - 30, 19, 2.3, [253, 224, 71]);
  drawStar(doc, pageW - margin - 26, 35, 1.6, [190, 242, 100]);
  drawStar(doc, pageW - margin - 6, 20, 1.6, [244, 114, 182]);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.lime);
  doc.text(`EKSPLORASI CITA-CITA & KARIER MASA DEPAN`, margin + 7, 19.5);
  doc.setFontSize(15);
  doc.setTextColor(...PALETTE.white);
  doc.text(`Petualangan Arah Profesi ${nick}`, margin + 7, 27.8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(224, 231, 255);
  doc.text(
    `Inspirasi bidang karier yang selaras dengan kombinasi bakat alami ${nick}.`,
    margin + 7,
    35.2
  );

  // Featured Hybrid Career Spotlight Card
  let y3 = 49;
  const hc = report.skillCareerPlan.hybridCareer;
  doc.setFillColor(...PALETTE.violetSoft);
  doc.setDrawColor(...PALETTE.violet);
  doc.setLineWidth(0.6);
  doc.roundedRect(margin, y3, contentW, 32, 5.5, 5.5, 'FD');

  doc.setFillColor(...PALETTE.violet);
  doc.roundedRect(margin + 5, y3 + 4.5, 48, 5.5, 2.7, 2.7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(...PALETTE.white);
  doc.text(`PROFESI HIBRIDA • COCOK ${hc.matchScore}%`, margin + 8, y3 + 8.2);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...PALETTE.navy);
  doc.text(hc.title, margin + 5, y3 + 15.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.slate);
  const hcLines = doc.splitTextToSize(`Kenapa cocok untuk ${nick}? ${hc.whyItFits}`, contentW - 10) as string[];
  doc.text(hcLines.slice(0, 2), margin + 5, y3 + 21);

  if (hc.majorTrack) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...PALETTE.violet);
    doc.text(`Jalur Minat Jurusan: ${hc.majorTrack}`, margin + 5, y3 + 29.2);
  }

  // Top 5 Career Cards
  y3 += 38;
  drawSectionBadge(doc, margin, y3 + 2, `Top 5 Inspirasi Profesi & Ekskul Pendukung`, PALETTE.skySoft, PALETTE.sky);
  y3 += 6;

  report.skillCareerPlan.topCareers.forEach((c, idx) => {
    const cy = y3 + idx * 17.5;
    doc.setFillColor(...PALETTE.white);
    doc.setDrawColor(...PALETTE.borderSoft);
    doc.setLineWidth(0.35);
    doc.roundedRect(margin, cy, contentW, 15.5, 4, 4, 'FD');

    // Number bubble
    const bubbleColor = skillCardColors[idx % skillCardColors.length].badge;
    doc.setFillColor(...bubbleColor);
    doc.circle(margin + 6.5, cy + 7.7, 3.6, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...PALETTE.white);
    doc.text(`${idx + 1}`, margin + 6.5, cy + 8.8, { align: 'center' });

    // Title & Cluster
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(...PALETTE.navy);
    doc.text(c.title, margin + 13, cy + 6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...bubbleColor);
    doc.text(`${c.cluster}  •  Cocok ${c.matchScore}%`, pageW - margin - 4, cy + 6, {
      align: 'right',
    });

    // Why & Ekskul
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...PALETTE.slate);
    const shortWhy = doc.splitTextToSize(
      `${c.whyItFits} (Ekskul: ${c.extracurriculars.join(', ')})`,
      contentW - 17
    ) as string[];
    doc.text(shortWhy.slice(0, 2), margin + 13, cy + 10.5);
  });

  // Cheat Sheet Ayah & Bunda di Rumah
  y3 += 92;
  drawSectionBadge(doc, margin, y3 + 2, `Cheat Sheet Praktis Ayah & Bunda di Rumah`, PALETTE.emeraldSoft, [6, 95, 70]);
  y3 += 6;

  doc.setFillColor(...PALETTE.white);
  doc.setDrawColor(...PALETTE.emerald);
  doc.setLineWidth(0.45);
  doc.roundedRect(margin, y3, contentW, 57, 5, 5, 'FD');

  // Column 1: Cara Belajar di Rumah
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(6, 95, 70);
  doc.text(`Cara Belajar Efektif (${report.parentingGuide.learningStyle.toUpperCase()}):`, margin + 5, y3 + 7);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  doc.setTextColor(...PALETTE.slate);
  let tipY = y3 + 12;
  report.parentingGuide.homeLearningTips.slice(0, 3).forEach((tip) => {
    const lines = doc.splitTextToSize(`• ${tip}`, colW - 6) as string[];
    doc.text(lines.slice(0, 3), margin + 5, tipY);
    tipY += lines.slice(0, 3).length * 3.8 + 2.2;
  });

  // Divider
  doc.setDrawColor(...PALETTE.borderSoft);
  doc.line(margin + colW + 2, y3 + 5, margin + colW + 2, y3 + 52);

  // Column 2: Kalimat Pujian & Hobi
  const c2X = margin + colW + 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...PALETTE.pink);
  doc.text(`Kalimat Pujian Penyemangat ${nick}:`, c2X, y3 + 7);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  doc.setTextColor(...PALETTE.slate);
  let pY = y3 + 12;
  report.parentingGuide.praiseAndMotivation.forEach((p) => {
    const lines = doc.splitTextToSize(`• ${p}`, colW - 8) as string[];
    doc.text(lines.slice(0, 3), c2X, pY);
    pY += lines.slice(0, 3).length * 3.8 + 2.2;
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...PALETTE.violet);
  doc.text(`Hobi & Ekskul Rekomendasi:`, c2X, y3 + 38);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  doc.setTextColor(...PALETTE.slate);
  const hobbyText = doc.splitTextToSize(
    [...report.parentingGuide.recommendedHobbies, ...report.skillCareerPlan.recommendedExtracurriculars.slice(0, 3)].join(' • '),
    colW - 8
  ) as string[];
  doc.text(hobbyText.slice(0, 3), c2X, y3 + 43);

  // Cute Pastel Disclaimer Box
  const dY = y3 + 61;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(...PALETTE.borderSoft);
  doc.roundedRect(margin, dY, contentW, 14, 3.5, 3.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(...PALETTE.muted);
  doc.text('Catatan Edukatif untuk Ayah & Bunda:', margin + 4, dY + 4.8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  const discLines = doc.splitTextToSize(
    'Peta Anakku adalah panduan inspiratif untuk mengenali potensi, mengasah skill, dan mengeksplorasi arah profesi anak secara menyenangkan — bukan diagnosis medis/psikologis klinis maupun batasan kaku atas cita-cita anak, karena bakat terus bertumbuh bersama kasih sayang dan stimulasi.',
    contentW - 8
  ) as string[];
  doc.text(discLines.slice(0, 2), margin + 4, dY + 8.8);

  addPageFooter(doc, 3, 3, nick);

  const blob = doc.output('blob');
  const filename = `Laporan-Peta-Anakku-${nick.replace(/\s+/g, '-')}.pdf`;
  return { blob, filename };
}
