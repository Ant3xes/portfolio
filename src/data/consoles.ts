// Frise des consoles : un seul fichier à corriger. Liste et années validées par Romain le 16/12/2026.
// `kind` choisit le pictogramme pixel art (src/components/ConsoleIcon.astro).
export type ConsoleKind = 'handheld-gb' | 'handheld-wide' | 'clamshell' | 'psp' | 'home-black' | 'home-white' | 'wiiu' | 'switch' | 'series';

export const consoles: { name: string; year: number; kind: ConsoleKind }[] = [
  { name: 'Game Boy Color', year: 2000, kind: 'handheld-gb' },
  { name: 'Game Boy Advance', year: 2002, kind: 'handheld-wide' },
  { name: 'PS2', year: 2003, kind: 'home-black' },
  { name: 'Game Boy Advance SP', year: 2003, kind: 'clamshell' },
  { name: 'DS', year: 2005, kind: 'clamshell' },
  { name: 'Wii', year: 2006, kind: 'home-white' },
  { name: 'PSP', year: 2008, kind: 'psp' },
  { name: 'DSi', year: 2009, kind: 'clamshell' },
  { name: 'DSi XL', year: 2010, kind: 'clamshell' },
  { name: 'Xbox 360', year: 2010, kind: 'home-white' },
  { name: '3DS', year: 2011, kind: 'clamshell' },
  { name: 'Wii U', year: 2012, kind: 'wiiu' },
  { name: 'Xbox One', year: 2013, kind: 'home-black' },
  { name: 'Switch', year: 2017, kind: 'switch' },
  { name: 'Xbox Series X', year: 2020, kind: 'series' },
];
