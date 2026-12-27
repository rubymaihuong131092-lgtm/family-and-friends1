import { SKG_BRAND } from '../data/skgData';
import type { SkgState } from '../types/skg';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadReportAsPng(state: SkgState): Promise<void> {
  const rows = Object.values(state.records);
  const width = 1100;
  const headerH = 210;
  const metaH = 110;
  const tableHeaderH = 54;
  const rowH = 48;
  const visibleRows = Math.max(rows.length, 1);
  const footerH = 130;
  const height = headerH + metaH + tableHeaderH + visibleRows * rowH + footerH + 40;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // White background + orange frame
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = '#c2410c';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, width - 10, height - 10);

  // Header band
  ctx.fillStyle = '#c2410c';
  ctx.fillRect(10, 10, width - 20, headerH - 10);

  // Logo box
  const logo = await loadImage(SKG_BRAND.logoPath);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(36, 30, 140, 140);
  if (logo) {
    ctx.drawImage(logo, 42, 36, 128, 128);
  } else {
    ctx.fillStyle = '#ea580c';
    ctx.font = '800 32px "Be Vietnam Pro", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('S.K.G', 106, 110);
    ctx.textAlign = 'left';
  }

  // Center info
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  ctx.font = '800 32px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(SKG_BRAND.centerName, 200, 74);
  ctx.font = '600 18px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillStyle = '#ffedd5';
  ctx.fillText(`Address: ${SKG_BRAND.address}  |  Hotline: ${SKG_BRAND.hotline}`, 200, 108);
  ctx.font = '700 22px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillStyle = '#fef08a';
  ctx.fillText('LEARNING RESULT REPORT — FAMILY & FRIENDS 1', 200, 148);

  // Student info box
  let y = headerH + 20;
  ctx.fillStyle = '#fff7ed';
  ctx.fillRect(36, y, width - 72, metaH - 20);
  ctx.strokeStyle = '#fdba74';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, y, width - 72, metaH - 20);

  ctx.fillStyle = '#1c1917';
  ctx.font = '800 22px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(`Student: ${state.student?.name ?? 'Guest'}`, 60, y + 38);
  ctx.fillText(`Class: ${state.student?.className ?? '—'}`, 520, y + 38);
  ctx.font = '600 16px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillStyle = '#78350f';
  ctx.fillText(`Date: ${new Date().toLocaleString('en-GB')}`, 60, y + 70);
  ctx.fillText(`Total Score: ${state.totalScore} pts  |  Wrong Attempts: ${state.totalWrong}  |  Best Streak: ${state.bestStreak}`, 520, y + 70);

  // Table Header
  y += metaH + 6;
  ctx.fillStyle = '#1c1917';
  ctx.fillRect(36, y, width - 72, tableHeaderH);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 16px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText('Section / Task', 56, y + 33);
  ctx.fillText('Status', 590, y + 33);
  ctx.fillText('Score', 720, y + 33);
  ctx.fillText('Wrong', 830, y + 33);
  ctx.fillText('Best Streak', 940, y + 33);
  y += tableHeaderH;

  if (rows.length === 0) {
    ctx.fillStyle = '#fafaf9';
    ctx.fillRect(36, y, width - 72, rowH);
    ctx.fillStyle = '#57534e';
    ctx.font = '600 16px "Be Vietnam Pro", Arial, sans-serif';
    ctx.fillText('No activities recorded yet. Complete any game or quiz to save results.', 56, y + 30);
    y += rowH;
  } else {
    rows.forEach((r, idx) => {
      ctx.fillStyle = idx % 2 === 0 ? '#ffffff' : '#fff7ed';
      ctx.fillRect(36, y, width - 72, rowH);
      ctx.strokeStyle = '#fed7aa';
      ctx.lineWidth = 1;
      ctx.strokeRect(36, y, width - 72, rowH);

      ctx.fillStyle = '#1c1917';
      ctx.font = '700 15px "Be Vietnam Pro", Arial, sans-serif';
      ctx.fillText(`${r.section} — ${r.title}`.slice(0, 56), 56, y + 30);

      ctx.fillStyle = r.done ? '#15803d' : '#c2410c';
      ctx.fillText(r.done ? 'DONE' : 'IN PROGRESS', 590, y + 30);

      ctx.fillStyle = '#1c1917';
      ctx.fillText(`${r.score} pts`, 720, y + 30);
      ctx.fillStyle = r.wrong > 0 ? '#dc2626' : '#57534e';
      ctx.fillText(String(r.wrong), 830, y + 30);
      ctx.fillStyle = '#c2410c';
      ctx.fillText(String(r.bestStreak), 940, y + 30);
      y += rowH;
    });
  }

  // Footer
  y += 28;
  const doneCount = rows.filter((r) => r.done).length;
  ctx.fillStyle = '#ea580c';
  ctx.fillRect(36, y, width - 72, 76);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 22px "Be Vietnam Pro", Arial, sans-serif';
  ctx.fillText(`TOTAL SCORE: ${state.totalScore} PTS   |   COMPLETED TASKS: ${doneCount}   |   SPEED BONUS: ${state.fastBonusCount}x`, 60, y + 46);

  const link = document.createElement('a');
  const safeName = (state.student?.name ?? 'Student').replace(/[^a-zA-Z0-9_-]+/g, '_');
  link.download = `SKG_FF1_Report_${safeName}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
