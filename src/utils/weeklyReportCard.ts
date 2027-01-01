export interface WeeklyReportSubjectRow {
  label: string;
  accuracyPct: number;
  detail: string;
  color: string;
}

export interface WeeklyReportData {
  studentName: string;
  dateRangeLabel: string;
  quizCount: number;
  avgAccuracyPct: number;
  streakDays: number;
  completedTasks: number;
  totalTasks: number;
  completedMinutes: number;
  targetScore: number;
  latestScore?: number;
  subjectRows: WeeklyReportSubjectRow[];
  focusTopicNote: string;
  fileName: string;
}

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

function loadLogoImage(): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = '/assets/aistudio/rlgs-akademi-profil-800_993df029.png';
  });
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

export async function downloadWeeklyReportPng(
  data: WeeklyReportData
): Promise<boolean> {
  if (typeof document === 'undefined') return false;

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  // Warm paper background
  ctx.fillStyle = '#F9F8F6';
  ctx.fillRect(0, 0, width, height);

  // Navy header band
  const headerGrad = ctx.createLinearGradient(0, 0, width, 260);
  headerGrad.addColorStop(0, '#0B2142');
  headerGrad.addColorStop(1, '#163D74');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(0, 0, width, 268);

  // Subtle amber accent rule under header
  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(0, 268, width, 8);

  // Circular logo
  const logo = await loadLogoImage();
  if (logo) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(118, 134, 52, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(66, 82, 104, 104);
    ctx.drawImage(logo, 66, 82, 104, 104);
    ctx.restore();
  } else {
    ctx.fillStyle = '#F59E0B';
    drawRoundedRect(ctx, 66, 82, 104, 104, 24);
    ctx.fill();
    ctx.fillStyle = '#0F2D59';
    ctx.font = 'bold 42px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('R', 118, 148);
    ctx.textAlign = 'left';
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FCD34D';
  ctx.font = '700 20px "DM Sans", system-ui, sans-serif';
  ctx.fillText('HAFTALIK VELİ & ÖĞRETMEN KARNESİ', 198, 106);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 44px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('RLGS Akademi', 198, 158);

  ctx.fillStyle = '#DBEAFE';
  ctx.font = '500 22px "DM Sans", system-ui, sans-serif';
  const subtitle = data.studentName
    ? `${data.studentName} · ${data.dateRangeLabel}`
    : data.dateRangeLabel;
  ctx.fillText(subtitle, 198, 198);

  // Target badge on top right
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  drawRoundedRect(ctx, width - 292, 90, 226, 88, 18);
  ctx.fill();
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, width - 292, 90, 226, 88, 18);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FCD34D';
  ctx.font = '600 16px "DM Sans", system-ui, sans-serif';
  ctx.fillText('HEDEF PUAN', width - 179, 122);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 34px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText(`${data.targetScore}`, width - 179, 162);
  ctx.textAlign = 'left';

  // 4 KPI Cards
  const kpis = [
    {
      label: 'Çözülen Deneme / Test',
      value: `${data.quizCount}`,
      sub: 'Kayıtlı sınav sonucu',
    },
    {
      label: 'Ortalama Doğruluk',
      value: data.quizCount > 0 ? `%${data.avgAccuracyPct}` : '—',
      sub: data.latestScore ? `Son puan: ${data.latestScore.toFixed(1)}` : 'İlk deneme bekleniyor',
    },
    {
      label: 'Çalışma Serisi',
      value: `${data.streakDays} gün`,
      sub: 'Kesintisiz aktif seri',
    },
    {
      label: 'Haftalık Görevler',
      value: `${data.completedTasks}/${data.totalTasks}`,
      sub: `${data.completedMinutes} dk tamamlandı`,
    },
  ];

  const cardGap = 20;
  const padX = 64;
  const cardW = (width - padX * 2 - cardGap) / 2;
  const cardH = 128;

  kpis.forEach((kpi, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = padX + col * (cardW + cardGap);
    const y = 324 + row * (cardH + cardGap);

    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, x, y, cardW, cardH, 20);
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, x, y, cardW, cardH, 20);
    ctx.stroke();

    ctx.fillStyle = '#64748B';
    ctx.font = '600 18px "DM Sans", system-ui, sans-serif';
    ctx.fillText(kpi.label, x + 28, y + 38);

    ctx.fillStyle = '#0F2D59';
    ctx.font = '800 40px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText(kpi.value, x + 28, y + 84);

    ctx.fillStyle = '#475569';
    ctx.font = '500 17px "DM Sans", system-ui, sans-serif';
    ctx.fillText(kpi.sub, x + 28, y + 112);
  });

  // Subject accuracy card
  const sectionY = 636;
  const sectionH = 442;
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, padX, sectionY, width - padX * 2, sectionH, 24);
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, padX, sectionY, width - padX * 2, sectionH, 24);
  ctx.stroke();

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Ders Bazlı Başarı ve İlerleme', padX + 32, sectionY + 48);

  data.subjectRows.slice(0, 6).forEach((row, idx) => {
    const ry = sectionY + 88 + idx * 56;
    ctx.fillStyle = '#1E293B';
    ctx.font = '700 20px "DM Sans", system-ui, sans-serif';
    ctx.fillText(row.label, padX + 32, ry + 18);

    ctx.fillStyle = '#64748B';
    ctx.font = '500 17px "DM Sans", system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(row.detail, width - padX - 32, ry + 18);
    ctx.textAlign = 'left';

    const barX = padX + 32;
    const barY = ry + 30;
    const barW = width - padX * 2 - 64;
    ctx.fillStyle = '#E2E8F0';
    drawRoundedRect(ctx, barX, barY, barW, 14, 7);
    ctx.fill();

    const fillW = Math.max(0, Math.min(100, row.accuracyPct)) * (barW / 100);
    if (fillW > 0) {
      ctx.fillStyle = row.color;
      drawRoundedRect(ctx, barX, barY, Math.max(14, fillW), 14, 7);
      ctx.fill();
    }
  });

  // Focus recommendation box
  const focusY = 1110;
  ctx.fillStyle = '#FEF3C7';
  drawRoundedRect(ctx, padX, focusY, width - padX * 2, 134, 20);
  ctx.fill();
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, padX, focusY, width - padX * 2, 134, 20);
  ctx.stroke();

  ctx.fillStyle = '#92400E';
  ctx.font = '700 19px "DM Sans", system-ui, sans-serif';
  ctx.fillText('Öncelikli Tekrar Önerisi', padX + 28, focusY + 40);

  ctx.fillStyle = '#78350F';
  ctx.font = '500 21px "DM Sans", system-ui, sans-serif';
  const noteLines = wrapTextLines(ctx, data.focusTopicNote, width - padX * 2 - 56, 2);
  noteLines.forEach((line, i) => {
    ctx.fillText(line, padX + 28, focusY + 76 + i * 30);
  });

  // Footer
  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748B';
  ctx.font = '600 18px "DM Sans", system-ui, sans-serif';
  ctx.fillText(
    'RLGS Akademi ile oluşturuldu · Tüm dersler ve denemeler ücretsiz',
    width / 2,
    1302
  );

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = data.fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
