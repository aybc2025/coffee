// Every sound in the game. The pour starts with a recording of a real espresso machine
// (see recordings/SOURCE.md); the rest is made here. Times are in seconds.
import { renderMusic } from './music.js';
import startUrl from './recordings/start.mp3?url';

const MUSIC_LEVEL = 0.3;

function tone(audio, out, frequency, { at = 0, length, peak, type = 'sine', hold = 0 }) {
  const from = audio.currentTime + at;
  const source = audio.createOscillator();
  const volume = audio.createGain();
  source.type = type;
  source.frequency.value = frequency;
  volume.gain.setValueAtTime(0.0001, from);
  volume.gain.linearRampToValueAtTime(peak, from + 0.004);
  volume.gain.setValueAtTime(peak, from + 0.004 + hold);
  volume.gain.exponentialRampToValueAtTime(0.0001, from + length);
  source.connect(volume).connect(out);
  source.start(from);
  source.stop(from + length);
}

const notes = (list, every, options) => (audio, out) => {
  list.forEach((frequency, i) => tone(audio, out, frequency, { ...options, at: (options.at ?? 0) + i * every }));
};
// A button with a hard, slightly metallic snap.
const click = (audio, out) => {
  [1100, 1510, 1980, 2870].forEach((f, i) => tone(audio, out, f, { length: 0.05 - i * 0.006, peak: 0.16, type: 'square' }));
};
const chime = notes([392, 493.88, 587.33, 783.99], 0.055, { at: 0.05, length: 0.34, peak: 0.2, type: 'triangle' });
const buzz = notes([311], 0, { length: 0.16, hold: 0.1, peak: 0.13, type: 'square' });
const chirp = notes([850, 1000], 0.06, { length: 0.07, peak: 0.12 });

// Named after game events.
const SOUNDS = {
  count: [notes([3200], 0, { length: 0.3, hold: 0.06, peak: 0.12 })],
  go: [chime],
  walk: [click],
  selected: [chirp],
  added: [chirp],
  pour: [click],
  served: [click, chime],
  discarded: [click, buzz],
  noMatch: [buzz],
  noCup: [buzz],
  cupFull: [buzz],
  finished: [chime, notes([783.99, 987.77, 1174.66, 1567.98], 0.09, { at: 0.35, length: 0.6, peak: 0.16, type: 'triangle' })],
  closed: [notes([783.99, 587.33, 493.88, 392], 0.13, { length: 0.4, peak: 0.18, type: 'triangle' })],
};

export function createMachine(audio) {
  const out = audio.createDynamicsCompressor();
  out.connect(audio.destination);
  let recording = null;
  let tune = null; // the music now playing
  let wanted = false;

  // Without the recording the game still plays, with the other sounds.
  fetch(startUrl).then((r) => r.arrayBuffer()).then((data) => audio.decodeAudioData(data))
    .then((buffer) => { recording = buffer; }).catch(() => {});
  const music = renderMusic(audio.sampleRate).catch(() => null);

  function playBuffer(buffer, level, loop = false) {
    const source = audio.createBufferSource();
    const volume = audio.createGain();
    source.buffer = buffer;
    source.loop = loop;
    volume.gain.value = level;
    source.connect(volume).connect(out);
    source.start();
    return source;
  }

  return {
    play(name) {
      SOUNDS[name]?.forEach((part) => part(audio, out));
      if (name === 'pour' && recording) playBuffer(recording, 0.6);
    },
    async music(on) {
      wanted = on;
      if (!on) {
        tune?.stop();
        tune = null;
        return;
      }
      const buffer = await music;
      if (wanted && !tune && buffer) tune = playBuffer(buffer, MUSIC_LEVEL, true);
    },
  };
}
