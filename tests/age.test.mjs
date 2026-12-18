import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { ageAtBuild } from '../src/data/age.ts';

const birthday = '2000-07-14';

test('l’âge change le jour de l’anniversaire à Paris', () => {
  assert.equal(ageAtBuild(birthday, new Date('2026-07-13T21:59:59Z')), 25);
  assert.equal(ageAtBuild(birthday, new Date('2026-07-13T22:00:00Z')), 26);
});

test('l’âge est omis si la date est absente, invalide ou future', () => {
  const now = new Date('2026-07-14T12:00:00Z');
  for (const date of [undefined, '', '2000-2-29', '2001-02-29', '2000-13-01', '2026-07-15']) {
    assert.equal(ageAtBuild(date, now), undefined);
  }
});
