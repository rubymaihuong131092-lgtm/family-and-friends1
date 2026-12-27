import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, RotateCcw, Volume2, Snail } from 'lucide-react';
import type { SpeechAccent, UnitData } from '../../types';
import { UNIT_THEME_STYLES } from '../../data/theme';
import { playSoundFx, speakEnglish } from '../../utils/audio';

interface FlashcardsActivityProps {
  unit: UnitData;
  accent: SpeechAccent;
  soundEnabled: boolean;
  masteredWords: string[];
  onToggleMastered: (wordId: string) => void;
  onComplete: (stars: number) => void;
}

export function FlashcardsActivity({
  unit,
  accent,
  soundEnabled,
  masteredWords,
  onToggleMastered,
  onComplete,
}: FlashcardsActivityProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seenIds, setSeenIds] = useState<string[]>([unit.vocabulary[0]?.id ?? '']);
  const [finished, setFinished] = useState(false);

  const theme = UNIT_THEME_STYLES[unit.theme];
  const cards = unit.vocabulary;
  const current = cards[index];
  const isMastered = current ? masteredWords.includes(current.id) : false;

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
    setSeenIds([unit.vocabulary[0]?.id ?? '']);
    setFinished(false);
  }, [unit.id, unit.vocabulary]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (finished) return;
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        setFlipped((f) => {
          playSoundFx('flip', soundEnabled);
          return !f;
        });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  if (!current) return null;

  const markSeen = (nextIdx: number) => {
    const wordId = cards[nextIdx]?.id;
    if (!wordId) return;
    setSeenIds((prev) => (prev.includes(wordId) ? prev : [...prev, wordId]));
  };

  const handleFlip = () => {
    playSoundFx('flip', soundEnabled);
    setFlipped((f) => !f);
  };

  const handlePrev = () => {
    if (index === 0) return;
    const nextIdx = index - 1;
    setIndex(nextIdx);
    setFlipped(false);
    markSeen(nextIdx);
  };

  const handleNext = () => {
    if (index < cards.length - 1) {
      const nextIdx = index + 1;
      setIndex(nextIdx);
      setFlipped(false);
      markSeen(nextIdx);
    } else {
      const allSeen = seenIds.length >= cards.length;
      const masteredInUnit = cards.filter((c) => masteredWords.includes(c.id)).length;
      const stars = masteredInUnit >= Math.ceil(cards.length * 0.6) ? 3 : allSeen ? 2 : 1;
      playSoundFx('complete', soundEnabled);
      onComplete(stars);
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setFlipped(false);
    setFinished(false);
  };

  const progressPct = Math.round(((index + 1) / cards.length) * 100);

  if (finished) {
    const masteredInUnit = cards.filter((c) => masteredWords.includes(c.id)).length;
    const earned = masteredInUnit >= Math.ceil(cards.length * 0.6) ? 3 : 2;
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-10 text-center max-w-xl mx-auto animate-pop-in">
        <div className="text-5xl mb-4" aria-hidden="true">🎉</div>
        <h3 className="text-2xl font-bold text-[#14213D] mb-2">
          Hoàn thành thẻ từ vựng!
        </h3>
        <p className="text-slate-600 mb-5">
          Bé đã ôn đủ <span className="font-semibold text-[#14213D] tabular-nums">{cards.length}</span> từ mới của{' '}
          {unit.code} và đánh dấu thuộc{' '}
          <span className="font-semibold text-[#14213D] tabular-nums">{masteredInUnit}/{cards.length}</span> từ.
        </p>
        <div className="inline-flex items-center gap-2 text-amber-600 font-semibold mb-6">
          <span>+{earned} ngôi sao</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 font-medium hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            <RotateCcw size={16} />
            Xem lại từ đầu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress line */}
      <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
        <span>
          Thẻ <strong className="text-[#14213D] tabular-nums">{index + 1}</strong> /{' '}
          <span className="tabular-nums">{cards.length}</span>
        </span>
        <span>{current.category} · Chạm thẻ để lật</span>
      </div>
      <div className="h-2 bg-slate-200/80 rounded-full overflow-hidden mb-6">
        <div
          className={`h-full rounded-full transition-all duration-300 ${theme.barFill}`}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Flip card */}
      <div className="perspective-1000">
        <div
          role="button"
          tabIndex={0}
          onClick={handleFlip}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleFlip();
          }}
          aria-label={`Thẻ từ ${current.word}. Nhấn để lật xem nghĩa.`}
          className={`relative w-full min-h-[340px] sm:min-h-[360px] transform-style-3d transition-transform duration-500 cursor-pointer select-none ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-between text-center">
            <div className="w-full flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Tiếng Anh</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleMastered(current.id);
                  playSoundFx(isMastered ? 'flip' : 'match', soundEnabled);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  isMastered
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Check size={14} />
                {isMastered ? 'Đã thuộc' : 'Đánh dấu thuộc'}
              </button>
            </div>

            <div className="flex flex-col items-center gap-3 my-4">
              <div
                className={`w-28 h-28 sm:w-32 sm:h-32 rounded-2xl ${theme.surfaceSoft} flex items-center justify-center text-6xl sm:text-7xl`}
                aria-hidden="true"
              >
                {current.emoji}
              </div>
              <h3 className="text-4xl sm:text-5xl font-bold text-[#14213D] tracking-tight">
                {current.word}
              </h3>
              <p className="text-base text-slate-500 font-medium">{current.phonetic}</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakEnglish(current.word, { accent, rate: 0.92 });
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-medium transition-colors whitespace-nowrap ${theme.buttonBg} ${theme.buttonHover}`}
              >
                <Volume2 size={17} />
                Nghe phát âm
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  speakEnglish(current.word, { accent, rate: 0.62 });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium transition-colors whitespace-nowrap"
              >
                <Snail size={16} />
                Đọc chậm
              </button>
            </div>
          </div>

          {/* Back */}
          <div className={`absolute inset-0 backface-hidden rotate-y-180 ${theme.surfaceSoft} border ${theme.borderSoft} rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-between text-center`}>
            <div className="w-full flex items-center justify-between">
              <span className={`text-xs font-medium ${theme.textAccent}`}>Nghĩa tiếng Việt & Câu mẫu</span>
              <span className="text-xs text-slate-500">Chạm để quay lại</span>
            </div>

            <div className="flex flex-col items-center gap-4 my-4 max-w-md">
              <div className="text-5xl" aria-hidden="true">{current.emoji}</div>
              <div>
                <p className="text-3xl sm:text-4xl font-bold text-[#14213D] mb-1">
                  {current.vietnamese}
                </p>
                <p className="text-sm text-slate-600">{current.word} · {current.phonetic}</p>
              </div>
              <div className="w-full h-px bg-slate-200/80" />
              <div>
                <p className="text-lg font-semibold text-[#14213D] mb-1">{current.example}</p>
                <p className="text-sm text-slate-600">{current.exampleVi}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                speakEnglish(current.example, { accent, rate: 0.9 });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-[#14213D] text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <Volume2 size={17} />
              Nghe câu mẫu
            </button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handlePrev}
          disabled={index === 0}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
        >
          <ChevronLeft size={18} />
          Thẻ trước
        </button>
        <button
          type="button"
          onClick={handleFlip}
          className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-200/60 transition-colors whitespace-nowrap"
        >
          {flipped ? 'Xem tiếng Anh' : 'Xem nghĩa'}
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#14213D] hover:bg-[#1e3157] text-white font-medium transition-colors whitespace-nowrap"
        >
          {index === cards.length - 1 ? 'Hoàn thành' : 'Thẻ tiếp'}
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
