// node test.mjs [seeds] [--wav seed]: each seed's song is valid, plays to its end in about two minutes, never clips,
// and differs from the others. --wav writes that seed's song to song-<seed>.wav to listen to.
import { writeFileSync } from 'node:fs';
import assert from 'node:assert';
import { Engine, validateSong, encodeWav } from './engine/src/index.js';
import { diskSamples } from './engine/src/disk-samples.js';
import { makeSong } from './gen.js';

const args = process.argv.slice(2), wav = args.includes('--wav') ? +args[args.indexOf('--wav') + 1] : null;
const seeds = wav != null ? [wav] : Array.from({ length: +(args[0] || 30) }, (_, i) => i + 1);
const samples = await diskSamples(), SR = 22050, seen = new Set();

for (const seed of seeds) {
  const { song, title, style, seconds } = makeSong(seed);
  assert.deepEqual(makeSong(seed).song, song, 'same seed, same song');
  const steps = song.stepsPerBeat * song.beatsPerBar;
  for (const b of song.blocks) if (b.pattern) for (const bar of b.pattern.split('|')) assert(bar.trim().split(/\s+/).length % steps === 0, `${seed} ${b.id}: a bar of ${steps} steps`);
  const { errors, warnings } = validateSong(song);
  assert(!errors.length, `${seed}: ${errors.join('; ')}`);
  const key = song.blocks.map((b) => b.pattern).join() + song.progressions.map((p) => p.chords).join();
  assert(!seen.has(key), `${seed}: the same song as another seed`); seen.add(key);

  const engine = new Engine(SR, song, seed);
  engine.setSamples(samples);
  const L = [], R = [];
  let end = 0, peak = 0, sum = 0, n = 0;
  for (let i = 0; i < SR * 240 && (!end || i < end + SR * 3); i += 128) {
    const l = new Float32Array(128), r = new Float32Array(128);
    engine.process(l, r, 128);
    for (const e of engine.drainEvents()) if (e.type === 'state' && e.section === 'end' && !end) end = i;
    for (let k = 0; k < 128; k++) { assert(Number.isFinite(l[k]) && Number.isFinite(r[k]), `${seed}: NaN`); peak = Math.max(peak, Math.abs(l[k]), Math.abs(r[k])); sum += l[k] * l[k]; n++; }
    if (wav != null) { L.push(l); R.push(r); }
  }
  const secs = end / SR, rms = Math.sqrt(sum / n);
  console.log(`${String(seed).padStart(4)}  ${style.padEnd(17)} ${song.key.padEnd(2)} ${song.scale.padEnd(5)} ${String(song.bpm).padStart(3)}bpm  ${secs.toFixed(0).padStart(3)}s  peak ${peak.toFixed(2)} rms ${rms.toFixed(3)}  ${warnings.length}w  ${title}`);
  assert(end, `${seed}: never ends`);
  assert(secs > 75 && secs < 170, `${seed}: ${secs.toFixed(0)} s long (planned ${seconds})`);
  assert(peak < 1.2 && rms > 0.02, `${seed}: peak ${peak}, rms ${rms}`);
  if (wav != null) {
    const cat = (parts) => { const out = new Float32Array(parts.length * 128); parts.forEach((p, i) => out.set(p, i * 128)); return out; };
    writeFileSync(`song-${seed}.wav`, new Uint8Array(encodeWav(cat(L), cat(R), SR)));
    if (warnings.length) console.log(warnings.join('\n'));
  }
}
console.log('ok');
