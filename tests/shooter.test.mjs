import assert from 'node:assert/strict';
import test from 'node:test';
import { autopilot, createGame, difficulty, step, HEIGHT, LIVES, SHOT_DELAY, WIDTH } from '../src/game/shooter.ts';

const enemy = (x, y) => ({ x, y, base: y, phase: 0, reload: 99 });
const run = (game, seconds, input = {}) => { for (let t = 0; t < seconds; t += 1 / 60) step(game, 1 / 60, typeof input === 'function' ? input(game) : input); };

test('tir : le vaisseau part à gauche et lance deux lasers vers la droite, avec une cadence limitée', () => {
  const g = createGame();
  step(g, 1 / 60, { fire: true });
  step(g, 1 / 60, { fire: true });
  assert.equal(g.shots.length, 2);
  assert.ok(g.ship.x < WIDTH / 2 && g.ship.y === HEIGHT / 2);
  assert.ok(g.shots.every(s => s.x > g.ship.x && s.vx > 0 && s.vy === 0));
  run(g, SHOT_DELAY, { fire: true });
  assert.equal(g.shots.length, 4);
});

test('déplacement au clavier et à la souris, borné au terrain', () => {
  const g = createGame();
  run(g, 5, { dir: { x: -1, y: -1 } });
  assert.deepEqual([g.ship.x, g.ship.y], [9, 7]);
  run(g, 5, { target: { x: WIDTH * 2, y: HEIGHT * 2 } });
  assert.deepEqual([g.ship.x, g.ship.y], [WIDTH * .45, HEIGHT - 7]);
});

test('collision : un laser abat l’ennemi, explose et rapporte des points', () => {
  const g = createGame();
  g.enemies = [enemy(g.ship.x + 30, g.ship.y + 5)];
  step(g, 1 / 60, { fire: true });
  run(g, .2);
  assert.equal(g.enemies.length, 0);
  assert.equal(g.score, 100);
  assert.ok(g.booms.length);
});

test('perte de vie sur un tir ou un abordage, avec un répit', () => {
  const g = createGame();
  g.enemies = [enemy(10, 20)];
  const bullet = () => ({ x: g.ship.x, y: g.ship.y, vx: 0, vy: 0 });
  g.bullets = [bullet()];
  step(g, 1 / 60);
  assert.equal(g.lives, LIVES - 1);
  g.bullets = [bullet()];
  step(g, 1 / 60);
  assert.equal(g.lives, LIVES - 1);
  g.ship.safe = 0;
  g.bullets = [];
  g.enemies = [enemy(g.ship.x, g.ship.y)];
  step(g, 1 / 60);
  assert.equal(g.lives, LIVES - 2);
  assert.equal(g.enemies.length, 0);
});

test('fin de partie à la dernière vie : plus rien ne bouge ni ne tire', () => {
  const g = createGame();
  g.lives = 1;
  g.enemies = [enemy(10, 20)];
  g.bullets = [{ x: g.ship.x, y: g.ship.y, vx: 0, vy: 0 }];
  step(g, 1 / 60);
  assert.ok(g.over);
  assert.equal(g.lives, 0);
  const stopped = [g.enemies[0].x, g.ship.x];
  run(g, 2, { fire: true, dir: { x: 1, y: 0 } });
  assert.deepEqual([g.enemies[0].x, g.ship.x, g.shots.length, g.booms.length], [...stopped, 0, 0]);
});

test('difficulté croissante, vague après vague, puis plafonnée', () => {
  const [one, five] = [difficulty(1), difficulty(5)];
  assert.ok(five.count > one.count && five.speed > one.speed && five.bulletSpeed > one.bulletSpeed && five.reload < one.reload);
  assert.deepEqual(difficulty(50), difficulty(100));
  const g = createGame();
  run(g, 1.1);
  assert.deepEqual([g.wave, g.enemies.length], [1, one.count]);
  const first = g.enemies[0], entry = first.x;
  assert.ok(entry > WIDTH);
  run(g, 1);
  assert.ok(first.x < WIDTH);
  g.enemies = [];
  run(g, 1.1);
  assert.deepEqual([g.wave, g.enemies.length], [2, difficulty(2).count]);
});

test('pause : la partie est figée', () => {
  const g = createGame();
  run(g, 3, autopilot);
  g.paused = true;
  const before = structuredClone(g);
  run(g, 2, { fire: true, dir: { x: 1, y: 0 } });
  assert.deepEqual(g, before);
});
