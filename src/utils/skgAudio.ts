export const PRAISE_PHRASES = [
  'Well done!',
  'WOW!',
  'SO GOOD!',
  'NICE JOB!',
  'AWESOME!',
  'LOVE IT!',
  'GOOD JOB!',
] as const;

let ctx: AudioContext | null = null;
let praiseCursor = 0;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType = 'sine', vol = 0.1, delay = 0): void {
  const c = getCtx();
  if (!c) return;
  const t = c.currentTime + delay;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function getNextPraise(): string {
  const phrase = PRAISE_PHRASES[praiseCursor % PRAISE_PHRASES.length];
  praiseCursor += 1;
  return phrase;
}

export function playPraiseSound(speakPraiseText?: string): string {
  const phrase = speakPraiseText ?? getNextPraise();
  tone(523.25, 0.12, 'triangle', 0.09, 0);
  tone(659.25, 0.12, 'triangle', 0.09, 0.08);
  tone(783.99, 0.16, 'triangle', 0.1, 0.16);
  tone(1046.5, 0.25, 'sine', 0.09, 0.24);
  speakEn(phrase, 1.0, false);
  return phrase;
}

export function playWrongSound(): void {
  // Gentle downward "Oooop..." slide
  const c = getCtx();
  if (c) {
    const t = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, t);
    osc.frequency.exponentialRampToValueAtTime(190, t + 0.34);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(0.09, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t);
    osc.stop(t + 0.4);
  }
  speakEn('Oooop... Try again!', 0.96, false);
}

export function playWinBell(): void {
  tone(587.33, 0.12, 'sine', 0.1, 0);
  tone(783.99, 0.14, 'sine', 0.1, 0.09);
  tone(987.77, 0.18, 'sine', 0.1, 0.18);
  tone(1174.66, 0.32, 'sine', 0.11, 0.27);
}

export function playTrainWhistle(sentenceToRead?: string): void {
  // Classic two-tone steam train whistle: Choo-Choo!
  const c = getCtx();
  if (c) {
    const playChord = (start: number, dur: number) => {
      [587.33, 739.99, 880].forEach((freq) => {
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, c.currentTime + start);
        gain.gain.setValueAtTime(0.001, c.currentTime + start);
        gain.gain.exponentialRampToValueAtTime(0.045, c.currentTime + start + 0.04);
        gain.gain.setValueAtTime(0.04, c.currentTime + start + dur - 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + start + dur);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(c.currentTime + start);
        osc.stop(c.currentTime + start + dur + 0.03);
      });
    };
    playChord(0, 0.32);
    playChord(0.4, 0.52);
  }
  if (sentenceToRead) {
    setTimeout(() => speakEn(sentenceToRead, 0.92, true), 920);
  }
}

export function playFlipSound(): void {
  tone(480, 0.06, 'sine', 0.05, 0);
}

/** Crisp joyful balloon pop using rapid pitch drop + filtered noise burst */
export function playPopSound(): void {
  const c = getCtx();
  if (!c) return;
  const t = c.currentTime;

  // Punchy pitch-drop membrane pop
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, t);
  osc.frequency.exponentialRampToValueAtTime(95, t + 0.085);
  gain.gain.setValueAtTime(0.28, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.095);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(t);
  osc.stop(t + 0.11);

  // Short crisp air-burst snap
  const bufferSize = Math.floor(c.sampleRate * 0.055);
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const noise = c.createBufferSource();
  noise.buffer = buffer;
  const filter = c.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1600, t);
  const nGain = c.createGain();
  nGain.gain.setValueAtTime(0.22, t);
  nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
  noise.connect(filter);
  filter.connect(nGain);
  nGain.connect(c.destination);
  noise.start(t);
  noise.stop(t + 0.06);
}

export function speakEn(text: string, rate = 0.92, cancelPrevious = true): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;
  if (cancelPrevious) synth.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-GB';
  utter.rate = rate;
  utter.pitch = 1.02;

  const voices = synth.getVoices();
  if (voices.length > 0) {
    const uk = voices.find((v) => v.lang.toLowerCase() === 'en-gb');
    const en = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    if (uk || en) utter.voice = uk ?? en ?? null;
  }

  synth.speak(utter);
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
