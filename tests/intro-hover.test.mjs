import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { ui } from '../src/i18n/ui.ts';

test('chaque groupe de mots survolables est présent dans une seule ligne de l’intro, en FR et en EN', () => {
  for (const lang of ['fr', 'en']) {
    const { intro, introHover } = ui[lang];
    assert.deepEqual(Object.keys(introHover), ['web', 'companies', 'agents']);
    for (const words of Object.values(introHover)) {
      assert.equal(intro.slice(1).filter(line => line.includes(words)).length, 1, `${lang} : ${words}`);
    }
  }
});
