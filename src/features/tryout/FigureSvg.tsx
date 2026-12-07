/** Poligon sederhana untuk figural TIU. Hanya SVG buatan sendiri dari angka, tanpa markup dari luar. */
import type { Figur } from '@/domain/figuralVisual';

export function FigureSvg({ figur, size = 56 }: { figur: Figur; size?: number }) {
  const r = size / 2 - 5;
  const c = size / 2;
  const points = Array.from({ length: figur.sisi }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / figur.sisi;
    return `${(c + r * Math.cos(a)).toFixed(2)},${(c + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true" focusable="false">
      <polygon points={points} fill={figur.isi === 'hitam' ? '#111111' : '#ffffff'} stroke="#111111" strokeWidth={2} />
    </svg>
  );
}
