import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { STARTER_VOCAB, TRAIN_SENTENCES } from '../../data/skgData';
import { UNIT1_TRAIN_SENTENCES, UNIT1_VOCAB } from '../../data/unit1Data';
import { UNIT2_TRAIN_SENTENCES, UNIT2_VOCAB } from '../../data/unit2Data';
import { UNIT3_TRAIN_SENTENCES, UNIT3_VOCAB } from '../../data/unit3Data';
import { UNIT4_TRAIN_SENTENCES, UNIT4_VOCAB } from '../../data/unit4Data';
import { UNIT5_TRAIN_SENTENCES, UNIT5_VOCAB } from '../../data/unit5Data';
import { UNIT6_TRAIN_SENTENCES, UNIT6_VOCAB } from '../../data/unit6Data';
import { UNIT7_TRAIN_SENTENCES, UNIT7_VOCAB } from '../../data/unit7Data';
import { UNIT8_TRAIN_SENTENCES, UNIT8_VOCAB } from '../../data/unit8Data';
import { UNIT9_TRAIN_SENTENCES, UNIT9_VOCAB } from '../../data/unit9Data';
import { UNIT10_TRAIN_SENTENCES, UNIT10_VOCAB } from '../../data/unit10Data';
import { UNIT11_TRAIN_SENTENCES, UNIT11_VOCAB } from '../../data/unit11Data';
import { UNIT12_TRAIN_SENTENCES, UNIT12_VOCAB } from '../../data/unit12Data';
import { UNIT13_TRAIN_SENTENCES, UNIT13_VOCAB } from '../../data/unit13Data';
import { UNIT14_TRAIN_SENTENCES, UNIT14_VOCAB } from '../../data/unit14Data';
import { UNIT15_TRAIN_SENTENCES, UNIT15_VOCAB } from '../../data/unit15Data';
import type { SubMode, TrainSentence, UnitId, VocabEntry, VocabGameId } from '../../types/skg';
import {
  playFlipSound,
  playPopSound,
  playPraiseSound,
  playTrainWhistle,
  playWinBell,
  playWrongSound,
  shuffleArray,
  speakEn,
} from '../../utils/skgAudio';
import { SpeakerIcon } from './SpeakerIcon';
import { VocabPicture } from './VocabPicture';

interface ScoreCallback {
  onCorrect: (taskId: string, section: string, title: string, isFast: boolean, bonusPts?: number) => string;
  onWrong: (taskId: string, section: string, title: string) => void;
  onComplete: (taskId: string, section: string, title: string) => void;
}

interface VocabSectionProps extends ScoreCallback {
  unit: UnitId;
  subMode: SubMode;
  onSubModeChange: (m: SubMode) => void;
}

function renderHighlightedExample(sentence: string, target: string) {
  const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = sentence.split(regex);
  return parts.map((part, idx) =>
    part.toLowerCase() === target.toLowerCase() ? (
      <mark key={idx} className="bg-amber-200 text-orange-950 font-extrabold px-1.5 py-0.5 rounded">
        {part}
      </mark>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

function formatPos(pos: string): string {
  switch (pos) {
    case 'excl.':
      return 'Exclamation (Thán từ)';
    case 'adj.':
      return 'Adjective (Tính từ)';
    case 'phrase':
      return 'Phrase (Cụm từ)';
    case 'n.':
      return 'Noun (Danh từ)';
    case 'num.':
      return 'Number (Số đếm)';
    case 'adj./n.':
      return 'Colour (Màu sắc)';
    case 'v.':
      return 'Verb (Động từ)';
    case 'prep.':
      return 'Preposition (Giới từ)';
    case 'n./v.':
      return 'Noun / Verb (Danh/Động từ)';
    case 'phr. v.':
      return 'Phrasal Verb (Cụm động từ)';
    case 'adv.':
      return 'Adverb (Trạng từ)';
    case 'adv./adj.':
      return 'Adverb / Adjective (Trạng/Tính từ)';
    default:
      return pos;
  }
}

/* ==================== LET'S LEARN: 3-COLUMN FLIP FLASHCARDS ==================== */
function VocabLearnGrid({
  unit,
  vocabList,
  sectionLabel,
  onComplete,
}: {
  unit: UnitId;
  vocabList: VocabEntry[];
  sectionLabel: string;
  onComplete: (taskId: string, section: string, title: string) => void;
}) {
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [seenIds, setSeenIds] = useState<number[]>([]);

  useEffect(() => {
    setFlippedIds([]);
    setSeenIds([]);
  }, [unit]);

  const toggleCard = (item: VocabEntry) => {
    playFlipSound();
    speakEn(item.word, 0.92);
    setFlippedIds((prev) => (prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]));
    setSeenIds((prev) => {
      if (prev.includes(item.id)) return prev;
      const next = [...prev, item.id];
      if (next.length === vocabList.length) {
        onComplete(`${unit}-vocab-learn`, sectionLabel, `Let's Learn (${vocabList.length} Words)`);
      }
      return next;
    });
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 px-1">
        <p className="text-sm font-semibold text-stone-600">
          Tap any card to flip for Vietnamese meaning &amp; highlighted example sentence.
        </p>
        <span className="text-sm font-extrabold text-[#ea580c] tabular-nums">
          Viewed: {seenIds.length} / {vocabList.length}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {vocabList.map((item, cardIdx) => {
          const flipped = flippedIds.includes(item.id);
          const num = String(cardIdx + 1).padStart(2, '0');
          return (
            <div key={item.id} className="perspective-1000 h-[338px]">
              <div
                role="button"
                tabIndex={0}
                onClick={() => toggleCard(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCard(item);
                  }
                }}
                className={`relative w-full h-full transform-style-3d transition-transform duration-500 cursor-pointer select-none ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front Face — Crisp White Card matching S.K.G style */}
                <div className="absolute inset-0 backface-hidden bg-white border border-orange-200 hover:border-[#ea580c] rounded-2xl p-5 flex flex-col justify-between shadow-xs transition-colors">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#c2410c] truncate">
                      #{num} · {formatPos(item.pos)}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakEn(item.word, 0.9);
                      }}
                      aria-label={`Listen to ${item.word}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-extrabold shrink-0 transition-colors"
                    >
                      <SpeakerIcon size={14} />
                      <span>Listen</span>
                    </button>
                  </div>

                  <div className="w-full flex-1 my-3 rounded-2xl bg-[#fffaf5] border border-orange-100 flex items-center justify-center p-2">
                    <VocabPicture item={item} size="grid" />
                  </div>

                  <div className="text-center">
                    <h3 className="text-3xl font-extrabold text-stone-900 leading-tight">{item.word}</h3>
                    <p className="text-sm font-bold text-[#ea580c] mt-0.5">{item.ipa}</p>
                    <p className="text-xs font-medium text-stone-500 mt-1">
                      Tap card to flip for meaning &amp; example
                    </p>
                  </div>
                </div>

                {/* Back Face — Deep Orange Meaning & Example */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#ea580c] text-white border-2 border-[#c2410c] rounded-2xl p-5 flex flex-col justify-between shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-orange-100">
                      #{num} · {item.word}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakEn(item.example, 0.9);
                      }}
                      aria-label={`Listen to example for ${item.word}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#c2410c] hover:bg-orange-50 text-xs font-extrabold shrink-0 transition-colors"
                    >
                      <SpeakerIcon size={14} />
                      <span>Listen</span>
                    </button>
                  </div>

                  <div className="text-center my-auto px-1 space-y-3">
                    <p className="text-2xl font-extrabold text-yellow-200">{item.meaningVi}</p>
                    <div className="bg-white/15 rounded-xl px-4 py-3 border border-white/25">
                      <p className="text-lg font-bold leading-snug">
                        {renderHighlightedExample(item.example, item.word)}
                      </p>
                      <p className="text-xs text-orange-100 mt-1.5 leading-snug">{item.exampleVi}</p>
                    </div>
                  </div>

                  <p className="text-center text-xs font-bold text-orange-100">
                    Tap card to flip back
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== GAME 1: LOOK AND MATCH (3-COLUMN) ==================== */
function LookAndMatchGame({
  unit,
  vocabList,
  sectionLabel,
  onCorrect,
  onWrong,
  onComplete,
}: ScoreCallback & { unit: UnitId; vocabList: VocabEntry[]; sectionLabel: string }) {
  const TASK_ID = `${unit}-vocab-game-match`;
  const TITLE = 'Game 1: Look and Match (3 Columns)';
  const [leftItems, setLeftItems] = useState<VocabEntry[]>([]);
  const [rightItems, setRightItems] = useState<VocabEntry[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<VocabEntry | null>(null);
  const [matchedIds, setMatchedIds] = useState<number[]>([]);
  const [wrongId, setWrongId] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'bad'; title: string; detail: string } | null>(null);
  const [roundStart, setRoundStart] = useState<number>(Date.now());
  const [roundNum, setRoundNum] = useState(1);

  const setupRound = useCallback(
    (batchIdx: number) => {
      const start = vocabList.length > 10 && batchIdx % 2 === 1 ? 10 : 0;
      const pool = vocabList.slice(start, start + 10);
      setLeftItems(shuffleArray(pool));
      setRightItems(shuffleArray(pool));
      setSelectedLeft(null);
      setMatchedIds([]);
      setWrongId(null);
      setFeedback(null);
      setRoundStart(Date.now());
    },
    [vocabList]
  );

  useEffect(() => {
    setRoundNum(1);
    setupRound(0);
  }, [unit, setupRound]);

  useEffect(() => {
    setupRound(roundNum - 1);
  }, [roundNum, setupRound]);

  const handlePickLeft = (item: VocabEntry) => {
    if (matchedIds.includes(item.id)) return;
    setSelectedLeft(item);
    setRoundStart(Date.now());
    setFeedback(null);
    speakEn(item.word, 0.92);
  };

  const handlePickRight = (target: VocabEntry) => {
    if (!selectedLeft || matchedIds.includes(target.id)) return;
    const isFast = Date.now() - roundStart < 5000;

    if (selectedLeft.id === target.id) {
      const praise = onCorrect(TASK_ID, sectionLabel, TITLE, isFast);
      playPraiseSound(praise);
      const nextMatched = [...matchedIds, target.id];
      setMatchedIds(nextMatched);
      setFeedback({
        kind: 'ok',
        title: `${praise} +10 pts${isFast ? ' (+5 Speed Streak!)' : ''}`,
        detail: `${selectedLeft.word} ${selectedLeft.ipa} = ${selectedLeft.meaningVi}. Example: "${selectedLeft.example}"`,
      });
      setSelectedLeft(null);
      if (nextMatched.length === leftItems.length) {
        setTimeout(() => onComplete(TASK_ID, sectionLabel, TITLE), 450);
      }
    } else {
      onWrong(TASK_ID, sectionLabel, TITLE);
      playWrongSound();
      setWrongId(target.id);
      setFeedback({
        kind: 'bad',
        title: 'Oooop... Try again!',
        detail: `"${selectedLeft.word}" does NOT mean "${target.meaningVi}". Listen again and check the middle yellow box!`,
      });
      setTimeout(() => setWrongId(null), 500);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="text-sm font-bold text-stone-700">
          Round {roundNum} · Matched: <span className="text-orange-700 tabular-nums">{matchedIds.length}/{leftItems.length}</span>
          {' · '}Select green English word, then match orange Vietnamese meaning.
        </div>
        <div className="flex items-center gap-2">
          {vocabList.length > 10 && (
            <button
              type="button"
              onClick={() => setRoundNum((r) => r + 1)}
              className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold whitespace-nowrap"
            >
              {roundNum % 2 === 1
                ? `Next Words (11–${vocabList.length})`
                : 'Back to Words (1–10)'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setupRound(roundNum - 1)}
            className="px-4 py-2 rounded-xl bg-white border-2 border-orange-300 text-orange-800 text-sm font-bold whitespace-nowrap"
          >
            Shuffle
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`mb-4 rounded-2xl border-2 p-4 ${
            feedback.kind === 'ok'
              ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
              : 'bg-red-50 border-red-500 text-red-950'
          }`}
        >
          <p className="text-base font-extrabold">{feedback.title}</p>
          <p className="text-sm mt-1">{feedback.detail}</p>
        </div>
      )}

      {/* Signature 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Column 1 (Left): Green English */}
        <div className="lg:col-span-4 space-y-2.5">
          <div className="text-center text-xs font-extrabold uppercase tracking-wider text-green-800 pb-1">
            English Word
          </div>
          {leftItems.map((item) => {
            const done = matchedIds.includes(item.id);
            const selected = selectedLeft?.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => handlePickLeft(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handlePickLeft(item);
                }}
                className={`w-full min-h-[56px] px-4 py-2.5 rounded-xl flex items-center justify-between gap-2 font-extrabold text-lg transition-all select-none ${
                  done
                    ? 'bg-[#16a34a]/35 text-white/90 opacity-45 cursor-default'
                    : selected
                      ? 'bg-[#15803d] text-white ring-4 ring-yellow-300 scale-[1.02]'
                      : 'bg-[#16a34a] hover:bg-[#15803d] text-white'
                }`}
              >
                <span className="truncate">{item.word}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakEn(item.word, 0.92);
                  }}
                  aria-label={`Listen to ${item.word}`}
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center shrink-0"
                >
                  <SpeakerIcon size={17} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Column 2 (Center): Lime Yellow Spotlight */}
        <div className="lg:col-span-4 lg:sticky lg:top-4">
          <div className="text-center text-xs font-extrabold uppercase tracking-wider text-amber-800 pb-2">
            Word Spotlight
          </div>
          <div className="rounded-3xl bg-[#fef08a] border-4 border-[#eab308] p-6 text-center min-h-[340px] flex flex-col items-center justify-center gap-4 shadow-sm">
            {selectedLeft ? (
              <>
                <VocabPicture item={selectedLeft} size="spotlight" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                  {selectedLeft.pos}
                </span>
                <h3 className="text-4xl font-extrabold text-stone-900 -mt-2">{selectedLeft.word}</h3>
                <p className="text-xl font-bold text-orange-800 -mt-2">{selectedLeft.ipa}</p>
                <button
                  type="button"
                  onClick={() => speakEn(`${selectedLeft.word}. ${selectedLeft.example}`, 0.9)}
                  aria-label="Listen loudly"
                  className="w-16 h-16 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shadow-md transition-transform active:scale-95"
                >
                  <SpeakerIcon size={30} />
                </button>
                <div className="bg-white/85 rounded-2xl p-4 w-full text-left border border-amber-300">
                  <p className="text-xs font-extrabold text-amber-900 uppercase mb-1">Definition</p>
                  <p className="text-sm font-semibold text-stone-800 mb-3">{selectedLeft.definitionEn}</p>
                  <p className="text-xs font-extrabold text-amber-900 uppercase mb-1">Example</p>
                  <p className="text-sm font-bold text-stone-900">
                    {renderHighlightedExample(selectedLeft.example, selectedLeft.word)}
                  </p>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <p className="text-2xl font-extrabold text-amber-950">Pick a Green Word</p>
                <p className="text-sm font-semibold text-amber-900">
                  Click any English word on the left to see its IPA, definition, example sentence, and big speaker button here!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Column 3 (Right): Bright Orange Vietnamese */}
        <div className="lg:col-span-4 space-y-2.5">
          <div className="text-center text-xs font-extrabold uppercase tracking-wider text-orange-800 pb-1">
            Vietnamese Meaning
          </div>
          {rightItems.map((item) => {
            const done = matchedIds.includes(item.id);
            const isWrong = wrongId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={done}
                onClick={() => handlePickRight(item)}
                className={`w-full min-h-[56px] px-4 py-2.5 rounded-xl text-center font-extrabold text-lg border-2 transition-all ${
                  isWrong ? 'animate-shake-red bg-red-600 text-white border-red-700' : ''
                } ${
                  done
                    ? 'bg-orange-400/35 border-orange-300 text-stone-600 opacity-45 cursor-default'
                    : 'bg-[#f97316] hover:bg-[#ea580c] border-[#ea580c] text-white'
                }`}
              >
                {item.meaningVi}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ==================== GAME 2: HTML5 CANVAS PASTEL BALLOON POP ==================== */
interface PastelBalloon {
  uid: string;
  word: VocabEntry;
  x: number;
  y: number;
  baseX: number;
  rx: number;
  ry: number;
  speedY: number;
  phase: number;
  swayAmp: number;
  fill: string;
  stroke: string;
  popped: boolean;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vRot: number;
  color: string;
  alpha: number;
}

const PASTEL_BALLOON_COLORS = [
  { fill: '#fda4af', stroke: '#e11d48' }, // pastel rose
  { fill: '#93c5fd', stroke: '#2563eb' }, // pastel sky
  { fill: '#86efac', stroke: '#16a34a' }, // pastel mint
  { fill: '#fde047', stroke: '#ca8a04' }, // pastel butter yellow
  { fill: '#d8b4fe', stroke: '#9333ea' }, // pastel lavender
  { fill: '#fdba74', stroke: '#ea580c' }, // pastel peach
  { fill: '#99f6e4', stroke: '#0d9488' }, // pastel aqua
  { fill: '#f9a8d4', stroke: '#db2777' }, // pastel pink
];

const BALLOON_ROUND_GOAL = 10;

function BalloonPopCanvasGame({
  unit,
  vocabList,
  sectionLabel,
  onCorrect,
  onWrong,
  onComplete,
}: ScoreCallback & { unit: UnitId; vocabList: VocabEntry[]; sectionLabel: string }) {
  const TASK_ID = `${unit}-vocab-game-balloon`;
  const TITLE = 'Game 2: Pastel Balloon Pop (Canvas)';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const balloonsRef = useRef<PastelBalloon[]>([]);
  const confettiRef = useRef<ConfettiPiece[]>([]);
  const rafRef = useRef<number>(0);
  const roundStartRef = useRef<number>(Date.now());
  const lockedRef = useRef(false);

  const [started, setStarted] = useState(false);
  const [hearts, setHearts] = useState(3);
  const [poppedCount, setPoppedCount] = useState(0);
  const [queue, setQueue] = useState<VocabEntry[]>([]);
  const [target, setTarget] = useState<VocabEntry | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [status, setStatus] = useState<'idle' | 'playing' | 'gameover' | 'won'>('idle');
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'bad'; text: string } | null>(null);

  const spawnWave = useCallback(
    (targetWord: VocabEntry, w: number, h: number) => {
      const distractors = shuffleArray(vocabList.filter((v) => v.id !== targetWord.id)).slice(0, 5);
      const waveWords = shuffleArray([targetWord, ...distractors]);
      const palette = shuffleArray(PASTEL_BALLOON_COLORS);
      const laneWidth = w / waveWords.length;

      balloonsRef.current = waveWords.map((word, i) => {
        const rx = w < 520 ? 44 : 58;
        const ry = w < 520 ? 54 : 70;
        const baseX = Math.max(rx + 10, Math.min(w - rx - 10, laneWidth * i + laneWidth / 2));
        return {
          uid: `${word.id}-${Date.now()}-${i}`,
          word,
          x: baseX,
          y: h + ry + i * 52 + Math.random() * 40,
          baseX,
          rx,
          ry,
          speedY: 0.62 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          swayAmp: 12 + Math.random() * 14,
          fill: palette[i % palette.length].fill,
          stroke: palette[i % palette.length].stroke,
          popped: false,
        };
      });
    },
    [vocabList]
  );

  useEffect(() => {
    setStatus('idle');
    setStarted(false);
    setTarget(null);
    setFeedback(null);
    setPoppedCount(0);
    setHearts(3);
    balloonsRef.current = [];
  }, [unit]);

  const spawnConfetti = (cx: number, cy: number) => {
    const colors = ['#ea580c', '#facc15', '#22c55e', '#3b82f6', '#ec4899', '#a855f7', '#ffffff'];
    for (let i = 0; i < 42; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.4 + Math.random() * 5.8;
      confettiRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length],
        alpha: 1,
      });
    }
  };

  const startNewGame = useCallback(() => {
    const nextQueue = shuffleArray(vocabList).slice(0, BALLOON_ROUND_GOAL);
    const first = nextQueue[0];
    setQueue(nextQueue);
    setTarget(first);
    setHearts(3);
    setPoppedCount(0);
    setFeedback(null);
    setShowHint(false);
    setStatus('playing');
    setStarted(true);
    lockedRef.current = false;
    confettiRef.current = [];
    roundStartRef.current = Date.now();

    const cv = canvasRef.current;
    const width = cv ? cv.clientWidth || 840 : 840;
    const height = cv ? cv.clientHeight || 420 : 420;
    spawnWave(first, width, height);
    setTimeout(() => speakEn(first.word, 0.9), 200);
  }, [spawnWave, vocabList]);

  // Canvas animation loop
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = cv.clientWidth || 840;
      const ch = cv.clientHeight || 420;
      cv.width = Math.round(cw * dpr);
      cv.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let tick = 0;
    const renderFrame = () => {
      tick += 0.025;
      const w = cv.clientWidth || 840;
      const h = cv.clientHeight || 420;

      // Soft cheerful pastel sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#dbeafe');
      sky.addColorStop(0.55, '#fef9c3');
      sky.addColorStop(1, '#fff7ed');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Soft floating clouds
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      const drawCloud = (cx: number, cy: number, s: number) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 24 * s, 0, Math.PI * 2);
        ctx.arc(cx + 24 * s, cy - 8 * s, 28 * s, 0, Math.PI * 2);
        ctx.arc(cx + 52 * s, cy, 22 * s, 0, Math.PI * 2);
        ctx.fill();
      };
      drawCloud(((tick * 12) % (w + 180)) - 90, 74, 0.9);
      drawCloud(((tick * 8 + w * 0.55) % (w + 180)) - 90, 148, 0.75);
      drawCloud(((tick * 10 + w * 0.25) % (w + 200)) - 100, 225, 0.65);

      // Update & draw balloons
      for (const b of balloonsRef.current) {
        if (b.popped) continue;
        if (status === 'playing') {
          b.y -= b.speedY;
          b.x = b.baseX + Math.sin(tick * 1.4 + b.phase) * b.swayAmp;
          // Wrap balloon back cleanly to bottom so target word never disappears permanently
          if (b.y < -b.ry - 48) {
            b.y = h + b.ry + 36;
          }
        }

        // String wave
        ctx.strokeStyle = 'rgba(87, 83, 78, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y + b.ry + 5);
        ctx.bezierCurveTo(
          b.x + Math.sin(tick * 2 + b.phase) * 8,
          b.y + b.ry + 26,
          b.x - Math.sin(tick * 2 + b.phase) * 8,
          b.y + b.ry + 44,
          b.x + Math.sin(tick * 2 + b.phase) * 5,
          b.y + b.ry + 62
        );
        ctx.stroke();

        // Knot
        ctx.fillStyle = b.stroke;
        ctx.beginPath();
        ctx.moveTo(b.x - 5, b.y + b.ry + 7);
        ctx.lineTo(b.x + 5, b.y + b.ry + 7);
        ctx.lineTo(b.x, b.y + b.ry - 2);
        ctx.closePath();
        ctx.fill();

        // Main pastel balloon oval
        ctx.save();
        ctx.shadowColor = 'rgba(28, 25, 23, 0.12)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 5;
        ctx.fillStyle = b.fill;
        ctx.strokeStyle = b.stroke;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(b.x, b.y, b.rx, b.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.stroke();
        ctx.restore();

        // Glossy specular sheen
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.beginPath();
        ctx.ellipse(b.x - b.rx * 0.36, b.y - b.ry * 0.34, b.rx * 0.2, b.ry * 0.32, -0.45, 0, Math.PI * 2);
        ctx.fill();

        // Bold English word on balloon
        const fontSize = b.word.word.length >= 8 ? (w < 520 ? 14 : 16) : w < 520 ? 16 : 20;
        ctx.fillStyle = '#1c1917';
        ctx.font = `800 ${fontSize}px "Be Vietnam Pro", system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.word.word, b.x, b.y);
      }

      // Update & draw confetti particles
      confettiRef.current = confettiRef.current.filter((p) => p.alpha > 0.02);
      for (const p of confettiRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.18;
        p.vx *= 0.985;
        p.rot += p.vRot;
        p.alpha -= 0.018;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(renderFrame);
    };

    rafRef.current = requestAnimationFrame(renderFrame);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [status]);

  const handleCanvasPointer = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (status !== 'playing' || !target || lockedRef.current) return;
    const cv = canvasRef.current;
    if (!cv) return;
    const rect = cv.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    // Check topmost balloon first (reverse order)
    let hit: PastelBalloon | null = null;
    for (let i = balloonsRef.current.length - 1; i >= 0; i -= 1) {
      const b = balloonsRef.current[i];
      if (b.popped) continue;
      const nx = (px - b.x) / (b.rx * 1.12);
      const ny = (py - b.y) / (b.ry * 1.12);
      if (nx * nx + ny * ny <= 1) {
        hit = b;
        break;
      }
    }
    if (!hit) return;

    if (hit.word.id === target.id) {
      lockedRef.current = true;
      hit.popped = true;
      playPopSound();
      spawnConfetti(hit.x, hit.y);

      const isFast = Date.now() - roundStartRef.current < 5000;
      const praise = onCorrect(TASK_ID, sectionLabel, TITLE, isFast);
      setTimeout(() => playPraiseSound(praise), 120);

      const nextCount = poppedCount + 1;
      setPoppedCount(nextCount);
      setFeedback({
        kind: 'ok',
        text: `${praise} +10 pts${isFast ? ' (+5 Speed Bonus!)' : ''} — "${target.word}" = ${target.meaningVi}`,
      });

      if (nextCount >= BALLOON_ROUND_GOAL) {
        setTimeout(() => {
          setStatus('won');
          onComplete(TASK_ID, sectionLabel, TITLE);
        }, 700);
      } else {
        const nextTarget = queue[nextCount];
        setTimeout(() => {
          setTarget(nextTarget);
          setShowHint(false);
          roundStartRef.current = Date.now();
          lockedRef.current = false;
          spawnWave(nextTarget, cv.clientWidth || 840, cv.clientHeight || 420);
          speakEn(nextTarget.word, 0.9);
        }, 850);
      }
    } else {
      onWrong(TASK_ID, sectionLabel, TITLE);
      playWrongSound();
      setShaking(true);
      setTimeout(() => setShaking(false), 450);

      const nextHearts = Math.max(0, hearts - 1);
      setHearts(nextHearts);
      setFeedback({
        kind: 'bad',
        text: `Oooop... That was "${hit.word.word}"! -1 heart. Listen again!`,
      });
      if (nextHearts === 0) {
        setStatus('gameover');
      } else {
        setTimeout(() => speakEn(target.word, 0.9), 520);
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Control & Hearts HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-orange-200 rounded-2xl px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3">
          {target && status === 'playing' && (
            <button
              type="button"
              onClick={() => speakEn(target.word, 0.88)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ea580c] hover:bg-[#c2410c] text-white font-extrabold text-sm shadow-xs transition-colors"
            >
              <SpeakerIcon size={17} />
              <span>Listen Again</span>
            </button>
          )}
          {target && status === 'playing' && (
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="px-4 py-2 rounded-full bg-orange-50 border border-orange-300 text-[#c2410c] text-xs font-extrabold"
            >
              {showHint ? `Hint: ${target.meaningVi}` : 'Show Vietnamese Hint'}
            </button>
          )}
          {status === 'idle' && (
            <p className="text-sm font-bold text-stone-700">
              Listen to the word and pop the matching pastel balloon!
            </p>
          )}
        </div>

        <div className="flex items-center gap-4">
          {/* 3 Hearts Indicator */}
          <div className="flex items-center gap-1" aria-label={`Hearts left: ${hearts} of 3`}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`text-2xl leading-none transition-transform ${
                  i < hearts ? 'text-rose-500 scale-100' : 'text-stone-300 scale-90'
                }`}
              >
                {i < hearts ? '♥' : '♡'}
              </span>
            ))}
          </div>

          <span className="text-sm font-extrabold text-[#ea580c] tabular-nums">
            Popped: {poppedCount} / {BALLOON_ROUND_GOAL}
          </span>

          <button
            type="button"
            onClick={startNewGame}
            className="px-4 py-2 rounded-xl bg-white border border-orange-300 hover:bg-orange-50 text-[#c2410c] text-xs font-extrabold"
          >
            {started ? 'Restart' : 'Start Game'}
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`px-4 py-2.5 rounded-xl border-2 text-sm font-extrabold ${
            feedback.kind === 'ok'
              ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
              : 'bg-red-50 border-red-500 text-red-900'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* HTML5 Canvas Arena */}
      <div
        className={`relative rounded-3xl overflow-hidden border-4 transition-colors ${
          shaking ? 'animate-shake-red border-red-500' : 'border-orange-300'
        }`}
      >
        <canvas
          ref={canvasRef}
          onClick={handleCanvasPointer}
          className="block w-full h-[380px] sm:h-[430px] cursor-pointer touch-manipulation"
        />

        {status === 'idle' && (
          <div className="absolute inset-0 bg-white/65 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center">
            <h3 className="text-3xl font-extrabold text-[#c2410c]">Pastel Balloon Pop</h3>
            <p className="text-base font-semibold text-stone-700 mt-2 max-w-md">
              Listen to the English word spoken aloud, then click the matching pastel balloon!
              You have <span className="text-rose-600 font-extrabold">3 hearts</span>. Pop 10 balloons to win!
            </p>
            <button
              type="button"
              onClick={startNewGame}
              className="mt-5 px-8 py-3.5 rounded-full bg-[#ea580c] hover:bg-[#c2410c] text-white font-extrabold text-lg shadow-md transition-transform active:scale-95"
            >
              Play Balloon Pop
            </button>
          </div>
        )}

        {status === 'gameover' && (
          <div className="absolute inset-0 bg-stone-900/55 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center text-white">
            <h3 className="text-3xl font-extrabold text-rose-300">Out of Hearts!</h3>
            <p className="text-base font-bold mt-2">
              You popped <span className="text-yellow-300">{poppedCount}</span> / {BALLOON_ROUND_GOAL} balloons.
            </p>
            <button
              type="button"
              onClick={startNewGame}
              className="mt-5 px-8 py-3.5 rounded-full bg-[#ea580c] hover:bg-[#c2410c] text-white font-extrabold text-lg shadow-md"
            >
              Try Again
            </button>
          </div>
        )}

        {status === 'won' && (
          <div className="absolute inset-0 bg-emerald-900/55 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center text-white">
            <h3 className="text-3xl font-extrabold text-yellow-300">AWESOME! YOU WIN!</h3>
            <p className="text-base font-bold mt-2">
              All {BALLOON_ROUND_GOAL} pastel balloons popped with {hearts} heart{hearts === 1 ? '' : 's'} left!
            </p>
            <button
              type="button"
              onClick={startNewGame}
              className="mt-5 px-8 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-lg shadow-md"
            >
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== GAME 3: HTML DRAG & DROP WORD TRAIN ==================== */
function WordTrainGame({
  unit,
  trainList,
  sectionLabel,
  onCorrect,
  onWrong,
  onComplete,
}: ScoreCallback & { unit: UnitId; trainList: TrainSentence[]; sectionLabel: string }) {
  const TASK_ID = `${unit}-vocab-game-train`;
  const TITLE = 'Game 3: Word Train (Drag & Drop)';
  const [idx, setIdx] = useState(0);
  const current = trainList[idx] ?? trainList[0];
  const [bank, setBank] = useState<Array<{ id: string; text: string }>>([]);
  const [cars, setCars] = useState<Array<{ id: string; text: string } | null>>([]);
  const [trainSuccess, setTrainSuccess] = useState(false);
  const [wrongCar, setWrongCar] = useState(false);
  const [dragItem, setDragItem] = useState<{ id: string; text: string } | null>(null);
  const startRef = useRef<number>(Date.now());

  const loadTrain = useCallback(
    (targetIdx: number) => {
      const s = trainList[targetIdx] ?? trainList[0];
      const items = s.tokens.map((t, i) => ({ id: `${s.id}-${i}-${t}`, text: t }));
      let shuffled = shuffleArray(items);
      if (shuffled.length > 1 && shuffled.map((x) => x.text).join(' ') === s.sentence) {
        shuffled = [...shuffled.slice(1), shuffled[0]];
      }
      setBank(shuffled);
      setCars(Array(s.tokens.length).fill(null));
      setTrainSuccess(false);
      setWrongCar(false);
      startRef.current = Date.now();
    },
    [trainList]
  );

  useEffect(() => {
    setIdx(0);
    loadTrain(0);
  }, [unit, loadTrain]);

  useEffect(() => {
    loadTrain(idx);
  }, [idx, loadTrain]);

  const placeInCar = (token: { id: string; text: string }, targetSlot?: number) => {
    if (trainSuccess) return;
    const slot = targetSlot !== undefined ? targetSlot : cars.findIndex((c) => c === null);
    if (slot === -1) return;
    const existing = cars[slot];
    const nextCars = [...cars];
    nextCars[slot] = token;
    setCars(nextCars);
    setBank((prev) => {
      const removed = prev.filter((t) => t.id !== token.id);
      return existing ? [...removed, existing] : removed;
    });
  };

  const returnFromCar = (slotIdx: number) => {
    if (trainSuccess) return;
    const item = cars[slotIdx];
    if (!item) return;
    const nextCars = [...cars];
    nextCars[slotIdx] = null;
    setCars(nextCars);
    setBank((prev) => [...prev, item]);
  };

  const handleCheckTrain = () => {
    if (cars.some((c) => c === null)) return;
    const built = cars.map((c) => c?.text ?? '').join(' ');
    if (built === current.sentence) {
      const isFast = Date.now() - startRef.current < 5000;
      setTrainSuccess(true);
      onCorrect(TASK_ID, sectionLabel, TITLE, isFast);
      playTrainWhistle(current.sentence);
      if (idx === trainList.length - 1) {
        setTimeout(() => onComplete(TASK_ID, sectionLabel, TITLE), 1200);
      }
    } else {
      onWrong(TASK_ID, sectionLabel, TITLE);
      playWrongSound();
      setWrongCar(true);
      setTimeout(() => setWrongCar(false), 550);
    }
  };

  return (
    <div className="bg-white border-2 border-orange-200 rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <p className="text-xs font-extrabold uppercase text-orange-700">
            Train {idx + 1} / {trainList.length}
          </p>
          <h3 className="text-2xl font-extrabold text-stone-900">{current.promptVi}</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => speakEn(current.sentence, 0.9)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold"
          >
            <SpeakerIcon size={16} />
            Hear Sentence
          </button>
          <button
            type="button"
            onClick={() => loadTrain(idx)}
            className="px-4 py-2 rounded-xl border-2 border-orange-200 text-orange-800 text-sm font-bold"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Train track + engine + carriages */}
      <div className="overflow-x-auto pb-4 pt-12">
        <div className={`inline-flex items-end gap-2.5 min-w-max ${trainSuccess ? 'animate-train-chug' : ''}`}>
          {/* Locomotive Engine SVG */}
          <div className="relative shrink-0 w-[132px]">
            {trainSuccess && (
              <>
                <span className="absolute -top-8 left-7 w-7 h-7 rounded-full bg-stone-300 animate-smoke-1" />
                <span className="absolute -top-9 left-8 w-8 h-8 rounded-full bg-stone-200 animate-smoke-2" />
                <span className="absolute -top-8 left-6 w-6 h-6 rounded-full bg-stone-300 animate-smoke-3" />
              </>
            )}
            <svg viewBox="0 0 132 96" className="w-[132px] h-[96px]" aria-hidden="true">
              <rect x="20" y="14" width="22" height="32" rx="4" fill="#9a3412" />
              <rect x="14" y="8" width="34" height="10" rx="4" fill="#ea580c" />
              <rect x="12" y="42" width="110" height="36" rx="10" fill="#ea580c" />
              <rect x="74" y="18" width="44" height="34" rx="6" fill="#c2410c" />
              <rect x="82" y="25" width="28" height="20" rx="4" fill="#fef3c7" />
              <rect x="4" y="68" width="126" height="10" rx="4" fill="#7c2d12" />
              <circle cx="34" cy="82" r="13" fill="#1c1917" />
              <circle cx="34" cy="82" r="5" fill="#fb923c" />
              <circle cx="70" cy="82" r="13" fill="#1c1917" />
              <circle cx="70" cy="82" r="5" fill="#fb923c" />
              <circle cx="104" cy="82" r="13" fill="#1c1917" />
              <circle cx="104" cy="82" r="5" fill="#fb923c" />
            </svg>
          </div>

          {/* Empty / Filled Carriages */}
          {cars.map((item, sIdx) => (
            <div key={sIdx} className="flex items-center gap-2">
              <div className="w-4 h-2 bg-stone-700 rounded mb-4" />
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragItem) {
                    placeInCar(dragItem, sIdx);
                    setDragItem(null);
                  }
                }}
                onClick={() => returnFromCar(sIdx)}
                className={`relative min-w-[116px] h-[74px] px-3 rounded-2xl border-4 flex items-center justify-center font-extrabold text-lg cursor-pointer transition-all mb-4 ${
                  wrongCar ? 'animate-shake-red' : ''
                } ${
                  trainSuccess
                    ? 'bg-green-600 border-green-700 text-white'
                    : item
                      ? 'bg-orange-600 border-orange-800 text-white'
                      : 'bg-orange-50 border-dashed border-orange-400 text-orange-400'
                }`}
              >
                {item ? item.text : `Car ${sIdx + 1}`}
                <span className="absolute -bottom-5 left-3 w-7 h-7 rounded-full bg-stone-900 border-4 border-orange-400" />
                <span className="absolute -bottom-5 right-3 w-7 h-7 rounded-full bg-stone-900 border-4 border-orange-400" />
              </div>
            </div>
          ))}
        </div>
        <div className="h-2 bg-stone-700 rounded-full mt-1" />
      </div>

      {/* Shuffled word blocks */}
      <div className="mt-5 p-4 rounded-2xl bg-orange-50 border-2 border-orange-200 min-h-[76px] flex flex-wrap items-center gap-3">
        {bank.length === 0 ? (
          <span className="text-sm font-bold text-orange-800">All word blocks are loaded on the train! Click Check Train.</span>
        ) : (
          bank.map((token) => (
            <button
              key={token.id}
              type="button"
              draggable
              onDragStart={() => setDragItem(token)}
              onClick={() => placeInCar(token)}
              className="px-5 py-3 rounded-xl bg-white border-2 border-orange-500 text-orange-900 font-extrabold text-lg shadow-xs hover:bg-orange-100 cursor-grab active:cursor-grabbing"
            >
              {token.text}
            </button>
          ))
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-bold text-stone-600">
          {trainSuccess
            ? 'CHOO-CHOO! Great job — listen to your sentence!'
            : wrongCar
              ? 'Oooop... Try again! Check the word order.'
              : 'Drag (or click) word blocks onto the train carriages.'}
        </p>
        <div className="flex items-center gap-3">
          {!trainSuccess ? (
            <button
              type="button"
              onClick={handleCheckTrain}
              disabled={cars.some((c) => c === null)}
              className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-40 text-white font-extrabold text-base"
            >
              Check Train
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIdx((i) => (i + 1) % trainList.length)}
              className="px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-base"
            >
              {idx === trainList.length - 1 ? 'Play Train Again' : 'Next Train'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==================== GAME 4: MEMORY CARD MATCHING (4x3, 6 PAIRS, 3D CSS) ==================== */
interface MemCard {
  uid: string;
  item: VocabEntry;
  kind: 'pic' | 'word';
}

function MemoryMatch4x3({
  unit,
  vocabList,
  sectionLabel,
  onCorrect,
  onWrong,
  onComplete,
}: ScoreCallback & { unit: UnitId; vocabList: VocabEntry[]; sectionLabel: string }) {
  const TASK_ID = `${unit}-vocab-game-memory`;
  const TITLE = 'Game 4: Memory Match (4×3 3D)';
  const [cards, setCards] = useState<MemCard[]>([]);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<number[]>([]);
  const [lock, setLock] = useState(false);
  const [moves, setMoves] = useState(0);
  const [firstAt, setFirstAt] = useState<number>(Date.now());

  const setup = useCallback(() => {
    const picked = shuffleArray(vocabList).slice(0, 6);
    const deck: MemCard[] = [];
    picked.forEach((item) => {
      deck.push({ uid: `${item.id}-pic`, item, kind: 'pic' });
      deck.push({ uid: `${item.id}-word`, item, kind: 'word' });
    });
    setCards(shuffleArray(deck));
    setFlipped([]);
    setMatchedIds([]);
    setLock(false);
    setMoves(0);
  }, [vocabList]);

  useEffect(() => {
    setup();
  }, [setup]);

  const handleFlip = (card: MemCard) => {
    if (lock || matchedIds.includes(card.item.id) || flipped.includes(card.uid)) return;
    playFlipSound();
    if (card.kind === 'word') speakEn(card.item.word, 0.92);

    const next = [...flipped, card.uid];
    setFlipped(next);
    if (next.length === 1) {
      setFirstAt(Date.now());
      return;
    }

    setMoves((m) => m + 1);
    const first = cards.find((c) => c.uid === next[0]);
    if (first && first.item.id === card.item.id) {
      const isFast = Date.now() - firstAt < 5000;
      playWinBell();
      onCorrect(TASK_ID, sectionLabel, TITLE, isFast);
      speakEn(card.item.word, 0.92, false);
      const nextDone = [...matchedIds, card.item.id];
      setMatchedIds(nextDone);
      setFlipped([]);
      if (nextDone.length === 6) {
        setTimeout(() => onComplete(TASK_ID, sectionLabel, TITLE), 480);
      }
    } else {
      onWrong(TASK_ID, sectionLabel, TITLE);
      playWrongSound();
      setLock(true);
      setTimeout(() => {
        setFlipped([]);
        setLock(false);
      }, 780);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 bg-white border-2 border-orange-200 rounded-2xl p-4">
        <p className="text-sm font-extrabold text-stone-800">
          4×3 Memory Board (6 Picture–Word Pairs) · Matched:{' '}
          <span className="text-orange-700 tabular-nums">{matchedIds.length}/6</span> · Moves:{' '}
          <span className="tabular-nums">{moves}</span>
        </p>
        <button
          type="button"
          onClick={setup}
          className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold"
        >
          New 6 Pairs
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
        {cards.map((card) => {
          const isMatched = matchedIds.includes(card.item.id);
          const isOpen = isMatched || flipped.includes(card.uid);
          return (
            <div key={card.uid} className="perspective-1000 h-[156px]">
              <div
                role="button"
                tabIndex={0}
                onClick={() => handleFlip(card)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleFlip(card);
                }}
                className={`relative w-full h-full transform-style-3d transition-transform duration-500 cursor-pointer ${
                  isOpen ? 'rotate-y-180' : ''
                }`}
              >
                {/* Back cover */}
                <div className="absolute inset-0 backface-hidden rounded-2xl bg-orange-600 border-4 border-orange-800 flex flex-col items-center justify-center text-white shadow-sm">
                  <span className="text-3xl font-extrabold tracking-widest">S.K.G</span>
                  <span className="text-xs font-bold text-orange-200 mt-1">FLIP ME</span>
                </div>

                {/* Front face */}
                <div
                  className={`absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border-4 flex flex-col items-center justify-center p-3 text-center ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-500'
                      : 'bg-white border-orange-400'
                  }`}
                >
                  {card.kind === 'pic' ? (
                    <VocabPicture item={card.item} size="memory" />
                  ) : (
                    <>
                      <span className="text-2xl font-extrabold text-orange-700">{card.item.word}</span>
                      <span className="text-xs font-semibold text-stone-500 mt-1">{card.item.ipa}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== MAIN VOCAB SECTION ==================== */
export function VocabSection({ unit, subMode, onSubModeChange, onCorrect, onWrong, onComplete }: VocabSectionProps) {
  const [game, setGame] = useState<VocabGameId>('match');
  const unitTag =
    unit === 'starter'
      ? 'Starter'
      : unit === 'unit1'
        ? 'Unit 1'
        : unit === 'unit2'
          ? 'Unit 2'
          : unit === 'unit3'
            ? 'Unit 3'
            : unit === 'unit4'
              ? 'Unit 4'
              : unit === 'unit5'
                ? 'Unit 5'
                : unit === 'unit6'
                  ? 'Unit 6'
                  : unit === 'unit7'
                    ? 'Unit 7'
                    : unit === 'unit8'
                      ? 'Unit 8'
                      : unit === 'unit9'
                        ? 'Unit 9'
                        : unit === 'unit10'
                          ? 'Unit 10'
                          : unit === 'unit11'
                            ? 'Unit 11'
                            : unit === 'unit12'
                              ? 'Unit 12'
                              : unit === 'unit13'
                                ? 'Unit 13'
                                : unit === 'unit14'
                                  ? 'Unit 14'
                                  : 'Unit 15';
  const sectionLabel = `${unitTag} · 1. VOCABULARY`;
  const vocabList =
    unit === 'starter'
      ? STARTER_VOCAB
      : unit === 'unit1'
        ? UNIT1_VOCAB
        : unit === 'unit2'
          ? UNIT2_VOCAB
          : unit === 'unit3'
            ? UNIT3_VOCAB
            : unit === 'unit4'
              ? UNIT4_VOCAB
              : unit === 'unit5'
                ? UNIT5_VOCAB
                : unit === 'unit6'
                  ? UNIT6_VOCAB
                  : unit === 'unit7'
                    ? UNIT7_VOCAB
                    : unit === 'unit8'
                      ? UNIT8_VOCAB
                      : unit === 'unit9'
                        ? UNIT9_VOCAB
                        : unit === 'unit10'
                          ? UNIT10_VOCAB
                          : unit === 'unit11'
                            ? UNIT11_VOCAB
                            : unit === 'unit12'
                              ? UNIT12_VOCAB
                              : unit === 'unit13'
                                ? UNIT13_VOCAB
                                : unit === 'unit14'
                                  ? UNIT14_VOCAB
                                  : UNIT15_VOCAB;
  const trainList =
    unit === 'starter'
      ? TRAIN_SENTENCES
      : unit === 'unit1'
        ? UNIT1_TRAIN_SENTENCES
        : unit === 'unit2'
          ? UNIT2_TRAIN_SENTENCES
          : unit === 'unit3'
            ? UNIT3_TRAIN_SENTENCES
            : unit === 'unit4'
              ? UNIT4_TRAIN_SENTENCES
              : unit === 'unit5'
                ? UNIT5_TRAIN_SENTENCES
                : unit === 'unit6'
                  ? UNIT6_TRAIN_SENTENCES
                  : unit === 'unit7'
                    ? UNIT7_TRAIN_SENTENCES
                    : unit === 'unit8'
                      ? UNIT8_TRAIN_SENTENCES
                      : unit === 'unit9'
                        ? UNIT9_TRAIN_SENTENCES
                        : unit === 'unit10'
                          ? UNIT10_TRAIN_SENTENCES
                          : unit === 'unit11'
                            ? UNIT11_TRAIN_SENTENCES
                            : unit === 'unit12'
                              ? UNIT12_TRAIN_SENTENCES
                              : unit === 'unit13'
                                ? UNIT13_TRAIN_SENTENCES
                                : unit === 'unit14'
                                  ? UNIT14_TRAIN_SENTENCES
                                  : UNIT15_TRAIN_SENTENCES;

  const games: Array<{ id: VocabGameId; label: string }> = useMemo(
    () => [
      { id: 'match', label: 'Game 1: Look and Match' },
      { id: 'flip', label: 'Game 2: Balloon Pop' },
      { id: 'train', label: 'Game 3: Word Train' },
      { id: 'memory', label: 'Game 4: Memory 4×3' },
    ],
    []
  );

  return (
    <div className="space-y-6 animate-pop-in">
      {/* Sub-mode switcher */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onSubModeChange('learn')}
          className={`px-6 py-3 rounded-2xl font-extrabold text-base border-2 transition-colors ${
            subMode === 'learn'
              ? 'bg-orange-700 text-white border-orange-800'
              : 'bg-white text-orange-800 border-orange-300 hover:bg-orange-50'
          }`}
        >
          1. Let’s Learn ({vocabList.length} Words)
        </button>
        <button
          type="button"
          onClick={() => onSubModeChange('practice')}
          className={`px-6 py-3 rounded-2xl font-extrabold text-base border-2 transition-colors ${
            subMode === 'practice'
              ? 'bg-orange-700 text-white border-orange-800'
              : 'bg-white text-orange-800 border-orange-300 hover:bg-orange-50'
          }`}
        >
          2. Let’s Practice (4 Games)
        </button>
      </div>

      {subMode === 'learn' ? (
        <VocabLearnGrid
          unit={unit}
          vocabList={vocabList}
          sectionLabel={sectionLabel}
          onComplete={onComplete}
        />
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {games.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGame(g.id)}
                className={`px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-colors whitespace-nowrap ${
                  game === g.id
                    ? 'bg-stone-900 text-white border-stone-900'
                    : 'bg-white text-stone-700 border-stone-300 hover:border-orange-500'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          {game === 'match' && (
            <LookAndMatchGame
              unit={unit}
              vocabList={vocabList}
              sectionLabel={sectionLabel}
              onCorrect={onCorrect}
              onWrong={onWrong}
              onComplete={onComplete}
            />
          )}
          {game === 'flip' && (
            <BalloonPopCanvasGame
              unit={unit}
              vocabList={vocabList}
              sectionLabel={sectionLabel}
              onCorrect={onCorrect}
              onWrong={onWrong}
              onComplete={onComplete}
            />
          )}
          {game === 'train' && (
            <WordTrainGame
              unit={unit}
              trainList={trainList}
              sectionLabel={sectionLabel}
              onCorrect={onCorrect}
              onWrong={onWrong}
              onComplete={onComplete}
            />
          )}
          {game === 'memory' && (
            <MemoryMatch4x3
              unit={unit}
              vocabList={vocabList}
              sectionLabel={sectionLabel}
              onCorrect={onCorrect}
              onWrong={onWrong}
              onComplete={onComplete}
            />
          )}
        </div>
      )}
    </div>
  );
}
