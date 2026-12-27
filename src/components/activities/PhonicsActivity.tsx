import { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import type { PhonicsItem, SpeechAccent, UnitData } from '../../types';
import { UNIT_THEME_STYLES } from '../../data/theme';
import { playSoundFx, speakEnglish } from '../../utils/audio';

interface PhonicsActivityProps {
  unit: UnitData;
  accent: SpeechAccent;
  soundEnabled: boolean;
  onComplete: (stars: number) => void;
}

export function PhonicsActivity({ unit, accent, soundEnabled, onComplete }: PhonicsActivityProps) {
  const [listenedIds, setListenedIds] = useState<string[]>([]);
  const [mode, setMode] = useState<'explore' | 'check'>('explore');
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const theme = UNIT_THEME_STYLES[unit.theme];
  const items = unit.phonicsItems;
  const currentChallenge = items[challengeIdx];

  useEffect(() => {
    setListenedIds([]);
    setMode('explore');
    setChallengeIdx(0);
    setSelectedId(null);
    setCorrectCount(0);
    setFinished(false);
  }, [unit.id]);

  const handleListen = (item: PhonicsItem) => {
    speakEnglish(item.soundPrompt, { accent, rate: 0.85 });
    setListenedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
  };

  const handleStartCheck = () => {
    setMode('check');
    setChallengeIdx(0);
    setSelectedId(null);
    setCorrectCount(0);
    setFinished(false);
    if (items[0]) {
      setTimeout(() => speakEnglish(items[0].exampleWord, { accent, rate: 0.86 }), 180);
    }
  };

  const handleAnswer = (item: PhonicsItem) => {
    if (selectedId || !currentChallenge) return;
    setSelectedId(item.id);
    const isCorrect = item.id === currentChallenge.id;
    const nextCorrect = isCorrect ? correctCount + 1 : correctCount;
    if (isCorrect) {
      setCorrectCount(nextCorrect);
      playSoundFx('correct', soundEnabled);
    } else {
      playSoundFx('wrong', soundEnabled);
    }

    setTimeout(() => {
      if (challengeIdx < items.length - 1) {
        const nextIdx = challengeIdx + 1;
        setChallengeIdx(nextIdx);
        setSelectedId(null);
        speakEnglish(items[nextIdx].exampleWord, { accent, rate: 0.86 });
      } else {
        const stars = nextCorrect === items.length ? 3 : nextCorrect >= Math.ceil(items.length / 2) ? 2 : 1;
        playSoundFx('complete', soundEnabled);
        onComplete(stars);
        setFinished(true);
      }
    }, 950);
  };

  if (finished) {
    const stars = correctCount === items.length ? 3 : correctCount >= Math.ceil(items.length / 2) ? 2 : 1;
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-10 text-center max-w-xl mx-auto animate-pop-in">
        <div className="text-5xl mb-3" aria-hidden="true">🎧</div>
        <h3 className="text-2xl font-bold text-[#14213D] mb-2">Bé nghe ngữ âm giỏi quá!</h3>
        <p className="text-slate-600 mb-4">
          Đúng <strong className="text-[#14213D] tabular-nums">{correctCount}/{items.length}</strong> âm trong{' '}
          {unit.code}.
        </p>
        <p className="text-amber-600 font-semibold mb-6">+{stars} ngôi sao</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMode('explore');
              setFinished(false);
            }}
            className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            Xem lại bảng âm
          </button>
          <button
            type="button"
            onClick={handleStartCheck}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-medium transition-colors whitespace-nowrap ${theme.buttonBg} ${theme.buttonHover}`}
          >
            <RotateCcw size={16} />
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-lg font-bold text-[#14213D]">{unit.phonicsTitle}</h3>
          <p className="text-sm text-slate-600">
            {mode === 'explore'
              ? 'Chạm vào từng thẻ âm để nghe cách phát âm và từ ví dụ.'
              : `Câu ${challengeIdx + 1}/${items.length} · Nghe và chọn đúng âm tương ứng`}
          </p>
        </div>
        <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
          <button
            type="button"
            onClick={() => setMode('explore')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === 'explore' ? 'bg-white text-[#14213D] shadow-sm' : 'text-slate-600 hover:text-[#14213D]'
            }`}
          >
            Luyện nghe âm
          </button>
          <button
            type="button"
            onClick={handleStartCheck}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === 'check' ? 'bg-white text-[#14213D] shadow-sm' : 'text-slate-600 hover:text-[#14213D]'
            }`}
          >
            Bắt âm nhanh
          </button>
        </div>
      </div>

      {mode === 'explore' ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => {
              const heard = listenedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleListen(item)}
                  className={`text-left bg-white border rounded-2xl p-5 transition-all hover:border-sky-300 ${
                    heard ? 'border-emerald-300' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center justify-center min-w-[52px] h-12 px-3 rounded-xl text-2xl font-display font-bold ${theme.surfaceSoft} ${theme.textAccent}`}
                    >
                      {item.symbol}
                    </span>
                    <Volume2 size={18} className={heard ? 'text-emerald-600' : 'text-slate-400'} />
                  </div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="text-3xl" aria-hidden="true">{item.emoji}</span>
                    <div>
                      <p className="font-bold text-[#14213D]">{item.exampleWord}</p>
                      <p className="text-xs text-slate-500">
                        {item.soundHint} · {item.exampleVi}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">
                    Thêm: {item.extraWords.join(' · ')}
                  </p>
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handleStartCheck}
              className={`px-6 py-3 rounded-xl text-white font-semibold transition-colors whitespace-nowrap ${theme.buttonBg} ${theme.buttonHover}`}
            >
              Làm bài kiểm tra Bắt âm
            </button>
          </div>
        </>
      ) : (
        currentChallenge && (
          <div>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center mb-5">
              <p className="text-sm text-slate-500 mb-3">Nhấn để nghe từ tiếng Anh và chọn đúng thẻ âm</p>
              <button
                type="button"
                onClick={() => speakEnglish(currentChallenge.exampleWord, { accent, rate: 0.85 })}
                className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold whitespace-nowrap ${theme.buttonBg} ${theme.buttonHover}`}
              >
                <Volume2 size={20} />
                Nghe từ gợi ý
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {items.map((item) => {
                const picked = selectedId === item.id;
                const isAnswer = item.id === currentChallenge.id;
                let style = 'bg-white border-slate-200 hover:border-sky-300';
                if (selectedId) {
                  if (isAnswer) style = 'bg-emerald-50 border-emerald-400';
                  else if (picked) style = 'bg-rose-50 border-rose-300';
                  else style = 'bg-white border-slate-200 opacity-60';
                }
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleAnswer(item)}
                    disabled={Boolean(selectedId)}
                    className={`p-4 rounded-2xl border-2 flex items-center justify-between gap-3 transition-all ${style}`}
                  >
                    <div className="flex items-center gap-3.5 text-left">
                      <span className="text-3xl" aria-hidden="true">{item.emoji}</span>
                      <div>
                        <p className="text-xl font-display font-bold text-[#14213D]">{item.symbol}</p>
                        <p className="text-sm text-slate-600">{item.exampleVi}</p>
                      </div>
                    </div>
                    {selectedId && isAnswer && <CheckCircle2 size={22} className="text-emerald-600 shrink-0" />}
                    {selectedId && picked && !isAnswer && <XCircle size={22} className="text-rose-500 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )
      )}
    </div>
  );
}
