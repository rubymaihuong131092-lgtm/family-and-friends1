import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, Snail, Volume2, XCircle, ArrowRight } from 'lucide-react';
import type { SpeechAccent, UnitData, VocabWord } from '../../types';
import { UNIT_THEME_STYLES } from '../../data/theme';
import { playSoundFx, speakEnglish } from '../../utils/audio';

interface ListeningQuizActivityProps {
  unit: UnitData;
  accent: SpeechAccent;
  soundEnabled: boolean;
  onComplete: (stars: number) => void;
}

interface QuizQuestion {
  target: VocabWord;
  options: VocabWord[];
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildQuestions(words: VocabWord[]): QuizQuestion[] {
  const pool = shuffle(words).slice(0, Math.min(8, words.length));
  return pool.map((target) => {
    const distractors = shuffle(words.filter((w) => w.id !== target.id)).slice(0, 3);
    return {
      target,
      options: shuffle([target, ...distractors]),
    };
  });
}

export function ListeningQuizActivity({ unit, accent, soundEnabled, onComplete }: ListeningQuizActivityProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => buildQuestions(unit.vocabulary));
  const [qIndex, setQIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const theme = UNIT_THEME_STYLES[unit.theme];
  const current = questions[qIndex];

  const resetQuiz = useCallback(() => {
    const next = buildQuestions(unit.vocabulary);
    setQuestions(next);
    setQIndex(0);
    setSelectedId(null);
    setScore(0);
    setFinished(false);
    if (next[0]) {
      setTimeout(() => speakEnglish(next[0].target.word, { accent, rate: 0.9 }), 180);
    }
  }, [accent, unit.vocabulary]);

  useEffect(() => {
    resetQuiz();
  }, [unit.id, resetQuiz]);

  const handleSelect = (option: VocabWord) => {
    if (selectedId || !current) return;
    setSelectedId(option.id);
    if (option.id === current.target.id) {
      setScore((s) => s + 1);
      playSoundFx('correct', soundEnabled);
    } else {
      playSoundFx('wrong', soundEnabled);
      speakEnglish(current.target.word, { accent, rate: 0.85 });
    }
  };

  const handleNext = () => {
    if (qIndex < questions.length - 1) {
      const nextIdx = qIndex + 1;
      setQIndex(nextIdx);
      setSelectedId(null);
      const nextTarget = questions[nextIdx]?.target;
      if (nextTarget) {
        setTimeout(() => speakEnglish(nextTarget.word, { accent, rate: 0.9 }), 140);
      }
    } else {
      const ratio = score / questions.length;
      const stars = ratio >= 0.85 ? 3 : ratio >= 0.55 ? 2 : 1;
      playSoundFx('complete', soundEnabled);
      onComplete(stars);
      setFinished(true);
    }
  };

  if (finished) {
    const ratio = score / questions.length;
    const stars = ratio >= 0.85 ? 3 : ratio >= 0.55 ? 2 : 1;
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-10 text-center max-w-xl mx-auto animate-pop-in">
        <div className="text-5xl mb-3" aria-hidden="true">{stars === 3 ? '🏆' : stars === 2 ? '👏' : '💪'}</div>
        <h3 className="text-2xl font-bold text-[#14213D] mb-2">
          {stars === 3 ? 'Tuyệt vời! Bé nghe rất chuẩn!' : stars === 2 ? 'Làm tốt lắm!' : 'Cố gắng thêm chút nữa nhé!'}
        </h3>
        <p className="text-slate-600 mb-5">
          Bé trả lời đúng{' '}
          <strong className="text-[#14213D] tabular-nums">{score}/{questions.length}</strong> câu hỏi nghe trong {unit.code}.
        </p>
        <p className="text-amber-600 font-semibold mb-6">+{stars} ngôi sao</p>
        <button
          type="button"
          onClick={resetQuiz}
          className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-medium transition-colors whitespace-nowrap ${theme.buttonBg} ${theme.buttonHover}`}
        >
          <RotateCcw size={16} />
          Chơi lại
        </button>
      </div>
    );
  }

  if (!current) return null;

  const isCorrect = selectedId === current.target.id;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
        <span>
          Câu <strong className="text-[#14213D] tabular-nums">{qIndex + 1}</strong> /{' '}
          <span className="tabular-nums">{questions.length}</span>
        </span>
        <span>
          Điểm đúng: <strong className="text-emerald-700 tabular-nums">{score}</strong>
        </span>
      </div>
      <div className="h-2 bg-slate-200/80 rounded-full overflow-hidden mb-6">
        <div
          className={`h-full rounded-full transition-all duration-300 ${theme.barFill}`}
          style={{ width: `${Math.round(((qIndex + 1) / questions.length) * 100)}%` }}
        />
      </div>

      {/* Audio prompt box */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 text-center mb-5">
        <p className="text-sm font-medium text-slate-500 mb-4">
          Nghe kỹ từ tiếng Anh và chọn đáp án đúng
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => speakEnglish(current.target.word, { accent, rate: 0.9 })}
            className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-white text-base font-semibold transition-transform active:scale-[0.98] whitespace-nowrap ${theme.buttonBg} ${theme.buttonHover}`}
          >
            <Volume2 size={20} />
            Nghe lại từ
          </button>
          <button
            type="button"
            onClick={() => speakEnglish(current.target.word, { accent, rate: 0.58 })}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium transition-colors whitespace-nowrap"
          >
            <Snail size={18} />
            Đọc chậm
          </button>
        </div>
        {selectedId && (
          <p className="mt-4 text-sm text-slate-600">
            Từ đúng: <strong className="text-[#14213D]">{current.target.word}</strong> ({current.target.vietnamese})
          </p>
        )}
      </div>

      {/* 4 options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {current.options.map((opt) => {
          const picked = selectedId === opt.id;
          const isAnswer = opt.id === current.target.id;

          let cardClass = 'bg-white border-slate-200 hover:border-sky-300 hover:bg-sky-50/40 text-[#14213D]';
          if (selectedId) {
            if (isAnswer) {
              cardClass = 'bg-emerald-50 border-emerald-400 text-emerald-900';
            } else if (picked && !isAnswer) {
              cardClass = 'bg-rose-50 border-rose-300 text-rose-900';
            } else {
              cardClass = 'bg-white border-slate-200 text-slate-400 opacity-70';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt)}
              disabled={Boolean(selectedId)}
              className={`min-h-[96px] p-4 rounded-2xl border-2 text-left flex items-center gap-4 transition-all duration-150 ${cardClass}`}
            >
              <span
                className="w-14 h-14 shrink-0 rounded-xl bg-slate-50 flex items-center justify-center text-3xl"
                aria-hidden="true"
              >
                {opt.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-lg font-semibold leading-snug">{opt.vietnamese}</p>
                {selectedId && (
                  <p className="text-sm opacity-80 truncate">{opt.word}</p>
                )}
              </div>
              {selectedId && isAnswer && <CheckCircle2 size={22} className="shrink-0 text-emerald-600" />}
              {selectedId && picked && !isAnswer && <XCircle size={22} className="shrink-0 text-rose-500" />}
            </button>
          );
        })}
      </div>

      {/* Feedback & Next */}
      {selectedId && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 animate-pop-in">
          <div className="flex items-center gap-2.5 text-sm font-semibold">
            {isCorrect ? (
              <>
                <CheckCircle2 size={20} className="text-emerald-600" />
                <span className="text-emerald-700">Chính xác! Bé giỏi quá!</span>
              </>
            ) : (
              <>
                <XCircle size={20} className="text-rose-500" />
                <span className="text-rose-700">Chưa đúng rồi — đáp án là “{current.target.vietnamese}”</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#14213D] hover:bg-[#1e3157] text-white text-sm font-medium transition-colors whitespace-nowrap"
          >
            {qIndex === questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'}
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
