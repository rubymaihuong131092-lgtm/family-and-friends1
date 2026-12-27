import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import type { SpeechAccent, UnitData } from '../../types';
import { UNIT_THEME_STYLES } from '../../data/theme';
import { playSoundFx, speakEnglish } from '../../utils/audio';

interface SentenceBuilderActivityProps {
  unit: UnitData;
  accent: SpeechAccent;
  soundEnabled: boolean;
  onComplete: (stars: number) => void;
}

interface Token {
  id: string;
  text: string;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function tokenize(sentence: string): Token[] {
  return sentence.split(/\s+/).filter(Boolean).map((text, idx) => ({ id: `${idx}-${text}`, text }));
}

export function SentenceBuilderActivity({ unit, accent, soundEnabled, onComplete }: SentenceBuilderActivityProps) {
  const sentences = unit.sentences;
  const [idx, setIdx] = useState(0);
  const [bank, setBank] = useState<Token[]>([]);
  const [picked, setPicked] = useState<Token[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const theme = UNIT_THEME_STYLES[unit.theme];
  const current = sentences[idx];

  const loadSentence = useCallback(
    (targetIdx: number) => {
      const target = sentences[targetIdx];
      if (!target) return;
      const tokens = tokenize(target.english);
      let scrambled = shuffle(tokens);
      if (tokens.length > 2 && scrambled.map((t) => t.text).join(' ') === target.english) {
        scrambled = [...scrambled.slice(1), scrambled[0]];
      }
      setBank(scrambled);
      setPicked([]);
      setStatus('idle');
    },
    [sentences]
  );

  useEffect(() => {
    setIdx(0);
    setScore(0);
    setFinished(false);
    loadSentence(0);
  }, [unit.id, loadSentence]);

  const handlePickToken = (token: Token) => {
    if (status === 'correct') return;
    playSoundFx('flip', soundEnabled);
    setStatus('idle');
    setBank((prev) => prev.filter((t) => t.id !== token.id));
    setPicked((prev) => [...prev, token]);
  };

  const handleReturnToken = (token: Token) => {
    if (status === 'correct') return;
    setStatus('idle');
    setPicked((prev) => prev.filter((t) => t.id !== token.id));
    setBank((prev) => [...prev, token]);
  };

  const handleCheck = () => {
    if (!current || picked.length === 0) return;
    const built = picked.map((t) => t.text).join(' ');
    if (built === current.english) {
      setStatus('correct');
      setScore((s) => s + 1);
      playSoundFx('correct', soundEnabled);
      speakEnglish(current.english, { accent, rate: 0.9 });
    } else {
      setStatus('wrong');
      playSoundFx('wrong', soundEnabled);
    }
  };

  const handleNext = () => {
    if (idx < sentences.length - 1) {
      const next = idx + 1;
      setIdx(next);
      loadSentence(next);
    } else {
      const stars = score === sentences.length ? 3 : score >= Math.ceil(sentences.length / 2) ? 2 : 1;
      playSoundFx('complete', soundEnabled);
      onComplete(stars);
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setIdx(0);
    setScore(0);
    setFinished(false);
    loadSentence(0);
  };

  if (finished) {
    const stars = score === sentences.length ? 3 : score >= Math.ceil(sentences.length / 2) ? 2 : 1;
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-10 text-center max-w-xl mx-auto animate-pop-in">
        <div className="text-5xl mb-3" aria-hidden="true">✍️</div>
        <h3 className="text-2xl font-bold text-[#14213D] mb-2">Hoàn thành bài Xây câu!</h3>
        <p className="text-slate-600 mb-4">
          Bé xếp đúng <strong className="text-[#14213D] tabular-nums">{score}/{sentences.length}</strong> câu ngữ pháp của{' '}
          {unit.code}.
        </p>
        <p className="text-amber-600 font-semibold mb-6">+{stars} ngôi sao</p>
        <button
          type="button"
          onClick={handleRestart}
          className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-medium transition-colors whitespace-nowrap ${theme.buttonBg} ${theme.buttonHover}`}
        >
          <RotateCcw size={16} />
          Làm lại
        </button>
      </div>
    );
  }

  if (!current) return null;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
        <span>
          Câu <strong className="text-[#14213D] tabular-nums">{idx + 1}</strong> /{' '}
          <span className="tabular-nums">{sentences.length}</span>
        </span>
        <span>Ghép đúng thứ tự từ</span>
      </div>
      <div className="h-2 bg-slate-200/80 rounded-full overflow-hidden mb-6">
        <div
          className={`h-full rounded-full transition-all duration-300 ${theme.barFill}`}
          style={{ width: `${Math.round(((idx + 1) / sentences.length) * 100)}%` }}
        />
      </div>

      {/* Prompt */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-5">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Xếp câu tiếng Anh cho nghĩa:</p>
            <p className="text-xl font-bold text-[#14213D]">{current.vietnamese}</p>
          </div>
          <button
            type="button"
            onClick={() => speakEnglish(current.english, { accent, rate: 0.88 })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors whitespace-nowrap"
          >
            <Volume2 size={15} />
            Nghe gợi ý
          </button>
        </div>

        {/* Answer slot */}
        <div
          className={`min-h-[76px] p-3.5 rounded-xl border-2 border-dashed flex flex-wrap items-center gap-2 transition-colors ${
            status === 'correct'
              ? 'bg-emerald-50 border-emerald-400'
              : status === 'wrong'
                ? 'bg-rose-50 border-rose-300'
                : 'bg-slate-50 border-slate-300'
          }`}
        >
          {picked.length === 0 ? (
            <span className="text-sm text-slate-400">Chạm các từ bên dưới để ghép câu…</span>
          ) : (
            picked.map((token) => (
              <button
                key={token.id}
                type="button"
                onClick={() => handleReturnToken(token)}
                className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-[#14213D] font-semibold text-base hover:bg-slate-50 transition-colors shadow-xs"
              >
                {token.text}
              </button>
            ))
          )}
        </div>

        {/* Word bank */}
        <div className="mt-4 flex flex-wrap items-center gap-2 min-h-[52px]">
          {bank.map((token) => (
            <button
              key={token.id}
              type="button"
              onClick={() => handlePickToken(token)}
              className={`px-3.5 py-2 rounded-xl border text-[#14213D] font-medium text-base transition-all hover:border-sky-400 active:scale-[0.97] ${theme.surfaceSoft} ${theme.borderSoft}`}
            >
              {token.text}
            </button>
          ))}
        </div>
      </div>

      {/* Feedback & action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm font-semibold flex items-center gap-2 min-h-[28px]">
          {status === 'correct' && (
            <>
              <CheckCircle2 size={18} className="text-emerald-600" />
              <span className="text-emerald-700">Chính xác! Rất giỏi!</span>
            </>
          )}
          {status === 'wrong' && (
            <>
              <XCircle size={18} className="text-rose-500" />
              <span className="text-rose-700">Chưa đúng thứ tự — thử sắp xếp lại nhé!</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {status !== 'correct' && (
            <>
              <button
                type="button"
                onClick={() => loadSentence(idx)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                Xếp lại
              </button>
              <button
                type="button"
                onClick={handleCheck}
                disabled={picked.length === 0 || bank.length > 0}
                className={`px-5 py-2.5 rounded-xl text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap ${theme.buttonBg} ${theme.buttonHover}`}
              >
                Kiểm tra
              </button>
            </>
          )}
          {status === 'correct' && (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14213D] hover:bg-[#1e3157] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              {idx === sentences.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'}
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
