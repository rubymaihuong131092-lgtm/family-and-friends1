import { useCallback, useEffect, useState } from 'react';
import { COLLOCATIONS_DATA, COLLOCATION_QUIZ_SETS } from '../../data/skgData';
import { UNIT1_COLLOCATIONS, UNIT1_COLLOCATION_QUIZ_SETS } from '../../data/unit1Data';
import { UNIT2_COLLOCATIONS, UNIT2_COLLOCATION_QUIZ_SETS } from '../../data/unit2Data';
import { UNIT3_COLLOCATIONS, UNIT3_COLLOCATION_QUIZ_SETS } from '../../data/unit3Data';
import { UNIT4_COLLOCATIONS, UNIT4_COLLOCATION_QUIZ_SETS } from '../../data/unit4Data';
import { UNIT5_COLLOCATIONS, UNIT5_COLLOCATION_QUIZ_SETS } from '../../data/unit5Data';
import { UNIT6_COLLOCATIONS, UNIT6_COLLOCATION_QUIZ_SETS } from '../../data/unit6Data';
import { UNIT7_COLLOCATIONS, UNIT7_COLLOCATION_QUIZ_SETS } from '../../data/unit7Data';
import { UNIT8_COLLOCATIONS, UNIT8_COLLOCATION_QUIZ_SETS } from '../../data/unit8Data';
import { UNIT9_COLLOCATIONS, UNIT9_COLLOCATION_QUIZ_SETS } from '../../data/unit9Data';
import { UNIT10_COLLOCATIONS, UNIT10_COLLOCATION_QUIZ_SETS } from '../../data/unit10Data';
import { UNIT11_COLLOCATIONS, UNIT11_COLLOCATION_QUIZ_SETS } from '../../data/unit11Data';
import { UNIT12_COLLOCATIONS, UNIT12_COLLOCATION_QUIZ_SETS } from '../../data/unit12Data';
import { UNIT13_COLLOCATIONS, UNIT13_COLLOCATION_QUIZ_SETS } from '../../data/unit13Data';
import { UNIT14_COLLOCATIONS, UNIT14_COLLOCATION_QUIZ_SETS } from '../../data/unit14Data';
import { UNIT15_COLLOCATIONS, UNIT15_COLLOCATION_QUIZ_SETS } from '../../data/unit15Data';
import type { QuizQuestion, SubMode, UnitId } from '../../types/skg';
import { playFlipSound, playPraiseSound, playWrongSound, shuffleArray, speakEn } from '../../utils/skgAudio';
import { SpeakerIcon } from './SpeakerIcon';

interface CollocationsSectionProps {
  unit: UnitId;
  subMode: SubMode;
  onSubModeChange: (m: SubMode) => void;
  onCorrect: (taskId: string, section: string, title: string, isFast: boolean) => string;
  onWrong: (taskId: string, section: string, title: string) => void;
  onComplete: (taskId: string, section: string, title: string) => void;
}

export function CollocationsSection({
  unit,
  subMode,
  onSubModeChange,
  onCorrect,
  onWrong,
  onComplete,
}: CollocationsSectionProps) {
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
  const sectionLabel = `${unitTag} · 2. STRUCTURES`;
  const dataList =
    unit === 'starter'
      ? COLLOCATIONS_DATA
      : unit === 'unit1'
        ? UNIT1_COLLOCATIONS
        : unit === 'unit2'
          ? UNIT2_COLLOCATIONS
          : unit === 'unit3'
            ? UNIT3_COLLOCATIONS
            : unit === 'unit4'
              ? UNIT4_COLLOCATIONS
              : unit === 'unit5'
                ? UNIT5_COLLOCATIONS
                : unit === 'unit6'
                  ? UNIT6_COLLOCATIONS
                  : unit === 'unit7'
                    ? UNIT7_COLLOCATIONS
                    : unit === 'unit8'
                      ? UNIT8_COLLOCATIONS
                      : unit === 'unit9'
                        ? UNIT9_COLLOCATIONS
                        : unit === 'unit10'
                          ? UNIT10_COLLOCATIONS
                          : unit === 'unit11'
                            ? UNIT11_COLLOCATIONS
                            : unit === 'unit12'
                              ? UNIT12_COLLOCATIONS
                              : unit === 'unit13'
                                ? UNIT13_COLLOCATIONS
                                : unit === 'unit14'
                                  ? UNIT14_COLLOCATIONS
                                  : UNIT15_COLLOCATIONS;
  const quizSets =
    unit === 'starter'
      ? COLLOCATION_QUIZ_SETS
      : unit === 'unit1'
        ? UNIT1_COLLOCATION_QUIZ_SETS
        : unit === 'unit2'
          ? UNIT2_COLLOCATION_QUIZ_SETS
          : unit === 'unit3'
            ? UNIT3_COLLOCATION_QUIZ_SETS
            : unit === 'unit4'
              ? UNIT4_COLLOCATION_QUIZ_SETS
              : unit === 'unit5'
                ? UNIT5_COLLOCATION_QUIZ_SETS
                : unit === 'unit6'
                  ? UNIT6_COLLOCATION_QUIZ_SETS
                  : unit === 'unit7'
                    ? UNIT7_COLLOCATION_QUIZ_SETS
                    : unit === 'unit8'
                      ? UNIT8_COLLOCATION_QUIZ_SETS
                      : unit === 'unit9'
                        ? UNIT9_COLLOCATION_QUIZ_SETS
                        : unit === 'unit10'
                          ? UNIT10_COLLOCATION_QUIZ_SETS
                          : unit === 'unit11'
                            ? UNIT11_COLLOCATION_QUIZ_SETS
                            : unit === 'unit12'
                              ? UNIT12_COLLOCATION_QUIZ_SETS
                              : unit === 'unit13'
                                ? UNIT13_COLLOCATION_QUIZ_SETS
                                : unit === 'unit14'
                                  ? UNIT14_COLLOCATION_QUIZ_SETS
                                  : UNIT15_COLLOCATION_QUIZ_SETS;

  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [setIdx, setSetIdx] = useState(0);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [wrongShake, setWrongShake] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; praise: string; en: string; vi: string } | null>(null);
  const [finished, setFinished] = useState(false);
  const [setCorrect, setSetCorrect] = useState(0);
  const [qStart, setQStart] = useState(Date.now());

  const activeSet = quizSets[setIdx] ?? quizSets[0];

  const startSet = useCallback(
    (idx: number) => {
      const target = quizSets[idx] ?? quizSets[0];
      const randomized = shuffleArray(target.questions).map((q) => ({
        ...q,
        options: shuffleArray(q.options),
      }));
      setQuestions(randomized);
      setQIdx(0);
      setSelected(null);
      setFeedback(null);
      setFinished(false);
      setSetCorrect(0);
      setQStart(Date.now());
    },
    [quizSets]
  );

  useEffect(() => {
    setFlippedIds([]);
    setSetIdx(0);
  }, [unit]);

  useEffect(() => {
    if (subMode === 'practice') {
      startSet(setIdx);
    }
  }, [setIdx, subMode, startSet]);

  const current = questions[qIdx];

  const handleChoose = (opt: string) => {
    if (selected || !current) return;
    const isFast = Date.now() - qStart < 5000;
    const taskId = `${unit}-col-set-${setIdx + 1}`;
    const title = activeSet.title;

    if (opt === current.answer) {
      setSelected(opt);
      setSetCorrect((c) => c + 1);
      const praise = onCorrect(taskId, sectionLabel, title, isFast);
      playPraiseSound(praise);
      setFeedback({
        ok: true,
        praise: `${praise} +10 pts${isFast ? ' (+5 Fast Streak!)' : ''}`,
        en: current.explanationEn,
        vi: current.explanationVi,
      });
    } else {
      onWrong(taskId, sectionLabel, title);
      playWrongSound();
      setWrongShake(opt);
      setFeedback({
        ok: false,
        praise: 'Oooop... Try again!',
        en: 'Listen carefully and check the sentence pattern.',
        vi: current.explanationVi,
      });
      setTimeout(() => setWrongShake(null), 500);
    }
  };

  const handleNext = () => {
    if (qIdx < questions.length - 1) {
      setQIdx((i) => i + 1);
      setSelected(null);
      setFeedback(null);
      setQStart(Date.now());
    } else {
      setFinished(true);
      onComplete(`${unit}-col-set-${setIdx + 1}`, sectionLabel, activeSet.title);
    }
  };

  return (
    <div className="space-y-6 animate-pop-in">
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
          1. Let’s Learn (20 Structures)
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
          2. Let’s Practice (4 Sets)
        </button>
      </div>

      {subMode === 'learn' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {dataList.map((item) => {
            const flipped = flippedIds.includes(item.id);
            return (
              <div key={item.id} className="perspective-1000 min-h-[210px]">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    playFlipSound();
                    speakEn(item.phrase, 0.92);
                    setFlippedIds((prev) =>
                      prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]
                    );
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      playFlipSound();
                      speakEn(item.phrase, 0.92);
                      setFlippedIds((prev) =>
                        prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]
                      );
                    }
                  }}
                  className={`relative w-full h-full min-h-[210px] transform-style-3d transition-transform duration-500 cursor-pointer ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                >
                  <div className="absolute inset-0 backface-hidden bg-white border-2 border-orange-200 hover:border-orange-500 rounded-2xl p-4 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-extrabold text-orange-700">{item.category}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakEn(item.phrase, 0.9);
                        }}
                        aria-label={`Listen to ${item.phrase}`}
                        className="w-9 h-9 rounded-full bg-orange-600 text-white flex items-center justify-center"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                    <div className="my-2">
                      <h3 className="text-xl font-extrabold text-stone-900 leading-snug">{item.phrase}</h3>
                      <p className="text-xs font-semibold text-orange-700 mt-1">{item.ipa}</p>
                    </div>
                    <p className="text-xs font-bold text-stone-600">{item.meaningVi}</p>
                  </div>

                  <div className="absolute inset-0 backface-hidden rotate-y-180 bg-orange-700 text-white border-2 border-orange-800 rounded-2xl p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-orange-200">Example</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakEn(item.example, 0.9);
                        }}
                        aria-label={`Listen to example for ${item.phrase}`}
                        className="w-9 h-9 rounded-full bg-white text-orange-700 flex items-center justify-center"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                    <div>
                      <p className="text-base font-bold leading-snug mb-1.5">{item.example}</p>
                      <p className="text-xs text-orange-100">{item.exampleVi}</p>
                    </div>
                    <p className="text-xs text-orange-200">{item.definitionEn}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {quizSets.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSetIdx(idx)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold border-2 transition-colors ${
                  setIdx === idx
                    ? 'bg-stone-900 text-white border-stone-900'
                    : 'bg-white text-stone-700 border-stone-300 hover:border-orange-500'
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>

          {finished ? (
            <div className="bg-white border-2 border-orange-300 rounded-3xl p-8 text-center max-w-xl mx-auto">
              <h3 className="text-3xl font-extrabold text-orange-700 mb-2">CONGRATULATIONS!</h3>
              <p className="text-lg font-bold text-stone-800 mb-5">
                You completed {activeSet.title} ({setCorrect}/{questions.length} correct on first try).
              </p>
              <button
                type="button"
                onClick={() => startSet(setIdx)}
                className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold"
              >
                Play Random Order Again
              </button>
            </div>
          ) : (
            current && (
              <div className="bg-white border-2 border-orange-200 rounded-3xl p-6 sm:p-8 max-w-3xl mx-auto">
                <div className="flex items-center justify-between text-sm font-extrabold text-orange-700 mb-3 tabular-nums">
                  <span>
                    Question {qIdx + 1} / {questions.length}
                  </span>
                  <span>Speed Streak &lt; 5s = +5 Bonus</span>
                </div>
                <div className="h-2.5 bg-orange-100 rounded-full overflow-hidden mb-5">
                  <div
                    className="h-full bg-orange-600 transition-all"
                    style={{ width: `${((qIdx + 1) / questions.length) * 100}%` }}
                  />
                </div>

                <div className="flex items-start justify-between gap-3 mb-6">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 leading-snug">
                    {current.question}
                  </h3>
                  <button
                    type="button"
                    onClick={() => speakEn(current.question, 0.92)}
                    aria-label="Read question aloud"
                    className="w-11 h-11 rounded-full bg-orange-600 text-white flex items-center justify-center shrink-0"
                  >
                    <SpeakerIcon size={20} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {current.options.map((opt) => {
                    const isPicked = selected === opt;
                    const isWrong = wrongShake === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleChoose(opt)}
                        className={`min-h-[68px] p-4 rounded-2xl border-2 text-left text-base font-extrabold transition-all ${
                          isWrong ? 'animate-shake-red bg-red-50 border-red-600 text-red-900' : ''
                        } ${
                          isPicked
                            ? 'bg-green-600 border-green-700 text-white'
                            : 'bg-orange-50/70 border-orange-200 hover:border-orange-500 text-stone-900'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {feedback && (
                  <div
                    className={`mt-5 rounded-2xl border-2 p-4 ${
                      feedback.ok
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                        : 'bg-red-50 border-red-500 text-red-950'
                    }`}
                  >
                    <p className="font-extrabold text-base">{feedback.praise}</p>
                    <p className="text-sm mt-1">{feedback.en}</p>
                    <p className="text-sm font-semibold mt-0.5">{feedback.vi}</p>
                  </div>
                )}

                {selected && (
                  <div className="mt-5 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-extrabold"
                    >
                      {qIdx === questions.length - 1 ? 'Finish Set' : 'Next Question'}
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
