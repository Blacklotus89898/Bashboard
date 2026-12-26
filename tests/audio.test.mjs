// The parts of web/audio.js that need no browser: MIDI reading, the FFT and note finding.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import vm from 'node:vm';

const any = new Proxy(function () {}, {get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : any), apply: () => any, set: () => true});
const src = readFileSync(new URL('../web/audio.js', import.meta.url), 'utf8').replace(/^let scenes=.*$/m, 'let scenes=[];');
const A = vm.runInNewContext(src + ';({parseMidi,fft,detect,demoNotes,rhythm,frames,frameAt,N,FPS,LO,HI,BINS,SR,WIN})', {document: {createElement: () => any}, performance, setTimeout, console});
const bytes = (...a) => new Uint8Array(a.flat()).buffer;
const head = (tracks, div) => [77, 84, 104, 100, 0, 0, 0, 6, 0, 1, 0, tracks, div >> 8, div & 255];
const track = d => [77, 84, 114, 107, 0, 0, d.length >> 8, d.length & 255, ...d];

test('reads notes, running status and tempo changes', () => {
  const notes = A.parseMidi(bytes(head(2, 96),
    track([0, 255, 81, 3, 7, 161, 32, 96, 255, 81, 3, 15, 66, 64, 0, 255, 47, 0]), // 120 bpm, then 60
    track([0, 144, 60, 100, 96, 60, 0, 0, 64, 100, 96, 64, 0, 0, 255, 47, 0])));
  assert.deepEqual(Array.from(notes, n => [n.m, n.s, n.e]), [[60, 0, .5], [64, .5, 1.5]]);
});

test('leaves out drums, and refuses other files', () => {
  assert.throws(() => A.parseMidi(bytes(head(1, 96), track([0, 153, 36, 100, 96, 137, 36, 0, 0, 255, 47, 0]))), /no notes/);
  assert.throws(() => A.parseMidi(bytes(Array(40).fill(1))), /not a MIDI file/);
});

test('the FFT finds a tone', () => {
  const re = Float32Array.from({length: A.N}, (_, i) => Math.cos(2 * Math.PI * 100 * i / A.N)), im = new Float32Array(A.N);
  A.fft(re, im);
  const mag = Array.from(re, (v, i) => Math.hypot(v, im[i])).slice(0, A.N / 2);
  assert.equal(mag.indexOf(Math.max(...mag)), 100);
});

test('turns held pitches into notes, without their overtones', () => {
  const P = A.HI - A.LO + 1, F = 60, p = new Float32Array(F * P);
  for (let f = 10; f < 40; f++) { p[f * P + 24] = 1; p[f * P + 36] = .5; }
  const n = A.detect(p, F, P);
  assert.equal(n.length, 1);
  assert.equal(n[0].m, A.LO + 24);
  assert.ok(Math.abs(n[0].s - 10 / A.FPS) < .05 && Math.abs(n[0].e - 40 / A.FPS) < .05);
});

test('the demo piece is in order and in range', () => {
  const n = A.demoNotes();
  assert.ok(n.length > 100 && n.every((q, i) => q.e > q.s && q.m >= A.LO && q.m <= A.HI && (!i || q.s >= n[i - 1].s)));
});

test('finds the tempo, the beats and the bars of a steady pulse', () => {
  const F = A.FPS * 40, flux = new Float32Array(F), rms = new Float32Array(F).fill(.5), spec = new Float32Array(F * A.BINS);
  const per = A.FPS * 60 / 120; // 120 bpm, a louder hit on every fourth beat
  for (let k = 0; k * per < F; k++) flux[Math.round(3 + k * per)] = k % 4 ? .6 : 1;
  const r = A.rhythm(flux, rms, spec, F);
  assert.ok(Math.abs(r.bpm - 120) <= 2, `bpm ${r.bpm}`);
  assert.ok(r.beats.slice(0, 8).every((b, k) => Math.abs(b - (3 + k * per)) <= 1));
  assert.ok(r.bars.includes(3) && r.bars.includes(3 + 4 * per));
});

test('marks a section where the sound changes', () => {
  const F = A.FPS * 64, flux = new Float32Array(F), rms = new Float32Array(F), spec = new Float32Array(F * A.BINS), per = A.FPS / 2;
  for (let k = 0; k * per < F; k++) flux[Math.round(k * per)] = 1;
  for (let f = 0; f < F; f++) { const loud = f >= F / 2; rms[f] = loud ? .9 : .2; for (let b = 0; b < A.BINS; b++) spec[f * A.BINS + b] = loud ? (b > 40 ? .8 : .3) : (b < 20 ? .6 : .05) }
  const r = A.rhythm(flux, rms, spec, F);
  assert.ok(r.sections.length >= 2);
  assert.ok(r.sections.some(s => Math.abs(s.s - F / 2) <= per * 4), JSON.stringify(r.sections.map(s => s.s)));
  assert.ok(r.sections.at(-1).energy > r.sections[0].energy);
});

test('one frame of analysis puts a tone on its pitch row', () => {
  const R = A.frames(1), x = Float32Array.from({length: A.WIN}, (_, i) => Math.sin(2 * Math.PI * 440 * i / A.SR) * .5), P = A.HI - A.LO + 1;
  A.frameAt(R, 0, x, 0);
  const row = Array.from(R.pitch.slice(0, P));
  assert.equal(row.indexOf(Math.max(...row)) + A.LO, 69); // A4
  assert.ok(Math.abs(R.rms[0] - .5 / Math.sqrt(2)) < .02);
});
