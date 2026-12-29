// An espresso machine made of filtered noise and a few tones. Times are in seconds.
let noiseBuffer = null;

function noiseFor(audio) {
  if (noiseBuffer?.sampleRate === audio.sampleRate) return noiseBuffer;
  noiseBuffer = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  return noiseBuffer;
}

function noiseSource(audio) {
  const source = audio.createBufferSource();
  source.buffer = noiseFor(audio);
  source.loop = true;
  return source;
}

function filter(audio, type, frequency, q = 0.7) {
  const node = audio.createBiquadFilter();
  node.type = type;
  node.frequency.value = frequency;
  node.Q.value = q;
  return node;
}

// Rises to `peak` over `attack`, then fades out by the end.
function envelope(audio, from, length, peak, attack) {
  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, from);
  gain.gain.linearRampToValueAtTime(peak, from + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, from + length);
  return gain;
}

const hiss = (type, frequency, { at = 0, length, peak, attack = 0.01, to = frequency, q }) => (audio, out) => {
  const from = audio.currentTime + at;
  const source = noiseSource(audio);
  const shape = filter(audio, type, frequency, q);
  shape.frequency.setValueAtTime(frequency, from);
  shape.frequency.exponentialRampToValueAtTime(to, from + length);
  source.connect(shape).connect(envelope(audio, from, length, peak, attack)).connect(out);
  source.start(from, Math.random());
  source.stop(from + length);
};

const tone = (frequency, { at = 0, length, peak, type = 'sine' }) => (audio, out) => {
  const from = audio.currentTime + at;
  const source = audio.createOscillator();
  source.type = type;
  source.frequency.value = frequency;
  source.connect(envelope(audio, from, length, peak, 0.004)).connect(out);
  source.start(from);
  source.stop(from + length);
};

const clink = (at) => [tone(2350, { at, length: 0.22, peak: 0.1 }), tone(3710, { at, length: 0.14, peak: 0.05 })];
const beep = (at) => tone(1568, { at, length: 0.12, peak: 0.13, type: 'triangle' });
const steam = (at, length, peak) => hiss('highpass', 2600, { at, length, peak, attack: 0.05, to: 4200 });

// Named after engine events.
const SOUNDS = {
  // Beans and spices dropping into a cup.
  added: [0, 0.035, 0.08].map((at) => hiss('bandpass', 1900 + at * 9000, { at, length: 0.035, peak: 0.5, attack: 0.002, q: 3 })),
  // The brew switch: a click, then a relay thud.
  pour: [hiss('bandpass', 2800, { length: 0.025, peak: 0.5, attack: 0.001, q: 2 }), tone(120, { at: 0.02, length: 0.1, peak: 0.3 })],
  ready: [beep(0), beep(0.17)],
  served: [steam(0, 0.4, 0.13), ...clink(0.05)],
  perfect: [steam(0, 0.7, 0.16), ...clink(0.05), ...clink(0.2)],
  overflow: [hiss('lowpass', 900, { length: 0.6, peak: 0.45, attack: 0.03, to: 250 }), steam(0.1, 0.5, 0.1)],
  rinsed: [hiss('bandpass', 1500, { length: 0.45, peak: 0.3, attack: 0.06, to: 2600, q: 0.8 })],
  noMatch: [0, 0.16].map((at) => tone(196, { at, length: 0.13, peak: 0.12, type: 'square' })),
  lost: [tone(330, { length: 0.16, peak: 0.16, type: 'triangle' }), tone(220, { at: 0.13, length: 0.28, peak: 0.16, type: 'triangle' })],
  // Pressure released at the end of the day.
  closed: [steam(0, 1, 0.18), hiss('lowpass', 500, { length: 0.9, peak: 0.25, to: 120 })],
};

// The pump that hums while coffee pours, with the trickle into the cup on top.
function makePump(audio, out) {
  const volume = audio.createGain();
  volume.gain.value = 0;
  volume.connect(out);

  const motor = audio.createOscillator();
  motor.type = 'sawtooth';
  motor.frequency.value = 50;
  const motorLevel = audio.createGain();
  motorLevel.gain.value = 0.5;
  motor.connect(filter(audio, 'lowpass', 700)).connect(motorLevel).connect(volume);

  // Noise that shudders at the motor's speed gives the pump its rattle.
  const rattle = noiseSource(audio);
  const shudder = audio.createGain();
  shudder.gain.value = 0.5;
  const depth = audio.createGain();
  depth.gain.value = 0.4;
  motor.connect(depth).connect(shudder.gain);
  rattle.connect(filter(audio, 'bandpass', 520, 0.9)).connect(shudder).connect(volume);

  const trickle = noiseSource(audio);
  const trickleLevel = audio.createGain();
  trickleLevel.gain.value = 0.18;
  trickle.connect(filter(audio, 'bandpass', 2400, 1.2)).connect(trickleLevel).connect(volume);

  [motor, rattle, trickle].forEach((source) => source.start());
  return volume.gain;
}

export function createMachine(audio) {
  const out = audio.createDynamicsCompressor();
  out.connect(audio.destination);
  const pump = makePump(audio, out);
  return {
    play: (name) => SOUNDS[name]?.forEach((part) => part(audio, out)),
    // `cups` is how many are pouring. Each one adds a little, and 0 is silence.
    brew: (cups) => pump.setTargetAtTime(cups ? 0.1 + cups * 0.03 : 0, audio.currentTime, cups ? 0.12 : 0.05),
  };
}
