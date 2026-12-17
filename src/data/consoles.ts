// Frise des consoles : un seul fichier à corriger. Années validées par Romain le 16/12/2026.
// Sprites : gamicons de Jason Wilson (MIT, voir docs/credits.md), 16 px maximum, `file` = public/media/passions/console-<file>.png.
// Une console sans sprite réel n’est pas listée (GBA SP, DSi, DSi XL, Xbox One, Switch, Series X).
export const consoles: { name: string; year: number; file: string; w: number; h: number }[] = [
  { name: 'Game Boy Color', year: 2000, file: 'gbc', w: 12, h: 16 },
  { name: 'Game Boy Advance', year: 2002, file: 'gba', w: 16, h: 11 },
  { name: 'PS2', year: 2003, file: 'ps2', w: 16, h: 12 },
  { name: 'DS', year: 2005, file: 'ds', w: 15, h: 16 },
  { name: 'Wii', year: 2006, file: 'wii', w: 8, h: 16 },
  { name: 'PSP', year: 2008, file: 'psp', w: 16, h: 9 },
  { name: 'Xbox 360', year: 2010, file: '360', w: 16, h: 16 },
  { name: '3DS', year: 2011, file: '3ds', w: 15, h: 16 },
  { name: 'Wii U', year: 2012, file: 'wiiu', w: 16, h: 11 },
];
