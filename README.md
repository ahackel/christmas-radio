# Christmas Radio

A radio of procedurally generated Christmas songs: one after another, each new, played live by the
[Stardrift engine](https://github.com/ahackel/stardrift-engine), copied into `engine/` (see `engine/VERSION`), in front of Lop Hop's rabbits playing in the snow.

```bash
npm run dev     # http://localhost:8323 (the audio worklet needs http://)
npm test        # 30 seeds: valid, about two minutes, ending, not clipping, all different
node test.mjs --wav 42   # song 42 as song-42.wav
node engine/tools/build.mjs   # after changing engine/src: rebuilds engine/dist/worklet.js, which the browser loads
```

`?seed=42` plays song 42 first; the page keeps the playing song's seed in the address, so the link is the song.

- `gen.js`: seed → song. One of fifteen styles (carol waltz, minor bells, sleigh-ride swing, rock 'n' roll, doo-wop,
  pop, lo-fi, synthwave, aurora, elf funk, reggae, electro house, disco, music-box lullaby, toy march), a key and chords
  from Christmas idioms (I–vi–ii–V, IV → minor iv, harmonic minor cadences, sevenths for the jazzier styles). Each
  song's verse and chorus tunes are built on a hook of their own (repeated notes, a falling scale, a leap, a turn, a
  four-note loop) that comes back sequenced and answered. Every song also picks:
  - a band of its own size (sparse, medium or full: harmony, countermelody, shimmer, choir, pad and sleigh bells come and go),
  - sounds from chip pulses and triangles to FM e-piano and bells, organ, mallets, brass, guitars and saw synths, each a
    little different per song,
  - a mix (dry, room, hall or dub echoes),
  - a form (pop, ballad, hook-first or jam, with bridges, solos and breakdowns), sometimes with a key change into the last choruses,
  - for synthwave and electro, a filter build into the chorus and pads pumping under the kick.
  It plays about two minutes and stops at its end (`then: "stop"`).
- `radio.js`: the player; a song's flow ends in the engine's `end` section, then the next seed plays.
- `scene.js`: the winter scene, its own per song: a painted banded sky (northern lights, a moon, stars and shooting
  stars), silhouette pines, a banded snowfield; a small cast of Lop Hop's animals (rabbits with their burrow, foxes,
  squirrels, a hedgehog) that hop, dig, nap, chase and flee, and react to the music. Animals, trees, food and the moon
  can be picked up and dropped. `lophop/` is Lop Hop's art (`art.js`, `asset.js`, `assets/`), copied from the game.
- Keys: space plays and pauses, N or → the next song, F a favourite. The player box can be dragged anywhere.
- Slow devices (two cores, or Safari before 16.4, as on old iPads; `?lite` to try it) get the music at 22 kHz and lighter
  (`lighten` in `gen.js`: no stacked voices, chorus or rotating speaker), so it keeps up instead of crackling.
