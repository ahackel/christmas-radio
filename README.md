# Christmas Radio

A radio of procedurally generated Christmas songs: one after another, each new, played live by the
[Stardrift engine](https://github.com/ahackel/stardrift-engine), copied into `engine/` (see `engine/VERSION`), in front of Lop Hop's rabbits playing in the snow.

```bash
npm run dev     # http://localhost:8323 (the audio worklet needs http://)
npm test        # 30 seeds: valid, about two minutes, ending, not clipping, all different
node test.mjs --wav 42   # song 42 as song-42.wav
```

`?seed=42` plays song 42 first; the page keeps the playing song's seed in the address, so the link is the song.

- `gen.js`: seed → song. One of six styles (carol waltz, minor bells ostinato, sleigh-ride swing, rock 'n' roll,
  doo-wop ballad in 12/8, pop), a key, chords from Christmas idioms (I–vi–ii–V, IV → minor iv, I–I7–IV–iv, harmonic
  minor cadences), a verse and a chorus tune built from rhythm cells and gestures, a chip band picked per part (the sounds of the best
  Stardrift songs: pulse and triangle leads, soft wave pads, chip arpeggios, chip and clean kits), sleigh bells,
  and a form of about two minutes that stops at its end (`then: "stop"`).
- `radio.js`: the player; a song's flow ends in the engine's `end` section, then the next seed plays.
- `scene.js`: the winter scene, its own per song: a painted banded sky (northern lights, a moon, stars and shooting
  stars), silhouette pines, a banded snowfield; a small cast of Lop Hop's animals (rabbits with their burrow, foxes,
  squirrels, a hedgehog) that hop, dig, nap, chase and flee, and react to the music. Animals, trees, food and the moon
  can be picked up and dropped. `lophop/` is Lop Hop's art (`art.js`, `asset.js`, `assets/`), copied from the game.
- Keys: space plays and pauses, N or → the next song, F a favourite. The player box can be dragged anywhere.
