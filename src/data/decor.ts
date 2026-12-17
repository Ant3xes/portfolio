// Décor en collage. Trois sortes d'objets : dessins originaux (SVG en ligne, viewBox 120×120, trame via #d-ht / #d-hd / #d-hl
// définis dans Decor.astro), vrais sprites pixel (/media/passions, sources dans docs/credits.md) et polaroïds (photos de Romain).
import logoLR from '../assets/low-record-logo.svg?raw';
const S = 'stroke="#16161a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
const svg = (inner: string) => `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${inner}</svg>`;

export const ART = {
  handheld: svg(`<g ${S}>
    <rect x="28" y="8" width="64" height="104" rx="7" fill="url(#d-hl)"/>
    <rect x="35" y="15" width="50" height="42" rx="4" fill="#16161a"/>
    <rect x="41" y="21" width="38" height="30" rx="2" fill="url(#d-ht)"/>
    <path d="M40 79h14M47 72v14" stroke-width="6" fill="none"/>
    <circle cx="74" cy="82" r="5.5" fill="#16161a"/><circle cx="85" cy="74" r="5.5" fill="#16161a"/>
    <path d="M46 98l8 -3M58 98l8 -3" stroke-width="3"/>
    <path d="M76 96l9 -7M82 100l9 -7M88 104l8 -6" stroke-width="1.8"/></g>`),
  gamepad: svg(`<g ${S}>
    <path d="M14 42Q14 34 26 34H94Q106 34 106 42L113 84Q115 98 102 98Q92 98 87 88L83 80H37L33 88Q28 98 18 98Q5 98 7 84Z" fill="url(#d-hl)"/>
    <path d="M32 50v18M23 59h18" stroke-width="6" fill="none"/>
    <circle cx="86" cy="52" r="5" fill="#16161a"/><circle cx="96" cy="61" r="5" fill="#16161a"/>
    <circle cx="76" cy="61" r="5" fill="#e5484d"/>
    <rect x="52" y="52" width="6" height="3" fill="#16161a"/><rect x="62" y="52" width="6" height="3" fill="#16161a"/></g>`),
  creatureA: svg(`<g ${S}>
    <path d="M86 84Q108 84 104 56Q112 66 108 82Q104 98 84 98Z" fill="url(#d-ht)"/>
    <path d="M100 58l5 -14l5 14z" fill="#ff8a3d"/>
    <ellipse cx="58" cy="82" rx="28" ry="26" fill="#fff"/>
    <ellipse cx="58" cy="88" rx="15" ry="16" fill="url(#d-ht)"/>
    <path d="M36 28l-4 -20l20 12zM80 28l4 -20l-20 12z" fill="#16161a"/>
    <circle cx="58" cy="42" r="23" fill="#fff"/>
    <circle cx="49" cy="40" r="3.6" fill="#16161a"/><circle cx="67" cy="40" r="3.6" fill="#16161a"/>
    <path d="M53 51q5 4 10 0" fill="none"/>
    <circle cx="42" cy="48" r="4" fill="url(#d-hd)" stroke="none"/><circle cx="74" cy="48" r="4" fill="url(#d-hd)" stroke="none"/>
    <path d="M40 106l-2 6h14l-2 -6M66 106l-2 6h14l-2 -6" fill="#fff"/></g>`),
  creatureB: svg(`<g ${S}>
    <path d="M60 8C60 8 26 50 26 80C26 102 41 114 60 114C79 114 94 102 94 80C94 50 60 8 60 8Z" fill="url(#d-ht)"/>
    <path d="M32 78Q14 72 12 92Q24 96 34 90zM88 78Q106 72 108 92Q96 96 86 90z" fill="#fff"/>
    <circle cx="48" cy="72" r="9" fill="#fff"/><circle cx="72" cy="72" r="9" fill="#fff"/>
    <circle cx="50" cy="73" r="4" fill="#16161a"/><circle cx="70" cy="73" r="4" fill="#16161a"/>
    <path d="M52 90q8 7 16 0" fill="none"/>
    <path d="M60 26v14M52 34l8 -6l8 6" fill="none" stroke="#fff" stroke-width="3"/></g>`),
  turntable: svg(`<g ${S}>
    <rect x="8" y="14" width="104" height="92" rx="7" fill="url(#d-hl)"/>
    <circle cx="52" cy="62" r="36" fill="#16161a"/>
    <circle cx="52" cy="62" r="27" fill="none" stroke="#fff" stroke-width="1" opacity=".55"/>
    <circle cx="52" cy="62" r="20" fill="none" stroke="#fff" stroke-width="1" opacity=".55"/>
    <circle cx="52" cy="62" r="11" fill="#fff"/><circle cx="52" cy="62" r="11" fill="url(#d-hd)" stroke="none"/>
    <circle cx="52" cy="62" r="2" fill="#16161a"/>
    <circle cx="97" cy="28" r="6" fill="#fff"/>
    <path d="M97 28L76 72" stroke-width="3.4" fill="none"/><rect x="70" y="70" width="12" height="8" rx="1.5" transform="rotate(25 76 74)" fill="#16161a"/>
    <circle cx="97" cy="92" r="5" fill="#fff"/><path d="M97 92v-4" stroke-width="2"/></g>`),
  headphones: svg(`<g ${S}>
    <path d="M24 76C24 18 96 18 96 76" fill="none" stroke-width="8"/>
    <path d="M24 76C24 18 96 18 96 76" fill="none" stroke="#fff" stroke-width="2.5"/>
    <rect x="11" y="64" width="24" height="40" rx="10" fill="#16161a"/>
    <rect x="85" y="64" width="24" height="40" rx="10" fill="#16161a"/>
    <ellipse cx="33" cy="84" rx="6" ry="14" fill="url(#d-ht)"/><ellipse cx="87" cy="84" rx="6" ry="14" fill="url(#d-ht)"/></g>`),
  videocam: svg(`<g ${S}>
    <path d="M22 38l6 -12h30l4 12z" fill="#16161a"/>
    <rect x="10" y="38" width="72" height="46" rx="7" fill="url(#d-hl)"/>
    <path d="M82 52L106 40V82L82 70z" fill="#16161a"/>
    <circle cx="48" cy="61" r="17" fill="#16161a"/><circle cx="48" cy="61" r="10" fill="url(#d-ht)"/><circle cx="48" cy="61" r="3.5" fill="#fff" stroke="none"/>
    <circle cx="20" cy="48" r="3" fill="#e5484d" stroke="none"/>
    <path d="M30 84l-8 28M62 84l8 28M46 84v28" fill="none"/></g>`),
  camera: svg(`<g ${S}>
    <path d="M38 38l5 -9h24l5 9z" fill="#16161a"/>
    <rect x="9" y="38" width="102" height="66" rx="9" fill="url(#d-hl)"/>
    <path d="M9 52h102" fill="none"/>
    <rect x="17" y="28" width="16" height="10" rx="2" fill="#fff"/><rect x="86" y="28" width="14" height="10" rx="2" fill="#16161a"/>
    <circle cx="60" cy="76" r="23" fill="#16161a"/><circle cx="60" cy="76" r="15" fill="url(#d-ht)"/><circle cx="60" cy="76" r="6" fill="#16161a"/><circle cx="56" cy="72" r="2" fill="#fff" stroke="none"/>
    <circle cx="97" cy="46" r="2.2" fill="#16161a"/></g>`),
  dumbbell: svg(`<g ${S}>
    <rect x="28" y="54" width="64" height="12" rx="3" fill="url(#d-hl)"/>
    <rect x="16" y="28" width="16" height="64" rx="4" fill="#16161a"/><rect x="6" y="38" width="10" height="44" rx="3" fill="url(#d-ht)"/>
    <rect x="88" y="28" width="16" height="64" rx="4" fill="#16161a"/><rect x="104" y="38" width="10" height="44" rx="3" fill="url(#d-ht)"/></g>`),
  fighter: svg(`<g ${S}>
    <path d="M60 6L76 54L112 94L86 90L74 108H46L34 90L8 94L44 54Z" fill="url(#d-ht)"/>
    <path d="M60 6V74" fill="none" stroke-width="1.6"/>
    <ellipse cx="60" cy="48" rx="8" ry="14" fill="#16161a"/><ellipse cx="57" cy="42" rx="2.4" ry="5" fill="#fff" stroke="none"/>
    <rect x="44" y="108" width="8" height="8" fill="#ff8a3d"/><rect x="68" y="108" width="8" height="8" fill="#ff8a3d"/>
    <path d="M22 92l12 -14M98 92l-12 -14" fill="none" stroke-width="1.6"/></g>`),
  cruiser: svg(`<g ${S}>
    <path d="M4 60L92 34L112 52V68L92 86Z" fill="url(#d-ht)"/>
    <path d="M4 60L112 60M30 52L92 40M30 68L92 80" fill="none" stroke-width="1.5"/>
    <path d="M84 40V24H100V46" fill="#fff"/><rect x="82" y="17" width="20" height="7" rx="1" fill="#16161a"/>
    <rect x="94" y="52" width="14" height="16" fill="#16161a"/>
    <path d="M112 56h6M112 64h6" stroke="#ff8a3d" stroke-width="3"/>
    <circle cx="60" cy="60" r="4" fill="#fff"/></g>`),
  map: svg(`<g ${S}>
    <path d="M8 18L42 12L78 20L112 14V102L78 108L42 100L8 106Z" fill="#f1efe6"/>
    <path d="M42 12V100M78 20V108" fill="none" stroke-width="1.2" opacity=".6"/>
    <path d="M14 30Q26 22 38 34Q34 52 20 54Q10 46 14 30zM52 60Q68 48 76 66Q70 86 54 84zM84 28Q98 24 106 38Q98 52 88 46z" fill="url(#d-ht)" stroke-width="1.4"/>
    <path d="M22 92C38 88 40 66 56 66S74 40 92 40" fill="none" stroke="#e5484d" stroke-width="2.6" stroke-dasharray="1 6"/>
    <circle cx="22" cy="92" r="4.5" fill="#fff"/><path d="M88 34l8 12M96 34l-8 12" stroke="#e5484d" stroke-width="3" fill="none"/></g>`),
  vinyl: svg(`<g ${S}>
    <circle cx="60" cy="62" r="50" fill="#16161a"/>
    <circle cx="60" cy="62" r="40" fill="none" stroke="#fff" stroke-width="1" opacity=".5"/>
    <circle cx="60" cy="62" r="31" fill="none" stroke="#fff" stroke-width="1" opacity=".5"/>
    <circle cx="60" cy="62" r="20" fill="url(#d-hl)"/><circle cx="60" cy="62" r="3.2" fill="#16161a"/>
    <path d="M26 40A38 38 0 0 1 44 24" fill="none" stroke="#fff" stroke-width="3"/></g>`),
  cassette: svg(`<g ${S}>
    <rect x="8" y="26" width="104" height="70" rx="6" fill="url(#d-hl)"/>
    <rect x="20" y="36" width="80" height="30" rx="3" fill="#fff"/>
    <rect x="34" y="44" width="52" height="14" rx="7" fill="#16161a"/>
    <circle cx="44" cy="51" r="4" fill="#fff"/><circle cx="76" cy="51" r="4" fill="#fff"/>
    <path d="M30 96l6 -14h48l6 14" fill="#16161a"/><circle cx="42" cy="90" r="2" fill="#fff" stroke="none"/><circle cx="78" cy="90" r="2" fill="#fff" stroke="none"/></g>`),
  pokeball: svg(`<g ${S}>
    <circle cx="60" cy="62" r="48" fill="#fff"/>
    <path d="M12 62A48 48 0 0 1 108 62Z" fill="#e5484d"/>
    <path d="M12 62H108" fill="none" stroke-width="5"/>
    <circle cx="60" cy="62" r="14" fill="#fff"/><circle cx="60" cy="62" r="6" fill="url(#d-hl)"/>
    <path d="M30 36A38 38 0 0 1 48 24" fill="none" stroke="#fff" stroke-width="3.5"/></g>`),
  vader: svg(`<g ${S}>
    <path d="M22 76C18 30 46 10 60 10C74 10 102 30 98 76L90 98L76 110H44L30 98Z" fill="#16161a"/>
    <path d="M30 56Q60 44 90 56L86 74Q60 66 34 74Z" fill="url(#d-ht)"/>
    <path d="M52 78L60 90L68 78" fill="#fff"/>
    <path d="M44 98h32M48 104h24" fill="none" stroke="#fff" stroke-width="2.4"/>
    <path d="M36 28Q46 18 56 16" fill="none" stroke="#fff" stroke-width="3"/></g>`),
  deathstar: svg(`<g ${S}>
    <circle cx="60" cy="62" r="48" fill="url(#d-hl)"/>
    <path d="M13 66Q60 76 107 60" fill="none" stroke-width="3"/>
    <circle cx="82" cy="40" r="12" fill="#fff"/><circle cx="82" cy="40" r="6" fill="url(#d-ht)"/>
    <path d="M24 92Q40 100 56 98M30 28Q38 22 48 22" fill="none" stroke-width="1.4"/></g>`),
  mixer: svg(`<g ${S}>
    <rect x="8" y="20" width="104" height="82" rx="6" fill="url(#d-hl)"/>
    <circle cx="32" cy="38" r="8" fill="#16161a"/><circle cx="60" cy="38" r="8" fill="#16161a"/><circle cx="88" cy="38" r="8" fill="#16161a"/>
    <path d="M32 33v4M60 33v4M88 33v4" stroke="#fff" stroke-width="2"/>
    <path d="M30 54V86M60 54V86M90 54V86" fill="none" stroke-width="3"/>
    <rect x="23" y="62" width="14" height="8" rx="2" fill="#fff"/><rect x="53" y="74" width="14" height="8" rx="2" fill="#fff"/><rect x="83" y="58" width="14" height="8" rx="2" fill="#e5484d"/>
    <rect x="42" y="92" width="36" height="6" rx="2" fill="#16161a"/></g>`),
  clapper: svg(`<g ${S}>
    <rect x="12" y="50" width="96" height="56" rx="4" fill="url(#d-hl)"/>
    <path d="M12 66h96M12 82h96M44 50l-8 16M76 50l-8 16" fill="none" stroke-width="1.6"/>
    <path d="M10 26L104 12L110 34L16 46Z" fill="#16161a"/>
    <path d="M30 43l8 -26M54 40l8 -26M78 37l8 -26" stroke="#fff" stroke-width="7" fill="none"/>
    <path d="M10 26L104 12L110 34L16 46Z" fill="none"/></g>`),
  speaker: svg(`<g ${S}>
    <rect x="22" y="8" width="76" height="104" rx="8" fill="url(#d-hl)"/>
    <circle cx="60" cy="34" r="12" fill="#16161a"/><circle cx="60" cy="34" r="5" fill="url(#d-ht)"/>
    <circle cx="60" cy="76" r="26" fill="#16161a"/><circle cx="60" cy="76" r="17" fill="url(#d-ht)"/><circle cx="60" cy="76" r="6" fill="#16161a"/>
    <circle cx="34" cy="20" r="2.4" fill="#16161a"/></g>`),
  laptop: svg(`<g ${S}>
    <rect x="20" y="16" width="80" height="58" rx="4" fill="#16161a"/>
    <rect x="27" y="23" width="66" height="44" rx="1.5" fill="url(#d-ht)"/>
    <path d="M34 34h22M34 42h34M34 50h16" stroke="#16161a" stroke-width="3" fill="none"/>
    <path d="M6 80H114L106 98H14Z" fill="url(#d-hl)"/><path d="M48 80V84H72V80" fill="none" stroke-width="1.6"/></g>`),
  logoLR: svg(`<g ${S}>
    <rect x="6" y="26" width="108" height="68" rx="8" fill="#16161a"/>
    <svg x="16" y="38" width="88" height="46" viewBox="0 0 945 496" color="#fff" stroke="none">${logoLR.replace(/<\/?svg[^>]*>/g, '')}</svg></g>`),
} as const;

export type ArtKey = keyof typeof ART;
export type Tape = 'yellow' | 'beige' | 'lavender';

// Point d'accroche du scotch sur le bord réel de l'objet, en % de sa boîte (x, y), et pente locale du bord (deg).
// Dessins : relevé sur les tracés (viewBox 120). Sprites : première ligne où l'objet fait au moins 35 % de sa largeur.
const ANCHOR_ART: Record<ArtKey, [number, number, number]> = {
  handheld: [50, 7, 0], creatureA: [48, 17, 0], turntable: [50, 12, 0], camera: [46, 25, 0], fighter: [50, 22, 0],
  dumbbell: [50, 45, 0], videocam: [58, 32, 0], creatureB: [50, 18, 0], map: [50, 13, 0], headphones: [50, 25, 0],
  gamepad: [50, 28, 0], cruiser: [40, 39, -16], vinyl: [50, 10, 0], cassette: [50, 22, 0], pokeball: [50, 13, 0],
  vader: [50, 9, 0], deathstar: [50, 13, 0], mixer: [50, 17, 0], clapper: [48, 24, -8.5], speaker: [50, 7, 0],
  laptop: [50, 13, 0], logoLR: [50, 22, 0],
};
// Sprites : [fichier, largeur px d'origine, hauteur px d'origine, x %, y %]
export const SPRITES = {
  pikachu: ['pikachu', 41, 49, 46.3, 12.2], charizard: ['charizard', 64, 62, 47.7, 9.7], rayquaza: ['rayquaza', 62, 64, 32.3, 21.9],
  giratina: ['giratina', 80, 78, 48.1, 2.6], zekrom: ['zekrom', 95, 91, 61.1, 9.9], halo: ['halo', 24, 34, 56.2, 0],
  chocobo: ['chocobo', 30, 32, 71.7, 6.2], battlefield: ['battlefield', 44, 44, 50, 2.3],
  gbc: ['console-gbc', 12, 16, 50, 0], gba: ['console-gba', 16, 11, 50, 0], ds: ['console-ds', 15, 16, 50, 0], ps2: ['console-ps2', 16, 12, 50, 0],
  psp: ['console-psp', 16, 9, 50, 0], wii: ['console-wii', 8, 16, 50, 0], x360: ['console-360', 16, 16, 50, 0], n3ds: ['console-3ds', 15, 16, 50, 0],
  wiiu: ['console-wiiu', 16, 11, 50, 0],
} as const satisfies Record<string, readonly [string, number, number, number, number]>;
// Polaroïds (photos de Romain, miniatures 280 px dans /media/collage) : [fichier, largeur, hauteur]
export const PHOTOS = {
  faucon: ['faucon', 280, 210], dj: ['dj-neon', 280, 187], pogo: ['pogo', 280, 187], tournage: ['tournage', 210, 280],
} as const satisfies Record<string, readonly [string, number, number]>;

type Spec = { k: string; s: number; w?: number };
export type Item = {
  kind: 'art' | 'sprite' | 'photo'; key: string; side: 'l' | 'r'; top: number; p: number; size: number; rot: number;
  tape: Tape; dur: number; ta: number; tx: number; ty: number; tw: number; w: number; h: number; wide: boolean; src?: string; art?: string;
};

// k : art:<clé> | sprite:<clé> | photo:<clé> ; s : largeur affichée en px ; w : position (% de page) d'un objet affiché seulement sur écran ≥ 1700 px
const LEFT: Spec[] = [
  { k: 'art:handheld', s: 112 }, { k: 'sprite:pikachu', s: 123 }, { k: 'art:turntable', s: 140 }, { k: 'art:deathstar', s: 118 },
  { k: 'sprite:ds', s: 90 }, { k: 'photo:faucon', s: 132 }, { k: 'art:logoLR', s: 130 }, { k: 'sprite:rayquaza', s: 124 },
  { k: 'art:mixer', s: 132 }, { k: 'art:creatureA', s: 120 }, { k: 'sprite:psp', s: 96 }, { k: 'art:vader', s: 116 },
  { k: 'art:videocam', s: 130 }, { k: 'photo:tournage', s: 96 }, { k: 'sprite:chocobo', s: 120 }, { k: 'art:speaker', s: 112 },
  { k: 'sprite:wii', s: 56 }, { k: 'art:map', s: 140 }, { k: 'art:gamepad', s: 130 }, { k: 'art:pokeball', s: 112 },
  { k: 'sprite:n3ds', s: 90, w: 51.85 }, { k: 'sprite:gbc', s: 72, w: 74.85 },
];
const RIGHT: Spec[] = [
  { k: 'art:creatureB', s: 112 }, { k: 'art:camera', s: 130 }, { k: 'art:vinyl', s: 124 }, { k: 'sprite:ps2', s: 96 },
  { k: 'sprite:charizard', s: 128 }, { k: 'art:headphones', s: 116 }, { k: 'photo:dj', s: 132 }, { k: 'art:cruiser', s: 136 },
  { k: 'art:clapper', s: 128 }, { k: 'sprite:x360', s: 96 }, { k: 'sprite:giratina', s: 120 }, { k: 'art:cassette', s: 126 },
  { k: 'sprite:halo', s: 96 }, { k: 'art:fighter', s: 120 }, { k: 'art:dumbbell', s: 130 }, { k: 'photo:pogo', s: 132 },
  { k: 'sprite:zekrom', s: 142 }, { k: 'art:laptop', s: 126 }, { k: 'sprite:battlefield', s: 132 }, { k: 'sprite:gba', s: 96 },
  { k: 'sprite:wiiu', s: 96, w: 62.65 },
];
// Variations déterministes (pas de hasard : même rendu à chaque build)
const P = [0.1, 0.62, 0.3, 0.85, 0.45, 0.02, 0.72, 0.22, 0.92, 0.52];
const ROT = [-6, 5, -4, 7, -7, 4, -5, 6, -3, 3];
const TA = [-3, 2, -1, 3, -2, 1, 2, -3];
const TAPES: Tape[] = ['yellow', 'lavender', 'beige'];

function build(list: Spec[], side: 'l' | 'r', off: number): Item[] {
  let n = 0;
  return list.map((sp, idx) => {
    const [kind, key] = sp.k.split(':') as ['art' | 'sprite' | 'photo', string];
    // Les objets « large écran » s'intercalent entre deux objets normaux.
    const slot = sp.w ?? 2.5 + n++ * 4.7 + off;
    const i = idx + (side === 'r' ? 3 : 0);
    let w = 1, h = 1, tx = 50, ty = 0, ang = 0, src: string | undefined, art: string | undefined;
    if (kind === 'art') { const a = ANCHOR_ART[key as ArtKey]; [tx, ty, ang] = a; art = ART[key as ArtKey]; }
    else if (kind === 'sprite') { const [f, sw, sh, x, y] = SPRITES[key as keyof typeof SPRITES]; w = sw; h = sh; tx = x; ty = y; src = `/media/passions/${f}.png`; }
    else { const [f, pw, ph] = PHOTOS[key as keyof typeof PHOTOS]; w = pw; h = ph; src = `/media/collage/${f}.webp`; }
    return {
      kind, key, side, top: Math.round(slot * 10) / 10, p: sp.w ? 0.92 : P[i % P.length], size: sp.s,
      rot: ROT[(i * 3) % ROT.length], tape: TAPES[i % 3], dur: 7 + ((i * 7) % 30) / 10, ta: ang + TA[i % TA.length], tx, ty,
      tw: Math.max(34, Math.min(56, Math.round(sp.s * 0.38))), w, h, wide: !!sp.w, src, art,
    };
  });
}
export const ITEMS: Item[] = [...build(LEFT, 'l', 0), ...build(RIGHT, 'r', 1.4)];
