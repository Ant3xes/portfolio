// Logique du jeu de tir spatial, sans DOM. Unités : pixels du terrain ; les positions sont des centres.
export const WIDTH = 100, HEIGHT = 200, LIVES = 3, SHOT_DELAY = .25, SAFE_TIME = 1.6, BOOM_TIME = .4;
const SHIP_SPEED = 80, SHOT_SPEED = 160, WAVE_PAUSE = 1;

export type Point = { x: number; y: number };
export type Bullet = Point & { vx: number; vy: number };
export type Enemy = Point & { base: number; phase: number; reload: number };
export type Boom = Point & { age: number };
/** Direction au clavier ou point visé à la souris, et tir maintenu. */
export type Input = { dir?: Point; target?: Point; fire?: boolean };
export type Game = {
  ship: Point & { reload: number; safe: number };
  shots: Bullet[]; bullets: Bullet[]; enemies: Enemy[]; booms: Boom[];
  score: number; lives: number; wave: number; pause: number; seed: number;
  paused: boolean; over: boolean;
};

/** Difficulté d’une vague : plus d’ennemis, plus rapides, qui tirent plus souvent, puis plafond. */
export const difficulty = (wave: number) => ({
  count: Math.min(3 + wave, 10),
  speed: Math.min(14 + wave * 2.5, 36),
  reload: Math.max(3.2 - wave * .25, 1.1),
  bulletSpeed: Math.min(55 + wave * 5, 95),
});

export const createGame = (seed = 1): Game => ({
  ship: { x: WIDTH / 2, y: HEIGHT - 16, reload: 0, safe: 0 },
  shots: [], bullets: [], enemies: [], booms: [],
  score: 0, lives: LIVES, wave: 0, pause: 0, seed, paused: false, over: false,
});

// Hasard reproductible : une même graine rejoue la même partie.
const random = (g: Game) => (g.seed = (g.seed * 48271) % 2147483647) / 2147483647;
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const hit = (a: Point, b: Point, w: number, h: number) => Math.abs(a.x - b.x) <= w && Math.abs(a.y - b.y) <= h;

function spawnWave(g: Game): void {
  g.wave += 1;
  const { count, reload } = difficulty(g.wave);
  for (let i = 0; i < count; i += 1) {
    // Rangées de quatre, au-dessus de l’écran.
    const base = 17 + (i % 4) * 22 + random(g) * 6 - 3;
    g.enemies.push({ x: base, base, y: -8 - Math.floor(i / 4) * 18, phase: random(g) * 6, reload: reload * (.4 + random(g)) });
  }
}

function loseLife(g: Game): void {
  g.lives -= 1;
  g.ship.safe = SAFE_TIME;
  g.booms.push({ x: g.ship.x, y: g.ship.y, age: 0 });
  if (g.lives <= 0) g.over = true;
}

export function step(g: Game, dt: number, input: Input = {}): void {
  if (g.paused) return;
  for (const boom of g.booms) boom.age += dt;
  g.booms = g.booms.filter(b => b.age < BOOM_TIME);
  if (g.over) return;

  const { ship } = g;
  let dx = input.dir?.x ?? 0, dy = input.dir?.y ?? 0;
  const length = Math.hypot(dx, dy);
  if (length) { dx *= SHIP_SPEED * dt / length; dy *= SHIP_SPEED * dt / length; }
  else if (input.target) {
    const tx = input.target.x - ship.x, ty = input.target.y - ship.y;
    const k = Math.min(1, SHIP_SPEED * 1.5 * dt / (Math.hypot(tx, ty) || 1));
    dx = tx * k; dy = ty * k;
  }
  ship.x = clamp(ship.x + dx, 7, WIDTH - 7);
  ship.y = clamp(ship.y + dy, HEIGHT * .55, HEIGHT - 9);
  ship.safe = Math.max(0, ship.safe - dt);
  ship.reload = Math.max(0, ship.reload - dt);
  if (input.fire && !ship.reload) {
    ship.reload = SHOT_DELAY;
    // Les canons des bouts d’ailes.
    for (const side of [-5, 5]) g.shots.push({ x: ship.x + side, y: ship.y - 4, vx: 0, vy: -SHOT_SPEED });
  }

  if (!g.enemies.length) {
    g.pause += dt;
    if (g.pause >= WAVE_PAUSE) { g.pause = 0; spawnWave(g); }
  }
  const level = difficulty(g.wave);
  for (const e of g.enemies) {
    e.phase += dt;
    e.y += level.speed * dt;
    e.x = clamp(e.base + Math.sin(e.phase * 1.6) * 9, 6, WIDTH - 6);
    // Un ennemi sorti par le bas revient par le haut : la vague dure tant qu’il n’est pas abattu.
    if (e.y > HEIGHT + 6) e.y = -8;
    e.reload -= dt;
    if (e.reload <= 0) {
      e.reload = level.reload * (.7 + random(g) * .6);
      if (e.y > 0 && e.y < HEIGHT * .6) {
        const aim = clamp((ship.x - e.x) / Math.max(20, ship.y - e.y), -.35, .35);
        g.bullets.push({ x: e.x, y: e.y + 4, vx: aim * level.bulletSpeed, vy: level.bulletSpeed });
      }
    }
  }
  for (const b of [...g.shots, ...g.bullets]) { b.x += b.vx * dt; b.y += b.vy * dt; }

  g.shots = g.shots.filter(shot => {
    const index = g.enemies.findIndex(e => hit(shot, e, 5, 5));
    if (index < 0) return shot.y > -4;
    const [e] = g.enemies.splice(index, 1);
    g.booms.push({ x: e.x, y: e.y, age: 0 });
    g.score += 100;
    return false;
  });
  g.bullets = g.bullets.filter(b => {
    if (b.y > HEIGHT + 4) return false;
    if (ship.safe || g.over || !hit(b, ship, 4, 5)) return true;
    loseLife(g);
    return false;
  });
  if (!ship.safe && !g.over) {
    const index = g.enemies.findIndex(e => hit(e, ship, 9, 8));
    if (index >= 0) {
      const [e] = g.enemies.splice(index, 1);
      g.booms.push({ x: e.x, y: e.y, age: 0 });
      loseLife(g);
    }
  }
}

/** Pilote de la démonstration : se place sous l’ennemi le plus bas et tire. */
export function autopilot(g: Game): Input {
  const prey = g.enemies.reduce<Enemy | undefined>((low, e) => (!low || e.y > low.y ? e : low), undefined);
  return { target: { x: prey?.x ?? WIDTH / 2, y: HEIGHT - 20 }, fire: !!prey && prey.y > 0 };
}
