import type { SpeechAccent } from '../types';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.09,
  delay = 0
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const startTime = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

export function playSoundFx(kind: 'flip' | 'correct' | 'wrong' | 'match' | 'complete', enabled: boolean): void {
  if (!enabled) return;
  switch (kind) {
    case 'flip':
      playTone(520, 0.07, 'triangle', 0.05);
      break;
    case 'match':
      playTone(523.25, 0.12, 'sine', 0.08, 0);
      playTone(659.25, 0.14, 'sine', 0.08, 0.07);
      playTone(783.99, 0.18, 'sine', 0.08, 0.14);
      break;
    case 'correct':
      playTone(587.33, 0.1, 'sine', 0.08, 0);
      playTone(880, 0.22, 'sine', 0.09, 0.09);
      break;
    case 'wrong':
      playTone(280, 0.14, 'triangle', 0.07, 0);
      playTone(220, 0.18, 'triangle', 0.07, 0.11);
      break;
    case 'complete':
      playTone(523.25, 0.12, 'sine', 0.09, 0);
      playTone(659.25, 0.12, 'sine', 0.09, 0.1);
      playTone(783.99, 0.14, 'sine', 0.09, 0.2);
      playTone(1046.5, 0.35, 'sine', 0.1, 0.31);
      break;
  }
}

export function speakEnglish(
  text: string,
  options?: { rate?: number; accent?: SpeechAccent; onEnd?: () => void }
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  const synth = window.speechSynthesis;
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const accent = options?.accent ?? 'en-GB';
  utterance.lang = accent;
  utterance.rate = options?.rate ?? 0.92;
  utterance.pitch = 1.02;

  const voices = synth.getVoices();
  if (voices.length > 0) {
    const exactMatch = voices.find((v) => v.lang.toLowerCase() === accent.toLowerCase());
    const familyMatch = voices.find((v) => v.lang.toLowerCase().startsWith(accent.slice(0, 2).toLowerCase()));
    const chosen = exactMatch ?? familyMatch;
    if (chosen) utterance.voice = chosen;
  }

  if (options?.onEnd) {
    utterance.onend = () => options.onEnd?.();
    utterance.onerror = () => options.onEnd?.();
  }

  synth.speak(utterance);
}

export function stopSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
