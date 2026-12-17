import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { techs } from '../src/data/stack.ts';
import { jobs } from '../src/data/experience.ts';
import { chipBackground, contrast, logoColor, THEME_INK } from '../src/data/chip-color.ts';

test('texte de puce AA (4.5:1) et logo ≥ 3:1 sur les deux thèmes, pour chaque techno', () => {
  for (const [name, { color }] of Object.entries(techs)) {
    for (const theme of ['dark', 'light']) {
      const bg = chipBackground(color, theme);
      assert.ok(contrast(THEME_INK[theme], bg) >= 4.5, `${name} texte ${theme}`);
      assert.ok(contrast(logoColor(color, theme), bg) >= 3, `${name} logo ${theme}`);
    }
  }
});

test('les technos des postes existent dans le registre', () => {
  for (const j of jobs) for (const s of j.stack) assert.ok(techs[s], `${j.company} : ${s}`);
});

test('chaque poste a la même structure FR et EN', () => {
  for (const j of jobs) assert.equal(j.points.fr.length, j.points.en.length, j.company);
});
