// The machine itself is a recording of a real espresso machine (see recordings/SOURCE.md).
// The small sounds around it are made here. Times are in seconds.
import brewUrl from './recordings/brew.mp3?url';
import stopUrl from './recordings/stop.mp3?url';

const BREW_LEVEL = 0.55;
// Slightly different speeds, so machines running together sound like several, not one loud one.
const STATION_SPEED = [1, 0.96, 1.04, 0.98];

const load = (audio, url) => fetch(url).then((response) => response.arrayBuffer()).then((data) => audio.decodeAudioData(data));

function tone(audio, out, frequency, { at = 0, length, peak, type = 'sine' }) {
  const from = audio.currentTime + at;
  const source = audio.createOscillator();
  const volume = audio.createGain();
  source.type = type;
  source.frequency.value = frequency;
  volume.gain.setValueAtTime(0.0001, from);
  volume.gain.linearRampToValueAtTime(peak, from + 0.003);
  volume.gain.exponentialRampToValueAtTime(0.0001, from + length);
  source.connect(volume).connect(out);
  source.start(from);
  source.stop(from + length);
}

// Metal and china ring at uneven multiples of their lowest note.
const ring = (note, partials) => (at, length, peak) => (audio, out) => {
  partials.forEach((ratio, i) => tone(audio, out, note * ratio, { at, length: length / (i + 1), peak: peak / (i + 1) }));
};
const bell = ring(2093, [1, 2.76, 5.4]); // the counter bell
const china = ring(1760, [1, 1.51, 2.66]); // a cup set down
const knock = (at, note = 190, peak = 0.4) => (audio, out) => tone(audio, out, note, { at, length: 0.09, peak, type: 'triangle' });

// Named after engine events. The machine starting and stopping is handled by brew().
const SOUNDS = {
  added: [knock(0, 420, 0.2), knock(0.05, 510, 0.13)],
  ready: [bell(0, 0.7, 0.2)],
  served: [china(0, 0.18, 0.2)],
  perfect: [china(0, 0.18, 0.2), bell(0.12, 0.9, 0.16), bell(0.26, 1.1, 0.16)],
  overflow: [knock(0, 150), knock(0.14, 120)],
  noMatch: [knock(0), knock(0.15)],
  rinsed: [china(0, 0.12, 0.14), knock(0.06)],
  lost: [knock(0, 160, 0.3)],
  closed: [bell(0, 1, 0.2), bell(0.3, 1.4, 0.2)],
};

export function createMachine(audio) {
  const out = audio.createDynamicsCompressor();
  out.connect(audio.destination);
  const recordings = {};
  // Without the recordings the game still plays, with the small sounds only.
  const loaded = Promise.all([['brew', brewUrl], ['stop', stopUrl]].map(async ([name, url]) => {
    recordings[name] = await load(audio, url);
  })).catch(() => {});
  const running = new Map();

  function playRecording(name, speed) {
    if (!recordings[name]) return null;
    const source = audio.createBufferSource();
    const volume = audio.createGain();
    source.buffer = recordings[name];
    source.playbackRate.value = speed;
    volume.gain.value = BREW_LEVEL;
    source.connect(volume).connect(out);
    source.start();
    return { source, volume };
  }

  return {
    loaded,
    play: (name) => SOUNDS[name]?.forEach((part) => part(audio, out)),
    // `stations` lists the stations pouring now. Each has its own machine sound, from switch-on to switch-off.
    brew: (stations) => {
      for (const [station, voice] of running) {
        if (stations.includes(station)) continue;
        voice.volume.gain.setTargetAtTime(0, audio.currentTime, 0.03);
        voice.source.stop(audio.currentTime + 0.2);
        running.delete(station);
        playRecording('stop', STATION_SPEED[station]);
      }
      for (const station of stations) {
        if (running.has(station)) continue;
        const voice = playRecording('brew', STATION_SPEED[station]);
        if (voice) running.set(station, voice);
      }
    },
  };
}
