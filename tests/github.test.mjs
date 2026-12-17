import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { contributionLevel } from '../src/data/github.ts';

test('la palette GitHub change aux seuils 1, 4, 7 et 10', () => {
  const counts = [0, 1, 3, 4, 6, 7, 9, 10, 40];
  assert.deepEqual(counts.map(contributionLevel), [0, 1, 1, 2, 2, 3, 3, 4, 4]);
});
