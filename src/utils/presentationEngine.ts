import type { PresentationSlide } from '../data/presentationSlides';
import { PRESENTATION_GROUP_INFO } from '../data/presentationSlides';

export function clampSlideIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(index, total - 1));
}

export function getSlideProgressPercent(index: number, total: number): number {
  if (total <= 0) return 0;
  const clamped = clampSlideIndex(index, total);
  return Math.round(((clamped + 1) / total) * 100);
}

export function buildFullMcScriptText(slides: PresentationSlide[]): string {
  const lines: string[] = [
    `LỜI DẪN THUYẾT TRÌNH V-ING & TO-V — ${PRESENTATION_GROUP_INFO.className}, ${PRESENTATION_GROUP_INFO.schoolName}`,
    `Nhóm thực hiện: ${PRESENTATION_GROUP_INFO.members.join(', ')}`,
    '',
  ];

  for (const slide of slides) {
    lines.push(`Slide ${slide.number}/${slides.length} — ${slide.shortTitle}:`);
    for (const spoken of slide.mcLines) {
      lines.push(`- ${spoken}`);
    }
    lines.push('');
  }

  return lines.join('\n').trim();
}
