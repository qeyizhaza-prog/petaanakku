import type { DimensionKey, FullAnalysisReport } from '../engines/types';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lineCount++;
      if (lineCount >= maxLines) {
        ctx.fillText(`${line}...`, x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Generates a crisp 1080x1440 HD PNG Profile Card directly on Canvas 2D.
 * 100% immune to html2canvas oklch/Tailwind v4 bugs and works reliably on all mobile browsers.
 */
export async function generateProfileCardPngBlob(
  report: FullAnalysisReport
): Promise<Blob> {
  const W = 1080;
  const H = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D tidak didukung di browser ini.');
  }

  const isGirl = report.input.gender === 'perempuan';
  const accent = isGirl ? '#db2777' : '#7c3aed';
  const accentSoft = isGirl ? 'rgba(219,39,119,0.22)' : 'rgba(124,58,237,0.22)';
  const nick = report.input.nickname || report.input.fullName.split(' ')[0] || 'Ananda';

  // Background white canvas
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, W, H);

  // Outer card
  drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 48);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // Dark Neon Wrapped Header
  ctx.save();
  drawRoundedRect(ctx, 36, 36, W - 72, 480, 48);
  ctx.clip();
  const headerGrad = ctx.createLinearGradient(36, 36, W - 36, 516);
  if (isGirl) {
    headerGrad.addColorStop(0, '#0f172a');
    headerGrad.addColorStop(0.55, '#701a75');
    headerGrad.addColorStop(1, '#9f1239');
  } else {
    headerGrad.addColorStop(0, '#0f172a');
    headerGrad.addColorStop(0.55, '#1e1b4b');
    headerGrad.addColorStop(1, '#4c1d95');
  }
  ctx.fillStyle = headerGrad;
  ctx.fillRect(36, 36, W - 72, 480);

  // Ambient glow circles
  const glow1 = ctx.createRadialGradient(W - 140, 110, 10, W - 140, 110, 220);
  glow1.addColorStop(0, 'rgba(232,121,249,0.38)');
  glow1.addColorStop(1, 'rgba(232,121,249,0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(W - 360, 0, 360, 360);

  const glow2 = ctx.createRadialGradient(140, 460, 10, 140, 460, 200);
  glow2.addColorStop(0, 'rgba(190,242,100,0.28)');
  glow2.addColorStop(1, 'rgba(190,242,100,0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 240, 360, 300);
  ctx.restore();

  // Avatar or Photo
  const avatarX = 96;
  const avatarY = 96;
  const avatarSize = 152;
  if (report.input.photoDataUrl) {
    const img = await loadImage(report.input.photoDataUrl);
    if (img) {
      ctx.save();
      drawRoundedRect(ctx, avatarX, avatarY, avatarSize, avatarSize, 38);
      ctx.clip();
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      ctx.drawImage(img, sx, sy, minSide, minSide, avatarX, avatarY, avatarSize, avatarSize);
      ctx.restore();
    }
  } else {
    drawRoundedRect(ctx, avatarX, avatarY, avatarSize, avatarSize, 38);
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fill();
    ctx.fillStyle = '#bef264';
    ctx.font = 'bold 74px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(nick.charAt(0).toUpperCase(), avatarX + avatarSize / 2, avatarY + 102);
    ctx.textAlign = 'left';
  }
  drawRoundedRect(ctx, avatarX, avatarY, avatarSize, avatarSize, 38);
  ctx.strokeStyle = '#bef264';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Header Child Info
  const infoX = 282;
  drawRoundedRect(ctx, infoX, 98, 360, 42, 21);
  ctx.fillStyle = '#bef264';
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 21px "Segoe UI", sans-serif';
  ctx.fillText(`PETA ANAKKU • ${report.numerology.ageStageLabel.toUpperCase()}`, infoX + 20, 126);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px "Segoe UI", sans-serif';
  ctx.fillText(report.input.fullName.slice(0, 26), infoX, 194);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 28px "Segoe UI", sans-serif';
  ctx.fillText(
    `@${nick.toLowerCase().replace(/\s+/g, '')}  •  ${report.numerology.ageYears} Tahun  •  Harmony ${report.numerology.harmonyScore}%`,
    infoX,
    238
  );

  // Main Character Box inside header
  drawRoundedRect(ctx, 96, 286, W - 192, 186, 30);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#bef264';
  ctx.font = 'bold 22px "Segoe UI", sans-serif';
  ctx.fillText('MAIN CHARACTER VIBE', 128, 328);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px "Segoe UI", sans-serif';
  ctx.fillText(report.primaryArchetype.title, 128, 378);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '500 24px "Segoe UI", sans-serif';
  wrapText(ctx, report.primaryArchetype.description, 128, 416, W - 260, 32, 2);

  // Section: 5D Power Radar
  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 24px "Segoe UI", sans-serif';
  ctx.fillText('5D POWER RADAR', 96, 580);

  drawRoundedRect(ctx, W - 360, 548, 264, 46, 23);
  ctx.fillStyle = '#ede9fe';
  ctx.fill();
  ctx.fillStyle = '#6d28d9';
  ctx.font = 'bold 22px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${report.parentingGuide.learningStyle.toUpperCase()} LEARNER`, W - 228, 579);
  ctx.textAlign = 'left';

  // Draw Crisp Radar Chart
  const rCx = W / 2;
  const rCy = 830;
  const maxR = 195;
  const axes: Array<{ key: DimensionKey; label: string }> = [
    { key: 'analitis', label: 'Analitis' },
    { key: 'kreativitas', label: 'Kreatif' },
    { key: 'kepemimpinan', label: 'Leader' },
    { key: 'sosial', label: 'Sosial' },
    { key: 'ketelitian', label: 'Teliti' },
  ];

  const getPt = (idx: number, val: number) => {
    const angle = (Math.PI * 2 * idx) / axes.length - Math.PI / 2;
    const r = (val / 100) * maxR;
    return { x: rCx + r * Math.cos(angle), y: rCy + r * Math.sin(angle) };
  };

  [100, 75, 50, 25].forEach((lvl) => {
    ctx.beginPath();
    axes.forEach((_, i) => {
      const p = getPt(i, lvl);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    if (lvl === 100) {
      ctx.fillStyle = '#f8fafc';
      ctx.fill();
    }
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = lvl === 100 ? 3 : 2;
    ctx.stroke();
  });

  axes.forEach((_, i) => {
    const p = getPt(i, 100);
    ctx.beginPath();
    ctx.moveTo(rCx, rCy);
    ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Data polygon
  ctx.beginPath();
  axes.forEach((a, i) => {
    const p = getPt(i, report.dimensions[a.key]);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.closePath();
  ctx.fillStyle = accentSoft;
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.stroke();

  axes.forEach((a, i) => {
    const p = getPt(i, report.dimensions[a.key]);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    ctx.stroke();

    const lp = getPt(i, 128);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 26px "Segoe UI", sans-serif';
    ctx.fillText(a.label, lp.x, lp.y - 6);
    ctx.fillStyle = accent;
    ctx.font = 'bold 28px "Segoe UI", sans-serif';
    ctx.fillText(`${report.dimensions[a.key]}%`, lp.x, lp.y + 26);
  });
  ctx.textAlign = 'left';

  // Bottom 2 Bento Highlight Cards
  const cardY = 1095;
  const cardW = (W - 192 - 28) / 2;
  const cardH = 210;

  // Left: Top Hybrid Career
  drawRoundedRect(ctx, 96, cardY, cardW, cardH, 30);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.fillStyle = '#bef264';
  ctx.font = 'bold 21px "Segoe UI", sans-serif';
  ctx.fillText('TOP HYBRID CAREER', 126, cardY + 46);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 29px "Segoe UI", sans-serif';
  wrapText(ctx, report.skillCareerPlan.hybridCareer.title, 126, cardY + 92, cardW - 60, 38, 3);

  // Right: Priority Skill
  const rightX = 96 + cardW + 28;
  drawRoundedRect(ctx, rightX, cardY, cardW, cardH, 30);
  ctx.fillStyle = '#f5f3ff';
  ctx.fill();
  ctx.strokeStyle = '#ddd6fe';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#7c3aed';
  ctx.font = 'bold 21px "Segoe UI", sans-serif';
  ctx.fillText('PRIORITY SKILL', rightX + 30, cardY + 46);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 29px "Segoe UI", sans-serif';
  wrapText(
    ctx,
    report.skillCareerPlan.coreSkills[0]?.name ?? 'Problem Solving',
    rightX + 30,
    cardY + 92,
    cardW - 60,
    38,
    3
  );

  // Footer
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 21px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    'Peta Anakku • Kenali Karakter, Skill & Arah Profesi Anak',
    W / 2,
    H - 72
  );

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Gagal membuat gambar PNG.'));
      },
      'image/png',
      1
    );
  });
}
