import { animate, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

// Pixel art originaux : '#' = coque, 'o' = accent, '.' = vide.
const SHIPS = {
  fighter: {
    art: ['...#...', '..###..', '.##o##.', '#######', '#.###.#', '#..#..#'],
    hull: '#16161a', accent: '#2f4bff',
  },
  scout: {
    art: ['..##..', '.#oo#.', '######', '#.##.#', '..##..'],
    hull: '#6b6b73', accent: '#f59e0b',
  },
  cruiser: {
    art: ['#.......#', '##.###.##', '#########', '.###o###.', '..#####..', '...###...'],
    hull: '#16161a', accent: '#ef4444',
  },
} as const;

function PixelShip({ kind, px = 6 }: { kind: keyof typeof SHIPS; px?: number }) {
  const { art, hull, accent } = SHIPS[kind];
  const w = art[0].length;
  return (
    <svg width={w * px} height={art.length * px} viewBox={`0 0 ${w} ${art.length}`} shapeRendering="crispEdges" aria-hidden="true">
      {art.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={c === 'o' ? accent : hull} />,
        ),
      )}
    </svg>
  );
}

const Planet = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
    <circle cx="28" cy="28" r="14" fill="#fff" stroke="#16161a" strokeWidth="1.5" />
    <path d="M16 24c8 3 16 3 24 0" stroke="#2f4bff" strokeWidth="1.5" fill="none" />
    <ellipse cx="28" cy="28" rx="26" ry="7" fill="none" stroke="#16161a" strokeWidth="1.5" transform="rotate(-18 28 28)" />
  </svg>
);
const Star = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0l1.6 6.4L16 8l-6.4 1.6L8 16l-1.6-6.4L0 8l6.4-1.6z" fill="#16161a" /></svg>
);
const Code = ({ t }: { t: string }) => (
  <span className="mono rounded-md border border-line bg-white px-2 py-1 text-sm text-muted shadow-sm">{t}</span>
);

type Item = { side: 'l' | 'r'; top: string; offset: number; el: React.ReactNode; dx: number; dy: number; dur: number; rot: number };

const ITEMS: Item[] = [
  { side: 'l', top: '14%', offset: 0, el: <PixelShip kind="fighter" />, dx: 10, dy: -16, dur: 6, rot: -4 },
  { side: 'l', top: '30%', offset: 150, el: <Code t="</>" />, dx: -8, dy: 12, dur: 7, rot: 3 },
  { side: 'l', top: '47%', offset: 120, el: <Planet />, dx: 6, dy: -12, dur: 9, rot: 6 },
  { side: 'l', top: '64%', offset: 180, el: <PixelShip kind="scout" />, dx: 14, dy: 10, dur: 5.5, rot: 5 },
  { side: 'l', top: '82%', offset: 30, el: <Star />, dx: 0, dy: -10, dur: 4, rot: 20 },
  { side: 'r', top: '10%', offset: 100, el: <Star />, dx: 0, dy: 12, dur: 4.5, rot: -20 },
  { side: 'r', top: '24%', offset: 0, el: <PixelShip kind="cruiser" px={5} />, dx: -12, dy: -14, dur: 7.5, rot: 3 },
  { side: 'r', top: '42%', offset: 160, el: <Code t="{ }" />, dx: 8, dy: 12, dur: 6.5, rot: -4 },
  { side: 'r', top: '58%', offset: 10, el: <PixelShip kind="fighter" px={5} />, dx: -10, dy: 14, dur: 6, rot: -5 },
  { side: 'r', top: '76%', offset: 120, el: <Planet />, dx: -6, dy: -10, dur: 10, rot: -6 },
];

function Floater({ item, still }: { item: Item; still: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (still || !ref.current) return;
    const c = animate(
      ref.current,
      { x: [0, item.dx, 0], y: [0, item.dy, 0], rotate: [0, item.rot, 0] },
      { duration: item.dur, repeat: Infinity, ease: 'easeInOut' },
    );
    return () => c.stop();
  }, [item, still]);
  return (
    <div
      ref={ref}
      style={{ position: 'absolute', top: item.top, [item.side === 'l' ? 'left' : 'right']: item.offset }}
    >
      {item.el}
    </div>
  );
}

export default function Floaters() {
  const reduced = useReducedMotion();
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 hidden xl:block">
      <div className="absolute inset-y-0 left-0 w-[calc((100vw-768px)/2-24px)]">
        {ITEMS.filter((i) => i.side === 'l').map((i, k) => <Floater key={k} item={i} still={!!reduced} />)}
      </div>
      <div className="absolute inset-y-0 right-0 w-[calc((100vw-768px)/2-24px)]">
        {ITEMS.filter((i) => i.side === 'r').map((i, k) => <Floater key={k} item={i} still={!!reduced} />)}
      </div>
    </div>
  );
}
