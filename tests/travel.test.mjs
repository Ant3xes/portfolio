import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import test from 'node:test';
import { trips } from '../src/data/travel.ts';

test('la carte recense 22 voyages dans les huit pays, sans confondre les visites répétées', () => {
  assert.equal(trips.length, 22);
  assert.deepEqual([...new Set(trips.map(trip => trip.country))].sort(), ['ALB', 'BEL', 'DEU', 'ESP', 'FRA', 'ITA', 'NLD', 'PRT']);
  assert.equal(trips.filter(trip => trip.place.fr === 'Hambourg').length, 2);
  assert.equal(trips.filter(trip => trip.place.fr === 'Bretagne').length, 2);
});

test('chaque photo est rattachée à un seul voyage et a une version WebP et une vignette plus légère', () => {
  const photos = trips.flatMap(trip => (trip.photos ?? []).map(photo => photo.file));
  assert.ok(photos.length > 0);
  assert.equal(new Set(photos).size, photos.length);
  for (const photo of photos) {
    const size = suffix => statSync(new URL(`../public/media/photos/${photo}${suffix}.webp`, import.meta.url)).size;
    assert.ok(size('-thumb') > 0 && size('-thumb') < size(''), photo);
  }
});

test('aucun voyage ne dépasse 5 photos', () => {
  for (const trip of trips) assert.ok((trip.photos?.length ?? 0) <= 5, trip.place.fr);
});
