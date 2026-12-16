// Dessins originaux (SVG en ligne, viewBox 120×120). Trame via #d-ht / #d-hd (définis dans Decor.astro).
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
  dumbbell: svg(`<g ${S} transform="rotate(-18 60 60)">
    <rect x="28" y="54" width="64" height="12" rx="3" fill="url(#d-hl)"/>
    <rect x="16" y="28" width="16" height="64" rx="4" fill="#16161a"/><rect x="6" y="38" width="10" height="44" rx="3" fill="url(#d-ht)"/>
    <rect x="88" y="28" width="16" height="64" rx="4" fill="#16161a"/><rect x="104" y="38" width="10" height="44" rx="3" fill="url(#d-ht)"/></g>`),
  fighter: svg(`<g ${S}>
    <path d="M60 6L76 54L112 94L86 90L74 108H46L34 90L8 94L44 54Z" fill="url(#d-ht)"/>
    <path d="M60 6V74" fill="none" stroke-width="1.6"/>
    <ellipse cx="60" cy="48" rx="8" ry="14" fill="#16161a"/><ellipse cx="57" cy="42" rx="2.4" ry="5" fill="#fff" stroke="none"/>
    <rect x="44" y="108" width="8" height="8" fill="#ff8a3d"/><rect x="68" y="108" width="8" height="8" fill="#ff8a3d"/>
    <path d="M22 92l12 -14M98 92l-12 -14" fill="none" stroke-width="1.6"/></g>`),
  cruiser: svg(`<g ${S} transform="rotate(-8 60 60)">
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
} as const;

export type ArtKey = keyof typeof ART;
export type Tape = 'yellow' | 'beige' | 'lavender';

// side : marge ; top : % de la hauteur de page ; p : position horizontale dans la marge (0 = bord de l'écran, 1 = côté contenu)
export const ITEMS: { art: ArtKey; side: 'l' | 'r'; top: number; p: number; size: number; rot: number; tape: Tape; dur: number }[] = [
  { art: 'handheld', side: 'l', top: 5, p: 0.55, size: 112, rot: -6, tape: 'yellow', dur: 7 },
  { art: 'creatureA', side: 'r', top: 8, p: 0.4, size: 120, rot: 5, tape: 'lavender', dur: 8 },
  { art: 'turntable', side: 'l', top: 22, p: 0.2, size: 140, rot: 4, tape: 'beige', dur: 9 },
  { art: 'camera', side: 'r', top: 24, p: 0.7, size: 130, rot: -5, tape: 'yellow', dur: 7.5 },
  { art: 'fighter', side: 'l', top: 38, p: 0.65, size: 120, rot: 7, tape: 'lavender', dur: 8.5 },
  { art: 'dumbbell', side: 'r', top: 42, p: 0.3, size: 130, rot: 3, tape: 'beige', dur: 9.5 },
  { art: 'videocam', side: 'l', top: 55, p: 0.25, size: 130, rot: -4, tape: 'yellow', dur: 7 },
  { art: 'creatureB', side: 'r', top: 60, p: 0.6, size: 112, rot: -7, tape: 'lavender', dur: 8 },
  { art: 'map', side: 'l', top: 70, p: 0.6, size: 140, rot: 6, tape: 'beige', dur: 9 },
  { art: 'headphones', side: 'r', top: 77, p: 0.25, size: 116, rot: 5, tape: 'yellow', dur: 7.5 },
  { art: 'gamepad', side: 'l', top: 86, p: 0.2, size: 130, rot: -5, tape: 'lavender', dur: 8 },
  { art: 'cruiser', side: 'r', top: 91, p: 0.55, size: 136, rot: 4, tape: 'beige', dur: 9 },
];
