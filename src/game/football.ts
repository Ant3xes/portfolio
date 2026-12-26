// Logique du match, sans DOM. Unités : pixels du terrain ; la position d’un joueur est celle de ses pieds.
export type Point = { x: number; y: number };
export type Mover = Point & { dx: number; dy: number; cooldown: number };
export type Ball = Point & { vx: number; vy: number };
/** Direction au clavier, point visé au doigt, ou rien : le joueur est alors piloté par le jeu. */
export type Input = { dir?: Point; target?: Point };
export type Match = {
  width: number; height: number;
  phase: 'play' | 'goal' | 'over';
  paused: boolean;
  timer: number;
  score: [romain: number, mbappe: number];
  scorer: 0 | 1;
  romain: Mover; mbappe: Mover; vicky: Mover; ball: Ball;
};

export const WIN_SCORE = 3;
export const GOAL_PAUSE = 1.4;
export const GOAL_DEPTH = 8;
const SPEED = { romain: 62, mbappe: 45, demo: 46, vicky: 34 };
const KICK_RANGE = 6, KICK_SPEED = 100, FRICTION = 1.3;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
export const bounds = (m: { width: number; height: number }) => {
  const top = 17, bottom = m.height - 3, mid = Math.round((top + bottom) / 2), mouth = Math.round((bottom - top) * .56);
  return { left: GOAL_DEPTH, right: m.width - GOAL_DEPTH, top, bottom, mid, goalTop: mid - mouth / 2, goalBottom: mid + mouth / 2 };
};

const mover = (x: number, y: number): Mover => ({ x, y, dx: 0, dy: 0, cooldown: 0 });

/** Coup d’envoi ; le ballon est rendu du côté de l’équipe qui vient d’encaisser. */
export function kickoff(m: Match, favour?: 0 | 1): void {
  const { mid } = bounds(m);
  const half = m.width / 2;
  m.romain = mover(half - 34, mid);
  m.mbappe = mover(half + 34, mid);
  m.vicky = mover(half, m.height - 3);
  m.ball = { x: half + (favour === 0 ? -10 : favour === 1 ? 10 : 0), y: mid, vx: 0, vy: 0 };
  m.phase = 'play';
  m.timer = 0;
}

export function createMatch(width: number, height: number): Match {
  const m = { width, height, paused: false, score: [0, 0], scorer: 0 } as unknown as Match;
  kickoff(m);
  return m;
}

function move(m: Match, p: Mover, dir: Point, speed: number, dt: number): void {
  const b = bounds(m);
  const length = Math.hypot(dir.x, dir.y);
  // Les joueurs débordent un peu plus loin que le ballon : on peut toujours passer derrière lui.
  p.dx = length ? dir.x / length : 0;
  p.dy = length ? dir.y / length : 0;
  p.x = clamp(p.x + p.dx * speed * dt, b.left - 2, b.right + 2);
  p.y = clamp(p.y + p.dy * speed * dt, b.top, b.bottom);
}

const toward = (from: Point, to: Point): Point => {
  const x = to.x - from.x, y = to.y - from.y;
  return Math.hypot(x, y) < 1.5 ? { x: 0, y: 0 } : { x, y };
};

/** Se placer derrière le ballon (côté opposé au but visé), puis foncer dedans. */
function chase(m: Match, p: Mover, side: 1 | -1): Point {
  const { ball } = m;
  const behind = (ball.x - p.x) * side > 0;
  if (behind && Math.abs(ball.y - p.y) < 5) return toward(p, ball);
  const around = behind ? 0 : p.y <= ball.y ? -9 : 9;
  return toward(p, { x: ball.x - side * 6, y: ball.y + around });
}

function kick(m: Match, p: Mover, side: 1 | -1, lift: number): void {
  const { ball } = m;
  const x = ball.x - p.x, y = ball.y - p.y, distance = Math.hypot(x, y);
  if (p.cooldown > 0 || distance >= KICK_RANGE) return;
  const { mid } = bounds(m);
  const nx = distance ? x / distance : side, ny = distance ? y / distance : 0;
  // Frappe : à l’opposé du joueur, emportée par sa course ; `lift` évite les duels sans fin.
  const vx = nx + p.dx * .7 + side * .25;
  const vy = ny + p.dy * .7 + Math.sign(mid - ball.y) * .12 + lift;
  const length = Math.hypot(vx, vy) || 1;
  ball.vx = vx / length * KICK_SPEED;
  ball.vy = vy / length * KICK_SPEED;
  p.cooldown = .22;
}

export function step(m: Match, dt: number, input: Input = {}): void {
  if (m.paused || m.phase === 'over') return;
  if (m.phase === 'goal') {
    m.timer -= dt;
    if (m.timer <= 0) {
      if (m.score[m.scorer] >= WIN_SCORE) m.phase = 'over';
      else kickoff(m, m.scorer === 0 ? 1 : 0);
    }
    return;
  }
  const b = bounds(m);
  const { romain, mbappe, vicky, ball } = m;
  for (const p of [romain, mbappe]) p.cooldown = Math.max(0, p.cooldown - dt);

  if (input.dir) move(m, romain, input.dir, SPEED.romain, dt);
  else if (input.target) move(m, romain, toward(romain, input.target), SPEED.romain, dt);
  else move(m, romain, chase(m, romain, 1), SPEED.demo, dt);
  move(m, mbappe, chase(m, mbappe, -1), SPEED.mbappe, dt);
  // Vicky suit le ballon à quelques pas, sans jamais le toucher.
  move(m, vicky, toward(vicky, { x: ball.x + (vicky.x < ball.x ? -13 : 13), y: ball.y + 3 }), SPEED.vicky, dt);

  // Quand les deux sont au contact, le ballon s’échappe sur le côté, une fois en haut, une fois en bas.
  const duel = Math.hypot(romain.x - ball.x, romain.y - ball.y) < KICK_RANGE && Math.hypot(mbappe.x - ball.x, mbappe.y - ball.y) < KICK_RANGE;
  const lift = duel ? (ball.y > b.mid ? -1.6 : 1.6) : 0;
  kick(m, romain, 1, lift);
  kick(m, mbappe, -1, lift);

  const drag = Math.exp(-FRICTION * dt);
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;
  ball.vx *= drag;
  ball.vy *= drag;
  const low = b.top + 2, high = b.bottom - 2;
  if (ball.y < low || ball.y > high) { ball.y = clamp(ball.y, low, high); ball.vy *= -.8; }

  const inMouth = ball.y > b.goalTop && ball.y < b.goalBottom;
  const left = b.left + 2, right = b.right - 2;
  if (inMouth && (ball.x < b.left || ball.x > b.right)) {
    m.scorer = ball.x > b.right ? 0 : 1;
    m.score[m.scorer] += 1;
    m.phase = 'goal';
    m.timer = GOAL_PAUSE;
  } else if (!inMouth && (ball.x < left || ball.x > right)) {
    ball.x = clamp(ball.x, left, right);
    ball.vx *= -.8;
  }
}
