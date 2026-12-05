// Kotak musik "Silent Night" (Franz Gruber, 1818 — domain publik), dibunyikan langsung
// dengan Web Audio. Tanpa file audio: setiap nada dibuat dari beberapa gelombang sinus.

const EIGHTH = 0.25; // detik per ketukan 1/8 (birama 6/8, tempo tenang)
const BAR = 6; // 6 ketukan 1/8 per birama
const LOOP_REST_BARS = 2; // jeda sebelum lagu diulang

// Melodi: [nada MIDI, panjang dalam ketukan 1/8]. Ditulis di C mayor, lalu dinaikkan
// satu oktaf supaya terdengar seperti kotak musik.
// prettier-ignore
const MELODY = [
  [67, 3], [69, 1], [67, 2], [64, 6],             // Si-lent night
  [67, 3], [69, 1], [67, 2], [64, 6],             // ho-ly night
  [74, 4], [74, 2], [71, 6],                      // all is calm
  [72, 4], [72, 2], [67, 6],                      // all is bright
  [69, 4], [69, 2], [72, 3], [71, 1], [69, 2],    // round yon vir-gin
  [67, 3], [69, 1], [67, 2], [64, 6],             // mo-ther and child
  [69, 4], [69, 2], [72, 3], [71, 1], [69, 2],    // ho-ly in-fant so
  [67, 3], [69, 1], [67, 2], [64, 6],             // ten-der and mild
  [74, 4], [74, 2], [77, 3], [74, 1], [71, 2],    // sleep in hea-ven-ly
  [72, 6], [76, 6],                               // peace
  [72, 3], [67, 1], [64, 2], [67, 3], [65, 1], [62, 2], // sleep in hea-ven-ly
  [60, 12],                                       // peace
];

// Akar akor per birama (bass lembut: akar di ketukan 1, kwint di ketukan 4).
const C = 48;
const G = 43;
const F = 41;
const BASS = [C, C, C, C, G, G, C, C, F, F, C, C, F, F, C, C, G, G, C, C, C, G, C, C];

const MELODY_UP = 12;
const midiToHz = (m) => 440 * 2 ** ((m - 69) / 12);

// Satu "denting": nada dasar + nada atas yang cepat hilang, seperti lidah logam kotak musik.
function pluck(ctx, out, midi, time, volume) {
  const f = midiToHz(midi);
  const partials = [
    [1, 1, 1.8], // [kelipatan frekuensi, volume, lama bunyi (detik)]
    [2, 0.22, 0.9],
    [4.2, 0.05, 0.25], // sedikit "ting" logam yang tidak harmonis
  ];
  for (const [mult, gain, decay] of partials) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = f * mult;
    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(volume * gain, time + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, time + decay);
    osc.connect(env).connect(out);
    osc.start(time);
    osc.stop(time + decay + 0.05);
  }
}

// Gema ruangan sederhana: derau yang meluruh, dipakai sebagai impulse response.
function makeReverb(ctx, seconds = 2.2) {
  const length = Math.round(ctx.sampleRate * seconds);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
  }
  const node = ctx.createConvolver();
  node.buffer = impulse;
  return node;
}

// Jadwal satu putaran lagu: daftar [waktu mulai (ketukan), nada, volume].
function buildScore() {
  const notes = [];
  let beat = 0;
  for (const [midi, len] of MELODY) {
    notes.push([beat, midi + MELODY_UP, 0.5]);
    beat += len;
  }
  BASS.forEach((root, bar) => {
    notes.push([bar * BAR, root + 12, 0.28]);
    notes.push([bar * BAR + 3, root + 19, 0.16]);
  });
  notes.sort((a, b) => a[0] - b[0]);
  return { notes, beats: (BASS.length + LOOP_REST_BARS) * BAR };
}

export function createMusicBox() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const dry = ctx.createGain();
  const wet = ctx.createGain();
  const reverb = makeReverb(ctx);
  dry.gain.value = 0.75;
  wet.gain.value = 0.35;
  dry.connect(master);
  reverb.connect(wet).connect(master);

  const bus = ctx.createGain();
  bus.gain.value = 0.14; // volume keseluruhan: pelan, sebagai latar
  bus.connect(dry);
  bus.connect(reverb);

  const { notes, beats } = buildScore();
  let loopStart = 0;
  let index = 0;
  let timer = 0;

  // Penjadwal "lookahead": tiap 100 md, jadwalkan nada yang jatuh di 0,4 detik ke depan.
  // Jamnya jam audio, jadi tempo tetap stabil walau JavaScript sedang sibuk.
  const schedule = () => {
    const horizon = ctx.currentTime + 0.4;
    for (;;) {
      if (index >= notes.length) {
        index = 0;
        loopStart += beats * EIGHTH;
      }
      const [beat, midi, volume] = notes[index];
      const time = loopStart + beat * EIGHTH;
      if (time > horizon) break;
      if (time >= ctx.currentTime - 0.05) pluck(ctx, bus, midi, time, volume);
      index++;
    }
  };

  const onVisibility = () => {
    if (!timer) return;
    if (document.hidden) ctx.suspend();
    else ctx.resume();
  };
  document.addEventListener('visibilitychange', onVisibility);

  return {
    async play() {
      await ctx.resume(); // harus dipanggil dari klik pengguna
      if (timer) return;
      loopStart = ctx.currentTime + 0.1;
      index = 0;
      timer = window.setInterval(schedule, 100);
      schedule();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(1, ctx.currentTime + 1.2);
    },
    stop() {
      if (!timer) return;
      window.clearInterval(timer);
      timer = 0;
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0, now + 0.8); // memudar, tidak terputus mendadak
    },
    destroy() {
      document.removeEventListener('visibilitychange', onVisibility);
      window.clearInterval(timer);
      ctx.close();
    },
  };
}
