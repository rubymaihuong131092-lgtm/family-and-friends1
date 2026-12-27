import { useCallback, useEffect, useState } from 'react';
import { RotateCcw, CheckCircle2 } from 'lucide-react';
import type { SpeechAccent, UnitData } from '../../types';
import { UNIT_THEME_STYLES } from '../../data/theme';
import { playSoundFx, speakEnglish } from '../../utils/audio';

interface MemoryMatchActivityProps {
  unit: UnitData;
  accent: SpeechAccent;
  soundEnabled: boolean;
  onComplete: (stars: number) => void;
}

interface MatchCard {
  uid: string;
  wordId: string;
  kind: 'word' | 'meaning';
  label: string;
  emoji?: string;
  spoken: string;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildDeck(unit: UnitData): MatchCard[] {
  const chosen = shuffle(unit.vocabulary).slice(0, Math.min(6, unit.vocabulary.length));
  const cards: MatchCard[] = [];
  chosen.forEach((w) => {
    cards.push({ uid: `${w.id}-en`, wordId: w.id, kind: 'word', label: w.word, spoken: w.word });
    cards.push({
      uid: `${w.id}-vi`,
      wordId: w.id,
      kind: 'meaning',
      label: w.vietnamese,
      emoji: w.emoji,
      spoken: w.word,
    });
  });
  return shuffle(cards);
}

export function MemoryMatchActivity({ unit, accent, soundEnabled, onComplete }: MemoryMatchActivityProps) {
  const [deck, setDeck] = useState<MatchCard[]>(() => buildDeck(unit));
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedWordIds, setMatchedWordIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);

  const theme = UNIT_THEME_STYLES[unit.theme];
  const totalPairs = deck.length / 2;

  const resetGame = useCallback(() => {
    setDeck(buildDeck(unit));
    setFlippedUids([]);
    setMatchedWordIds([]);
    setMoves(0);
    setLocked(false);
    setFinished(false);
  }, [unit]);

  useEffect(() => {
    resetGame();
  }, [unit.id, resetGame]);

  const handleCardClick = (card: MatchCard) => {
    if (locked || finished) return;
    if (matchedWordIds.includes(card.wordId)) return;
    if (flippedUids.includes(card.uid)) return;

    playSoundFx('flip', soundEnabled);
    if (card.kind === 'word') {
      speakEnglish(card.spoken, { accent, rate: 0.92 });
    }

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      const second = deck.find((c) => c.uid === nextFlipped[1]);
      if (first && second && first.wordId === second.wordId) {
        const nextMatched = [...matchedWordIds, first.wordId];
        setMatchedWordIds(nextMatched);
        setFlippedUids([]);
        playSoundFx('match', soundEnabled);
        speakEnglish(first.spoken, { accent, rate: 0.92 });
        if (nextMatched.length === totalPairs) {
          const finalMoves = moves + 1;
          const stars = finalMoves <= totalPairs + 3 ? 3 : finalMoves <= totalPairs + 6 ? 2 : 1;
          setTimeout(() => {
            playSoundFx('complete', soundEnabled);
            onComplete(stars);
            setFinished(true);
          }, 420);
        }
      } else {
        setLocked(true);
        setTimeout(() => {
          setFlippedUids([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  if (finished) {
    const stars = moves <= totalPairs + 3 ? 3 : moves <= totalPairs + 6 ? 2 : 1;
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-10 text-center max-w-xl mx-auto animate-pop-in">
        <div className="text-5xl mb-3" aria-hidden="true">🧩</div>
        <h3 className="text-2xl font-bold text-[#14213D] mb-2">Xuất sắc! Đã ghép hết các cặp!</h3>
        <p className="text-slate-600 mb-4">
          Bé hoàn thành <strong className="text-[#14213D] tabular-nums">{totalPairs}</strong> cặp từ chỉ trong{' '}
          <strong className="text-[#14213D] tabular-nums">{moves}</strong> lượt lật.
        </p>
        <p className="text-amber-600 font-semibold mb-6">+{stars} ngôi sao</p>
        <button
          type="button"
          onClick={resetGame}
          className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-medium transition-colors whitespace-nowrap ${theme.buttonBg} ${theme.buttonHover}`}
        >
          <RotateCcw size={16} />
          Chơi ván mới
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="text-sm text-slate-600">
          Đã ghép: <strong className="text-[#14213D] tabular-nums">{matchedWordIds.length}/{totalPairs}</strong>
          <span className="mx-2 text-slate-300">·</span>
          Lượt lật: <strong className="text-[#14213D] tabular-nums">{moves}</strong>
        </div>
        <button
          type="button"
          onClick={resetGame}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
        >
          <RotateCcw size={15} />
          Xáo trộn lại
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
        {deck.map((card) => {
          const isMatched = matchedWordIds.includes(card.wordId);
          const isOpen = isMatched || flippedUids.includes(card.uid);

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(card)}
              disabled={isMatched}
              aria-label={isOpen ? card.label : 'Thẻ úp'}
              className={`min-h-[118px] sm:min-h-[128px] rounded-2xl border-2 p-3 flex flex-col items-center justify-center text-center transition-all duration-200 active:scale-[0.97] ${
                isMatched
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : isOpen
                    ? `bg-white ${theme.borderSoft} text-[#14213D]`
                    : `${theme.surfaceSoft} ${theme.borderSoft} hover:border-sky-400 text-[#14213D]`
              }`}
            >
              {isOpen ? (
                <>
                  {card.kind === 'meaning' && card.emoji && (
                    <span className="text-3xl mb-1.5" aria-hidden="true">{card.emoji}</span>
                  )}
                  <span className={card.kind === 'word' ? 'text-lg font-bold tracking-tight' : 'text-sm font-semibold'}>
                    {card.label}
                  </span>
                  {isMatched && <CheckCircle2 size={15} className="mt-1.5 text-emerald-600" />}
                </>
              ) : (
                <span className={`text-2xl font-display font-bold ${theme.textAccent} opacity-50`} aria-hidden="true">
                  ?
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
