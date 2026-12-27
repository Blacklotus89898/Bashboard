// web/game.js: Backbeat messages turned into a live track (ADR 0003). No browser needed.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import vm from 'node:vm';

const any = new Proxy(function () {}, {get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : any), apply: () => any, set: () => true});
const read = f => readFileSync(new URL('../web/' + f, import.meta.url), 'utf8');
const src = read('audio.js').replace(/^let scenes=.*$/m, 'let scenes=[];') + ';' + read('game.js');
const G = vm.runInNewContext(src + ';({readGame,gameTrack,gameFrame,FPS,BINS})', {document: {createElement: () => any}, performance, setTimeout, console});
const msg = (o = {}) => ({type: 'backbeat', v: 1, playing: true, bpm: 100, beat: 0, at: 0, level: {beats: 0, bass: 0, chords: 0, voices: 0}, ...o});

test('readGame refuses anything that is not a good version 1 message', () => {
  for (const bad of [null, 5, 'x', msg({type: 'other'}), msg({v: 2}), msg({bpm: NaN}), msg({bpm: 1000}), msg({beat: 1.5}), msg({beat: 1e9}),
    msg({at: 2}), msg({at: -0.1}), msg({level: 'loud'}), msg({playing: 'yes'})])
    assert.equal(G.readGame(bad), null, JSON.stringify(bad));
  const m = G.readGame(msg({level: {beats: 0.5, bass: 5, chords: NaN, voices: -1}, beat: 7, at: 0.25}));
  assert.deepEqual({...m, level: {...m.level}}, {playing: true, bpm: 100, beat: 7, at: 0.25, level: {beats: 0.5, bass: 1, chords: 0, voices: 0}});
});

test('a track with the live shape, named Backbeat', () => {
  const T = G.gameTrack();
  assert.equal(T.name, 'Backbeat');
  assert.ok(T.game && T.live);
  assert.equal(T.exact, false);
  assert.equal(T.rms.length, G.FPS * 600);
});

test('beats and bars come from the messages: 9 beats at 100 bpm give 3 bars', () => {
  const T = G.gameTrack(), per = 60 / 100 * G.FPS;
  let prev = null;
  for (let b = 0; b <= 8; b++) {const m = G.readGame(msg({beat: b})); G.gameFrame(T, Math.round(b * per), m, prev); prev = m}
  const real = T.beats.filter(f => f <= Math.round(8 * per));
  assert.equal(real.length, 9);
  assert.deepEqual([...T.bars].filter(f => f <= Math.round(8 * per)), [0, Math.round(4 * per), Math.round(8 * per)]);
  assert.equal(T.bpm, 100);
  assert.ok(T.beats[T.beats.length - 1] >= Math.round(8 * per) + G.FPS * 2, 'beats are placed ahead');
});

test('each role lights its own part of the spectrum', () => {
  const T = G.gameTrack(), m = G.readGame(msg({level: {beats: 0, bass: 0, chords: 1, voices: 0}}));
  G.gameFrame(T, 0, m, null);
  const band = (a, b) => Math.max(...T.spec.subarray(a, b + 1));
  assert.ok(band(25, 44) > 0.5);
  assert.equal(band(0, 24), 0);
  assert.equal(band(45, 69), 0);
  assert.ok(T.rms[0] > 0);
});

test('stopped means silent, and a loud beat on a new beat is a kick', () => {
  const T = G.gameTrack();
  G.gameFrame(T, 0, G.readGame(msg({playing: false, level: {beats: 1, bass: 1, chords: 1, voices: 1}})), null);
  assert.equal(T.rms[0], 0);
  const a = G.readGame(msg({beat: 4, level: {beats: 0.8, bass: 0, chords: 0, voices: 0}}));
  G.gameFrame(T, 10, a, G.readGame(msg({beat: 3})));
  assert.deepEqual([...T.hits.kick], [10]);
});

test('a stop takes away the beats guessed ahead, so the lights stop with the music', () => {
  const T = G.gameTrack();
  G.gameFrame(T, 0, G.readGame(msg({beat: 0})), null);
  assert.ok(T.beats.some(f => f > 30));
  G.gameFrame(T, 30, G.readGame(msg({beat: 1, playing: false})), G.readGame(msg({beat: 0})));
  assert.deepEqual([...T.beats].filter(f => f > 30), []);
  assert.deepEqual([...T.bars].filter(f => f > 30), []);
});
