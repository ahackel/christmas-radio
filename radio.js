// The radio: one generated song after another (gen.js), played by the Stardrift engine, with a station ident between
// every other pair. ?seed=N plays that song first. Keys: space plays and pauses, N or → the next song, F a favourite.
import { StardriftPlayer } from './engine/src/index.js'; // (a relative path, not an import map: Safari before 16.4 has none)
import { makeSong, makeIdent, styleOf, lighten } from './gen.js';
import { setScene, onMusic } from './scene.js';

const $ = (id) => document.getElementById(id);
// pixel icons, two screen pixels to one
const icon = (rows) => `<span class="face cut"><svg width="${rows[0].length * 2}" height="${rows.length * 2}" viewBox="0 0 ${rows[0].length} ${rows.length}" aria-hidden="true"><path d="${rows.flatMap((row, y) => [...row].map((c, x) => (c === 'x' ? `M${x} ${y}h1v1h-1z` : ''))).join('')}"/></svg></span>`;
const ICON = {
  play: icon(['x.....', 'xxx...', 'xxxxx.', 'xxxxxx', 'xxxxx.', 'xxx...', 'x.....']),
  pause: icon(['xx..xx', 'xx..xx', 'xx..xx', 'xx..xx', 'xx..xx', 'xx..xx', 'xx..xx']),
  next: icon(['x...x..x', 'xx..xx.x', 'xxx.xxxx', 'xxxxxxxx', 'xxx.xxxx', 'xx..xx.x', 'x...x..x']),
  heart: icon(['.xx.xx.', 'xxxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...']),
  link: icon(['xxxx...', 'x..x...', 'x.xxxxx', 'xxx...x', '..x...x', '..x...x', '..xxxxx']),
  done: icon(['......x', '.....xx', 'x...xx.', 'xx.xx..', '.xxx...', '..x....']),
  bunny: icon(['.x.x....', '.x.x....', '.xxx....', 'xxxxxx..', 'xxxxxxx.', '.xxxxxxx', '..x..x..']),
};
const music = new StardriftPlayer();
// a slow device (two cores, or a Safari older than 16.4, as on old iPads; ?lite to try it): the music at a lower
// rate and lighter (gen.js lighten), else it can't keep up and crackles
const lite = navigator.hardwareConcurrency <= 2 || !HTMLScriptElement.supports?.('importmap') || new URLSearchParams(location.search).has('lite');
const fit = (song) => (lite ? lighten(song) : song);
// what this browser keeps: the favourites and where the player box is (per viewer conveniences: may come back empty)
const kept = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };
const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window: not kept */ } };
let favs = kept('favs', []);
let started = false, playing = false, endTimer = 0, ident = false, songsSinceIdent = 0, current = null;
let seed = parseInt(new URLSearchParams(location.search).get('seed')) || nextSeed();

// the next song: a new seed, never the same style twice in a row
function nextSeed() {
  const last = current && styleOf(current);
  for (;;) {
    const s = 1 + Math.floor(Math.random() * 999999), st = styleOf(s);
    if (st !== last) return s;
  }
}

function show(s, made) {
  current = s;
  setScene(s);
  $('title').textContent = made.title;
  $('info').textContent = `${made.style} · #${s}`;
  $('fav').classList.toggle('on', favs.some((f) => f.seed === s));
  history.replaceState(null, '', `?seed=${s}`);
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: made.title, artist: 'Christmas Radio', album: made.style });
}

async function playSeed(s, { viaIdent = false } = {}) {
  clearTimeout(endTimer); endTimer = 0;
  if (!started) { await music.init(lite ? { sampleRate: 22050 } : {}); started = true; }
  if (viaIdent) { // the station's jingle first; the song when it ends
    ident = s;
    music.load(fit(makeIdent(s)), { restart: true, seed: s });
  } else {
    ident = false;
    const made = makeSong(s);
    show(s, made);
    const li = document.createElement('li'), b = document.createElement('button');
    b.textContent = `${made.title} (${made.style})`;
    b.onclick = () => playSeed(s);
    li.append(b); $('history').prepend(li);
    music.load(fit(made.song), { restart: true, seed: s });
  }
  await music.play();
  setPlaying(true);
}
function setPlaying(on) {
  playing = on;
  $('play').innerHTML = on ? ICON.pause : ICON.play;
  $('play').setAttribute('aria-label', on ? 'Pause' : 'Play');
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = on ? 'playing' : 'paused';
}
async function togglePlay() {
  if (!started) return playSeed(seed);
  setPlaying(!playing);
  if (playing) await music.play(); else await music.pause(0.5);
}
const next = () => playSeed(nextSeed());

// a flow ends in silence (its 'end' section): after an ident, the song at once; after a song, its reverb rings out,
// then the next (an ident before every other one)
music.on('state', (e) => {
  if (e.section !== 'end' || !playing || endTimer) return;
  if (ident !== false) { const s = ident; endTimer = setTimeout(() => playSeed(s), 300); return; }
  const viaIdent = ++songsSinceIdent >= 2;
  if (viaIdent) songsSinceIdent = 0;
  endTimer = setTimeout(() => playSeed(nextSeed(), { viaIdent }), 2500);
});
// the scene listens along (not to the ident)
for (const type of ['state', 'step', 'note']) music.on(type, (e) => { if (ident === false) onMusic(e); });

function toggleFav() {
  favs = favs.some((f) => f.seed === current) ? favs.filter((f) => f.seed !== current) : [{ seed: current, title: $('title').textContent, style: styleOf(current) }, ...favs];
  keep('favs', favs);
  $('fav').classList.toggle('on', favs.some((f) => f.seed === current));
  showFavs();
}
function showFavs() {
  $('favs').replaceChildren(...favs.map((f) => { const li = document.createElement('li'), b = document.createElement('button'); b.textContent = `${f.title} (${f.style})`; b.onclick = () => playSeed(f.seed); li.append(b); return li; }));
  $('favs-box').hidden = !favs.length;
}

$('play').onclick = togglePlay;
$('next').onclick = next;
$('fav').onclick = toggleFav;
$('share').onclick = async () => {
  try { await navigator.clipboard.writeText(location.href); $('share').innerHTML = ICON.done; }
  catch { prompt('Copy this link:', location.href); }
  setTimeout(() => ($('share').innerHTML = ICON.link), 1500);
};
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('button, a, input')) return; // (a focused control has its own keys)
  if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
  else if (e.key === 'n' || e.key === 'N' || e.key === 'ArrowRight') next();
  else if ((e.key === 'f' || e.key === 'F') && current) toggleFav();
});
if ('mediaSession' in navigator) {
  navigator.mediaSession.setActionHandler('play', () => !playing && togglePlay());
  navigator.mediaSession.setActionHandler('pause', () => playing && togglePlay());
  navigator.mediaSession.setActionHandler('nexttrack', next);
}
for (const [id, name] of [['play', 'play'], ['next', 'next'], ['fav', 'heart'], ['share', 'link'], ['lophop', 'bunny']]) $(id).innerHTML = ICON[name];
show(seed, makeSong(seed));
showFavs();

// the player box: dragged about by its empty space, kept where it was left (and on the screen)
const box = $('player');
const place = (x, y) => { x = Math.max(0, Math.min(innerWidth - box.offsetWidth, x)); y = Math.max(0, Math.min(innerHeight - box.offsetHeight, y)); box.style.left = `${x}px`; box.style.top = `${y}px`; return [x, y]; };
const [kx, ky] = kept('box', [(innerWidth - box.offsetWidth) / 2, 24]);
place(kx, ky);
addEventListener('resize', () => place(box.offsetLeft, box.offsetTop));
box.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button, a, summary, ol')) return;
  const dx = e.clientX - box.offsetLeft, dy = e.clientY - box.offsetTop;
  box.setPointerCapture(e.pointerId); box.classList.add('dragging');
  const move = (m) => place(m.clientX - dx, m.clientY - dy);
  const up = () => { box.removeEventListener('pointermove', move); box.classList.remove('dragging'); keep('box', [box.offsetLeft, box.offsetTop]); };
  box.addEventListener('pointermove', move);
  box.addEventListener('pointerup', up, { once: true });
});

// the lights: a bulb every 18 px round the box, clockwise (laid out again when it changes size), red, gold and green
// in turn, each colour lit a third of the time after the one before: they chase round
const COLORS = ['#ff4b4b', '#ffd23f', '#4fe08a'];
function stringLights() {
  const w = box.offsetWidth + 12, h = box.offsetHeight + 12, gap = 18, round = [];
  for (let x = 6; x < w - 6; x += gap) round.push([x, 0]);
  for (let y = 6; y < h - 6; y += gap) round.push([w, y]);
  for (let x = w - 6; x > 6; x -= gap) round.push([x, h]);
  for (let y = h - 6; y > 6; y -= gap) round.push([0, y]);
  $('lights').replaceChildren(...round.map(([x, y], i) => {
    const b = document.createElement('i');
    b.className = 'bulb';
    b.style.cssText = `left:${x}px;top:${y}px;--c:${COLORS[i % 3]};--d:${(-(i % 3) * 0.4).toFixed(1)}s`;
    return b;
  }));
}
new ResizeObserver(stringLights).observe(box);
