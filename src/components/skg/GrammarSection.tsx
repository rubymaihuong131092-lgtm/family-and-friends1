import { useCallback, useEffect, useState } from 'react';
import { GRAMMAR_QUIZ_SETS, SKG_PHOTOS } from '../../data/skgData';
import { UNIT1_GRAMMAR_QUIZ_SETS } from '../../data/unit1Data';
import { UNIT2_GRAMMAR_BANNER, UNIT2_GRAMMAR_QUIZ_SETS } from '../../data/unit2Data';
import { UNIT3_GRAMMAR_BANNER, UNIT3_GRAMMAR_QUIZ_SETS } from '../../data/unit3Data';
import { UNIT4_GRAMMAR_BANNER, UNIT4_GRAMMAR_QUIZ_SETS } from '../../data/unit4Data';
import { UNIT5_GRAMMAR_BANNER, UNIT5_GRAMMAR_QUIZ_SETS } from '../../data/unit5Data';
import { UNIT6_GRAMMAR_BANNER, UNIT6_GRAMMAR_QUIZ_SETS } from '../../data/unit6Data';
import { UNIT7_GRAMMAR_BANNER, UNIT7_GRAMMAR_QUIZ_SETS } from '../../data/unit7Data';
import { UNIT8_GRAMMAR_BANNER, UNIT8_GRAMMAR_QUIZ_SETS } from '../../data/unit8Data';
import { UNIT9_GRAMMAR_BANNER, UNIT9_GRAMMAR_QUIZ_SETS } from '../../data/unit9Data';
import { UNIT10_GRAMMAR_BANNER, UNIT10_GRAMMAR_QUIZ_SETS } from '../../data/unit10Data';
import { UNIT11_GRAMMAR_BANNER, UNIT11_GRAMMAR_QUIZ_SETS } from '../../data/unit11Data';
import { UNIT12_GRAMMAR_BANNER, UNIT12_GRAMMAR_QUIZ_SETS } from '../../data/unit12Data';
import { UNIT13_GRAMMAR_BANNER, UNIT13_GRAMMAR_QUIZ_SETS } from '../../data/unit13Data';
import { UNIT14_GRAMMAR_BANNER, UNIT14_GRAMMAR_QUIZ_SETS } from '../../data/unit14Data';
import { UNIT15_GRAMMAR_BANNER, UNIT15_GRAMMAR_QUIZ_SETS } from '../../data/unit15Data';
import type { QuizQuestion, SubMode, UnitId } from '../../types/skg';
import { playPraiseSound, playWrongSound, shuffleArray, speakEn } from '../../utils/skgAudio';
import { SpeakerIcon } from './SpeakerIcon';

interface GrammarSectionProps {
  unit: UnitId;
  subMode: SubMode;
  onSubModeChange: (m: SubMode) => void;
  onCorrect: (taskId: string, section: string, title: string, isFast: boolean) => string;
  onWrong: (taskId: string, section: string, title: string) => void;
  onComplete: (taskId: string, section: string, title: string) => void;
}

export function GrammarSection({
  unit,
  subMode,
  onSubModeChange,
  onCorrect,
  onWrong,
  onComplete,
}: GrammarSectionProps) {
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
  const sectionLabel = `${unitTag} · 3. GRAMMAR`;
  const quizSets =
    unit === 'starter'
      ? GRAMMAR_QUIZ_SETS
      : unit === 'unit1'
        ? UNIT1_GRAMMAR_QUIZ_SETS
        : unit === 'unit2'
          ? UNIT2_GRAMMAR_QUIZ_SETS
          : unit === 'unit3'
            ? UNIT3_GRAMMAR_QUIZ_SETS
            : unit === 'unit4'
              ? UNIT4_GRAMMAR_QUIZ_SETS
              : unit === 'unit5'
                ? UNIT5_GRAMMAR_QUIZ_SETS
                : unit === 'unit6'
                  ? UNIT6_GRAMMAR_QUIZ_SETS
                  : unit === 'unit7'
                    ? UNIT7_GRAMMAR_QUIZ_SETS
                    : unit === 'unit8'
                      ? UNIT8_GRAMMAR_QUIZ_SETS
                      : unit === 'unit9'
                        ? UNIT9_GRAMMAR_QUIZ_SETS
                        : unit === 'unit10'
                          ? UNIT10_GRAMMAR_QUIZ_SETS
                          : unit === 'unit11'
                            ? UNIT11_GRAMMAR_QUIZ_SETS
                            : unit === 'unit12'
                              ? UNIT12_GRAMMAR_QUIZ_SETS
                              : unit === 'unit13'
                                ? UNIT13_GRAMMAR_QUIZ_SETS
                                : unit === 'unit14'
                                  ? UNIT14_GRAMMAR_QUIZ_SETS
                                  : UNIT15_GRAMMAR_QUIZ_SETS;

  const [setIdx, setSetIdx] = useState(0);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [wrongShake, setWrongShake] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; title: string; en: string; vi: string } | null>(null);
  const [finished, setFinished] = useState(false);
  const [qStart, setQStart] = useState(Date.now());

  const activeSet = quizSets[setIdx] ?? quizSets[0];

  const startSet = useCallback(
    (idx: number) => {
      const target = quizSets[idx] ?? quizSets[0];
      setQuestions(
        shuffleArray(target.questions).map((q) => ({
          ...q,
          options: shuffleArray(q.options),
        }))
      );
      setQIdx(0);
      setSelected(null);
      setFeedback(null);
      setFinished(false);
      setQStart(Date.now());
    },
    [quizSets]
  );

  useEffect(() => {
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
    const taskId = `${unit}-gr-set-${setIdx + 1}`;
    const title = activeSet.title;

    if (opt === current.answer) {
      setSelected(opt);
      const praise = onCorrect(taskId, sectionLabel, title, isFast);
      playPraiseSound(praise);
      setFeedback({
        ok: true,
        title: `${praise} +10 pts${isFast ? ' (+5 Speed Streak!)' : ''}`,
        en: current.explanationEn,
        vi: current.explanationVi,
      });
    } else {
      onWrong(taskId, sectionLabel, title);
      playWrongSound();
      setWrongShake(opt);
      setFeedback({
        ok: false,
        title: 'Oooop... Try again!',
        en: 'Review the grammar formula in Let’s Learn and try another choice.',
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
      onComplete(`${unit}-gr-set-${setIdx + 1}`, sectionLabel, activeSet.title);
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
          1. Grammar Infographic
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
          2. Practice (4 Sets × 10 Questions)
        </button>
      </div>

      {subMode === 'learn' ? (
        unit === 'starter' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-52 bg-orange-100">
              <img
                src={SKG_PHOTOS.greetingFriends}
                alt="Happy students waving hello in courtyard"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Starter Unit: Hello!
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Greetings, Personal Info, Numbers 1–10, Colours
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Chào hỏi, giới thiệu tên, hỏi và trả lời tuổi, đếm 1–10 và nhận biết màu sắc cơ bản.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    label: '1. Greetings & Feelings',
                    formula: "Hello / Goodbye / How are you? → I'm fine, thank you.",
                    ex: 'How are you? I’m fine, thank you.',
                    vi: 'Xin chào / Tạm biệt / Bạn khỏe không? → Mình khỏe, cảm ơn bạn.',
                  },
                  {
                    label: '2. Asking & Saying Your Name',
                    formula: "What's your name? → My name's [Name].",
                    ex: "Hello! What's your name? My name's Rosy.",
                    vi: 'Tên bạn là gì? → Tên mình là Rosy.',
                  },
                  {
                    label: '3. Asking & Saying Your Age',
                    formula: "How old are you? → I'm [Age].",
                    ex: "How old are you? I'm seven.",
                    vi: 'Bạn bao nhiêu tuổi? → Mình bảy tuổi.',
                  },
                  {
                    label: '4. Numbers & Colours',
                    formula: "It's [number / colour].",
                    ex: "It's seven. It's bright red.",
                    vi: 'Nó là số bảy. Nó có màu đỏ tươi.',
                  },
                ].map((row, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-orange-50 border-2 border-orange-200 p-5 flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-orange-600 mb-1">
                          {row.label}
                        </p>
                        <p className="font-extrabold text-orange-950 text-lg leading-snug">
                          {row.formula}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(row.ex, 0.9)}
                        aria-label={`Listen to ${row.ex}`}
                        className="w-10 h-10 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={17} />
                      </button>
                    </div>
                    <div className="pt-2 border-t border-orange-200/80">
                      <p className="text-sm font-bold text-stone-800">Example: {row.ex}</p>
                      <p className="text-xs font-medium text-stone-600 mt-0.5">{row.vi}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ) : unit === 'unit1' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-52 bg-stone-100">
              <img
                src={SKG_PHOTOS.classroomObjects}
                alt="Real classroom objects: blue folder, pen, eraser, ruler, pencil, notebook"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 1: What’s this?
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Singular Classroom Objects (a / an)
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Hỏi và trả lời để nhận biết các đồ dùng học tập hoặc vật dụng số ít xung quanh.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5 flex flex-col justify-center">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-600 mb-1">
                    Question Formula (Câu hỏi)
                  </p>
                  <p className="text-xl font-extrabold text-orange-950">What + ’s + this?</p>
                  <p className="text-sm font-semibold text-stone-600 mt-1">Đây là cái gì?</p>
                </div>
                <div className="rounded-2xl bg-green-50 border-2 border-green-300 p-5 flex flex-col justify-center">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-1">
                    Answer Formula (Câu trả lời)
                  </p>
                  <p className="text-xl font-extrabold text-green-950">
                    It + ’s + a / an + [singular noun].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-1">Đó là một [đồ vật số ít].</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-600 text-white p-5">
                  <p className="text-3xl font-extrabold mb-1">AN</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Dùng trước nguyên âm (vowels):{' '}
                    <span className="text-xl font-extrabold tracking-wide ml-1">a · e · i · o · u</span>
                  </p>
                  <p className="text-sm mt-2 text-green-100 font-semibold">
                    Ví dụ: an eraser, an apple
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-3xl font-extrabold mb-1">A</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Dùng trước phụ âm (consonants):{' '}
                    <span className="text-lg font-extrabold ml-1">b, c, d, p, f, r...</span>
                  </p>
                  <p className="text-sm mt-2 text-orange-100 font-semibold">
                    Ví dụ: a pen, a blue folder
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { en: "What's this? It's a pen.", vi: 'Đây là cái gì? Nó là cây bút mực.' },
                    { en: "What's this? It's an eraser.", vi: 'Đây là cái gì? Nó là cục tẩy.' },
                    { en: "What's this? It's a blue folder.", vi: 'Đây là cái gì? Nó là bìa kẹp màu xanh.' },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit2' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-56 bg-orange-100">
              <img
                src={UNIT2_GRAMMAR_BANNER}
                alt="Happy children playing with teddy bear, doll, ball, toy car and wooden toy box"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 2: Playtime!
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Possessive Adjectives (my / your) &amp; Yes/No Questions
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Thể hiện sự sở hữu đối với đồ chơi và hỏi/trả lời xác nhận chủ sở hữu.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5 flex flex-col justify-center">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-600 mb-1">
                    Statement Formula (Câu khẳng định)
                  </p>
                  <p className="text-xl font-extrabold text-orange-950">
                    This + is + my / your + [singular noun].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-1">
                    Đây là [đồ vật] của mình / của bạn.
                  </p>
                </div>
                <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 flex flex-col justify-center">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700 mb-1">
                    Question Formula (Câu hỏi Yes/No)
                  </p>
                  <p className="text-xl font-extrabold text-amber-950">
                    Is + this + your + [singular noun]?
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-1">
                    Đây có phải [đồ vật] của bạn không?
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-600 text-white p-5">
                  <p className="text-3xl font-extrabold mb-1">Yes, it is.</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Trả lời đồng ý (Đúng rồi, phải).
                  </p>
                  <p className="text-xs mt-2 text-green-100 font-semibold">
                    Lưu ý: Không viết tắt thành &ldquo;Yes, it&rsquo;s.&rdquo;
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-3xl font-extrabold mb-1">No, it isn&rsquo;t.</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Trả lời phủ định (Không, không phải).
                  </p>
                  <p className="text-xs mt-2 text-orange-100 font-semibold">
                    Mẹo nhớ: isn&rsquo;t = is not
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: 'This is your doll and this is my ball.',
                      vi: 'Đây là búp bê của bạn và đây là quả bóng của mình.',
                    },
                    {
                      en: 'Is this your teddy? Yes, it is.',
                      vi: 'Đây có phải gấu bông của bạn không? Đúng rồi.',
                    },
                    {
                      en: "Is this your kite? No, it isn't.",
                      vi: 'Đây có phải con diều của bạn không? Không phải.',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit3' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-56 bg-orange-100">
              <img
                src={UNIT3_GRAMMAR_BANNER}
                alt="Happy students in classroom pointing to nose and raising both arms"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 3: This is my nose!
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Singular vs. Plural Body Parts (This is... / These are...)
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Phân biệt và chỉ các bộ phận cơ thể số ít (dùng <b>This is</b>) và số nhiều (dùng <b>These are</b>).
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-600 text-white p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-green-100 mb-1">
                    Singular (Số ít — 1 bộ phận)
                  </p>
                  <p className="text-2xl font-extrabold mb-1">This is my + [noun].</p>
                  <p className="text-sm font-semibold text-green-100">
                    Dùng với: nose, face, mouth, body, foot (1 bàn chân)
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-100 mb-1">
                    Plural (Số nhiều — 2+ bộ phận)
                  </p>
                  <p className="text-2xl font-extrabold mb-1">These are my + [plural noun].</p>
                  <p className="text-sm font-semibold text-orange-100">
                    Dùng với: arms, legs, eyes, ears, hands, fingers, toes, <b>feet</b>
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 text-center">
                <p className="text-sm sm:text-base font-extrabold text-amber-950">
                  Mẹo ghi nhớ bất quy tắc: <span className="text-green-700">1 foot (1 bàn chân)</span> →{' '}
                  <span className="text-orange-700">2 feet (2 bàn chân)</span> · Không thêm &ldquo;-s&rdquo;!
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: 'This is my nose and this is my face.',
                      vi: 'Đây là mũi của mình và đây là khuôn mặt mình.',
                    },
                    {
                      en: 'These are my arms and these are my legs.',
                      vi: 'Đây là những cánh tay và đôi chân của mình.',
                    },
                    {
                      en: 'These are my ten fingers.',
                      vi: 'Đây là mười ngón tay của mình.',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit4' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-56 bg-orange-100">
              <img
                src={UNIT4_GRAMMAR_BANNER}
                alt="Friendly community helpers: teacher, doctor, nurse, fireman, pilot, policeman"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 4: He&rsquo;s a hero
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Identifying Jobs (He’s / She’s a... &amp; Is he / she a...?)
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Giới thiệu nghề nghiệp của người khác và hỏi/trả lời xác nhận nghề nghiệp.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5 flex flex-col justify-center">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-600 mb-1">
                    Statement Formula (Câu khẳng định)
                  </p>
                  <p className="text-xl font-extrabold text-orange-950">
                    He / She + ’s + a / an + [job].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-1">
                    Chú ấy / Cô ấy là một [nghề nghiệp].
                  </p>
                </div>
                <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 flex flex-col justify-center">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700 mb-1">
                    Question Formula (Câu hỏi Yes/No)
                  </p>
                  <p className="text-xl font-extrabold text-amber-950">
                    Is + he / she + a / an + [job]?
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-1">
                    Chú ấy / Cô ấy có phải [nghề nghiệp] không?
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-600 text-white p-5">
                  <p className="text-3xl font-extrabold mb-1">Yes, he / she is.</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Trả lời đồng ý (Đúng rồi, chú ấy / cô ấy là vậy).
                  </p>
                  <p className="text-xs mt-2 text-green-100 font-semibold">
                    Lưu ý: Không viết tắt thành &ldquo;Yes, he’s.&rdquo; / &ldquo;Yes, she’s.&rdquo;
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-3xl font-extrabold mb-1">No, he / she isn’t.</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Trả lời phủ định (Không phải).
                  </p>
                  <p className="text-xs mt-2 text-orange-100 font-semibold">
                    Mẹo nhớ: He’s = He is · She’s = She is · isn’t = is not
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: "He's a doctor and she's a nurse.",
                      vi: 'Chú ấy là bác sĩ và cô ấy là y tá.',
                    },
                    {
                      en: 'Is she a teacher? Yes, she is.',
                      vi: 'Cô ấy có phải giáo viên không? Đúng rồi.',
                    },
                    {
                      en: "Is he a pilot? No, he isn't. He's a fireman.",
                      vi: 'Chú ấy có phải phi công không? Không phải. Chú ấy là lính cứu hỏa.',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit5' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-56 bg-orange-100">
              <img
                src={UNIT5_GRAMMAR_BANNER}
                alt="Sunny park playground with ball under tree, slide, see-saw, swing, climbing frame and goal net"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 5: Where’s the ball?
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Prepositions of Place (in, on, under) &amp; Where’s...?
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Hỏi vị trí của đồ vật và mô tả cụ thể vị trí ở trong (<b>in</b>), trên (<b>on</b>), hay dưới (<b>under</b>).
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5 flex flex-col justify-center">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-600 mb-1">
                    Question Formula (Câu hỏi vị trí)
                  </p>
                  <p className="text-xl font-extrabold text-orange-950">
                    Where + ’s + the + [singular noun]?
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-1">
                    [Đồ vật] đang ở đâu? (Where’s = Where is)
                  </p>
                </div>
                <div className="rounded-2xl bg-green-50 border-2 border-green-300 p-5 flex flex-col justify-center">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-1">
                    Answer Formula (Câu trả lời vị trí)
                  </p>
                  <p className="text-xl font-extrabold text-green-950">
                    It + ’s + in / on / under + the + [noun].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-1">
                    Nó ở trong / trên / dưới [đồ vật].
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-sky-600 text-white p-5">
                  <p className="text-3xl font-extrabold mb-1">IN</p>
                  <p className="text-sm font-bold leading-relaxed">Ở bên trong (enclosed inside).</p>
                  <p className="text-xs mt-2 text-sky-100 font-semibold">
                    VD: in the bag · in the net · in the pool
                  </p>
                </div>
                <div className="rounded-2xl bg-green-600 text-white p-5">
                  <p className="text-3xl font-extrabold mb-1">ON</p>
                  <p className="text-sm font-bold leading-relaxed">Ở bên trên bề mặt (on top of).</p>
                  <p className="text-xs mt-2 text-green-100 font-semibold">
                    VD: on the slide · on the table · on the swing
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-3xl font-extrabold mb-1">UNDER</p>
                  <p className="text-sm font-bold leading-relaxed">Ở bên dưới (lower position).</p>
                  <p className="text-xs mt-2 text-orange-100 font-semibold">
                    VD: under the tree · under the chair
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: "Where's the ball? It's under the tree.",
                      vi: 'Quả bóng ở đâu? Nó ở dưới gốc cây.',
                    },
                    {
                      en: "Where's the frisbee? It's in the net.",
                      vi: 'Đĩa bay ở đâu? Nó ở trong lưới.',
                    },
                    {
                      en: "Where's the doll? It's on the slide.",
                      vi: 'Con búp bê ở đâu? Nó ở trên cầu trượt.',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit6' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-56 bg-orange-100">
              <img
                src={UNIT6_GRAMMAR_BANNER}
                alt="Happy extended family together: mum with book, dad wearing straw hat, grandma with red umbrella, grandpa and boy hugging teddy bear"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 6: Billy’s teddy!
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Possessive ’s (Mum’s book, Billy’s teddy)
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Diễn tả quyền sở hữu gắn với tên người hoặc danh từ chỉ người thân bằng dấu <b>’s</b>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5 flex flex-col justify-center">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-600 mb-1">
                    Structure Formula (Công thức sở hữu cách)
                  </p>
                  <p className="text-xl font-extrabold text-orange-950">
                    [Name / Person] + ’s + [noun].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-1">
                    [Đồ vật] của [ai đó]. (VD: Mum’s book, Billy’s teddy)
                  </p>
                </div>
                <div className="rounded-2xl bg-green-50 border-2 border-green-300 p-5 flex flex-col justify-center">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-1">
                    Statement Formula (Mẫu câu giới thiệu)
                  </p>
                  <p className="text-xl font-extrabold text-green-950">
                    It + ’s + [Name]’s + [noun].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-1">
                    Đó là [đồ vật] của [ai đó].
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-600 text-white p-5">
                  <p className="text-2xl sm:text-3xl font-extrabold mb-1">PERSON + ’s</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Người sở hữu luôn đứng <b>TRƯỚC</b> đồ vật.
                  </p>
                  <p className="text-xs mt-2 text-green-100 font-semibold">
                    Đúng: Grandma’s umbrella · Dad’s hat · Mum’s book
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-2xl sm:text-3xl font-extrabold mb-1">PHÂN BIỆT ’s</p>
                  <p className="text-sm font-bold leading-relaxed">
                    <b>It’s</b> = It is (Nó là) · <b>Billy’s</b> = của Billy.
                  </p>
                  <p className="text-xs mt-2 text-orange-100 font-semibold">
                    VD: It’s Billy’s teddy. (Đó là gấu bông của Billy.)
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: "This is Mum's book and this is Billy's teddy.",
                      vi: 'Đây là quyển sách của mẹ và đây là gấu bông của Billy.',
                    },
                    {
                      en: "It's Grandma's umbrella.",
                      vi: 'Đó là cái ô của bà.',
                    },
                    {
                      en: "Look at Dad's hat!",
                      vi: 'Hãy nhìn cái mũ của bố kìa!',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit7' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-56 bg-orange-100">
              <img
                src={UNIT7_GRAMMAR_BANNER}
                alt="Sunny bedroom wardrobe with pink dress, white socks, green and orange T-shirt, blue trousers, orange shorts, pink cardigan and black shoes"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 7: Are these his trousers?
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Possessive Adjectives (his / her) with Plural Clothes
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Mô tả quần áo thuộc sở hữu nam (<b>his</b>) hoặc nữ (<b>her</b>) và hỏi đáp câu hỏi số nhiều.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5 flex flex-col justify-center">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-600 mb-1">
                    Statement Formula (Câu khẳng định)
                  </p>
                  <p className="text-lg sm:text-xl font-extrabold text-orange-950 leading-snug">
                    This is her / his [singular].
                    <br />
                    These are her / his [plural].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-1">
                    Số ít dùng <b>This is</b> · Số nhiều dùng <b>These are</b>.
                  </p>
                </div>
                <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 flex flex-col justify-center">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700 mb-1">
                    Question Formula (Câu hỏi Yes/No số nhiều)
                  </p>
                  <p className="text-lg sm:text-xl font-extrabold text-amber-950 leading-snug">
                    Are + these + his / her + [plural noun]?
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-1">
                    Đây có phải [quần áo số nhiều] của cậu ấy / bạn ấy không?
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-sky-600 text-white p-5">
                  <p className="text-2xl sm:text-3xl font-extrabold mb-1">HIS (Nam)</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Dùng cho bạn trai / bố / ông (của anh ấy, cậu ấy).
                  </p>
                  <p className="text-xs mt-2 text-sky-100 font-semibold">
                    VD: his T-shirt · his shorts · his trousers
                  </p>
                </div>
                <div className="rounded-2xl bg-rose-600 text-white p-5">
                  <p className="text-2xl sm:text-3xl font-extrabold mb-1">HER (Nữ)</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Dùng cho bạn gái / mẹ / bà (của cô ấy, bạn ấy).
                  </p>
                  <p className="text-xs mt-2 text-rose-100 font-semibold">
                    VD: her dress · her cardigan · her white socks
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-600 text-white p-5">
                  <p className="text-2xl sm:text-3xl font-extrabold mb-1">Yes, they are.</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Trả lời đồng ý cho đồ vật / quần áo số nhiều.
                  </p>
                  <p className="text-xs mt-2 text-green-100 font-semibold">
                    Không viết tắt thành &ldquo;Yes, they’re.&rdquo;
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-2xl sm:text-3xl font-extrabold mb-1">No, they aren’t.</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Trả lời phủ định cho đồ vật / quần áo số nhiều.
                  </p>
                  <p className="text-xs mt-2 text-orange-100 font-semibold">
                    Mẹo nhớ: aren’t = are not · shoes, socks, shorts, trousers luôn số nhiều!
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: 'This is her dress and these are his shorts.',
                      vi: 'Đây là váy liền của bạn gái ấy và đây là quần đùi của bạn trai ấy.',
                    },
                    {
                      en: 'Are these her socks? Yes, they are.',
                      vi: 'Đây có phải đôi tất của bạn ấy không? Đúng rồi.',
                    },
                    {
                      en: "Are these his trousers? No, they aren't. They're my shorts!",
                      vi: 'Đây có phải quần dài của cậu ấy không? Không phải. Chúng là quần đùi của mình!',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit8' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-60 bg-orange-100">
              <img
                src={UNIT8_GRAMMAR_BANNER}
                alt="Cutaway dollhouse showing kitchen with grandma, dining room, living room, upstairs bedroom and bathroom, and dad playing with boy in sunny garden"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 8: Where’s Grandma?
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Asking about Location in the House (Is she in...? / Where are...?)
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Hỏi và trả lời về vị trí của các thành viên gia đình ở các phòng trong nhà.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-600 mb-1">
                    Singular Question (1 người)
                  </p>
                  <p className="text-base sm:text-lg font-extrabold text-orange-950 leading-snug">
                    Is + he / she + in + the + [room]?
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    → <b>Yes, he / she is.</b>
                    <br />→ <b>No, he / she isn’t.</b>
                  </p>
                </div>
                <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-amber-700 mb-1">
                    Plural Wh-Question (2+ người)
                  </p>
                  <p className="text-base sm:text-lg font-extrabold text-amber-950 leading-snug">
                    Where + are + [plural names]?
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    → <b>They’re + in + the + [room].</b>
                  </p>
                </div>
                <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-sky-700 mb-1">
                    Plural Yes/No Question
                  </p>
                  <p className="text-base sm:text-lg font-extrabold text-sky-950 leading-snug">
                    Are + they + in + the + [room]?
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    → <b>Yes, they are.</b>
                    <br />→ <b>No, they aren’t.</b>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-600 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">IN THE [ROOM]</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Dùng <b>in</b> cho các phòng trong nhà và khu vườn.
                  </p>
                  <p className="text-xs mt-2 text-green-100 font-semibold">
                    VD: in the kitchen · in the dining room · in the garden
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">UPSTAIRS / DOWNSTAIRS</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Không dùng &ldquo;in&rdquo; trước <b>upstairs</b>, <b>downstairs</b>, <b>next door</b>.
                  </p>
                  <p className="text-xs mt-2 text-orange-100 font-semibold">
                    VD: The bathroom is upstairs. · Grandma is downstairs.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: "Is she in the kitchen? No, she isn't. She's in the dining room.",
                      vi: 'Bà có ở trong bếp không? Không. Bà đang ở trong phòng ăn.',
                    },
                    {
                      en: "Where are Dad and Billy? They're in the garden.",
                      vi: 'Bố và Billy đang ở đâu? Họ đang ở trong khu vườn.',
                    },
                    {
                      en: "Are they in the living room? No, they aren't.",
                      vi: 'Họ có đang ở trong phòng khách không? Không phải.',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit9' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-60 bg-orange-100">
              <img
                src={UNIT9_GRAMMAR_BANNER}
                alt="Sunny school lunchtime spread with an open orange lunch box, sandwich, cold drink, apple, banana, pear, orange, grapes, cherries, tomato, biscuits, and egg"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 9: Lunchtime!
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Expressing Food Possession (I’ve got / I haven’t got) &amp; Articles a / an
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Nói về những món ăn mình có hoặc không có trong hộp cơm trưa và dùng mạo từ a/an phù hợp.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-50 border-2 border-green-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-1">
                    Positive (Khẳng định — Có)
                  </p>
                  <p className="text-lg font-extrabold text-green-950 leading-snug">
                    I + ’ve + got + a/an + [food item].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    VD: <b>I’ve got a sandwich</b> and two drinks.
                    <br />
                    <i>(I’ve got = I have got)</i>
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 mb-1">
                    Negative (Phủ định — Không có)
                  </p>
                  <p className="text-lg font-extrabold text-orange-950 leading-snug">
                    I + haven’t + got + [food item].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    VD: <b>I haven’t got my lunch box</b> today.
                    <br />
                    <i>(haven’t got = have not got)</i>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">AN + VOWEL (Nguyên âm)</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Dùng <b>an</b> trước từ bắt đầu bằng nguyên âm <b>a, e, i, o, u</b>.
                  </p>
                  <p className="text-xs mt-2 text-orange-100 font-semibold">
                    VD: an apple · an orange · an egg
                  </p>
                </div>
                <div className="rounded-2xl bg-stone-900 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">A + CONSONANT (Phụ âm)</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Dùng <b>a</b> trước phụ âm; với số nhiều (grapes, cherries) dùng <b>some</b> hoặc số đếm.
                  </p>
                  <p className="text-xs mt-2 text-stone-300 font-semibold">
                    VD: a sandwich · a pear · a banana · some grapes
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: "I've got a sandwich and two drinks.",
                      vi: 'Mình có một cái bánh mì kẹp và hai đồ uống.',
                    },
                    {
                      en: "I've got an apple, but I haven't got a banana.",
                      vi: 'Mình có một quả táo, nhưng mình không có quả chuối nào.',
                    },
                    {
                      en: "I haven't got my lunch box today.",
                      vi: 'Hôm nay mình không mang hộp cơm trưa.',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit10' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-60 bg-orange-100">
              <img
                src={UNIT10_GRAMMAR_BANNER}
                alt="Three smiling school friends with curly, straight black, and wavy blond hair playing with colorful wooden square, circle, triangle, rectangle, and diamond blocks"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 10: A new friend!
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Describing Appearance &amp; Shapes (He’s / She’s / It’s got &amp; hasn’t got)
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Mô tả đặc điểm ngoại hình của người (tóc, mắt) và đặc điểm hình khối (số cạnh).
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-50 border-2 border-green-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-1">
                    Positive (Khẳng định — Có)
                  </p>
                  <p className="text-lg font-extrabold text-green-950 leading-snug">
                    He / She / It + ’s + got + [adjective + noun].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    VD: <b>She’s got long curly hair</b> and blue eyes.
                    <br />
                    <i>(’s got = has got)</i>
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 mb-1">
                    Negative (Phủ định — Không có)
                  </p>
                  <p className="text-lg font-extrabold text-orange-950 leading-snug">
                    He / She / It + hasn’t + got + [adjective + noun].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    VD: <b>He hasn’t got straight hair.</b>
                    <br />
                    <i>(hasn’t got = has not got)</i>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">HAIR &amp; EYES ORDER</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Thứ tự tính từ: <b>[Length] + [Style / Colour] + hair</b>.
                  </p>
                  <p className="text-xs mt-2 text-orange-100 font-semibold">
                    VD: long curly hair · short black hair · brown eyes
                  </p>
                </div>
                <div className="rounded-2xl bg-stone-900 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">SHAPES &amp; SIDES</p>
                  <p className="text-sm font-bold leading-relaxed">
                    <b>Triangle</b>: 3 sides · <b>Square / Rectangle / Diamond</b>: 4 sides · <b>Circle</b>: 0 sides (smooth).
                  </p>
                  <p className="text-xs mt-2 text-stone-300 font-semibold">
                    VD: It’s got four sides; it’s a square.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: "She's got long curly hair and blue eyes.",
                      vi: 'Cô ấy có mái tóc xoăn dài và đôi mắt màu xanh dương.',
                    },
                    {
                      en: "He hasn't got straight hair.",
                      vi: 'Anh ấy không có mái tóc thẳng.',
                    },
                    {
                      en: "It's got four sides; it's a square.",
                      vi: 'Nó có bốn cạnh; nó là một hình vuông.',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit11' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-60 bg-orange-100">
              <img
                src={UNIT11_GRAMMAR_BANNER}
                alt="Sunny family-friendly zoo scene with monkeys swinging, tall giraffes, a gray elephant, a tiger, a colorful parrot, a seal in a pond, and smiling children waving"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 11: I like monkeys!
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Expressing Preferences &amp; Adjectives (I like... / I don’t like... / They’re...)
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Bày tỏ sự yêu thích hoặc không thích đối với động vật và mô tả kích thước / đặc điểm.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-50 border-2 border-green-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-1">
                    Preference (Sở thích — Thích / Không thích)
                  </p>
                  <p className="text-lg font-extrabold text-green-950 leading-snug">
                    I + like / don’t like + [plural nouns].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    VD: <b>I like monkeys.</b> / <b>I don’t like elephants.</b>
                    <br />
                    <i>(Luôn dùng danh từ số nhiều sau like / don’t like)</i>
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 mb-1">
                    Description (Mô tả đặc điểm / kích thước)
                  </p>
                  <p className="text-lg font-extrabold text-orange-950 leading-snug">
                    They + ’re + [adjective]. / I + ’m + [adjective].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    VD: <b>They’re funny.</b> / <b>They’re tall.</b> / <b>I’m little too.</b>
                    <br />
                    <i>(They’re = They are · I’m = I am)</i>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">USE &ldquo;BECAUSE&rdquo; FOR REASONS</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Dùng <b>because</b> (bởi vì) để giải thích lý do thích hoặc không thích.
                  </p>
                  <p className="text-xs mt-2 text-orange-100 font-semibold">
                    VD: I like monkeys because they’re funny.
                  </p>
                </div>
                <div className="rounded-2xl bg-stone-900 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">ZOO ADJECTIVES</p>
                  <p className="text-sm font-bold leading-relaxed">
                    <b>tall</b> (cao) ↔ <b>short</b> (thấp) · <b>big</b> (to) ↔ <b>little</b> (nhỏ) · <b>funny</b> (hài hước).
                  </p>
                  <p className="text-xs mt-2 text-stone-300 font-semibold">
                    VD: Look at the giraffes! They’re tall.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: "I like monkeys because they're funny.",
                      vi: 'Mình thích khỉ vì chúng rất hài hước.',
                    },
                    {
                      en: "I don't like elephants; they're big!",
                      vi: 'Mình không thích voi; chúng to lớn lắm!',
                    },
                    {
                      en: "Look at the giraffes! They're tall.",
                      vi: 'Hãy nhìn những chú hươu cao cổ kìa! Chúng thật cao.',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit12' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-60 bg-orange-100">
              <img
                src={UNIT12_GRAMMAR_BANNER}
                alt="Happy family enjoying dinnertime together with meat, rice, bread, fish, carrots, milk, orange juice, water, hot chocolate, tea, yogurt, and vanilla ice cream"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 12: Dinnertime!
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Food Preferences Questions (Do you like...? &amp; What do you like?)
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Hỏi và trả lời về sở thích ăn uống của bản thân và người khác.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-50 border-2 border-green-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-1">
                    Yes/No Question &amp; Short Answer
                  </p>
                  <p className="text-lg font-extrabold text-green-950 leading-snug">
                    Do + you + like + [food item]?
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    → <b>Yes, I do.</b> / <b>No, I don’t.</b>
                    <br />
                    <i>(don’t = do not)</i>
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 mb-1">
                    Wh- Question (Hỏi món yêu thích)
                  </p>
                  <p className="text-lg font-extrabold text-orange-950 leading-snug">
                    What + do + you + like?
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    → <b>I + like + [food item].</b>
                    <br />
                    <i>VD: I like yogurt and hot chocolate.</i>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">DO vs. ARE (Đừng nhầm!)</p>
                  <p className="text-sm font-bold leading-relaxed">
                    <b>Do you like...?</b> → Yes, I <b>do</b>. / No, I <b>don’t</b>.
                    <br />
                    <b>Are you hungry / thirsty?</b> → Yes, I <b>am</b>. / No, I’m <b>not</b>.
                  </p>
                </div>
                <div className="rounded-2xl bg-stone-900 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">FOOD &amp; DRINKS</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Đồ ăn: <b>meat, rice, bread, fish, carrots, yogurt, ice cream</b>.
                    <br />
                    Đồ uống: <b>milk, juice, water, tea, hot chocolate</b>.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: 'Do you like carrots? Yes, I do.',
                      vi: 'Bạn có thích cà rốt không? Có, mình thích.',
                    },
                    {
                      en: "Do you like meat? No, I don't.",
                      vi: 'Bạn có thích thịt không? Không, mình không thích.',
                    },
                    {
                      en: 'What do you like? I like yogurt and hot chocolate.',
                      vi: 'Bạn thích gì? Mình thích sữa chua và ca cao nóng.',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit13' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-60 bg-orange-100">
              <img
                src={UNIT13_GRAMMAR_BANNER}
                alt="Tidy sunny bedroom with a bed, pillows, orange blanket, doll on patterned rug, books on wall shelf, and shoes inside the cupboard"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 13: Tidy up!
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  There’s a... / There are... &amp; Numbers 11–20
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Mô tả sự hiện diện và số lượng của đồ vật trong phòng ngủ (dùng <b>There’s / There are</b>) và đếm 11–20.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-50 border-2 border-green-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-1">
                    Singular (Số ít — 1 đồ vật)
                  </p>
                  <p className="text-lg font-extrabold text-green-950 leading-snug">
                    There + ’s + a / an + [singular noun] + [prepositional phrase].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    <i>(There’s = There is)</i> · VD: <b>There’s a doll on the rug.</b>
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 mb-1">
                    Plural (Số nhiều — từ 2 đồ vật trở lên)
                  </p>
                  <p className="text-lg font-extrabold text-orange-950 leading-snug">
                    There + are + [number / plural noun] + [prepositional phrase].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    VD: <b>There are three books under the bed.</b>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">NUMBERS 11–20</p>
                  <p className="text-sm font-bold leading-relaxed">
                    11 <b>eleven</b> · 12 <b>twelve</b> · 13 <b>thirteen</b> · 14 <b>fourteen</b> · 15 <b>fifteen</b>
                    <br />
                    16 <b>sixteen</b> · 17 <b>seventeen</b> · 18 <b>eighteen</b> · 19 <b>nineteen</b> · 20 <b>twenty</b>
                  </p>
                </div>
                <div className="rounded-2xl bg-stone-900 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">BEDROOM PREPOSITIONS</p>
                  <p className="text-sm font-bold leading-relaxed">
                    <b>on the rug</b> (trên thảm) · <b>on the shelf</b> (trên kệ)
                    <br />
                    <b>under the bed</b> (dưới giường) · <b>in the cupboard</b> (trong tủ)
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: "There's a doll on the rug.",
                      vi: 'Có một con búp bê trên thảm trải sàn.',
                    },
                    {
                      en: 'There are three books under the bed.',
                      vi: 'Có ba quyển sách ở dưới giường.',
                    },
                    {
                      en: 'There are twenty shoes in the cupboard.',
                      vi: 'Có hai mươi chiếc giày ở trong tủ đồ.',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : unit === 'unit14' ? (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-60 bg-orange-100">
              <img
                src={UNIT14_GRAMMAR_BANNER}
                alt="Sunny park with Action Boy flying high, a girl running fast, a boy playing football, a monkey climbing a tree, and a girl dancing"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 14: Action Boy can run!
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Expressing Ability with Modal Verb &lsquo;can&rsquo; (can / can&rsquo;t + V)
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Diễn tả khả năng ai đó/con vật có thể làm gì (<b>can</b>) hoặc không thể làm gì (<b>can’t</b>) và hỏi đáp.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-green-50 border-2 border-green-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-1">
                    Positive (Khẳng định)
                  </p>
                  <p className="text-lg font-extrabold text-green-950 leading-snug">
                    Subject + can + [base verb].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    VD: <b>Action Boy can fly and he can run.</b>
                  </p>
                </div>
                <div className="rounded-2xl bg-red-50 border-2 border-red-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-red-700 mb-1">
                    Negative (Phủ định)
                  </p>
                  <p className="text-lg font-extrabold text-red-950 leading-snug">
                    Subject + can’t + [base verb].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    <i>(can’t = cannot)</i> · VD: <b>She can’t swim and it can’t talk.</b>
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 mb-1">
                    Question (Câu hỏi)
                  </p>
                  <p className="text-lg font-extrabold text-orange-950 leading-snug">
                    Can + subject + [base verb]?
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    → <b>Yes, [pronoun] + can.</b> / <b>No, [pronoun] + can’t.</b>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">RULE TO REMEMBER</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Sau <b>can / can’t</b> luôn dùng động từ nguyên mẫu (không thêm <b>-s, -ing, to</b>).
                    <br />
                    Đúng: <b>He can run fast.</b> · Sai: <i>He can runs / He cans run.</i>
                  </p>
                </div>
                <div className="rounded-2xl bg-stone-900 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">UNIT 14 ACTION VERBS</p>
                  <p className="text-sm font-bold leading-relaxed">
                    <b>fly</b> · <b>run</b> · <b>swim</b> · <b>climb</b> · <b>write</b>
                    <br />
                    <b>read</b> · <b>sing</b> · <b>dance</b> · <b>talk</b> · <b>walk</b>
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: 'Action Boy can fly and he can run.',
                      vi: 'Action Boy có thể bay và cậu ấy có thể chạy.',
                    },
                    {
                      en: "She can't swim and it can't talk.",
                      vi: 'Cô ấy không biết bơi và nó không thể nói.',
                    },
                    {
                      en: 'Can he play football? Yes, he can.',
                      vi: 'Cậu ấy có thể chơi bóng đá không? Có, cậu ấy có thể.',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : (
          <article className="bg-white border-4 border-orange-500 rounded-3xl overflow-hidden max-w-5xl mx-auto">
            <div className="relative h-60 bg-orange-100">
              <img
                src={UNIT15_GRAMMAR_BANNER}
                alt="Sunny tropical beach with two kids building a big sandcastle, a red crab, pink seashells, orange beach umbrella, towel, and sailboat on blue sea waves"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-900/40 to-transparent flex flex-col justify-end p-6 text-white">
                <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                  Unit 15: Let&rsquo;s play ball!!
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                  Making Suggestions with &lsquo;Let&rsquo;s + verb&rsquo; &amp; Beach Activities
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-base font-semibold text-stone-600">
                Đưa ra lời gợi ý rủ cùng thực hiện hoạt động ở bãi biển (<b>Let’s...</b>) và sử dụng câu mệnh lệnh.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-green-50 border-2 border-green-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-green-700 mb-1">
                    Suggestion Formula (Lời gợi ý rủ cùng làm)
                  </p>
                  <p className="text-lg font-extrabold text-green-950 leading-snug">
                    Let + ’s + [base verb] + [object / complement].
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    <i>(Note: Let’s = Let us)</i> · VD: <b>Let’s make a sandcastle on the beach!</b>
                  </p>
                </div>
                <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700 mb-1">
                    Imperatives (Câu mệnh lệnh ở bãi biển)
                  </p>
                  <p className="text-lg font-extrabold text-orange-950 leading-snug">
                    [Base verb] + [object / place]!
                  </p>
                  <p className="text-sm font-semibold text-stone-600 mt-2">
                    VD: <b>Wear your sunglasses. · Bring a big beach towel. · Listen to the sea!</b>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-orange-600 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">RULE TO REMEMBER</p>
                  <p className="text-sm font-bold leading-relaxed">
                    Sau <b>Let’s</b> luôn dùng động từ nguyên mẫu (không thêm <b>-s, -ing, to</b>).
                    <br />
                    Đúng: <b>Let’s swim in the sea.</b> · Sai: <i>Let’s swims / Let’s to swim.</i>
                  </p>
                </div>
                <div className="rounded-2xl bg-stone-900 text-white p-5">
                  <p className="text-2xl font-extrabold mb-1">UNIT 15 PREPOSITIONS</p>
                  <p className="text-sm font-bold leading-relaxed">
                    <b>at the beach</b> · <b>on holiday</b> · <b>on the sand</b>
                    <br />
                    <b>in a boat</b> · <b>in the sea</b> · <b>on hot days</b>
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Examples (Ví dụ thực tế)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      en: "Let's make a sandcastle on the beach!",
                      vi: 'Chúng mình cùng xây lâu đài cát trên bãi biển nhé!',
                    },
                    {
                      en: "Let's go in a boat and find crabs.",
                      vi: 'Chúng mình cùng đi thuyền và tìm cua nhé.',
                    },
                    {
                      en: "Let's put on sun cream and wear sunglasses.",
                      vi: 'Chúng mình cùng thoa kem chống nắng và đeo kính râm nhé.',
                    },
                  ].map((ex, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between gap-2 p-4 rounded-2xl bg-stone-100 border border-stone-200"
                    >
                      <div>
                        <p className="text-sm font-extrabold text-stone-900">
                          {i + 1}. {ex.en}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{ex.vi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEn(ex.en, 0.9)}
                        aria-label={`Listen to ${ex.en}`}
                        className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center shrink-0 transition-colors"
                      >
                        <SpeakerIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        )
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
              <h3 className="text-3xl font-extrabold text-orange-700 mb-2">AWESOME WORK!</h3>
              <p className="text-lg font-bold text-stone-800 mb-5">
                You completed {activeSet.title} (10 / 10 Questions)!
              </p>
              <button
                type="button"
                onClick={() => startSet(setIdx)}
                className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold"
              >
                Retry Set (Shuffled)
              </button>
            </div>
          ) : (
            current && (
              <div className="bg-white border-2 border-orange-200 rounded-3xl p-6 sm:p-8 max-w-3xl mx-auto">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold text-orange-700 mb-3 tabular-nums">
                  <span>
                    {activeSet.focus} · Q{qIdx + 1}/10
                  </span>
                  <span>Fast Answer &lt; 5s = +5 Bonus</span>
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
                    onClick={() => speakEn(current.question.replace(/___/g, 'blank'), 0.92)}
                    aria-label="Listen to question"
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
                    <p className="font-extrabold text-base">{feedback.title}</p>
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
                      {qIdx === questions.length - 1 ? 'Complete Set' : 'Next Question'}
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
