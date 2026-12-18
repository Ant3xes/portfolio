import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import test from 'node:test';
import { trips, travelCards } from '../src/data/travel.ts';

test('la carte recense 22 voyages dans les huit pays, sans confondre les visites répétées', () => {
  assert.equal(trips.length, 22);
  assert.deepEqual([...new Set(trips.map(trip => trip.country))].sort(), ['ALB', 'BEL', 'DEU', 'ESP', 'FRA', 'ITA', 'NLD', 'PRT']);
  assert.equal(trips.filter(trip => trip.place.fr === 'Hambourg').length, 2);
  assert.equal(trips.filter(trip => trip.place.fr === 'Bretagne').length, 2);
});

test('les dix photos ont une version WebP et une vignette, dans cinq cartes', () => {
  const cardsWithPhotos = travelCards.filter(card => 'photos' in card);
  assert.equal(cardsWithPhotos.length, 5);
  const photos = cardsWithPhotos.flatMap(card => card.photos.map(photo => photo.file));
  assert.equal(new Set(photos).size, 10);
  for (const photo of photos) {
    const size = suffix => statSync(new URL(`../public/media/photos/${photo}${suffix}.webp`, import.meta.url)).size;
    assert.ok(size('-thumb') > 0 && size('-thumb') < size(''), photo);
  }
});
