// A quiet cafe tune written for this game: slow warm chords with a few music-box notes.
// It is rendered once into a buffer that loops without a gap.
const BAR = 3.2;
const CHORDS = [
  [196, 246.94, 293.66, 369.99], // G major 7
  [164.81, 246.94, 293.66, 392], // E minor 7
  [130.81, 246.94, 329.63, 392], // C major 7
  [146.83, 220, 293.66, 440], // D
];
// [bar, beat from 0 to 1, frequency]
const BELLS = [
  [0, 0.25, 1174.66], [0, 0.62, 987.77], [1, 0.25, 783.99], [2, 0.12, 1318.51], [2, 0.5, 1174.66],
  [3, 0.25, 880], [4, 0.25, 1479.98], [4, 0.62, 1174.66], [5, 0.37, 987.77], [6, 0.12, 783.99],
  [6, 0.5, 987.77], [7, 0.25, 1174.66], [7, 0.62, 880],
];
const LENGTH = BAR * 8;

function note(audio, frequency, at, length, peak, attack, type) {
  // A note that runs past the end carries on from the beginning, so the loop has no seam.
  for (const from of at + length > LENGTH ? [at, at - LENGTH] : [at]) {
    const source = audio.createOscillator();
    const volume = audio.createGain();
    source.type = type;
    source.frequency.value = frequency;
    const start = Math.max(from, 0);
    const passed = start - from;
    const level = (t) => (t < attack ? (peak * t) / attack : peak * Math.max(0, 1 - (t - attack) / (length - attack)) ** 2);
    const steps = 48;
    const curve = Float32Array.from({ length: steps }, (_, i) => level(passed + ((length - passed) * i) / (steps - 1)));
    volume.gain.setValueCurveAtTime(curve, start, length - passed);
    source.connect(volume).connect(audio.destination);
    source.start(start);
    source.stop(start + length - passed);
  }
}

export function renderMusic(sampleRate) {
  const audio = new OfflineAudioContext(1, Math.round(LENGTH * sampleRate), sampleRate);
  for (let bar = 0; bar < 8; bar += 1) {
    for (const frequency of CHORDS[bar % 4]) note(audio, frequency, bar * BAR, BAR * 1.4, 0.09, 0.9, 'triangle');
  }
  for (const [bar, beat, frequency] of BELLS) {
    note(audio, frequency, (bar + beat) * BAR, 1.6, 0.075, 0.004, 'sine');
    note(audio, frequency * 2, (bar + beat) * BAR, 0.5, 0.02, 0.004, 'sine');
  }
  return audio.startRendering();
}
