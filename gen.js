// A seed → a Christmas song for the Stardrift engine (see engine/SONG_FORMAT.md): a style, a key,
// chords, a verse and a chorus tune built on hooks, a band of its own size and sound, a mix, a form of about two
// minutes that ends (sometimes with a key change), and a title. Same seed, same song.

// The sounds, each with its track settings (octave, volume, pan, echo and reverb sends). The chip sounds come from
// the Stardrift songs that sound best (Hop Hop Hooray, Deep Space, Night Transit, Still Air); the newer ones (FM
// e-piano and bells, organ, mallets, brass, guitars, saw synths) keep songs from sounding all retro. Nothing very
// high or thin: leads sit at octave 5 or lower, pulses at duty 0.25–0.5, bells at octave 5.
const PRESET = {
  // leads
  square: { sound: { type: 'pulse', duty: 0.5, env: { a: 0.002, d: 0.12, s: 0.55, r: 0.04 }, vibrato: { depth: 0.08, rate: 6, delay: 0.2 }, cutoff: 4200 }, track: { octave: 5, volume: 0.16, pan: 0.15, echo: 0.25, reverb: 0.3 } },
  pulse: { sound: { type: 'pulse', duty: 0.25, pwm: { depth: 0.12, rate: 0.3 }, env: { a: 0.04, d: 0.5, s: 0.65, r: 0.5 }, vibrato: { depth: 0.18, rate: 5.2, delay: 0.3 }, glide: 0.05, cutoff: 3700, filterEnv: { amount: 1, decay: 0.3 } }, track: { octave: 5, volume: 0.19, pan: 0.2, echo: 0.4, reverb: 0.45 } },
  duo: { sound: { type: 'pulse', duty: 0.3, pwm: { depth: 0.1, rate: 0.4 }, unison: 2, detune: 9, env: { a: 0.01, d: 0.4, s: 0.55, r: 0.3 }, vibrato: { depth: 0.12, rate: 5.5, delay: 0.25 }, glide: 0.03, cutoff: 3850, filterEnv: { amount: 1, decay: 0.25 } }, track: { octave: 5, volume: 0.18, pan: 0.25, echo: 0.35, reverb: 0.4 } },
  voice: { sound: { type: 'wave', wave: 'hollow', smooth: true, breath: 0.2, env: { a: 0.04, d: 0.5, s: 0.7, r: 0.4 }, vibrato: { depth: 0.1, rate: 5, delay: 0.3 }, glide: 0.04, cutoff: 3200, body: 'ah' }, track: { octave: 5, volume: 0.17, pan: 0.15, echo: 0.3, reverb: 0.45 } },
  ocarina: { sound: { type: 'wave', wave: 'sine', smooth: true, unison: 2, detune: 6, env: { a: 0.03, d: 0.6, s: 0.75, r: 0.4 }, vibrato: { depth: 0.1, rate: 4.5, delay: 0.3 }, cutoff: 2500 }, track: { octave: 5, volume: 0.22, pan: 0.1, echo: 0.35, reverb: 0.45 } },
  synth_lead: { sound: { unison: 2, detune: 10, glide: 0.05, vibrato: { depth: 0.1, rate: 5.5, delay: 0.3 }, layers: [{ type: 'wave', wave: 'saw', smooth: true, env: { a: 0.01, d: 0.4, s: 0.7, r: 0.25 } }], fx: [{ kind: 'filter', cutoff: 2000, resonance: 1.1, env: 1.2, decay: 0.3 }, { kind: 'chorus', depth: 0.3 }] }, track: { octave: 4, volume: 0.24, pan: 0.15, echo: 0.35, reverb: 0.35 } },
  // keys and mallets (leads, comps or bells)
  epiano: { sound: { poly: 6, layers: [{ type: 'fm', fm: { ratio: 1, index: 1.4, env: 0.7 }, env: { a: 0.002, d: 1.8, s: 0.3, r: 0.4 } }, { type: 'fm', fm: { ratio: 14, index: 1, env: 1 }, env: { a: 0.001, d: 0.2, s: 0, r: 0.1 }, level: 0.2 }], fx: [{ kind: 'chorus', depth: 0.35, rate: 0.7 }] }, track: { octave: 4, volume: 0.2, pan: -0.2, echo: 0.2, reverb: 0.35 }, comp: 0.09 },
  organ: { sound: { poly: 8, layers: [{ type: 'wave', drawbars: '888000000', env: { a: 0.005, d: 0.1, s: 1, r: 0.08 } }, { type: 'noise', env: { a: 0.001, d: 0.012, s: 0, r: 0.01 }, level: 0.12 }], fx: [{ kind: 'drive', amp: 'organ', amount: 0.4 }, { kind: 'leslie', speed: 1 }] }, track: { octave: 4, volume: 0.12, pan: -0.25, echo: 0.1, reverb: 0.3 } },
  marimba: { sound: { poly: 4, layers: [{ type: 'wave', wave: 'sine', smooth: true, env: { a: 0.001, d: 0.45, s: 0, r: 0.3 } }, { type: 'wave', wave: 'sine', smooth: true, pitch: 24, level: 0.25, env: { a: 0.001, d: 0.06, s: 0, r: 0.05 } }] }, track: { octave: 5, volume: 0.32, pan: -0.15, echo: 0.3, reverb: 0.4 }, comp: 0.2, bell: 0.17 },
  vibes: { sound: { poly: 4, layers: [{ type: 'wave', wave: 'sine', smooth: true, env: { a: 0.002, d: 1.6, s: 0, r: 0.8 } }, { type: 'wave', wave: 'sine', smooth: true, pitch: 24, level: 0.12, env: { a: 0.001, d: 0.3, s: 0, r: 0.2 } }], fx: [{ kind: 'tremolo', depth: 0.25, rate: 5 }] }, track: { octave: 5, volume: 0.22, pan: 0.2, echo: 0.35, reverb: 0.5 }, comp: 0.12, bell: 0.12 },
  // pads
  soft_pad: { sound: { poly: 10, type: 'wave', wave: 'soft', smooth: true, unison: 3, detune: 12, env: { a: 1.2, d: 2, s: 0.75, r: 3.2 }, cutoff: 1690, resonance: 0.8, vibrato: { depth: 0.04, rate: 0.25 } }, track: { octave: 3, volume: 0.15, echo: 0.05, reverb: 0.7 } },
  strings: { sound: { poly: 10, type: 'wave', wave: 'saw', smooth: true, unison: 3, detune: 14, env: { a: 0.6, d: 1.5, s: 0.8, r: 1.6 }, cutoff: 1825, resonance: 0.9, vibrato: { depth: 0.05, rate: 0.3 } }, track: { octave: 3, volume: 0.13, echo: 0.05, reverb: 0.6 } },
  choir: { sound: { poly: 10, type: 'wave', wave: 'saw', smooth: true, unison: 3, detune: 14, breath: 0.25, env: { a: 0.5, d: 1, s: 0.85, r: 1.4 }, vibrato: { depth: 0.07, rate: 4.5, delay: 0.3 }, cutoff: 5200, body: 'oh', ensemble: 0.8 }, track: { octave: 3, volume: 0.13, echo: 0.08, reverb: 0.7 } },
  ocarina_pad: { sound: { poly: 6, type: 'wave', wave: 'sine', smooth: true, unison: 2, detune: 6, env: { a: 0.25, d: 1, s: 0.75, r: 0.8 }, vibrato: { depth: 0.1, rate: 4.5, delay: 0.4 }, cutoff: 2500 }, track: { octave: 4, volume: 0.12, pan: -0.1, echo: 0.1, reverb: 0.5 } },
  warm_pad: { sound: { poly: 10, unison: 3, detune: 10, layers: [{ type: 'wave', wave: 'warm', smooth: true, env: { a: 0.9, d: 1.5, s: 0.8, r: 2.2 } }], fx: [{ kind: 'filter', cutoff: 1500 }, { kind: 'chorus', mode: 'ensemble', depth: 0.5 }] }, track: { octave: 3, volume: 0.14, echo: 0.05, reverb: 0.6 } },
  // chords (how each plays them is in CHORDS)
  stab: { sound: { poly: 3, type: 'pulse', duty: 0.25, env: { a: 0.002, d: 0.09, s: 0.2, r: 0.04 }, cutoff: 4500 }, track: { octave: 4, volume: 0.12, pan: -0.3, echo: 0.15, reverb: 0.2 } },
  arp: { sound: { type: 'pulse', duty: 0.25, env: { a: 0.002, d: 0.18, s: 0.2, r: 0.15 }, cutoff: 2950, filterEnv: { amount: 2, decay: 0.12 }, arp: 24 }, track: { octave: 4, volume: 0.14, pan: -0.4, echo: 0.45, reverb: 0.3 } },
  pluck: { sound: { type: 'pulse', duty: 0.25, env: { a: 0.002, d: 0.14, s: 0, r: 0.1 }, cutoff: 2400, resonance: 1.2, filterEnv: { amount: 2.4, decay: 0.1 } }, track: { octave: 4, volume: 0.15, pan: -0.35, echo: 0.45, reverb: 0.35 } },
  brass: { sound: { poly: 4, unison: 2, detune: 8, layers: [{ type: 'wave', wave: 'saw', smooth: true, env: { a: 0.02, d: 0.3, s: 0.7, r: 0.12 } }], fx: [{ kind: 'filter', cutoff: 900, env: 2, decay: 0.25, swell: 1.2, bite: 0.4 }, { kind: 'body', type: 'brass' }] }, track: { octave: 4, volume: 0.12, pan: -0.25, echo: 0.1, reverb: 0.3 } },
  guitar: { sound: { poly: 6, guitar: { shape: 'open', strum: 10 }, layers: [{ type: 'string', string: { decay: 1.5, bright: 0.55, pickup: 0.2, pick: 0.5 } }], fx: [{ kind: 'drive', amp: 'clean', amount: 0.3 }, { kind: 'chorus', depth: 0.25 }] }, track: { octave: 3, volume: 0.11, pan: -0.3, echo: 0.15, reverb: 0.25 } },
  crunch_guitar: { sound: { poly: 6, guitar: { shape: 'power', strum: 8 }, layers: [{ type: 'string', string: { decay: 2, bright: 0.5, pickup: 0.08, pick: 0.8, mute: 0.3 } }], fx: [{ kind: 'drive', amp: 'crunch', amount: 0.8 }] }, track: { octave: 3, volume: 0.08, pan: -0.3, echo: 0.05, reverb: 0.2 } },
  saw_stab: { sound: { poly: 6, unison: 2, detune: 14, layers: [{ type: 'wave', wave: 'saw', smooth: true, env: { a: 0.002, d: 0.28, s: 0.1, r: 0.15 } }], fx: [{ kind: 'filter', cutoff: 1300, resonance: 1.3, env: 2, decay: 0.16 }] }, track: { octave: 4, volume: 0.14, pan: -0.25, echo: 0.3, reverb: 0.3 } },
  synth_pluck: { sound: { layers: [{ type: 'wave', wave: 'saw', smooth: true, env: { a: 0.002, d: 0.22, s: 0, r: 0.12 } }], fx: [{ kind: 'filter', cutoff: 900, resonance: 2, env: 2.5, decay: 0.12 }] }, track: { octave: 4, volume: 0.16, pan: -0.35, echo: 0.45, reverb: 0.3 } },
  // basses
  tri: { sound: { type: 'triangle', env: { a: 0.002, d: 0.25, s: 0.7, r: 0.04 }, cutoff: 4000 }, track: { octave: 2, volume: 0.34, echo: 0, reverb: 0.05 } },
  deep_tri: { sound: { type: 'triangle', env: { a: 0.005, d: 0.4, s: 0.85, r: 0.12 }, cutoff: 3000 }, track: { octave: 2, volume: 0.3, echo: 0, reverb: 0.08 } },
  seqbass: { sound: { type: 'wave', wave: 'saw', smooth: true, unison: 2, detune: 8, env: { a: 0.003, d: 0.2, s: 0.35, r: 0.08 }, cutoff: 690, resonance: 1.8, filterEnv: { amount: 3, decay: 0.16 } }, track: { octave: 2, volume: 0.28, echo: 0, reverb: 0.05 } },
  sub_bass: { sound: { layers: [{ type: 'wave', wave: 'sine', smooth: true, env: { a: 0.004, d: 0.3, s: 0.9, r: 0.08 } }, { type: 'wave', wave: 'saw', smooth: true, level: 0.2, env: { a: 0.004, d: 0.15, s: 0.3, r: 0.05 } }], fx: [{ kind: 'filter', cutoff: 600 }] }, track: { octave: 2, volume: 0.24, echo: 0, reverb: 0.03 } },
  fm_bass: { sound: { layers: [{ type: 'fm', fm: { ratio: 1, index: 3, env: 0.8, feedback: 0.2 }, env: { a: 0.002, d: 0.3, s: 0.5, r: 0.06 } }], fx: [{ kind: 'filter', cutoff: 1600, env: 1.5, decay: 0.12 }] }, track: { octave: 2, volume: 0.36, echo: 0, reverb: 0.04 } },
  pick_bass: { sound: { layers: [{ type: 'string', string: { decay: 2.5, bright: 0.4, pickup: 0.18, pick: 0.6 } }], fx: [{ kind: 'drive', amp: 'bass', amount: 0.3 }] }, track: { octave: 2, volume: 0.35, echo: 0, reverb: 0.04 } },
  // bells
  sparkle: { sound: { type: 'pulse', duty: 0.25, env: { a: 0.001, d: 0.25, s: 0, r: 0.2 }, cutoff: 5000 }, track: { octave: 5, volume: 0.14, pan: 0.4, echo: 0.5, reverb: 0.45 } },
  stars: { sound: { type: 'pulse', duty: 0.5, env: { a: 0.001, d: 0.5, s: 0, r: 0.4 }, cutoff: 4500 }, track: { octave: 5, volume: 0.1, pan: 0.5, echo: 0.7, reverb: 0.6 } },
  hollow_bell: { sound: { type: 'wave', wave: 'hollow', smooth: true, env: { a: 0.001, d: 0.9, s: 0, r: 0.6 }, cutoff: 6000 }, track: { octave: 5, volume: 0.11, pan: 0.45, echo: 0.6, reverb: 0.6 } },
  fm_bell: { sound: { poly: 4, layers: [{ type: 'fm', fm: { ratio: 3.5, index: 2.2, env: 1 }, env: { a: 0.001, d: 1.1, s: 0, r: 0.8 } }] }, track: { octave: 5, volume: 0.1, pan: 0.4, echo: 0.5, reverb: 0.55 } },
  // drum kits
  // a studio kit: the rock kit's punchy kick and toms, with recorded snare, hats and crash (the chip kit sounded too 8-bit)
  studio_kit: { sound: { type: 'drums', preset: 'rock', cutoff: 14000, kit: { s: { sample: 'snare', level: 1.8 }, m: { sample: 'triangle', level: 0.3 } } }, track: { volume: 0.48, echo: 0.03, reverb: 0.15 } },
  clean_kit: { sound: { type: 'drums', kit: 'clean', cutoff: 14000 }, track: { volume: 0.5, echo: 0.06, reverb: 0.12 } },
  machine_kit: { sound: { type: 'drums', preset: 'clean', cutoff: 13000, kit: { k: { pitch: 0.9, decay: 1.3, level: 1.1 }, s: { pitch: 0.95, decay: 1.5, level: 1 }, h: { level: 0.7 } } }, track: { volume: 0.58, echo: 0.03, reverb: 0.15 } },
  // an 808-ish kick and a clap (on m) over the rock kit's recorded hats
  electro_kit: { sound: { type: 'drums', preset: 'rock', cutoff: 14000, kit: { k: { tones: [{ amp: 1, f0: 110, f1: 48, sweep: 0.04, decay: 0.45 }], click: 0.2, drive: 1.4, len: 1.4 }, m: { tones: [], metal: null, click: 0, noise: { amp: 0.9, decay: 0.1, filter: 'bp', freq: 1300, q: 1.1 }, len: 0.4 } } }, track: { volume: 0.35, echo: 0.03, reverb: 0.15 } },
  // a tight, high rim of a snare and a round kick, for the one drop
  reggae_kit: { sound: { type: 'drums', preset: 'rock', cutoff: 12000, kit: { s: { pitch: 1.6, decay: 0.45, level: 0.9 }, k: { decay: 1.4 } } }, track: { volume: 0.48, echo: 0.08, reverb: 0.15 } },
};
// (comp, bell: a sound's track volume when it plays chords or bells, where that differs from its volume as a lead)
// how each part plays chords: struck (*), arpeggiated by the instrument (a held *), single notes, or guitar strokes
const CHORDS = { stab: 'struck', epiano: 'struck', organ: 'struck', brass: 'struck', saw_stab: 'struck', arp: 'arp', pluck: 'notes', synth_pluck: 'notes', marimba: 'notes', vibes: 'notes', guitar: 'guitar', crunch_guitar: 'guitar' };
const COUNTER = ['voice', 'ocarina', 'pulse', 'duo', 'square', 'synth_lead'];

// mulberry32: a small seeded random generator, with the picks the generator needs
export function rng(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return { next, pick: (list) => list[Math.floor(next() * list.length)], chance: (p) => next() < p, int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)) };
}

// this song's take on a sound: its envelope, filter, detune and vibrato a little different, so a sound heard in
// another song is not quite the same one
function vary(sound, r) {
  if (sound.type === 'drums') return sound;
  const s = structuredClone(sound), j = (x, k) => x * (1 - k + 2 * k * r.next());
  for (const l of s.layers || [s]) {
    if (l.env) for (const k of ['a', 'd', 'r']) l.env[k] = Math.max(k === 'a' ? 0.001 : 0.01, +j(l.env[k] ?? 0.2, 0.25).toFixed(3));
    if (l.type === 'pulse' || (!l.type && !s.layers)) l.duty = r.pick([0.25, 0.375, 0.5]);
  }
  if (s.cutoff) s.cutoff = Math.round(j(s.cutoff, 0.2));
  for (const f of s.fx || []) if (f.cutoff) f.cutoff = Math.round(j(f.cutoff, 0.2));
  if (s.detune) s.detune = Math.round(j(s.detune, 0.4));
  if (s.vibrato) s.vibrato.depth = +j(s.vibrato.depth, 0.4).toFixed(3);
  return s;
}

// the mixes: the shared echo and reverb, and how much every track sends to them
const MIXES = {
  dry: { echo: { feedback: 0.25, damp: 0.5, level: 0.2 }, reverb: { size: 0.55, damp: 0.6, level: 0.22 }, send: 0.6, echoSend: 0.6 },
  room: { echo: { feedback: 0.3, damp: 0.45, level: 0.3 }, reverb: { size: 0.72, damp: 0.5, level: 0.32 }, send: 0.85, echoSend: 0.85 },
  hall: { echo: { feedback: 0.35, damp: 0.45, level: 0.4 }, reverb: { size: 0.9, damp: 0.45, level: 0.45 }, send: 1.1, echoSend: 1 },
  dub: { echo: { feedback: 0.55, damp: 0.6, level: 0.55 }, reverb: { size: 0.8, damp: 0.5, level: 0.35 }, send: 1, echoSend: 1.5 },
};

const SLEIGH = { name: 'Sleigh bells', poly: 4, layers: [{ type: 'noise', env: { a: 0.002, d: 0.14, s: 0, r: 0.08 } }],
  fx: [{ kind: 'filter', type: 'high', cutoff: 6000 }, { kind: 'tremolo', depth: 0.7, rate: 26 }] };

// chords, a bar each ("ii/V7": two in a bar; "~": borrowed from the style's other scale, the minor iv in a major song)
const MAJOR = {
  line: ['I vi IV V', 'I IV I V', 'I vi ii V7', 'I V vi IV', 'I iii IV V', 'I I7 IV ~iv', 'IV I IV V'],
  cad: ['IV I V7 I', 'ii V7 I I', 'IV ~iv I I', 'vi ii V7 I', 'IV V7 I I', 'ii/V7 I IV/V7 I'],
  hook: ['IV I IV I', 'vi IV I V', 'IV V iii vi', 'I I7 IV ~iv', 'IV ~iv I vi', 'ii V7 I vi'],
  turn: ['ii ii V7 V7', 'IV IV ~iv V7'], end: 'IV ~iv I I',
};
const MINOR = {
  line: ['i VI iv ~V7', 'i i iv i', 'i VII VI ~V', 'i iv VII III', 'i VI III VII'],
  cad: ['iv ~V7 i i', 'VI ~V7 i i', 'iv i ~V7 i', 'VI VII i i'],
  hook: ['VI VII i i', 'III VII i ~V', 'iv VII III VI', 'VI iv ~V7 i'],
  turn: ['iv iv ~V ~V', 'VI VI ~V7 ~V7'], end: 'iv ~V7 i i',
};

// lusher chords (sevenths, add9, sus) for the less traditional styles, and a minor drive for synthwave and electro
const LUSH = {
  line: ['I7 vi7 ii7 V7', 'IV7 iii7 vi7 ii7', 'I7 IV7 iii7 vi7', 'Iadd9 V vi7 IV7'],
  cad: ['ii7 V7 I7 I7', 'IV7 ~iv Iadd9 Iadd9', 'ii7 V7 iii7 vi7'],
  hook: ['IV7 I7 ii7 V7', 'vi7 IV7 I7 V7', 'IV7 V7 iii7 vi7'],
  turn: ['ii7 ii7 V7 V7', 'IV7 IV7 Vsus4 V7'], end: 'IV7 ~iv Iadd9 Iadd9',
};
const AIR = {
  line: ['Iadd9 IVadd9 Iadd9 Vsus4', 'Isus2 vi7 IVadd9 Iadd9'],
  cad: ['IVadd9 Vsus4 Iadd9 Iadd9', 'ii7 IVadd9 Iadd9 Iadd9'],
  hook: ['vi7 IVadd9 Iadd9 Vsus4', 'IVadd9 Iadd9 vi7 Vsus4'],
  turn: ['IVadd9 IVadd9 Vsus4 Vsus4'], end: 'IVadd9 ~iv Iadd9 Iadd9',
};
const DRIVE = {
  line: ['i VI III VII', 'i VII VI VII', 'VI VII i i'],
  cad: ['VI VII i i', 'iv VI VII i'],
  hook: ['VI III VII i', 'i VI III VII'],
  turn: ['iv iv VII VII'], end: 'VI VII i i',
};
const CELLS_16 = ['x - - - x - x - x - - - x - - -', 'x - x - x - - - x - - - . . . .', 'x - - x - - x - x - - - - - - -', 'x - x - x - x - x - - - x - - -'];
const ENDS_16 = ['x - - - - - - - - - - - . . . .', 'x - - - x - - - x - - - - - - -'];
const CELLS_12 = ['x - - - x - - - x - - -', 'x - - - - - - - x - - -', 'x - - - - - x - x - - -', 'x - x - x - x - x - - -', 'x - - - x - x - x - - -'];
const ENDS_12 = ['x - - - - - - - - - - -', 'x - - - - - - - x - - -'];
const CELLS_8 = ['x - x - x - - -', 'x - x - x - x -', 'x - - - x - - -', 'x x x - x - - -', 'x - - x - - x -'];
const ENDS_8 = ['x - - - - - - -', 'x - x - x - - -'];

// Each style: its metre and step grid (bpb beats a bar, spb steps a beat), its band (preset ids, one picked per part),
// its patterns a bar each, and how its songs differ: density (0 sparse, 1 medium, 2 full, one picked), mixes, forms,
// the chance of sleigh bells (sleigh), and for some a guitar's strokes (strum, voicing), pumping under the kick (pump)
// or a filter build into the chorus (build). Tunes are made of rhythm cells (x a note, - held, . rest).
// A style's id stays as it is: the scene (scene.js) may set its mood by it.
const STYLES = [
  { id: 'carol', name: 'Carol waltz', bpb: 3, spb: 4, bpm: [88, 108], scale: 'major', swing: 0, kit: 'clean_kit',
    band: { lead: ['ocarina', 'voice', 'square', 'pulse', 'vibes'], bell: ['fm_bell', 'hollow_bell', 'marimba'],
      pad: ['choir', 'soft_pad', 'ocarina_pad'], comp: ['arp', 'pluck', 'guitar'], bass: ['tri', 'deep_tri'] },
    bass: ['0 - - - - - - - - - - -', '0 - - - - - - - 2 - - -', '0 - - - 2 - - - 1 - - -'],
    comp: ["0 . 1 . 2 . 3 . 2 . 1 .", "0 . 2 . 3 . 1' . 3 . 2 .", '0 - 1 - 2 - 0 - 1 - 2 -'], strum: ['B - - - S2 - S1 - S2 - S1 -', 'B - S3 - S2 - S1 - S2 - S3 -'],
    drums: ['k . . . m . . . m . . .', 'k . . . h . h . s . . .'], soft: ['k . . . . . . . . . . .'],
    fill: 's . s . s . s s s! s! s! s!', sleigh: ['0 . 0 . 0 . 0 . 0 . 0 .'], cells: CELLS_12, ends: ENDS_12,
    density: [0, 1, 2], mixes: ['hall', 'room'], forms: ['pop', 'ballad'], sleighP: 0.5 },
  { id: 'ostinato', name: 'Minor bells', bpb: 3, spb: 4, bpm: [116, 144], scale: 'minor', swing: 0, kit: 'machine_kit',
    band: { lead: ['pulse', 'duo', 'voice', 'synth_lead'], bell: ['hollow_bell', 'fm_bell', 'marimba'],
      pad: ['strings', 'choir', 'warm_pad'], comp: ['pluck', 'arp', 'marimba'], bass: ['deep_tri', 'seqbass', 'sub_bass'] },
    bass: ['0 - - - - - - - - - - -', '0 - - - . . 0 - - - . .'],
    comp: [{ p: '4 - - - 5 - 4 - 2 - - -', mode: 'scale' }, { p: '2 - - - 3 - 2 - 0 - - -', mode: 'scale' }, { p: '4 - 3 - 2 - 3 - 4 - - -', mode: 'scale' }, { p: '7 - - - 6 - 4 - 6 - - -', mode: 'scale' }],
    drums: ['k . . . s . . . s . . .'], soft: ['k . . . . . . . . . . .'],
    fill: 'k . . . k . . . s! s! s! s!', sleigh: ['0 . . . 0 . . . 0 . . .'], cells: CELLS_12, ends: ENDS_12,
    density: [1, 2], mixes: ['hall'], forms: ['pop', 'hook'], sleighP: 0.3 },
  { id: 'swing', name: 'Sleigh-ride swing', bpb: 4, spb: 2, bpm: [132, 172], scale: 'major', swing: 0.3, kit: 'studio_kit',
    band: { lead: ['square', 'ocarina', 'pulse', 'vibes'], bell: ['fm_bell', 'stars', 'vibes'],
      pad: ['ocarina_pad', 'soft_pad'], comp: ['stab', 'pluck', 'brass', 'guitar'], bass: ['tri', 'pick_bass'] },
    bass: ['0 - - - 2 - - -', '0 - 1 - 2 - 1 -', { p: '0 - 2 - 4 - 5 -', mode: 'scale' }],
    comp: ['. . * . . . * .', '* - - * - - . .', '. . * - . . * -'], strum: ['. . D . . . D .', 'D . . D . . D .'],
    drums: ['k . h h s . h h', 'k . h . s . h h'], soft: ['h . h h h . h h'],
    fill: 's . s s s s s! s!', sleigh: ['0 0 0 0 0 0 0 0', '0 . 0 0 0 . 0 0'], cells: CELLS_8, ends: ENDS_8,
    density: [1, 2], mixes: ['room', 'dry'], forms: ['pop', 'ballad'], sleighP: 0.9 },
  { id: 'rock', name: "Rock 'n' roll", bpb: 4, spb: 2, bpm: [144, 176], scale: 'major', swing: 0.15, kit: 'studio_kit',
    band: { lead: ['square', 'duo', 'pulse', 'synth_lead'], bell: ['fm_bell', 'hollow_bell'],
      pad: ['strings', 'ocarina_pad'], comp: ['stab', 'crunch_guitar', 'crunch_guitar', 'organ'], bass: ['tri', 'seqbass', 'pick_bass'] },
    bass: [{ p: '0 - 4 - 5 - 4 -', mode: 'scale' }, '0 - 0 - 2 - 2 -', '0 0 0 0 0 0 0 0'],
    comp: ['* * * * * * * *', '* . * . * . * .'], strum: ['D D D D D D D D', 'D - D U D - D U'], voicing: 'power',
    drums: ['k . s . k k s .', 'k h s h k h s h', 'k h s h k k s h'], soft: ['k . h . k . h .'],
    fill: 's s s s t t t t', sleigh: ['0 0 0 0 0 0 0 0'], cells: [...CELLS_8, 'x - x - x - x -'], ends: ENDS_8,
    density: [1, 2, 2], mixes: ['room', 'dry'], forms: ['pop', 'hook'], sleighP: 0.7 },
  { id: 'doowop', name: 'Doo-wop ballad', bpb: 4, spb: 3, bpm: [64, 76], scale: 'major', swing: 0, kit: 'clean_kit',
    band: { lead: ['voice', 'ocarina', 'pulse', 'vibes'], bell: ['fm_bell', 'hollow_bell'],
      pad: ['choir', 'soft_pad'], comp: ['arp', 'stab', 'epiano', 'organ'], bass: ['deep_tri', 'pick_bass'] },
    bass: ['0 - - . . . 2 - - . . .', '0 - - 1 - - 2 - - 1 - -'],
    comp: ['* * * * * * * * * * * *', '* . . * . . * . . * . .'],
    drums: ['k . . h . . s . . h . .', 'k . h h . h s . h h . h'], soft: ['h . . h . . h . . h . .'],
    fill: 's . . s . . s s s s! s! s!', sleigh: ['0 . . 0 . . 0 . . 0 . .'],
    cells: ['x - - x - - x - - x - -', 'x - - - - - x - - x - -', 'x - - x - x x - - - - -', 'x - - - - - - - - x - -'],
    ends: ['x - - - - - - - - - - -', 'x - - x - - x - - - - -'],
    density: [0, 1, 2], mixes: ['hall', 'room'], forms: ['ballad', 'pop'], sleighP: 0.3 },
  { id: 'pop', name: 'Pop Christmas', bpb: 4, spb: 4, bpm: [100, 128], scale: 'major', swing: 0, kit: 'machine_kit',
    band: { lead: ['duo', 'pulse', 'square', 'synth_lead', 'epiano'], bell: ['fm_bell', 'hollow_bell', 'sparkle'],
      pad: ['strings', 'soft_pad', 'warm_pad'], comp: ['arp', 'pluck', 'epiano', 'saw_stab', 'guitar'], bass: ['seqbass', 'tri', 'sub_bass', 'pick_bass'] },
    bass: ['0 - - - - - 0 - - - 0 - 0 - - -', '0 - - 0 - - 0 - 0 - - - 2 - 1 -'],
    comp: ['* - - - - - * - - - * - - - - -', '0 . 1 . 2 . 3 . 2 . 1 . 2 . 1 .', '* . * . * . * . * . * . * . * .'], strum: ['D - - - D - U - - - U - D - U -'],
    drums: ['k . h . s . h . k . h k s . h .', 'k . h . s . h . k k h . s . h h', 'k . h . s+m . h . k . h . s+m . h h'], soft: ['k . . . h . . . k . . . h . . .'],
    fill: 'k . s . s . s s s . s s s! s! s! s!', sleigh: ['0 . 0 0 0 . 0 0 0 . 0 0 0 . 0 0', '0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0'],
    cells: ['x - - - x - x - x - - - x - - -', 'x - x - x - - - x - - - . . . .', 'x - - x - - x - x - - - - - - -', 'x - x - x - x - x - - - x - - -'],
    ends: ['x - - - - - - - - - - - . . . .', 'x - - - x - - - x - - - - - - -'],
    density: [1, 1, 2], mixes: ['room', 'hall'], forms: ['pop', 'hook'], sleighP: 0.8 },
  { id: 'lofi', name: 'Snowdrift lo-fi', bpb: 4, spb: 4, bpm: [76, 90], scale: 'major', swing: 0.18, kit: 'clean_kit', chords: LUSH,
    band: { lead: ['epiano', 'vibes', 'voice'], bell: ['vibes', 'fm_bell', 'hollow_bell'], pad: ['warm_pad', 'soft_pad'], comp: ['epiano', 'guitar', 'pluck'], bass: ['deep_tri', 'sub_bass'] },
    bass: ['0 - - - - - - . 0 - - 2 - - - .', '0 - - - - - 2 - - - 1 - - - - .'],
    comp: ['0 . . 2 . . 1 . . 3 . . 2 . . .', '. . * - . . . . . . * - . . . .'], strum: ['D - - - - - U - - - D - - - - -'],
    drums: ['k . . . s . . k . . k . s . . .', 'k . h . s . h k . h k . s . h .'], soft: ['k . . . h . . . . . k . h . . .'],
    fill: 'k . s . . s . s s . s . s! s! s! s!', sleigh: ['0 . . . 0 . . . 0 . . . 0 . . .'], cells: CELLS_16, ends: ENDS_16,
    density: [0, 1, 1], mixes: ['dry', 'room'], forms: ['ballad', 'pop'], sleighP: 0.2 },
  { id: 'synthwave', name: 'Synthwave sleigh', bpb: 4, spb: 4, bpm: [100, 116], scale: 'minor', swing: 0, kit: 'machine_kit', chords: DRIVE,
    band: { lead: ['synth_lead', 'duo'], bell: ['fm_bell', 'hollow_bell'], pad: ['warm_pad', 'strings'], comp: ['saw_stab', 'arp'], bass: ['seqbass', 'sub_bass'] },
    bass: ['0 . 0 . 0 . 0 . 0 . 0 . 0 . 0 .', "0 . 0' . 0 . 0' . 0 . 0' . 0 . 0' ."],
    comp: ['* - - - - - - - * - - - - - - -', '. . * . . . * . . . * . . . * .'],
    drums: ['k . h . s . h . k . h . s . h h', 'k . h k s . h . k . h . s . h .'], soft: ['k . . . k . . . k . . . k . . .'],
    fill: 'k . s . s . s . s s s s s! s! s! s!', sleigh: ['0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0'], cells: CELLS_16, ends: ENDS_16,
    density: [1, 2], mixes: ['hall'], forms: ['pop', 'jam'], sleighP: 0.4, pump: true, build: true },
  { id: 'aurora', name: 'Aurora', bpb: 4, spb: 4, bpm: [66, 78], scale: 'major', swing: 0, kit: 'clean_kit', chords: AIR,
    band: { lead: ['ocarina', 'vibes', 'voice'], bell: ['fm_bell', 'vibes', 'hollow_bell'], pad: ['warm_pad', 'soft_pad', 'choir'], comp: ['pluck', 'arp', 'marimba'], bass: ['deep_tri'] },
    bass: ['0 - - - - - - - - - - - - - - -', '0 - - - - - - - 2 - - - - - - -'],
    comp: ['0 . . . 2 . . . 3 . . . 4 . . .', '* - - - - - - - - - - - - - - -'],
    drums: ['k . . . . . . . s . . . . . . .'], soft: ['. . . . . . . . . . . . . . . .'],
    fill: 'k . . . s . . . s . s . s! . s! .', sleigh: ['0 . . . . . . . 0 . . . . . . .'], cells: CELLS_16, ends: ENDS_16,
    density: [0, 1], mixes: ['hall'], forms: ['ballad', 'pop'], sleighP: 0.2 },
  { id: 'funk', name: 'Elf funk', bpb: 4, spb: 4, bpm: [100, 116], scale: 'major', swing: 0.1, kit: 'studio_kit', chords: LUSH,
    band: { lead: ['synth_lead', 'square', 'epiano'], bell: ['fm_bell', 'vibes'], pad: ['ocarina_pad', 'strings', 'warm_pad'], comp: ['guitar', 'guitar', 'brass', 'epiano'], bass: ['fm_bass', 'pick_bass'] },
    bass: ['0 . . 0 . . 2 . 0 . 2 . 3 . 1 .', '0 - . 0 . 3 . . 0 . . 2 . 3 2 .', "0 . 0' . . 0 . 0' . . 0 . 2 . 3 ."],
    comp: ['. . * . . * . . . . * . . * . .', '* . . * . . * . . * . . * . * .'], strum: ['X . D . X X . D . X D . X . D X', '. . D X . X D . . X D . X . . D'], voicing: 'high',
    drums: ['k . h h s . h k . k h . s . h h', 'k h h k s h h . k h k h s h h h'], soft: ['k . h . . . h . k . h . . . h .'],
    fill: 'k s k s s . s s k s . s s! s! s! s!', sleigh: ['0 . 0 . 0 . 0 . 0 . 0 . 0 . 0 .'],
    cells: [...CELLS_16, 'x - - x - - x - - - x - x - - -'], ends: ENDS_16,
    density: [1, 2, 2], mixes: ['dry', 'room'], forms: ['jam', 'hook', 'pop'], sleighP: 0.4 },
  // one drop: kick and rim together on beat three; a skanking guitar or a bubbling organ on the offbeats; dub echoes
  { id: 'reggae', name: 'Reggae snow', bpb: 4, spb: 4, bpm: [72, 84], scale: 'major', swing: 0.12, kit: 'reggae_kit',
    band: { lead: ['epiano', 'vibes', 'ocarina', 'voice'], bell: ['marimba', 'fm_bell'], pad: ['warm_pad', 'ocarina_pad'], comp: ['guitar', 'organ'], bass: ['sub_bass'] },
    bass: [{ p: '0 - - . . . 2 . 4 - . 4 2 . 0 .', mode: 'scale' }, { p: '0 - . 0 . . 4 - - . 2 . 1 . . .', mode: 'scale' }],
    comp: ['. . * . . . * . . . * . . . * .', '. . * * . . * . . . * * . . * .'], strum: ['. . . . D . . . . . . . D . . .', '. . . . D . . U . . . . D . . .'], voicing: 'high',
    drums: ['h . h . h . h . k+s . h . h . h .', 'h . h h h . h . k+s . h . h . h h'], soft: ['h . h . h . h . h . h . h . h .'],
    fill: 'h . h . h . h . k+s . t . t t s! s!', sleigh: ['. . 0 . . . 0 . . . 0 . . . 0 .'],
    cells: [...CELLS_16, '. . x - x - x - x - - - . . . .', '. . x - - - x - . . x - x - - -'], ends: ENDS_16,
    density: [0, 1, 2], mixes: ['dub'], forms: ['jam', 'hook'], sleighP: 0.3 },
  // four on the floor, open hats on the offbeats, offbeat saw stabs pumping under the kick, a filter build into the chorus
  { id: 'electro', name: 'Electro house', bpb: 4, spb: 4, bpm: [120, 126], scale: 'minor', swing: 0, kit: 'electro_kit', chords: DRIVE,
    band: { lead: ['synth_lead', 'duo', 'epiano'], bell: ['fm_bell', 'marimba'], pad: ['warm_pad', 'strings'], comp: ['saw_stab', 'synth_pluck'], bass: ['sub_bass', 'seqbass'] },
    bass: ['. . 0 . . . 0 . . . 0 . . . 0 .', "0 . 0' . 0 . 0' . 0 . 0' . 0 . 0' ."],
    comp: ['. . * . . . * . . . * . . . * .', '. . * . . * . . . . * . . * . .', '0 . 2 . 3 . 2 . 0 . 2 . 3 . 1 .'],
    drums: ['k . o . k+m . o . k . o . k+m . o .', 'k . o h k+m . o . k . o h k+m h o h'], soft: ['k . . . k . . . k . . . k . . .'],
    fill: 'k . m . k . m . k m k m m! m! m! m!', sleigh: ['0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0', '. . 0 0 . . 0 0 . . 0 0 . . 0 0'], cells: CELLS_16, ends: ENDS_16,
    density: [1, 2, 2], mixes: ['room', 'hall'], forms: ['jam', 'hook'], sleighP: 0.5, pump: true, build: true },
  // four on the floor with busy hats, an octave bass, brass hits and strings
  { id: 'disco', name: 'Disco ball', bpb: 4, spb: 4, bpm: [112, 122], scale: 'major', swing: 0, kit: 'studio_kit', chords: LUSH,
    band: { lead: ['synth_lead', 'duo', 'square', 'epiano'], bell: ['fm_bell', 'vibes'], pad: ['strings', 'warm_pad'], comp: ['brass', 'guitar', 'epiano'], bass: ['pick_bass', 'fm_bass', 'sub_bass'] },
    bass: ["0 . 0' . 0 . 0' . 0 . 0' . 0 . 0' .", "0 . 0' . 0 . 0' . 2 . 2' . 1 . 1' ."],
    comp: ['. . . . * - . . . . . . * - . *', '* . . * . . * . . . * . * . . .'], strum: ['D . U . D . U . D . U . D . U .', '. . U . D . U . . . U . D . U .'], voicing: 'high',
    drums: ['k h h h k+s h o h k h h h k+s h o h', 'k h o h k+s h o h k h o h k+s h h h'], soft: ['k . h . k . h . k . h . k . h .'],
    fill: 'k . s . s . s s k s s s s! s! s! s!', sleigh: ['0 . 0 0 0 . 0 0 0 . 0 0 0 . 0 0'], cells: CELLS_16, ends: ENDS_16,
    density: [1, 2, 2], mixes: ['room', 'hall'], forms: ['pop', 'hook', 'jam'], sleighP: 0.6 },
  // a music box at bedtime: mallets and bells in 3/4, no drums
  { id: 'lullaby', name: 'Music-box lullaby', bpb: 3, spb: 4, bpm: [60, 72], scale: 'major', swing: 0, kit: null,
    band: { lead: ['marimba', 'fm_bell', 'ocarina', 'vibes'], bell: ['fm_bell', 'marimba', 'hollow_bell'], pad: ['soft_pad', 'ocarina_pad'], comp: ['marimba', 'vibes'], bass: ['deep_tri'] },
    bass: ['0 - - - - - - - - - - -', '0 - - - - - - - 2 - - -'],
    comp: ['0 . 1 . 2 . 3 . 2 . 1 .', '0 . 2 . 3 . 2 . 1 . 2 .'],
    drums: [], soft: [], fill: '', sleigh: ['0 . . . . . 0 . . . . .'], cells: CELLS_12, ends: ENDS_12,
    density: [0, 0, 1], mixes: ['hall'], forms: ['ballad', 'pop'], sleighP: 0.1 },
  // a toy soldiers' march: snare rolls, oom-pah bass and brass
  { id: 'march', name: 'Toy march', bpb: 4, spb: 4, bpm: [104, 116], scale: 'major', swing: 0, kit: 'studio_kit',
    band: { lead: ['square', 'pulse', 'ocarina'], bell: ['fm_bell', 'marimba', 'stars'], pad: ['ocarina_pad', 'strings'], comp: ['brass', 'stab', 'pluck'], bass: ['tri', 'pick_bass'] },
    bass: ['0 . . . 2 . . . 0 . . . 2 . . .', { p: '0 . . . 4 . . . 0 . . . 4 . 3 .', mode: 'scale' }],
    comp: ['. . * . . . * . . . * . . . * .', '0 . . . 2 . . . 1 . . . 2 . . .'],
    drums: ['k . s s s . s . k . s . s s s s', 'k . s . s s s . k . s . s . s s'], soft: ['k . . . s . . . k . . . s . . .'],
    fill: 's s s s s s s s s! s s s s! s! s! s!', sleigh: ['0 . 0 . 0 . 0 . 0 . 0 . 0 . 0 .'],
    cells: [...CELLS_16, 'x - x x x - x - x - - - x - - -'], ends: ENDS_16,
    density: [1, 2], mixes: ['room', 'dry'], forms: ['pop', 'hook'], sleighP: 0.7 },
];

// A bar's rhythm cell and the shape of its notes (degrees from its first): the hook a tune is built on, as the
// famous carols are: repeated notes, a falling scale, a leap and back down, a turn, an arch, a four-note loop.
function motif(r, st) {
  const cell = r.pick(st.cells), n = cell.split(' ').filter((c) => c === 'x').length;
  const kind = r.pick(['repeat', 'run', 'leap', 'turn', 'arch', 'ostinato']), up = r.pick([1, -1, 2]), L = r.pick([3, 4, 5]);
  const shape = Array.from({ length: n }, (_, i) => (
    kind === 'repeat' ? (i === n - 1 && n > 2 ? up : 0)
      : kind === 'run' ? -i
        : kind === 'leap' ? (i ? L - (i - 1) : 0)
          : kind === 'turn' ? [0, 1, 0, -1][i % 4]
            : kind === 'arch' ? (i < n / 2 ? i : n - 1 - i)
              : [0, -1, 0, -2][i % 4]));
  return { cell, shape };
}

// a bar of a tune: a gesture (a walk, repeated notes, a scale run, an arch), or a cell repeated as a sequence of the bar
// before; the last bar lands on `end`
function phrase(r, st, clamp, start, end, cells, reach = -1) {
  const notes = [];
  let p = start;
  cells.forEach((cell, b) => {
    const n = cell.split(' ').filter((c) => c === 'x').length;
    let bar;
    if (b > 0 && cell === cells[b - 1] && r.chance(0.6)) bar = notes[b - 1].map((x) => clamp(x + r.pick([1, -1, 2, -2])));
    else {
      const g = r.pick(['walk', 'walk', 'repeat', 'run', 'arch']);
      let x = clamp(p + (b === reach ? 2 : 0)); // (its high point)
      bar = [];
      for (let i = 0; i < n; i++) {
        bar.push(x);
        x = clamp(x + (g === 'walk' ? r.pick([-2, -1, -1, 0, 1, 1, 2]) : g === 'repeat' ? (i === n - 2 ? r.pick([1, -1]) : 0) : g === 'run' ? -1 : i < n / 2 ? 1 : -1));
      }
    }
    if (b === cells.length - 1) { bar[n - 1] = end; if (n > 1) bar[n - 2] = clamp(end + r.pick([1, -1, 2])); }
    notes.push(bar);
    p = bar[n - 1];
  });
  return notes;
}
// A tune of 8 bars in key degrees (0 the tonic): the motif, the motif again a step or two away (or the same), then a
// contrasting bar and a cadence that ends open (`mid`); then the motif once more (often lifted), sequenced, and a
// cadence home to `end`. A tune is { cells, notes }, a bar of each per bar.
function tune(r, st, lo, hi, starts, mid, end, M) {
  const clamp = (x) => Math.max(lo, Math.min(hi, x));
  const fit = (p) => Math.max(lo - Math.min(...M.shape), Math.min(hi - Math.max(...M.shape), p)); // (the whole hook in range)
  const at = (p) => M.shape.map((d) => fit(p) + d);
  const half = (p, seq, to) => {
    const a = at(p), b = at(p + seq), rest = [r.pick(st.cells), r.pick(st.ends)];
    return { cells: [M.cell, M.cell, ...rest], notes: [a, b, ...phrase(r, st, clamp, b.at(-1), to, rest)] };
  };
  const p = r.pick(starts), seq = r.pick([1, -1, 2, -2, 0]);
  const q = half(p, seq, mid), h = half(p + r.pick([0, 0, 1, 2]), r.pick([seq, -seq]), end);
  return { cells: [...q.cells, ...h.cells], notes: [...q.notes, ...h.notes] };
}
// a tune as a pattern, shifted by so many degrees (-2: a third below, for a harmony)
const tuneText = (t, shift = 0) => t.cells.map((cell, b) => { let i = 0; return cell.split(' ').map((c) => (c === 'x' ? String(t.notes[b][i++] + shift) : c)).join(' '); }).join(' | ');
// a countermelody: a long note a bar (now and then two), stepping against the tune: up where it falls, down where it rises
function counter(r, t, steps) {
  const mean = t.notes.map((bar) => bar.reduce((a, b) => a + b, 0) / bar.length);
  let c = r.pick([2, 4]);
  return mean.map((m, b) => {
    const d = b ? m - mean[b - 1] : 0;
    c = Math.max(-1, Math.min(6, c + (d > 0.3 ? -1 : d < -0.3 ? 1 : r.pick([-1, 1]))));
    const half = steps / 2, two = r.chance(0.35) && Number.isInteger(half);
    const next = Math.max(-1, Math.min(6, c + r.pick([-1, 1])));
    const bar = two ? [c, ...Array(half - 1).fill('-'), next, ...Array(half - 1).fill('-')] : [c, ...Array(steps - 1).fill('-')];
    if (two) c = next;
    return bar.join(' ');
  }).join(' | ');
}

// chord bars → progressions (one per run of chords in one scale) and a section's placements of them
function chordPlan(bars, st, progs) {
  const alt = st.scale === 'minor' ? 'harmonicMinor' : 'minor', out = [];
  let at = 0;
  for (const bar of bars.split(/\s+/)) {
    const parts = bar.split('/'), beats = parts.length === 1 ? [st.bpb] : [Math.ceil(st.bpb / 2), Math.floor(st.bpb / 2)];
    parts.forEach((tok, i) => {
      const [, borrowed, num, shape] = tok.match(/^(~?)([ivIV]+)(7|6|sus2|sus4|add9)?$/);
      const scale = borrowed ? alt : st.scale, chord = `${num}${shape ? `(${shape})` : ''}:${beats[i]}`, last = out[out.length - 1];
      if (last && last.scale === scale) last.chords.push(chord);
      else out.push({ at: at + i * 0.5, scale, chords: [chord] }); // shortcut: a borrowed chord in a split bar starts at the bar, fine for these pools
    });
    at++;
  }
  return out.map(({ at, scale, chords }) => {
    const key = `${scale}|${chords.join(' ')}`;
    if (!progs.has(key)) progs.set(key, { id: `p${progs.size}`, chords: chords.join(' '), ...(scale !== st.scale && { scale }) });
    return { at: Math.floor(at), prog: progs.get(key).id };
  });
}

// titles: an adjective and a noun, put together as a Christmas song's title might be; none of a real song's
const ADJ = ['Silver', 'Golden', 'Frosty', 'Starlit', 'Little', 'Merry', 'Winter', 'Snowy', 'Candlelit', 'Midnight', 'Jolly', 'Shining', 'Gentle', 'Holly', 'Velvet', 'Crystal', 'Cozy', 'Glowing', 'Peppermint', 'Sleepy'];
const NOUN = ['Bells', 'Lanterns', 'Snowflakes', 'Stars', 'Sleigh', 'Candles', 'Stockings', 'Pines', 'Mittens', 'Reindeer', 'Carolers', 'Fireside', 'Snowfall', 'Ribbons', 'Cocoa', 'Lights', 'Morning', 'Wreath', 'Rabbits', 'Cookies'];
const UNDER = ['the Mistletoe', 'the Old Pine', 'the Northern Lights', 'a Winter Moon', 'the Falling Snow', 'the Rooftops', 'the Stars'];
const PLACE = ['the Snow', 'the Hills', 'the Village', 'the Window', 'the Frozen Lake', 'Town', 'the Old Tree', 'the North Wind', 'the Forest'];
const TAKEN = ['Silver Bells', 'Merry Christmas', 'Frosty Morning', 'Silent Night', 'Jolly Christmas']; // real songs' names
function title(r) {
  for (;;) {
    const a = r.pick(ADJ), n = r.pick(NOUN), p = r.pick(PLACE);
    const t = r.pick([`${a} ${n}`, `${n} in ${p}`, `${a} ${n} in ${p}`, `The ${a} ${n}`, `${n} on Christmas Eve`, `A ${a} Christmas`, `Under ${r.pick(UNDER)}`, `${n} for Two`, `Home for the ${n}`]);
    if (!TAKEN.some((x) => t.includes(x)) && a.slice(0, 4) !== n.slice(0, 4)) return t; // (no Candlelit Candles, no Snowy Snowfall)
  }
}

// for the radio: a seed's style without making its song (the first pick makeSong makes)
export const styleOf = (seed) => STYLES[Math.floor(rng(seed).next() * STYLES.length)].name;
// the same, as the style's id (carol, reggae, electro …), for the scene
export const styleIdOf = (seed) => STYLES[Math.floor(rng(seed).next() * STYLES.length)].id;

// a station ident between songs: four seconds of bells and sleigh bells over two chords, in a key of its own
export function makeIdent(seed) {
  const r = rng(seed * 31 + 7), bell = r.pick(['sparkle', 'stars', 'hollow_bell']);
  return { format: 2, name: 'Christmas Radio', bpm: 120, key: r.pick(['C', 'D', 'F', 'G', 'Bb']), scale: 'major', humanize: 0.05, leadIn: 0,
    fx: { echo: { beats: 0.75, feedback: 0.35, damp: 0.5, level: 0.25 }, reverb: { size: 0.8, damp: 0.5, level: 0.35 } },
    instruments: { [bell]: PRESET[bell].sound, choir: PRESET.choir.sound, sleigh: SLEIGH },
    tracks: [
      { id: 'bell', instrument: bell, ...PRESET[bell].track, volume: PRESET[bell].track.volume * 1.6, clips: ['jingle'] },
      { id: 'choir', instrument: 'choir', ...PRESET.choir.track, clips: ['hold'] },
      { id: 'sleigh', instrument: 'sleigh', octave: 7, volume: 0.1, pan: 0.35, reverb: 0.3, clips: ['shake'] },
    ],
    blocks: [
      { id: 'jingle', beats: 8, mode: 'key', mutate: 0, pattern: r.pick(['0 . 2 . 4 . 7 - - - 4 . 7 - - - | 4 . 5 . 6 . 7 -*9', '7 . 4 . 7 . 9 - - - 7 . 4 - - - | 2 . 4 . 6 . 7 -*9', '4 . 4 . 4 - - - 2 . 4 . 7 - - - | 6 . 5 . 4 . 7 -*9']) },
      { id: 'hold', beats: 8, pattern: '* -*31' },
      { id: 'shake', beats: 8, pattern: '0 . 0 0 0 . 0 0 0 . 0 0 0 . 0 0 | 0 . 0 0 0 . 0 0 0! . . . . . . .' },
    ],
    sections: [{ id: 'ident', bars: 2, chords: [{ at: 0, prog: 'p' }], blocks: { bell: [{ at: 0, block: 'jingle' }], choir: [{ at: 0, block: 'hold' }], sleigh: [{ at: 0, block: 'shake' }] } }],
    progressions: [{ id: 'p', chords: 'IV:4 I:4' }],
    moods: { relaxed: { flow: [['ident', 1]], then: 'stop' } }, startMood: 'relaxed' };
}

// the forms: the sections every song of the form plays, then those it adds while there is time (before its last
// choruses and the outro)
const FORMS = {
  pop: [['intro', 'verse', 'chorus', 'verse2', 'chorus'], ['bridge']],
  ballad: [['intro', 'verse', 'verse2', 'chorus', 'verse2'], ['solo']],
  hook: [['intro', 'chorus', 'verse', 'chorus', 'verse2'], ['breakdown']],
  jam: [['intro', 'verse', 'chorus', 'solo'], ['breakdown', 'verse2']],
};

export function makeSong(seed) {
  const r = rng(seed), st = r.pick(STYLES), C = st.chords || (st.scale === 'minor' ? MINOR : MAJOR), S = st.bpb * st.spb;
  const name = title(r), bpm = r.int(...st.bpm);
  const rest = (bars) => Array(bars * S).fill('.').join(' '), hold = (bars) => ['0', ...Array(bars * S - 1).fill('-')].join(' ');
  const pat = (x) => (typeof x === 'string' ? { pattern: x } : { pattern: x.p, mode: x.mode });

  // the band's size: a sparse song is a tune, bells, bass and chords; the parts on top come with a medium or full one
  const dense = r.pick(st.density), mix = MIXES[r.pick(st.mixes)];
  const has = {
    harmony: dense > 0 && r.chance(0.7), counter: dense === 2 || (dense === 1 && r.chance(0.4)), shimmer: dense > 0 && r.chance(0.6),
    choir: dense === 2 && r.chance(0.7), pad: dense > 0 || r.chance(0.5), sleigh: r.chance(st.sleighP), drums: !!st.kit,
  };

  // the band: a preset per part, its sound (this song's take on it) copied into the song, its track settings
  const instruments = {}, tracks = [], blocks = [];
  const part = (id, presetId, clips, over = {}) => {
    const ids = clips.map((b) => b.id);
    if (has[id] === false) return ids;
    const pr = PRESET[presetId];
    instruments[presetId] ??= vary(pr.sound, r);
    tracks.push({ id, instrument: presetId, ...pr.track, clips: ids, ...over });
    blocks.push(...clips);
    return ids;
  };
  const lead = r.pick(st.band.lead), bell = r.pick(st.band.bell.filter((b) => b !== lead)) || 'fm_bell', comp = r.pick(st.band.comp);
  const counterInst = r.pick(COUNTER.filter((c) => c !== lead)), padInst = r.pick(st.band.pad);
  const beats = st.bpb * 8, run = Math.floor(S / 2); // (a tune: 8 bars; a bell's run up into the next section: half a bar)
  const pump = st.pump ? { pump: 0.5 } : {};

  // the tunes: each on a hook of its own
  // the key, and the lead's octave: an octave down sometimes, and always in the high keys (G and up), so no tune squeaks
  const keys = st.scale === 'minor' ? ['A', 'D', 'E', 'G', 'C', 'B', 'F#'] : ['C', 'D', 'Eb', 'F', 'G', 'A', 'Bb'], key = r.pick(keys);
  const high = ['G', 'A', 'Bb', 'B', 'F#'].includes(key), top = PRESET[lead].track.octave;
  const leadOct = top - (top >= 5 && (high || r.chance(0.35)) ? 1 : 0);
  const verse = tune(r, st, -2, 6, [0, 2, 4], r.pick([4, 1]), r.pick([2, 0, 4]), motif(r, st));
  const chorus = tune(r, st, 0, 9, [4, 5, 7], r.pick([4, 1]), 0, motif(r, st));
  const leadVol = PRESET[lead].track.volume * 1.15;
  part('lead', lead, [
    { id: 'verse_tune', beats, mode: 'key', fit: true, mutate: 0.15, pattern: tuneText(verse) },
    { id: 'chorus_tune', beats, mode: 'key', fit: true, mutate: 0.15, pattern: tuneText(chorus) },
    { id: 'verse_var', beats, from: 'verse_tune', forms: ['sequence', 'shift', 'slow'] },
    { id: 'last_note', beats: st.bpb * 4, mode: 'key', fit: true, mutate: 0, pattern: `${rest(2)} ${hold(2)}` },
  ], { follow: false, octave: leadOct, volume: Math.min(1, leadVol) });
  // a second voice a third below the chorus tune, on the same instrument and octave, the other side
  part('harmony', lead, [{ id: 'chorus_harmony', beats, mode: 'key', fit: true, mutate: 0, pattern: tuneText(chorus, -2) }],
    { follow: false, octave: leadOct, volume: leadVol * 0.6, pan: -(PRESET[lead].track.pan || 0) - 0.25, reverb: 0.45 });
  part('counter', counterInst, [
    { id: 'verse_counter', beats, mode: 'key', fit: true, mutate: 0, pattern: counter(r, verse, S) },
    { id: 'chorus_counter', beats, mode: 'key', fit: true, mutate: 0, pattern: counter(r, chorus, S) },
  ], { octave: Math.max(3, Math.min(4, PRESET[counterInst].track.octave)), follow: false, volume: PRESET[counterInst].track.volume * 0.8, pan: 0.3, reverb: 0.5 });
  const bellVol = PRESET[bell].bell ? { volume: PRESET[bell].bell } : {};
  part('bell', bell, [
    { id: 'bell_answer', beats, from: 'chorus_tune', forms: ['answer', 'head'] },
    { id: 'bell_solo', beats, from: 'verse_tune', forms: ['whole', 'shift'] },
    { id: 'bell_double', beats, from: 'chorus_tune', forms: ['whole'] },
    { id: 'bell_run', beats: st.bpb, mode: 'key', mutate: 0, pattern: `${Array(S - run).fill('.').join(' ')} ${Array.from({ length: run }, (_, i) => 8 - run + i).join(' ')}` },
  ], bellVol);
  // a shimmer over the choruses: the arp of the held chord, or plucked octaves when the comp is the arp already
  const shim = comp === 'arp' ? 'pluck' : 'arp';
  part('shimmer', shim, [{ id: 'shimmer', beats: st.bpb, mutate: 0.3, pattern: shim === 'arp' ? ['*', ...Array(S - 1).fill('-')].join(' ') : Array.from({ length: S }, (_, i) => (i % 2 ? '.' : (i / 2) % 2 ? "0'" : '0')).join(' ') }],
    { volume: PRESET[shim].track.volume * 0.7, pan: 0.35 });
  // pads hold through four bars, their notes moving to the next chord as it comes (follow), not struck again each bar
  const padHold = { id: 'pad_hold', beats: st.bpb * 4, pattern: ['*', ...Array(4 * S - 1).fill('-')].join(' ') };
  part('pad', padInst, [padHold], { follow: true, ...pump });
  if (has.choir) { // (on the pad's hold)
    const ch = padInst === 'choir' ? 'strings' : 'choir';
    instruments[ch] ??= vary(PRESET[ch].sound, r);
    tracks.push({ id: 'choir', instrument: ch, ...PRESET[ch].track, follow: true, clips: ['pad_hold'], volume: 0.1 });
    if (!has.pad) blocks.push(padHold);
  }
  // the comp's patterns as its instrument plays chords: struck chords, a held chord it arpeggiates, single notes, strokes
  const text = (x) => (typeof x === 'string' ? x : x.p), how = CHORDS[comp];
  const fit = how === 'arp' ? [['*', ...Array(S - 1).fill('-')].join(' '), ['*', ...Array(S / 2 - 1).fill('-'), '*', ...Array(S / 2 - 1).fill('-')].join(' ')]
    : how === 'guitar' ? st.strum : st.comp.filter((x) => text(x).includes('*') === (how === 'struck'));
  const fallback = how === 'struck' ? Array(st.bpb).fill(['*', ...Array(st.spb - 1).fill('.')].join(' ')).join(' ') : Array.from({ length: S }, (_, i) => (i % 2 ? '.' : String([0, 1, 2, 3, 2, 1][(i / 2) % 6]))).join(' ');
  const K = part('comp', comp, (fit.length ? fit : [fallback]).map((x, i) => ({ id: `comp${i}`, beats: st.bpb, ...pat(x), ...(how === 'guitar' && st.voicing && { voicing: st.voicing }) })), { ...pump, ...(PRESET[comp].comp && { volume: PRESET[comp].comp }) });
  const Bs = part('bass', r.pick(st.band.bass), [...st.bass.map((x, i) => ({ id: `bass${i}`, beats: st.bpb, ...pat(x) })), { id: 'bass_hold', beats: st.bpb, pattern: hold(1) }], pump);
  if (has.drums) part('drums', st.kit, [
    ...st.drums.map((p, i) => ({ id: `beat${i}`, beats: st.bpb, pattern: p })),
    { id: 'beat_soft', beats: st.bpb, pattern: r.pick(st.soft) },
    { id: 'fill', beats: st.bpb, fill: true, pattern: st.fill },
    { id: 'crash', beats: st.bpb, mutate: 0, pattern: ['c!', ...Array(S - 1).fill('.')].join(' ') },
  ]);
  if (has.sleigh) {
    instruments.sleigh = SLEIGH;
    tracks.push({ id: 'sleigh', instrument: 'sleigh', octave: 7, volume: 0.1, pan: 0.35, reverb: 0.3, clips: st.sleigh.map((_, i) => `sleigh${i}`) });
    blocks.push(...st.sleigh.map((p, i) => ({ id: `sleigh${i}`, beats: st.bpb, pattern: p })));
  }
  const Sl = st.sleigh.map((_, i) => `sleigh${i}`);
  // a filter opening over the last four bars of a verse, into the chorus
  const effectTracks = st.build ? [{ id: 'sweeps', target: '*', except: ['drums'], clips: ['build'] }] : [];
  if (st.build) blocks.push({ id: 'build', fx: { kind: 'filter', from: 600, to: 16000 } });
  const sweep = st.build ? { sweeps: [{ at: 4, block: 'build' }] } : {};

  // the mix: the shared echo and reverb, every track's sends, and its level a little up or down
  for (const t of tracks) {
    t.echo = Math.min(1, +((t.echo || 0) * mix.echoSend).toFixed(2));
    t.reverb = Math.min(1, +((t.reverb || 0) * mix.send).toFixed(2));
    if (t.id !== 'drums') t.volume = +(t.volume * (0.85 + 0.3 * r.next())).toFixed(3);
  }

  // the form: chords and who plays what, section by section
  const progs = new Map();
  const vChords = `${r.pick(C.line)} ${r.pick(C.cad)}`, hook = r.pick(C.hook), cChords = `${hook} ${r.pick(C.cad)}`;
  const comps = K, basses = Bs.slice(0, -1), beatsFull = st.drums.map((_, i) => `beat${i}`);
  const at0 = (block) => [{ at: 0, block }];
  const lift = r.chance(0.4) ? r.pick([1, 2]) : 0; // a key change for the last choruses
  const sec = (id, bars, chords, blocksOf, more = {}) => ({ id, bars, chords: chordPlan(chords, st, progs), blocks: blocksOf, ...more });
  // the arc: a thin first verse, the harmony in the choruses, the countermelody in the second verse, the bells
  // doubling the tune and a choir in the last chorus; a bell's run up into each new section
  const groove = (soft) => [{ at: 0, block: soft ? 'beat_soft' : beatsFull }, { at: 7, block: 'fill' }];
  const sections = [
    sec('intro', 4, hook, { pad: at0('pad_hold'), bell: [{ at: 0, block: 'bell_answer' }, { at: 3, block: 'bell_run' }], comp: [{ at: 2, block: comps }], drums: [{ at: 3, block: 'fill' }] }),
    sec('verse', 8, vChords, { lead: at0('verse_tune'), comp: [{ at: 4, block: comps }], bass: at0(basses), pad: at0('pad_hold'), bell: [{ at: 7, block: 'bell_run' }], drums: groove(true), ...sweep }),
    sec('chorus', 8, cChords, { lead: at0('chorus_tune'), harmony: at0('chorus_harmony'), comp: at0(comps), bass: at0(basses), pad: at0('pad_hold'), bell: [{ at: 7, block: 'bell_run' }], sleigh: at0(Sl), shimmer: at0('shimmer'), drums: groove() }),
    sec('verse2', 8, vChords, { lead: at0('verse_tune'), counter: at0('verse_counter'), comp: at0(comps), bass: at0(basses), pad: at0('pad_hold'), bell: [{ at: 7, block: 'bell_run' }], sleigh: at0(Sl), drums: groove(), ...sweep }),
    sec('bridge', 8, `${r.pick(C.hook)} ${r.pick(C.turn)}`, { bell: at0('bell_solo'), counter: at0('chorus_counter'), shimmer: at0('shimmer'), comp: at0(comps), bass: at0(basses), pad: at0('pad_hold'), drums: groove(true) }),
    // an instrumental verse: the tune played otherwise, the bells answering
    sec('solo', 8, vChords, { lead: at0('verse_var'), bell: at0('bell_answer'), counter: at0('chorus_counter'), comp: at0(comps), bass: at0(basses), pad: at0('pad_hold'), shimmer: at0('shimmer'), drums: groove() }),
    // the band drops out but for bells, bass and pad; the drums come back with a fill
    sec('breakdown', 4, hook, { bell: at0('bell_answer'), bass: at0('bass_hold'), pad: at0('pad_hold'), drums: [{ at: 3, block: 'fill' }] }),
    sec('chorus2', 8, cChords, { lead: at0('chorus_tune'), harmony: at0('chorus_harmony'), bell: at0('bell_double'), choir: at0('pad_hold'), comp: at0(comps), bass: at0(basses), pad: at0('pad_hold'), sleigh: at0(Sl), shimmer: at0('shimmer'), drums: groove() }, lift ? { key: lift } : {}),
    sec('outro', 4, C.end, { lead: at0('last_note'), bell: at0('bell_answer'), choir: at0('pad_hold'), comp: [{ at: 0, block: comps }, { at: 2, block: 'comp0' }], bass: [{ at: 0, block: basses }, { at: 2, block: 'bass_hold' }], pad: at0('pad_hold'), drums: [{ at: 0, block: 'beat_soft' }, { at: 2, block: 'crash' }] }, lift ? { key: lift } : {}),
  ];
  // only the parts this song has
  const playing = new Set([...tracks.map((t) => t.id), ...effectTracks.map((t) => t.id)]);
  for (const s of sections) for (const id of Object.keys(s.blocks)) if (!playing.has(id)) delete s.blocks[id];

  // about two minutes: the form's sections, those it adds while there is time, the last chorus once or more, the outro
  const barsOf = Object.fromEntries(sections.map((s) => [s.id, s.bars]));
  const target = Math.round(120 / ((st.bpb * 60) / bpm));
  const [base, extra] = FORMS[r.pick(st.forms)];
  const flow = base.map((id) => [id, 1]);
  let bars = base.reduce((n, id) => n + barsOf[id], 0) + 12; // (one last chorus and the outro)
  while (bars > target + 8 && flow.length > 3) bars -= barsOf[flow.pop()[0]]; // (a slow song: a shorter form)
  for (const id of extra) if (target >= bars + barsOf[id] + 4) { flow.push([id, 1]); bars += barsOf[id]; }
  let last = 1;
  while (last < 4 && target >= bars + 8) { last++; bars += 8; }
  flow.push(['chorus2', last], ['outro', 1]);

  const song = {
    format: 2, name, bpm, key, scale: st.scale, stepsPerBeat: st.spb, beatsPerBar: st.bpb,
    swing: st.swing, humanize: 0.08, variation: 0.2, blockChange: 0.1, fillChance: 0, layerChurn: 0, leadIn: 0,
    master: { gain: 0.85, glue: 0.5 },
    fx: { echo: { beats: st.bpb === 3 ? 1.5 : 0.75, ...mix.echo }, reverb: mix.reverb, echoToReverb: 0.25 },
    instruments, tracks, ...(effectTracks.length && { effectTracks }), blocks, sections, progressions: [...progs.values()],
    moods: { relaxed: { flow, then: 'stop' } }, startMood: 'relaxed',
  };
  return { song, title: name, style: st.name, styleId: st.id, seconds: Math.round(bars * (st.bpb * 60) / bpm) };
}

// a song made lighter for a slow device: one voice per note (no unison), no chorus, phaser or rotating speaker, at
// most four notes at once per instrument. It sounds a little plainer but keeps up.
export function lighten(song) {
  for (const s of Object.values(song.instruments)) {
    if (s.type === 'drums') continue;
    delete s.unison; delete s.detune; delete s.ensemble;
    if (s.fx) s.fx = s.fx.filter((f) => !['chorus', 'phaser', 'leslie'].includes(f.kind));
    if (s.poly > 4) s.poly = 4;
  }
  return song;
}
