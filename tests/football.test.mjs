import assert from 'node:assert/strict';
import test from 'node:test';
import { bounds, createMatch, step, GOAL_PAUSE, WIN_SCORE } from '../src/game/football.ts';

const idle = { dir: { x: 0, y: 0 } };
const run = (match, seconds, input = idle) => { for (let t = 0; t < seconds; t += 1 / 60) step(match, 1 / 60, typeof input === 'function' ? input(match) : input); };
/** Ballon lancé dans le but de droite (Romain marque) ou de gauche, joueurs écartés. */
const shoot = (match, side) => {
  const b = bounds(match);
  Object.assign(match.romain, { x: match.width / 2, y: b.top });
  Object.assign(match.mbappe, { x: match.width / 2, y: b.bottom });
  Object.assign(match.ball, { x: side > 0 ? b.right - 1 : b.left + 1, y: b.mid, vx: side * 100, vy: 0 });
  step(match, .05, idle);
};

test('un but compte pour le bon camp, une seule fois', () => {
  const match = createMatch(256, 60);
  shoot(match, 1);
  assert.deepEqual(match.score, [1, 0]);
  assert.equal(match.phase, 'goal');
  step(match, .1, idle);
  assert.deepEqual(match.score, [1, 0]);
});

test('hors du but, le ballon rebondit sur la ligne de fond', () => {
  const match = createMatch(256, 60);
  const b = bounds(match);
  Object.assign(match.ball, { x: b.right - 3, y: b.top + 3, vx: 100, vy: 0 });
  step(match, .05, idle);
  assert.deepEqual(match.score, [0, 0]);
  assert.ok(match.ball.vx < 0 && match.ball.x <= b.right - 2);
});

test('après un but, remise en jeu au centre, ballon côté encaisseur', () => {
  const match = createMatch(256, 60);
  shoot(match, -1);
  assert.deepEqual(match.score, [0, 1]);
  run(match, GOAL_PAUSE + .02);
  assert.equal(match.phase, 'play');
  assert.ok(match.ball.x < match.width / 2 && match.ball.x > match.width / 2 - 14);
  assert.equal(match.romain.x < match.ball.x, true);
});

test('la partie s’arrête au score gagnant', () => {
  const match = createMatch(256, 60);
  for (let goal = 0; goal < WIN_SCORE; goal += 1) { shoot(match, 1); run(match, GOAL_PAUSE + .02); }
  assert.equal(match.phase, 'over');
  const ball = { ...match.ball };
  run(match, 1);
  assert.deepEqual(match.ball, ball);
  assert.deepEqual(match.score, [WIN_SCORE, 0]);
});

test('en pause, rien ne bouge', () => {
  const match = createMatch(256, 60);
  run(match, 1);
  match.paused = true;
  const before = JSON.stringify(match);
  run(match, 1, { dir: { x: 1, y: 0 } });
  assert.equal(JSON.stringify(match), before);
});

test('le clavier et le doigt déplacent Romain ; Vicky court après le ballon', () => {
  const match = createMatch(256, 60);
  const x = match.romain.x;
  run(match, .2, { dir: { x: -1, y: 0 } });
  assert.ok(match.romain.x < x - 10);
  run(match, 1, { target: { x: 40, y: 30 } });
  assert.ok(Math.hypot(match.romain.x - 40, match.romain.y - 30) < 2);
  const chase = createMatch(256, 60);
  Object.assign(chase.ball, { x: 200 });
  const gap = Math.abs(chase.vicky.x - chase.ball.x);
  step(chase, .5, idle);
  assert.ok(Math.abs(chase.vicky.x - chase.ball.x) < gap);
});

for (const [width, height] of [[256, 60], [180, 72]]) {
  test(`terrain ${width}×${height} : une partie se termine, et un joueur qui suit le ballon peut gagner`, () => {
    const lost = createMatch(width, height);
    run(lost, 180);
    assert.equal(lost.phase, 'over');
    assert.equal(lost.score[1], WIN_SCORE);
    const won = createMatch(width, height);
    run(won, 180, ({ ball, romain }) => {
      const behind = romain.x < ball.x && Math.abs(romain.y - ball.y) < 4;
      return { target: behind ? ball : { x: ball.x - 6, y: ball.y + (romain.x < ball.x ? 0 : romain.y < ball.y ? -9 : 9) } };
    });
    assert.equal(won.phase, 'over');
    assert.equal(won.score[0], WIN_SCORE, `score ${won.score}`);
  });
}
