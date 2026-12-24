/** Poligon sederhana untuk figural TIU. Hanya SVG buatan sendiri dari angka, tanpa markup dari luar. */
import type { Figur } from '@/domain/figuralVisual';

/** Titik pusat poligon (pecahan ukuran kotak) menurut banyaknya. */
const PUSAT: Record<number, readonly (readonly [number, number])[]> = {
  1: [[0.5, 0.5]],
  2: [[0.27, 0.5], [0.73, 0.5]],
  3: [[0.5, 0.27], [0.27, 0.73], [0.73, 0.73]],
};

export function FigureSvg({ figur, size = 56 }: { figur: Figur; size?: number }) {
  const pusat = PUSAT[figur.jumlah ?? 1] ?? [[0.5, 0.5]];
  const r = pusat.length === 1 ? size / 2 - 5 : size * 0.21;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="shrink-0 rounded-md bg-white" aria-hidden="true" focusable="false">
      {pusat.map(([x, y]) => (
        <polygon
          key={`${x}-${y}`}
          points={Array.from({ length: figur.sisi }, (_, i) => {
            const a = -Math.PI / 2 + (2 * Math.PI * i) / figur.sisi;
            return `${(x * size + r * Math.cos(a)).toFixed(2)},${(y * size + r * Math.sin(a)).toFixed(2)}`;
          }).join(' ')}
          fill={figur.isi === 'hitam' ? '#111111' : '#ffffff'}
          stroke="#111111"
          strokeWidth={2}
        />
      ))}
    </svg>
  );
}
