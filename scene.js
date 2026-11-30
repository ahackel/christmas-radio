// The winter scene behind the radio: Lop Hop's rabbits (lophop/, copied from the game) in fur of every color and its
// foxes, moving as the game moves them (its strides, its swung ears and tails): hopping about, chasing each other,
// a fox stalking and the rabbits near it fleeing, nibbling food that lies in the snow or drops from the pines, and
// leaving footprints that fade. Drawn in art pixels, scaled up.
import { PALETTES, FOOT, OBSTACLES, prop, jumpFrame, FOOD, animal, idleFrame, reaching, rigOf, setRig, moveBody, moveReaching, stride, strides, leaps, petted, holdUp, swing, moveHung, hung, hangDepth, heldAt, handling } from './lophop/art.js';
import { rng } from './gen.js';
import rabbit from './lophop/assets/rabbit.js';
import fox from './lophop/assets/fox.js';
import snowypine from './lophop/assets/obstacles/snowypine.js';
import snowypine2 from './lophop/assets/obstacles/snowypine2.js';
import snowypine3 from './lophop/assets/obstacles/snowypine3.js';

// a pine twice as big, drawn at the same pixel size: its shapes scaled, its snow specks still single pixels
const twice = (v) => (Array.isArray(v) ? v.map(twice) : typeof v === 'number' ? v * 2 : v);
const bigger = (a) => prop({ ...a, size: twice(a.size), layers: a.layers.map((G) => (typeof G === 'string' ? G : {
  ...G, shapes: G.shapes?.map((x) => Object.fromEntries(Object.entries(x).map(([k, v]) => [k, twice(v)]))),
  paint: G.paint?.map((x) => Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'color' ? v : twice(v)]))),
  dots: G.dots?.map((d) => ({ ...d, at: twice(d.at) })), clip: G.clip && twice(G.clip),
})) });
const BIG_PINES = [snowypine, snowypine2, snowypine3].map(bigger);

// rabbits: a fur, ears the same (not the game's beige), and markings on some (paint: on the body, in its joints' frames)
const dutch = (c) => [{ color: c, on: 'head', ellipse: [2.6, 1.4, 1.8, 3.2] }, { color: c, on: 'chest', ellipse: [0.5, 0.5, 2.6, 6] }];
const spots = (c) => [{ color: c, on: 'head', ellipse: [1.2, -1, 2, 1.8] }, { color: c, on: 'spine', ellipse: [1, -3, 1.6, 1.3] }, { color: c, on: 'spine', ellipse: [4.5, -1.5, 1.3, 1.1] }, { color: c, on: 'hip', ellipse: [0, 2, 1.5, 1.3] }];
const saddle = (c) => [{ color: c, on: 'spine', ellipse: [2.5, -3.5, 5, 2.4] }];
// upright ears, drawn as such (not lop ears turned up): rounded and a little tapered, standing on stiff chains from
// the head (as the cat's and fox's ears do) so they bob as it hops; the near one one outline with the body and pink
// inside, the far one behind the head in the far side's tone
const upEar = (at, tip, r, more = {}) => ({ chain: { on: 'head', ear: true, at, tip, stiffness: 1000, damping: 16, weight: 55, role: 'ear' }, along: 'capsule', r, end: 1.1, ...more });
function uprightEars(a) {
  a.layers = a.layers.filter((l) => l.name !== 'ear');
  const body = a.layers.find((l) => l.name === 'body');
  body.shapes.push({ name: 'ear', ...upEar([-1.2, -3.1], [-2, -8.2], [1.25, 0.95], { marks: [[0.35, 'pink', 0.45], [0.6, 'pink', 0.5]] }) });
  a.layers.splice(a.layers.indexOf(body), 0, { name: 'far ear', far: true, shapes: [{ name: 'earFar', ...upEar([0.7, -3.1], [0.6, -7.8], [1.15, 0.9]) }] });
}
// [fur, markings, upright ears]
const BUNNIES = [['white'], ['charcoal', dutch('white')], ['camel', null, true], ['white', spots('charcoal')], ['grey', null, true], ['darkBrown', dutch('white')], ['cream', saddle('brown')], ['brown', null, true], ['white', spots('brown')], ['blueGrey', saddle('charcoal')]];
const FURS = BUNNIES.map((_, i) => i);
BUNNIES.forEach(([fur, paint, upright], i) => {
  const a = structuredClone(rabbit);
  for (const l of a.layers) if (l.name === 'ear') for (const s of l.shapes) delete s.color;
  if (upright) uprightEars(a);
  if (paint) { const body = a.layers.find((l) => l.name === 'body'); body.paint = [...(body.paint || []), ...paint]; }
  setRig(`rabbit_${i}`, rigOf({ ...a, name: `rabbit_${i}`, fur }));
});
setRig('fox_white', rigOf({ ...fox, name: 'fox_white', fur: 'white' })); // an arctic fox beside the red one

const cool = (hex) => {
  if (typeof hex !== 'string' || !/^#[0-9a-f]{6}$/i.test(hex)) return hex;
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)), l = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2], tint = [110, 130, 185];
  return '#' + c.map((v, i) => Math.round((v + (l - v) * 0.22) * 0.82 + tint[i] * 0.18).toString(16).padStart(2, '0')).join('');
};
const pal = Object.fromEntries(Object.entries(PALETTES.night).map(([k, v]) => [k, cool(v)])); // (its own bg, so its sprites are drawn anew)
const SNOW = '#eef2f8', SHADE = '#c9d3e4';
const canvas = document.querySelector('#scene'), ctx = canvas.getContext('2d');
const rnd = Math.random, pick = (a) => a[Math.floor(rnd() * a.length)], sign = (v) => (v < 0 ? -1 : 1);
let W = 0, H = 0, ground = 0, hole = 0, puffs = [], backdrop = null, pines = [], props = [], animals = [], foods = [], prints = [], flakes = [], dropIn = 5;

// each song its own scene, from its seed: the sky's colors, the moon or stars, how hard it snows and which way the
// wind blows, the forest, a snowman or two, rocks and logs, the rabbits and their coats, the foxes, the burrow
const SKIES = [['#121831', '#2b3862'], ['#1b1430', '#4a3560'], ['#0e1a2a', '#24465e'], ['#22152a', '#5a3a52'], ['#0b0f1e', '#1e2a4a'], ['#16203a', '#3d5277']];
let shooting = null, shootIn = 5, sceneSeed = 1, look = {}, energy = 0.35, lastBar = -1;
function layout() {
  const R = rng(sceneSeed * 7919 + 17), r = R.next, pickR = R.pick;
  const k = Math.max(2, Math.round(Math.min(innerWidth / 260, innerHeight / 160)));
  W = canvas.width = Math.ceil(innerWidth / k); H = canvas.height = Math.ceil(innerHeight / k);
  ground = H - 16; // (a deep snowfield in front)
  const [top, low] = pickR(SKIES);
  const snow = pickR([0, 0.3, 1, 1, 1.8]); // (0: a clear night, stars out)
  look = { aurora: r() < 0.3 ? { y: 6 + r() * ground * 0.15, hue: r() < 0.3 } : null, moon: pickR(['crescent', 'crescent', 'full', null]), moonX: Math.round(W * (0.55 + r() * 0.3)), moonY: 8 + Math.round(r() * 14), wind: (r() - 0.5) * 10,
    stars: snow < 0.5 ? Array.from({ length: Math.round(W / 4) }, () => ({ x: Math.floor(r() * W), y: Math.floor(r() * ground * 0.7), base: 0.3 + r() * 0.5, twinkle: r() < 0.3 ? 1.5 + r() * 3 : 0, p: r() * 6 })) : [] };
  shooting = null; shootIn = 3 + r() * 6;
  props = [];
  const gap = 18 + r() * 30, bigs = r() * 0.5;
  for (let x = -6 - r() * 20; x < W; x += gap * (0.6 + r() * 0.9)) { const big = r() < bigs; props.push({ sp: big ? pickR(BIG_PINES) : OBSTACLES[pickR(['snowypine', 'snowypine2', 'snowypine3', 'pine', 'pine2'])], x: Math.round(x), pine: true, big }); }
  props.sort((a, b) => b.big - a.big); // the big pines behind
  for (let i = Math.floor(r() * 2.6); i-- > 0;) props.push({ sp: OBSTACLES[pickR(['snowman', 'snowman2'])], x: Math.round(r() * (W - 20)) });
  for (let i = Math.floor(r() * 3); i-- > 0;) props.push({ sp: OBSTACLES[pickR(['snowyrock', 'snowyrock2', 'snowylog', 'snowylog2'])], x: Math.round(r() * (W - 20)) });
  pines = props.filter((p) => p.pine);
  for (const p of pines) if (r() < (p.big ? 0.7 : 0.3)) {
    const spots = [];
    for (let y = 2; y < p.sp.h - 5; y++) for (let x = 0; x < p.sp.w; x++) if (p.sp.mask[y * p.sp.w + x] && r() < 0.07) spots.push({ x, y, c: pickR(LIGHTS), glow: 0 });
    p.lights = spots;
  }
  // the cast: a few animals that make sense together
  const coats = [...FURS].sort(() => r() - 0.5), bunnies = (n) => Array.from({ length: n }, (_, i) => `rabbit_${coats[i]}`);
  const fox = () => pickR(['fox', 'fox', 'fox_white']);
  const cast = pickR([
    [...bunnies(2 + Math.floor(r() * 3)), fox()], // rabbits and a fox
    [...bunnies(2 + Math.floor(r() * 3))], // rabbits at peace
    [...bunnies(3), 'squirrel'], ['hedgehog'], ['squirrel', 'squirrel'], [fox()], ['fox', 'fox_white'],
    [...bunnies(1), 'hedgehog'], ['squirrel', 'hedgehog'], [...bunnies(2), fox(), 'hedgehog'],
  ]);
  hole = cast.some((k) => k.startsWith('rabbit')) ? Math.round(W * (0.2 + r() * 0.6)) : -999; // (a burrow where there are rabbits)
  animals = cast.map((kind) => ({ kind, species: kind.startsWith('rabbit') ? 'rabbit' : kind.startsWith('fox') ? 'fox' : kind }))
    .map((a) => ({ ...a, dy: Math.floor(r() * 5), lane: 0, fox: a.species === 'fox', guest: a.species === 'squirrel' || a.species === 'hedgehog', x: r() * (W - 26), sniff: false, sniffed: false, dir: r() < 0.5 ? -1 : 1, phase: 0, state: 'sit', t: 0, dur: r() * 3, body: {} }));
  foods = ['carrot', 'apple', 'hay'].slice(0, 1 + Math.floor(r() * 3)).map((n) => ({ sp: FOOD[n], x: 10 + r() * (W - 30), y: 0, dy: Math.floor(r() * 5), vy: 0, left: 1 }));
  prints = []; puffs = [];
  flakes = Array.from({ length: Math.round((snow * W * H) / 150) }, () => { const z = rnd(); return { x: rnd() * W, y: rnd() * H, z, v: 3 + z * 8, p: rnd() * 6 }; }); // (z: near, bright and quick; far, dim and slow)
  backdrop = paintBackdrop(r, pickR, top, low);
}
// a new song: the scene fades out and comes back as the song's
export function setScene(seed) {
  if (seed === sceneSeed && W) return;
  sceneSeed = seed;
  if (!W) return layout(); // (the first: at once)
  canvas.style.opacity = 0;
  setTimeout(() => { layout(); canvas.style.opacity = 1; }, 600);
}

// the music, as the player tells it: the section (a chorus: lively), each bar (in a chorus, a rabbit's binky on the
// downbeat), each note of the tune or the bells (a light on a tree flashes)
export function onMusic(e) {
  if (e.type === 'state') energy = /chorus/.test(e.section) ? 1 : e.section === 'end' ? 0.2 : /verse2|bridge/.test(e.section) ? 0.6 : 0.35;
  if (e.type === 'step' && e.bar !== lastBar) {
    lastBar = e.bar;
    const sitting = animals.filter((a) => a.species === 'rabbit' && a.state === 'sit');
    if (energy >= 1 && sitting.length && rnd() < 0.6) binky(pick(sitting));
  }
  if (e.type === 'note' && (e.track === 'bell' || e.track === 'lead')) {
    const all = props.flatMap((p) => p.lights || []);
    if (all.length) pick(all).glow = 1;
  }
}

// --- what each animal does. Rabbits: sit, hop about, eat, dig in the snow (now and then turning up food), groom,
// stretch, doze by the burrow, binky (a happy twisting leap: on the beat in a chorus), play tag; one that sees a fox
// thumps and they all run for the burrow, coming out once no fox has been near it for a while. Foxes: wander, stalk a
// rabbit and dash at it, pounce head first into the snow after a mouse, sniff at the burrow, trot off into the woods
// and come back. Guests: a squirrel hops about and runs off into the woods from a fox; a hedgehog rolls into a ball.
const release = (a) => { if (a.food?.taken === a) a.food.taken = null; };
const CLEAR = { follow: null, away: null, food: null, hide: false, leave: false, sniff: false, twist: false, pounce: false };
const sit = (a, dur = 1 + rnd() * 3) => { release(a); return Object.assign(a, CLEAR, { state: 'sit', t: 0, dur }); };
const act = (a, state, dur) => { release(a); return Object.assign(a, CLEAR, { state, t: 0, dur }); }; // dig, groom, stretch, doze, ball
// lanes: 5 pixels of depth (0 at the back, the burrow's); one going somewhere drifts to the lane it is going to
const go = (a, goal, speed, until = 8, more = {}) => { release(a); return Object.assign(a, CLEAR, { state: 'go', t: 0, goal, speed, until, stalk: 0, lane: more.lane ?? (more.hide ? 0 : more.food ? more.food.dy || 0 : more.follow ? Math.round(more.follow.dy) : Math.floor(rnd() * 5)), ...more }); };
const onScreen = (x) => Math.max(0, Math.min(W - 26, x));
const foxesNear = (x, d) => animals.some((f) => f.fox && f.state !== 'away' && Math.abs(f.x - x) < d);
const dashing = () => animals.some((f) => f.fox && f.state === 'go' && f.speed > 60);
// a leap from x0 to x1, from lift y0 to y1 (below 0: down in the burrow), h higher at its middle, over dur seconds
const leap = (a, x0, x1, y0, y1, h, dur, more = {}) => { release(a); a.dir = x1 === x0 ? a.dir : sign(x1 - x0); return Object.assign(a, CLEAR, { state: 'leap', t: 0, x: x0, x0, x1, y0, y1, h, dur, lift: y0, rise: 1, out: false, ...more }); };
const binky = (a) => { const d = 14 + rnd() * 8; if (onScreen(a.x + a.dir * d) !== a.x + a.dir * d) a.dir = -a.dir; return leap(a, a.x, a.x + a.dir * d, 0, 0, 13, 0.6, { twist: true }); }; // (forward, twisting at the top; away from the edge)
// snow kicked up: a few pixels flying out (back, for one digging) and falling again
const puff = (x, n, back = 0, who = null) => { const y = ground - 1 + Math.round(who?.dy || 0); for (let i = 0; i < n; i++) puffs.push({ x, y, ground: y + 1, vx: back ? back * (15 + rnd() * 40) : (rnd() - 0.5) * 50, vy: -20 - rnd() * 35, life: 0.5 + rnd() * 0.4, c: rnd() < 0.7 ? '#ffffff' : SHADE }); };
// fleeing: a rabbit runs for the burrow (thumping first: the others near it run too), a squirrel off into the woods
function flee(b) {
  if (b.kind === 'hedgehog') return act(b, 'ball', 99);
  if (b.guest) return go(b, b.x < W / 2 ? -30 : W + 4, 90, 10, { leave: true });
  puff(b.x + 8, 4, 0, b);
  go(b, hole - 13, 95, 10, { hide: true }); // (its middle over the hole)
  for (const o of animals) if (!o.fox && !o.guest && !o.hide && ['sit', 'go', 'eat', 'dig', 'groom', 'stretch', 'doze'].includes(o.state) && Math.abs(o.x - b.x) < 140) go(o, hole - 13, 95, 10, { hide: true });
}

function decide(a) {
  const r = rnd();
  if (rnd() < 0.07) return act(a, 'doze', 8 + rnd() * 10); // a nap
  if (a.fox) {
    const prey = animals.filter((b) => !b.fox && b.kind !== 'hedgehog' && ['sit', 'go', 'eat', 'dig', 'groom', 'stretch', 'doze'].includes(b.state)).sort((p, q) => Math.abs(p.x - a.x) - Math.abs(q.x - a.x))[0];
    if (a.sniffed || r < 0.12) { a.sniffed = false; return go(a, a.x < W / 2 ? -30 : W + 4, 34, 20, { leave: true }); } // off into the woods
    if (prey && r < 0.45) return go(a, prey.x, 26, 8, { follow: prey, stalk: 2 + rnd() * 2 }); // creeps up, then dashes
    if (r < 0.62) return leap(a, a.x, onScreen(a.x + a.dir * (24 + rnd() * 16)), 0, 0, 22, 0.75, { pounce: true }); // a mouse under the snow
    return r < 0.85 ? go(a, onScreen(a.x + (rnd() - 0.5) * 120), 28) : sit(a, 2 + rnd() * 4);
  }
  const food = foods.filter((f) => !f.held && !f.vy && f.y === 0 && !f.taken).sort((p, q) => Math.abs(p.x - a.x) - Math.abs(q.x - a.x))[0];
  if (food && r < 0.3) { const right = food.x > a.x; return go(a, onScreen(food.x + food.sp.w / 2 - (right ? 23 : 3)), 26, 10, { food: Object.assign(food, { taken: a }) }); }
  const others = animals.filter((b) => b !== a && b.species === a.species && b.state === 'sit');
  if (a.guest && !(a.kind === 'squirrel' && others.length && r < 0.45)) return r < 0.8 ? go(a, onScreen(a.x + (rnd() - 0.5) * 120), a.kind === 'hedgehog' ? 14 : 34) : sit(a);
  if (others.length && r < 0.42) { const b = pick(others); go(b, onScreen(b.x + sign(b.x - a.x) * 60), 44, 3); return go(a, b.x, 48, 3, { follow: b }); } // tag
  if (r < 0.52) return act(a, 'dig', 2 + rnd() * 2);
  if (r < 0.6) return binky(a);
  if (r < 0.67) return act(a, 'groom', 2 + rnd() * 2);
  if (r < 0.72) return act(a, 'stretch', 1 + rnd());
  return r < 0.93 ? go(a, onScreen(a.x + (rnd() - 0.5) * 100), 24) : sit(a);
}

function update(a, dt) {
  a.t += dt;
  if (a.state === 'held' || a.state === 'falling' || a.state === 'landing') return carried(a, dt);
  if (a.state === 'away') { // off in the woods: back after a while, from either side
    if (a.t > a.dur) { a.x = rnd() < 0.5 ? -26 : W; go(a, onScreen(W * (0.2 + rnd() * 0.6)), a.fox ? 30 : 34); }
    return;
  }
  if (a.state === 'hidden') { // a rabbit in its burrow: out again when no fox has been near for a while
    if (foxesNear(hole, 100)) a.t = 0;
    else if (a.t > a.dur) { a.dir = rnd() < 0.5 ? -1 : 1; a.dy = 0; leap(a, hole - 13, hole - 13 + a.dir * (14 + rnd() * 8), -22, 0, 12, 0.55); }
    return;
  }
  if (a.state === 'ball') { if (!foxesNear(a.x, 90)) sit(a, 2); return; } // a hedgehog, curled up till the fox has gone
  if (a.state === 'leap') {
    const u = Math.min(1, a.t / a.dur);
    a.x = a.x0 + (a.x1 - a.x0) * u;
    a.lift = a.y0 + (a.y1 - a.y0) * u + 4 * a.h * u * (1 - u);
    a.rise = Math.max(-1, Math.min(1, (a.y1 - a.y0 + 4 * a.h * (1 - 2 * u)) / (4 * a.h)));
    if (a.twist && (u > 0.4) !== (a.turned ?? false) && u < 0.7) { a.turned = true; a.dir = -a.dir; } // the binky's twist at the top …
    if (a.twist && a.turned && u >= 0.7) { a.twist = false; a.turned = false; a.dir = -a.dir; } // … and straight again to land
    if (a.y0 < 0 && a.lift >= 0 && !a.out) { a.out = true; puff(hole, 10); } // bursting out of the snow
    if (u === 1) {
      a.lift = 0;
      if (a.y1 < 0) Object.assign(a, { state: 'hidden', t: 0, dur: 4 + rnd() * 8 });
      else if (a.pounce) { puff(a.x + (a.dir > 0 ? 22 : 4), 14, 0, a); act(a, 'dig', 1.5); } // head first into the snow
      else { puff(a.x + 13, 6, 0, a); sit(a, 1 + rnd() * 2); }
    }
    return;
  }
  if (!a.fox && !a.hide && !a.leave && foxesNear(a.x, dashing() ? 120 : 50)) return flee(a);
  if (a.state === 'sit') { if (a.t > a.dur) decide(a); return; }
  if (a.state === 'eat') {
    a.food.left -= dt / 7;
    if (a.food.left <= 0) { foods.splice(foods.indexOf(a.food), 1); a.food = null; sit(a); }
    return;
  }
  if (a.state === 'dig') { // snow flying back between its legs; a rabbit's digging now and then turns something up
    if (rnd() < dt * 12) puff(a.x + (a.dir > 0 ? 16 : 10), 1, -a.dir, a);
    if (a.t > a.dur) {
      if (!a.fox && rnd() < 0.4) { const sp = FOOD[pick(['carrot', 'leaf', 'acorn'])]; foods.push({ sp, x: a.dir > 0 ? a.x + 22 : a.x - sp.w + 4, y: sp.h, dy: Math.round(a.dy), vy: 0, left: 1 }); }
      sit(a, 1);
    }
    return;
  }
  if (['groom', 'stretch', 'doze'].includes(a.state)) { if (a.t > a.dur) sit(a, 0.5); return; }
  if (a.t > a.until) return sit(a);
  if (a.stalk && a.t > a.stalk) { a.speed = 85; a.stalk = 0; } // the dash
  if (a.follow) {
    if (!['sit', 'go', 'eat', 'dig', 'groom', 'stretch', 'doze'].includes(a.follow.state)) {
      if (a.follow.state === 'hidden') { go(a, hole - 13, 30, 6, { sniff: true }); return; } // gone to ground: a sniff at the hole
      return sit(a, 2);
    }
    a.goal = a.follow.x;
    if (Math.abs(a.goal - a.x) < (a.fox ? 18 : 14)) return a.fox ? sit(a, 3) : (sit(a.follow, 1 + rnd() * 2), sit(a)); // missed it / tagged!
  }
  const dx = a.goal - a.x;
  if (a.hide && Math.abs(dx) < 24) { puff(a.x + 13, 6, 0, a); return leap(a, a.x, a.goal, 0, -24, 10, 0.45); } // the dive
  if (Math.abs(dx) < 2) {
    if (a.food) return Object.assign(a, { state: 'eat', t: 0, dir: a.food.x + a.food.sp.w / 2 > a.x + 13 ? 1 : -1 });
    if (a.leave) return Object.assign(a, { state: 'away', t: 0, dur: 12 + rnd() * 20, leave: false });
    if (a.sniff) { a.sniffed = true; return sit(a, 3 + rnd() * 2); }
    return sit(a);
  }
  a.dir = sign(dx);
  a.x += a.dir * Math.min(Math.abs(dx), a.speed * dt);
  a.dy += Math.sign(a.lane - a.dy) * Math.min(Math.abs(a.lane - a.dy), 6 * dt);
  const was = a.phase;
  a.phase = (a.phase + strides(a.kind, a.speed) * dt) % 1;
  // footprints: a leaper's hind feet together as it lands, a trotter's paws one after another
  if (leaps(a.kind) ? a.phase < was : Math.floor(a.phase * 2) !== Math.floor(was * 2)) {
    const feet = leaps(a.kind) ? [7, 10] : [a.phase < 0.5 ? 8 : 17];
    for (const f of feet) prints.push({ x: Math.round(a.dir > 0 ? a.x + f : a.x + 26 - f), y: ground + Math.round(a.dy), t: 0 });
    if (leaps(a.kind)) puff(a.dir > 0 ? a.x + 9 : a.x + 17, a.speed > 60 ? 3 : 2, 0, a);
    if (prints.length > 400) prints.shift();
  }
}

const LIGHTS = ['#ff5a5a', '#ffd84a', '#5ab0ff', '#7dff8a', '#ff9de2'];
const Z = [[0, 0], [1, 0], [2, 0], [1, 1], [0, 2], [1, 2], [2, 2]]; // (a dozing rabbit's z)

// the burrow, row by row from its rim down: [x from its middle, width, row from the snow line, color]
const DARK = '#2a2433', DEEP = '#1a1622';
const BURROW = [
  [-6, 12, -5, SHADE],
  [-9, 3, -4, SHADE], [-6, 12, -4, SNOW], [6, 3, -4, SHADE],
  [-11, 2, -3, SHADE], [-9, 18, -3, SNOW], [9, 2, -3, SHADE],
  [-13, 2, -2, SHADE], [-11, 5, -2, SNOW], [-6, 12, -2, DARK], [6, 5, -2, SNOW], [11, 2, -2, SHADE],
  [-15, 8, -1, SNOW], [-7, 14, -1, DARK], [-5, 10, -1, DEEP], [7, 8, -1, SNOW],
  [-7, 14, 0, DARK], [-5, 10, 0, DEEP], [-6, 12, 1, DARK], [-4, 8, 1, DEEP], [-5, 10, 2, DARK], [-3, 6, 2, DEEP], [-3, 6, 3, DARK],
];

// --- picking one up (as in Lop Hop): it hangs from the hand by its back, tips as it is carried and squirms; let go,
// it falls, rights itself on the way down, and lands flat for a moment with a puff of snow
let grab = null; // (the one held: { a, px, py } the pointer, in art pixels)
const artAt = (e) => [(e.clientX * W) / innerWidth, (e.clientY * H) / innerHeight];
const animalAt = ([x, y]) => animals.find((a) => !['hidden', 'away', 'held', 'falling', 'landing'].includes(a.state) && x >= a.x && x < a.x + 26 && y >= ground + a.dy - FOOT - (a.lift || 0) - 2 && y <= ground + a.dy + 1);
const rest = (p) => ground - p.sp.h - 1, propTop = (p) => p.top ?? rest(p);
const foodTop = (f) => ground - f.sp.h + 1 + f.y + (f.dy || 0);
const onSprite = (sp, x0, y0, [x, y]) => { const lx = Math.floor(x - x0), ly = Math.floor(y - y0); return lx >= 0 && ly >= 0 && lx < sp.w && ly < sp.h && !!sp.mask[ly * sp.w + lx]; };
const thingAt = (at) => {
  const f = [...foods].reverse().find((o) => onSprite(o.sp, o.x, foodTop(o), at));
  if (f) return { food: f };
  const p = [...props].reverse().find((o) => onSprite(o.sp, o.x, propTop(o), at));
  if (p) return { prop: p };
  if (look.moon && Math.hypot(at[0] - look.moonX, at[1] - look.moonY) < 10) return { moon: true };
};
let moving = null; // (a thing carried: { food | prop, ox, oy } where it is held)
canvas.addEventListener('pointerdown', (e) => {
  const at = artAt(e), a = animalAt(at);
  if (!a) { // a thing: carried by where it was taken hold of
    const t = thingAt(at);
    if (!t) return;
    if (t.moon) { moving = { moon: true, ox: at[0] - look.moonX, oy: at[1] - look.moonY }; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; return; }
    if (t.food?.taken) sit(t.food.taken);
    const o = t.food || t.prop, top = t.food ? foodTop(o) : propTop(o);
    Object.assign(o, { held: true, falling: false });
    moving = { ...t, ox: at[0] - o.x, oy: at[1] - top };
    canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing';
    return;
  }
  release(a);
  const [sx, sy] = heldAt(a.kind);
  Object.assign(a, CLEAR, { state: 'held', hold: holdUp(a.kind), hx: a.x + sx, hy: ground + a.dy - FOOT - (a.lift || 0) + sy, lift: 0 });
  grab = { a, px: a.hx, py: a.hy };
  canvas.setPointerCapture(e.pointerId);
  canvas.style.cursor = 'grabbing';
});
canvas.addEventListener('pointermove', (e) => {
  const at = artAt(e);
  if (grab) [grab.px, grab.py] = at;
  else if (moving?.moon) { look.moonX = Math.round(Math.max(0, Math.min(W, at[0] - moving.ox))); look.moonY = Math.round(Math.max(0, Math.min(ground - 30, at[1] - moving.oy))); }
  else if (moving) {
    const o = moving.food || moving.prop, x = at[0] - moving.ox, top = Math.min(at[1] - moving.oy, moving.food ? foodTop({ ...o, y: 0 }) : rest(o));
    o.x = Math.max(-o.sp.w / 2, Math.min(W - o.sp.w / 2, x));
    if (moving.food) o.y = top - (ground - o.sp.h + 1 + (o.dy || 0)); else o.top = top;
  } else canvas.style.cursor = animalAt(at) || thingAt(at) ? 'grab' : '';
});
const letGo = () => {
  if (moving?.moon) { moving = null; canvas.style.cursor = ''; return; } // (the moon stays where it is put)
  if (moving) { // dropped: it falls back into the snow
    const o = moving.food || moving.prop;
    o.held = false;
    if (moving.food) o.vy = o.y < 0 ? 1 : 0; else Object.assign(o, { falling: true, vy: 0 });
    moving = null; canvas.style.cursor = '';
    return;
  }
  if (!grab) return; Object.assign(grab.a, { state: 'falling', vy: 0 }); grab.a.hold.falling = true; grab = null; canvas.style.cursor = ''; };
canvas.addEventListener('pointerup', letGo);
canvas.addEventListener('pointercancel', letGo);
function carried(a, dt) {
  const [sx, sy] = heldAt(a.kind), floor = ground + a.dy - FOOT + sy;
  if (a.state === 'held') {
    const py = Math.min(grab?.py ?? a.hy, ground - hangDepth(a.kind) - 2); // (kept off the ground)
    a.hx += ((grab?.px ?? a.hx) - a.hx) * Math.min(1, dt * 30);
    a.hy += (py - a.hy) * Math.min(1, dt * 30);
  } else if (a.state === 'falling') {
    a.vy += 1500 * dt; a.hy = Math.min(floor, a.hy + a.vy * dt);
    if (a.hy >= floor && Math.abs(a.hold.ang) < 0.12) { // down, and upright
      a.state = 'landing'; a.squash = a.squashFor = handling(a.kind).dropped.squashFor; a.hard = Math.min(1, 0.3 + a.vy / 600);
      for (let i = 0; i < 8; i++) { const side = i % 2 ? 1 : -1; puffs.push({ x: a.hx + side * (6 + rnd() * 6), y: ground + a.dy - 1, ground: ground + a.dy, vx: side * (25 + rnd() * 35), vy: -15 - rnd() * 30, life: 0.4, c: '#ffffff' }); }
    }
  } else if ((a.squash -= dt) <= 0) { a.x = onScreen(a.hx - sx); return sit(a, 1 + rnd()); }
  a.x = a.hx - sx;
  if (a.state === 'landing') moveBody(a.body, a.kind, 'idle', 0, a.x, ground + a.dy - FOOT, 0, dt);
  else { swing(a.hold, [a.hx, a.hy], dt); moveHung(a.body, a.hold, a.hx, a.hy, dt); }
}
function drawCarried(a) {
  if (a.state === 'landing') { // flat as it lands, then up again
    const q = handling(a.kind).dropped.squash * a.hard * Math.max(0, a.squash / a.squashFor);
    ctx.save(); ctx.translate(Math.round(a.x) + 13, ground + Math.round(a.dy)); ctx.scale(1 + q, 1 - q);
    animal(a.kind, 'idle', 0, { body: a.body }).draw(ctx, -13, -FOOT, pal); ctx.restore();
    return;
  }
  const [sp, pin] = hung(a.hold, { body: a.body }), up = ground + a.dy - (a.hy - pin[1] + (sp.oy || 0) + sp.h);
  if (up > 1) { const w = Math.max(4, Math.round(16 - up / 4)); ctx.globalAlpha = 0.25; ctx.fillStyle = '#1a1622'; ctx.fillRect(Math.round(a.hx - w / 2), ground + Math.round(a.dy) - 1, w, 1); ctx.globalAlpha = 1; }
  sp.draw(ctx, a.hx - pin[0], a.hy - pin[1], pal);
}

// The backdrop, painted once a scene (as the reference picture is): the sky in steps from its top colour to the
// horizon's with streaks of cloud along the steps; on the horizon a row of dark pine silhouettes over a dim snow plain;
// and in front the snowfield in bands that slope a little, lighter at its edge, bluer down to the bottom.
const mixHex = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const layer = () => Object.assign(document.createElement('canvas'), { width: W, height: H });
function paintBackdrop(r, pickR, top, low) {
  const sky = layer(), far = layer(), field = layer(), horizon = ground - 6;
  let g = sky.getContext('2d');
  const steps = 9, band = horizon / steps;
  for (let i = 0; i < steps; i++) { g.fillStyle = mixHex(top, low, i / (steps - 1)); g.fillRect(0, Math.floor(i * band), W, Math.ceil(band) + 1); }
  for (let i = 1; i < steps; i++) { // streaks: each colour reaching into the next step, as long thin clouds
    for (let n = 0; n < 3 + r() * 4; n++) {
      const up = r() < 0.5, y = Math.floor(i * band) + (up ? -1 - Math.floor(r() * 2) : Math.floor(r() * 2)), x = Math.floor(r() * W), w = 8 + Math.floor(r() * 50);
      g.fillStyle = mixHex(top, low, (up ? i : i - 1) / (steps - 1)); g.fillRect(x, y, w, 1 + Math.floor(r() * 2));
    }
  }
  g = far.getContext('2d');
  g.fillStyle = mixHex(low, '#c9d3e4', 0.25); g.fillRect(0, horizon, W, H); // the far snow plain
  const dark = mixHex(top, '#0b0f1e', 0.35), pines = ['pine', 'pine2', 'snowypine', 'snowypine2', 'snowypine3'];
  for (let x = -8; x < W; x += 6 + r() * 12) { // silhouettes: a pine's shape, filled with the dark
    const sp = OBSTACLES[pickR(pines)], y0 = horizon - sp.h + 2 + Math.floor(r() * 4);
    g.fillStyle = r() < 0.5 ? dark : mixHex(dark, low, 0.25);
    for (let y = 0; y < sp.h; y++) for (let i = 0; i < sp.w; i++) if (sp.mask[y * sp.w + i]) g.fillRect(Math.round(x) + i, y0 + y, 1, 1);
  }
  g = field.getContext('2d');
  const bands = [SNOW, '#e3e9f2', '#cfd8e6', '#b9c6da', '#a3b4cc', '#8ea2be'];
  g.fillStyle = SHADE; g.fillRect(0, ground - 2, W, 1);
  g.fillStyle = SNOW; g.fillRect(0, ground - 1, W, H);
  for (let i = 1; i < bands.length; i++) { // each band's top edge steps along the slope
    const y0 = ground + 3 + i * ((H - ground - 3) / bands.length), slope = (r() - 0.5) * 0.08;
    g.fillStyle = bands[i];
    for (let x = 0; x < W; x += 8) g.fillRect(x, Math.round(y0 + (x - W / 2) * slope), 8, H);
  }
  return { sky, far, field };
}
// the moon: a crescent (a disc less an offset one) or full with a few soft craters, pale yellow
function drawMoon(kind, mx, my) {
  const R = 9, c = '#f3edb8';
  for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
    if (x * x + y * y > R * R + R * 0.6) continue;
    if (kind === 'crescent' && (x + 5) ** 2 + (y - 2) ** 2 <= R * R) continue;
    const crater = kind === 'full' && ((x + 3) ** 2 + (y + 2) ** 2 < 5 || (x - 3) ** 2 + (y - 3) ** 2 < 3 || (x - 1) ** 2 + (y + 5) ** 2 < 2);
    ctx.fillStyle = crater ? '#d9d29a' : c; ctx.fillRect(mx + x, my + y, 1, 1);
  }
}

function drawAurora(now) {
  const { y, hue } = look.aurora, fringe = hue ? '#ff8ad8' : '#b07cff';
  for (let x = 0; x < W; x++) {
    const top = y + Math.sin(x * 0.035 + now * 0.25) * 6 + Math.sin(x * 0.011 + now * 0.13) * 10;
    const len = 16 + Math.sin(x * 0.05 + now * 0.4) * 6 + Math.sin(x * 0.13 - now * 0.3) * 3;
    const a = 0.12 + 0.09 * Math.sin(x * 0.07 + now * 0.5) + 0.04 * Math.sin(x * 0.31 + now * 1.1);
    for (let k = 0; k < len; k += 2) { ctx.globalAlpha = Math.max(0, a * (1 - k / len)); ctx.fillStyle = k < 3 ? '#a8ffd6' : '#3dd68c'; ctx.fillRect(x, Math.round(top + k), 1, 2); }
    ctx.globalAlpha = Math.max(0, a * 0.7); ctx.fillStyle = fringe; ctx.fillRect(x, Math.round(top - 3), 1, 3);
  }
  ctx.globalAlpha = 1;
}

// --- drawing: in its pose, its chains (ears, tail) swung by moveBody as it moves; facing left: mirrored
function pose(a, dt, now) {
  const mx = a.dir > 0 ? a.x : -a.x, y = ground + Math.round(a.dy) - FOOT; // (moveBody sees it move forward, whichever way it faces)
  if (a.state === 'leap') {
    const f = jumpFrame(a.kind, a.rise);
    moveBody(a.body, a.kind, 'jump', f, mx, y - a.lift, 0, dt);
    return [animal(a.kind, 'jump', f, { body: a.body }), a.lift];
  }
  if (a.state === 'go') {
    const st = stride(a.kind, a.phase);
    moveBody(a.body, a.kind, 'run', st.frame, mx, y - st.lift, 0, dt);
    return [animal(a.kind, 'run', st.frame, { body: a.body }), st.lift];
  }
  if (a.state === 'ball') return [animal(a.kind, 'ball', 0), 0]; // (curled up, still)
  if (a.state === 'dig') { // nose down, scrabbling
    const nod = 0.8 * Math.sin(now * 22);
    moveReaching(a.body, a.kind, 30, FOOT + 1, 1, 1, mx, y, dt, nod);
    return [reaching(a.kind, 30, FOOT + 1, false, 1, 1, a.body, nod), 0];
  }
  if (a.state === 'groom') return [petted(a.kind, idleFrame(a.kind, now), 1, now), 0];
  if (a.state === 'stretch') { moveBody(a.body, a.kind, 'duck', 0, mx, y, 0, dt); return [animal(a.kind, 'duck', 0, { body: a.body }), 0]; }
  if (a.state === 'doze' && a.kind === 'hedgehog') return [animal(a.kind, 'ball', 0), 0];
  if (a.state === 'doze') { moveBody(a.body, a.kind, 'idle', 0, mx, y, 0, dt); return [animal(a.kind, 'idle', 0, { body: a.body, blink: true }), 0]; }
  if (a.state === 'eat') {
    const nod = 0.6 * Math.sin(now * 8);
    moveReaching(a.body, a.kind, 30, FOOT - 1, 0.8, 1, mx, y, dt, nod);
    return [reaching(a.kind, 30, FOOT - 1, true, 0.8, 1, a.body, nod), 0];
  }
  const f = idleFrame(a.kind, now + a.x * 0.01);
  moveBody(a.body, a.kind, 'idle', f, mx, y, 0, dt);
  return [animal(a.kind, 'idle', f, { body: a.body, blink: Math.sin(now * 0.7 + a.x) > 0.97 }), 0];
}
function draw(sp, x, y, left) {
  if (!left) return sp.draw(ctx, x, y, pal);
  ctx.save(); ctx.translate(2 * x + 26, 0); ctx.scale(-1, 1); sp.draw(ctx, x, y, pal); ctx.restore();
}
// food: falling from a pine, then lying in the snow; eaten bit by bit from the side the animal eats it from
function drawFood(f) {
  const w = Math.ceil(f.sp.w * f.left), fromRight = f.taken?.state === 'eat' && f.taken.dir < 0, x = Math.round(f.x), y = Math.round(foodTop(f));
  ctx.save(); ctx.beginPath(); ctx.rect(fromRight ? x : x + f.sp.w - w, y - 1, w, Math.min(f.sp.h + 2, ground + 1 + (f.dy || 0) - (y - 1))); ctx.clip(); // (only what is out of the snow)
  f.sp.draw(ctx, x, y, pal); ctx.restore();
}

let last = performance.now();
function frame(t) {
  const dt = Math.min(0.05, (t - last) / 1000), now = t / 1000;
  last = t;
  if (!W) return requestAnimationFrame(frame); // (no song yet)
  if ((dropIn -= dt) < 0 && foods.length < 1 + animals.length / 3 && pines.length) { // a treat drops from a pine
    const p = pick(pines);
    foods.push({ sp: FOOD[pick(['berries', 'acorn', 'apple'])], x: p.x + p.sp.w / 2 - 4, y: -p.sp.h * 0.6, dy: Math.floor(rnd() * 5), vy: 0, left: 1 });
    dropIn = 8 + rnd() * 10;
  }
  for (const f of foods) if (f.y > 0) f.y = Math.max(0, f.y - 8 * dt); // (dug up: rising out of the snow)
  for (const f of foods) if (!f.held && (f.y < 0 || f.vy)) { f.vy += 200 * dt; f.y = Math.min(0, f.y + f.vy * dt); if (f.y === 0) f.vy = 0; }

  ctx.drawImage(backdrop.sky, 0, 0);
  ctx.fillStyle = '#c9d3e4';
  for (const st of look.stars) { ctx.globalAlpha = st.twinkle ? Math.max(0.1, st.base + 0.45 * Math.sin(now * st.twinkle + st.p)) : st.base; ctx.fillRect(st.x, st.y, 1, 1); }
  if (look.stars.length && (shootIn -= dt) < 0 && !shooting) { const dir = rnd() < 0.5 ? -1 : 1; shooting = { x: W * (0.2 + rnd() * 0.6), y: 4 + rnd() * ground * 0.3, vx: dir * (90 + rnd() * 60), vy: 30 + rnd() * 25, t: 0 }; shootIn = 8 + rnd() * 14; }
  if (shooting) { // a streak and its fading tail
    const s = shooting; s.t += dt; s.x += s.vx * dt; s.y += s.vy * dt;
    for (let i = 0; i < 8; i++) { ctx.globalAlpha = (1 - i / 8) * Math.min(1, 3 * (0.8 - s.t)); ctx.fillStyle = i ? '#dfe6f3' : '#ffffff'; ctx.fillRect(Math.round(s.x - (s.vx * i) / 160), Math.round(s.y - (s.vy * i) / 160), 1, 1); }
    if (s.t > 0.8) shooting = null;
  }
  ctx.fillStyle = '#c9d3e4';
  ctx.globalAlpha = 1;
  if (look.moon) drawMoon(look.moon, look.moonX, look.moonY);
  if (look.aurora) drawAurora(now);
  ctx.drawImage(backdrop.far, 0, 0); // (the dark pines on the horizon, before the scene's own)
  for (const p of props) {
    if (p.falling) { p.vy += 500 * dt; p.top = Math.min(rest(p), p.top + p.vy * dt); if (p.top >= rest(p)) { p.falling = false; p.top = null; puff(p.x + p.sp.w / 2, 10); } }
    const top = Math.round(propTop(p));
    p.sp.draw(ctx, Math.round(p.x), top, pal);
    for (const l of p.lights || []) { l.glow = Math.max(0, l.glow - dt * 2.5); ctx.globalAlpha = 0.35 + 0.65 * l.glow; ctx.fillStyle = l.c; ctx.fillRect(Math.round(p.x) + l.x, top + l.y, 1, 1); }
    ctx.globalAlpha = 1;
  }
  ctx.drawImage(backdrop.field, 0, 0);
  ctx.fillStyle = SHADE;
  for (const p of prints) { p.t += dt; ctx.globalAlpha = Math.max(0, 1 - p.t / 45); ctx.fillRect(p.x, p.y, 2, 1); }
  ctx.globalAlpha = 1;
  prints = prints.filter((p) => p.t < 45);
  // the burrow: a dark hole with a rim of dug-up snow
  if (hole > -999) for (const [dx, w, dy, c] of BURROW) { ctx.fillStyle = c; ctx.fillRect(hole + dx, ground + dy, w, 1); }
  for (const f of foods) if (!f.held && !f.vy && f.y >= 0) drawFood(f);
  for (const a of animals) update(a, dt);
  for (const a of [...animals].sort((p, q) => p.dy - q.dy)) { // (the nearer in front)
    if (a.state === 'hidden' || a.state === 'away') continue;
    if (a.state === 'held' || a.state === 'falling' || a.state === 'landing') { drawCarried(a); continue; }
    const [sp, lift] = pose(a, dt, now);
    if (a.state === 'doze') { const zt = (now * 0.6 + a.x) % 1, zx = Math.round(a.x + (a.dir > 0 ? 18 : 5) + zt * 4), zy = Math.round(ground - 22 - zt * 8); ctx.globalAlpha = 1 - zt; ctx.fillStyle = '#dfe6f3'; for (const [dx, dy] of Z) ctx.fillRect(zx + dx, zy + dy, 1, 1); ctx.globalAlpha = 1; }
    const y = ground + Math.round(a.dy) - FOOT - Math.round(lift);
    if (lift >= 0) { draw(sp, Math.round(a.x), y, a.dir < 0); continue; }
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, ground + Math.round(a.dy)); ctx.clip(); // (half in the hole: only what is above the snow)
    draw(sp, Math.round(a.x), y, a.dir < 0); ctx.restore();
  }
  for (const f of foods) if (f.held || f.vy || f.y < 0) drawFood(f);
  for (const p of puffs) { p.life -= dt; p.vy += 120 * dt; p.x += p.vx * dt; p.y = Math.min(p.ground ?? ground, p.y + p.vy * dt); ctx.fillStyle = p.c; ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
  puffs = puffs.filter((p) => p.life > 0);
  ctx.fillStyle = '#fff';
  for (const f of flakes) {
    f.y += f.v * (0.7 + 0.6 * energy) * dt; f.x += (Math.sin(now + f.p) * 3 + look.wind * (0.4 + f.z)) * dt;
    if (f.x < 0) f.x += W; else if (f.x >= W) f.x -= W;
    if (f.y > H) { f.y = -1; f.x = rnd() * W; }
    ctx.globalAlpha = 0.35 + 0.65 * f.z; ctx.fillRect(Math.round(f.x), Math.round(f.y), 1, 1);
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(frame);
}

addEventListener('resize', layout);
requestAnimationFrame(frame);
