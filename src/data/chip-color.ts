// Couleurs de puce : teinte de marque, logo ajusté pour rester lisible sur chaque thème.
export const THEME_COLUMN = { dark: '#111114', light: '#f4f4f2' } as const;
export const THEME_INK = { dark: '#ececec', light: '#18181b' } as const;
export const TINT = 0.12;

type Rgb = [number, number, number];
const parse = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
const toHex = (c: Rgb) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const mix = (a: Rgb, b: Rgb, t: number): Rgb => a.map((v, i) => v * (1 - t) + b[i] * t) as Rgb;

export function luminance(hex: string): number {
  const [r, g, b] = parse(hex).map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Fond de la puce : même mélange que le CSS (color-mix srgb). */
export function chipBackground(brand: string, theme: 'dark' | 'light'): string {
  return toHex(mix(parse(THEME_COLUMN[theme]), parse(brand), TINT));
}

/** Couleur du logo : la marque, éclaircie (sombre) ou assombrie (clair) jusqu'à 3:1 sur le fond de puce. */
export function logoColor(brand: string, theme: 'dark' | 'light'): string {
  const bg = chipBackground(brand, theme);
  const target: Rgb = theme === 'dark' ? [255, 255, 255] : [0, 0, 0];
  for (let t = 0; t <= 1; t += 0.02) {
    const c = toHex(mix(parse(brand), target, t));
    if (contrast(c, bg) >= 3) return c;
  }
  return toHex(target);
}
