export interface ScoreCardStat {
  label: string;
  value: string;
}

export interface ScoreCardData {
  eyebrow: string;
  title: string;
  heroValue: string;
  heroUnit: string;
  stats: ScoreCardStat[];
  footerNote: string;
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

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

export async function downloadScoreCardPng(data: ScoreCardData): Promise<boolean> {
  if (typeof document === 'undefined') return false;

  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  // Brand navy gradient background
  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, '#0B2142');
  bg.addColorStop(0.55, '#0F2D59');
  bg.addColorStop(1, '#163D74');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle decorative arcs
  ctx.fillStyle = 'rgba(245, 158, 11, 0.12)';
  ctx.beginPath();
  ctx.arc(980, 110, 260, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.beginPath();
  ctx.arc(90, 980, 240, 0, Math.PI * 2);
  ctx.fill();

  // Outer frame
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 56, 56, size - 112, size - 112, 36);
  ctx.stroke();

  // Logo + brand header
  const logo = await loadLogoImage();
  if (logo) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(154, 154, 46, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(108, 108, 92, 92);
    ctx.drawImage(logo, 108, 108, 92, 92);
    ctx.restore();
  } else {
    ctx.fillStyle = '#F59E0B';
    drawRoundedRect(ctx, 108, 108, 92, 92, 20);
    ctx.fill();
    ctx.fillStyle = '#0F2D59';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('R', 154, 166);
    ctx.textAlign = 'left';
  }

  ctx.fillStyle = '#FBBF24';
  ctx.font = '800 38px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('RLGS', 224, 152);
  const rlgsW = ctx.measureText('RLGS ').width;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('Akademi', 224 + rlgsW, 152);

  ctx.fillStyle = 'rgba(219, 234, 254, 0.85)';
  ctx.font = '600 22px "DM Sans", system-ui, sans-serif';
  ctx.fillText('Ücretsiz LGS & 7. Sınıf Eğitim Platformu', 224, 186);

  // Eyebrow badge
  ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
  drawRoundedRect(ctx, 108, 252, Math.min(size - 216, 460), 48, 24);
  ctx.fill();
  ctx.fillStyle = '#FCD34D';
  ctx.font = '700 22px "DM Sans", system-ui, sans-serif';
  ctx.fillText(data.eyebrow.toLocaleUpperCase('tr-TR'), 136, 284);

  // Exam title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 46px "Plus Jakarta Sans", system-ui, sans-serif';
  const titleLines = wrapText(ctx, data.title, size - 216);
  titleLines.forEach((line, idx) => {
    ctx.fillText(line, 108, 368 + idx * 58);
  });

  // Hero score card
  const heroTop = titleLines.length > 1 ? 470 : 426;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
  drawRoundedRect(ctx, 108, heroTop, size - 216, 210, 28);
  ctx.fill();
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
  ctx.lineWidth = 2.5;
  drawRoundedRect(ctx, 108, heroTop, size - 216, 210, 28);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#FBBF24';
  ctx.font = '800 108px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText(data.heroValue, size / 2, heroTop + 126);

  ctx.fillStyle = '#DBEAFE';
  ctx.font = '700 28px "DM Sans", system-ui, sans-serif';
  ctx.fillText(data.heroUnit, size / 2, heroTop + 174);

  // Stats grid
  const stats = data.stats.slice(0, 3);
  const statsTop = heroTop + 244;
  const gap = 24;
  const totalW = size - 216;
  const cardW = stats.length > 0 ? (totalW - gap * (stats.length - 1)) / stats.length : totalW;

  stats.forEach((stat, idx) => {
    const x = 108 + idx * (cardW + gap);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    drawRoundedRect(ctx, x, statsTop, cardW, 134, 22);
    ctx.fill();

    ctx.fillStyle = 'rgba(191, 219, 254, 0.9)';
    ctx.font = '600 21px "DM Sans", system-ui, sans-serif';
    ctx.fillText(stat.label, x + cardW / 2, statsTop + 48);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 38px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText(stat.value, x + cardW / 2, statsTop + 98);
  });

  // Challenge footer
  ctx.fillStyle = '#FCD34D';
  ctx.font = '700 30px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(data.footerNote, size / 2, 932);

  ctx.fillStyle = 'rgba(219, 234, 254, 0.78)';
  ctx.font = '500 20px "DM Sans", system-ui, sans-serif';
  ctx.fillText('RLGS Akademi ile ücretsiz çöz, puanını hesapla ve sıralamaya katıl', size / 2, 974);

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = data.fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
