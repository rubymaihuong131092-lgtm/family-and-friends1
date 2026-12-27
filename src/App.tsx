/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { SKG_BRAND, SKG_PHOTOS } from './data/skgData';
import type { MainSection, SkgState, SubMode, UnitId } from './types/skg';
import { getNextPraise, stopSpeaking } from './utils/skgAudio';
import { exportStandaloneGoogleSitesHtml } from './utils/standaloneHtml';
import { CollocationsSection } from './components/skg/CollocationsSection';
import { FireworksCanvas } from './components/skg/FireworksCanvas';
import { GrammarSection } from './components/skg/GrammarSection';
import { ReportModal } from './components/skg/ReportModal';
import { VocabSection } from './components/skg/VocabSection';

const STORAGE_KEY = 'skg_ff1_starter_state_v1';

const DEFAULT_STATE: SkgState = {
  student: null,
  totalScore: 0,
  totalWrong: 0,
  currentStreak: 0,
  bestStreak: 0,
  fastBonusCount: 0,
  records: {},
};

function loadState(): SkgState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<SkgState>;
    return {
      student: parsed.student ?? null,
      totalScore: parsed.totalScore ?? 0,
      totalWrong: parsed.totalWrong ?? 0,
      currentStreak: parsed.currentStreak ?? 0,
      bestStreak: parsed.bestStreak ?? 0,
      fastBonusCount: parsed.fastBonusCount ?? 0,
      records: parsed.records ?? {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<SkgState>(loadState);
  const [nameInput, setNameInput] = useState('');
  const [classInput, setClassInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [unit, setUnit] = useState<UnitId>('starter');
  const [mainTab, setMainTab] = useState<MainSection>('vocab');
  const [subMode, setSubMode] = useState<SubMode>('learn');
  const [reportOpen, setReportOpen] = useState(false);
  const [fireworks, setFireworks] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [showSwitchLogin, setShowSwitchLogin] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    const cleanClass = classInput.trim();
    if (!cleanName || !cleanClass) {
      setLoginError('Please enter both your Full Name and Class.');
      return;
    }
    setLoginError('');
    setState((prev) => ({
      ...prev,
      student: {
        name: cleanName,
        className: cleanClass,
        loggedInAt: new Date().toISOString(),
      },
    }));
    setShowSwitchLogin(false);
  };

  const handleCorrect = useCallback((taskId: string, section: string, title: string, isFast: boolean): string => {
    const praise = getNextPraise();
    const delta = 10 + (isFast ? 5 : 0);
    setState((prev) => {
      const nextStreak = prev.currentStreak + 1;
      const prevRec = prev.records[taskId] ?? {
        id: taskId,
        section,
        title,
        done: false,
        score: 0,
        wrong: 0,
        bestStreak: 0,
      };
      return {
        ...prev,
        totalScore: prev.totalScore + delta,
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        fastBonusCount: prev.fastBonusCount + (isFast ? 1 : 0),
        records: {
          ...prev.records,
          [taskId]: {
            ...prevRec,
            score: prevRec.score + delta,
            bestStreak: Math.max(prevRec.bestStreak, nextStreak),
          },
        },
      };
    });
    return praise;
  }, []);

  const handleWrong = useCallback((taskId: string, section: string, title: string) => {
    setState((prev) => {
      const prevRec = prev.records[taskId] ?? {
        id: taskId,
        section,
        title,
        done: false,
        score: 0,
        wrong: 0,
        bestStreak: 0,
      };
      return {
        ...prev,
        totalWrong: prev.totalWrong + 1,
        currentStreak: 0,
        records: {
          ...prev.records,
          [taskId]: {
            ...prevRec,
            wrong: prevRec.wrong + 1,
          },
        },
      };
    });
  }, []);

  const handleComplete = useCallback((taskId: string, section: string, title: string) => {
    setState((prev) => {
      const prevRec = prev.records[taskId] ?? {
        id: taskId,
        section,
        title,
        done: false,
        score: 0,
        wrong: 0,
        bestStreak: 0,
      };
      return {
        ...prev,
        records: {
          ...prev.records,
          [taskId]: {
            ...prevRec,
            done: true,
            completedAt: new Date().toISOString(),
          },
        },
      };
    });
    setFireworks(true);
    setReportOpen(true);
  }, []);

  const handleExportHtml = async () => {
    setExporting(true);
    try {
      await exportStandaloneGoogleSitesHtml();
    } finally {
      setExporting(false);
    }
  };

  const switchUnit = (nextUnit: UnitId) => {
    stopSpeaking();
    setUnit(nextUnit);
    setSubMode('learn');
  };

  const switchSection = (sec: MainSection) => {
    stopSpeaking();
    setMainTab(sec);
    setSubMode('learn');
  };

  /* ==================== STUDENT LOGIN SCREEN ==================== */
  if (!state.student || showSwitchLogin) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4">
        <div className="bg-white border-4 border-orange-600 rounded-3xl max-w-4xl w-full overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 relative min-h-[220px] md:min-h-full bg-orange-100">
            <img
              src={SKG_PHOTOS.heroBanner}
              alt="Happy primary school students in sunny English classroom"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-orange-950/85 via-orange-900/20 to-transparent flex flex-col justify-end p-6 text-white">
              <p className="text-xs font-extrabold uppercase tracking-widest text-yellow-200">
                {SKG_BRAND.course}
              </p>
              <h2 className="text-2xl font-extrabold leading-tight mt-1">
                Learn, Play &amp; Speak English with Confidence!
              </h2>
            </div>
          </div>

          <div className="md:col-span-6 p-7 sm:p-9 text-center flex flex-col justify-center">
            <img
              src={SKG_BRAND.logoPath}
              alt="Logo Trung tâm Ngoại ngữ S.K.G"
              referrerPolicy="no-referrer"
              className="w-28 h-28 mx-auto object-contain mb-2"
            />
            <h1 className="text-xl font-extrabold text-orange-700 leading-tight">
              {SKG_BRAND.centerName}
            </h1>
            <p className="text-xs font-bold text-stone-600 mt-1 pb-4 border-b border-orange-100">
              {SKG_BRAND.address} · Hotline: {SKG_BRAND.hotline}
            </p>

            <form onSubmit={handleLogin} className="mt-5 space-y-4 text-left">
              <div>
                <label htmlFor="skg-name" className="block text-sm font-extrabold text-stone-800 mb-1.5">
                  Student Full Name
                </label>
                <input
                  id="skg-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="e.g. Nguyen Minh Anh"
                  className="w-full px-4 py-3 rounded-xl border-2 border-orange-300 bg-orange-50/40 text-base font-bold text-stone-900 focus:outline-none focus:border-orange-600"
                />
              </div>
              <div>
                <label htmlFor="skg-class" className="block text-sm font-extrabold text-stone-800 mb-1.5">
                  Class
                </label>
                <input
                  id="skg-class"
                  type="text"
                  value={classInput}
                  onChange={(e) => setClassInput(e.target.value)}
                  placeholder="e.g. FF1 Starter A"
                  className="w-full px-4 py-3 rounded-xl border-2 border-orange-300 bg-orange-50/40 text-base font-bold text-stone-900 focus:outline-none focus:border-orange-600"
                />
              </div>
              {loginError && <p className="text-sm font-bold text-red-600">{loginError}</p>}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-lg transition-colors"
              >
                START LEARNING
              </button>
              {state.student && (
                <button
                  type="button"
                  onClick={() => setShowSwitchLogin(false)}
                  className="w-full py-2 text-sm font-bold text-stone-600 hover:text-stone-900"
                >
                  Cancel
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    );
  }

  const doneTasksCount = Object.values(state.records).filter((r) => r.done).length;
  const activeUnitPrefix =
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
  const activeUnitTitle =
    unit === 'starter'
      ? 'STARTER UNIT: HELLO!'
      : unit === 'unit1'
        ? "UNIT 1: WHAT'S THIS?"
        : unit === 'unit2'
          ? 'UNIT 2: PLAYTIME!'
          : unit === 'unit3'
            ? 'UNIT 3: THIS IS MY NOSE!'
            : unit === 'unit4'
              ? "UNIT 4: HE'S A HERO"
              : unit === 'unit5'
                ? "UNIT 5: WHERE'S THE BALL?"
                : unit === 'unit6'
                  ? "UNIT 6: BILLY'S TEDDY!"
                  : unit === 'unit7'
                    ? 'UNIT 7: ARE THESE HIS TROUSERS?'
                    : unit === 'unit8'
                      ? "UNIT 8: WHERE'S GRANDMA?"
                      : unit === 'unit9'
                        ? 'UNIT 9: LUNCHTIME!'
                        : unit === 'unit10'
                          ? 'UNIT 10: A NEW FRIEND!'
                          : unit === 'unit11'
                            ? 'UNIT 11: I LIKE MONKEYS!'
                            : unit === 'unit12'
                              ? 'UNIT 12: DINNERTIME!'
                              : unit === 'unit13'
                                ? 'UNIT 13: TIDY UP!'
                                : unit === 'unit14'
                                  ? 'UNIT 14: ACTION BOY CAN RUN!'
                                  : "UNIT 15: LET'S PLAY BALL!!";
  const vocabLabelCount = unit === 'starter' ? '20 Words' : unit === 'unit13' ? '17 Words' : '15 Words';
  const vocabSub = `${activeUnitPrefix} · ${vocabLabelCount} & 4 Games`;
  const allRecords = Object.values(state.records);
  const starterRecs = allRecords.filter(
    (r) =>
      r.id.startsWith('starter-') ||
      (!r.id.startsWith('unit1-') &&
        !r.id.startsWith('unit2-') &&
        !r.id.startsWith('unit3-') &&
        !r.id.startsWith('unit4-') &&
        !r.id.startsWith('unit5-') &&
        !r.id.startsWith('unit6-') &&
        !r.id.startsWith('unit7-') &&
        !r.id.startsWith('unit8-') &&
        !r.id.startsWith('unit9-') &&
        !r.id.startsWith('unit10-') &&
        !r.id.startsWith('unit11-') &&
        !r.id.startsWith('unit12-') &&
        !r.id.startsWith('unit13-') &&
        !r.id.startsWith('unit14-') &&
        !r.id.startsWith('unit15-'))
  );
  const unit1Recs = allRecords.filter((r) => r.id.startsWith('unit1-'));
  const unit2Recs = allRecords.filter((r) => r.id.startsWith('unit2-'));
  const unit3Recs = allRecords.filter((r) => r.id.startsWith('unit3-'));
  const unit4Recs = allRecords.filter((r) => r.id.startsWith('unit4-'));
  const unit5Recs = allRecords.filter((r) => r.id.startsWith('unit5-'));
  const unit6Recs = allRecords.filter((r) => r.id.startsWith('unit6-'));
  const unit7Recs = allRecords.filter((r) => r.id.startsWith('unit7-'));
  const unit8Recs = allRecords.filter((r) => r.id.startsWith('unit8-'));
  const unit9Recs = allRecords.filter((r) => r.id.startsWith('unit9-'));
  const unit10Recs = allRecords.filter((r) => r.id.startsWith('unit10-'));
  const unit11Recs = allRecords.filter((r) => r.id.startsWith('unit11-'));
  const unit12Recs = allRecords.filter((r) => r.id.startsWith('unit12-'));
  const unit13Recs = allRecords.filter((r) => r.id.startsWith('unit13-'));
  const unit14Recs = allRecords.filter((r) => r.id.startsWith('unit14-'));
  const unit15Recs = allRecords.filter((r) => r.id.startsWith('unit15-'));
  const starterPts = starterRecs.reduce((a, b) => a + b.score, 0);
  const starterDone = starterRecs.filter((r) => r.done).length;
  const unit1Pts = unit1Recs.reduce((a, b) => a + b.score, 0);
  const unit1Done = unit1Recs.filter((r) => r.done).length;
  const unit2Pts = unit2Recs.reduce((a, b) => a + b.score, 0);
  const unit2Done = unit2Recs.filter((r) => r.done).length;
  const unit3Pts = unit3Recs.reduce((a, b) => a + b.score, 0);
  const unit3Done = unit3Recs.filter((r) => r.done).length;
  const unit4Pts = unit4Recs.reduce((a, b) => a + b.score, 0);
  const unit4Done = unit4Recs.filter((r) => r.done).length;
  const unit5Pts = unit5Recs.reduce((a, b) => a + b.score, 0);
  const unit5Done = unit5Recs.filter((r) => r.done).length;
  const unit6Pts = unit6Recs.reduce((a, b) => a + b.score, 0);
  const unit6Done = unit6Recs.filter((r) => r.done).length;
  const unit7Pts = unit7Recs.reduce((a, b) => a + b.score, 0);
  const unit7Done = unit7Recs.filter((r) => r.done).length;
  const unit8Pts = unit8Recs.reduce((a, b) => a + b.score, 0);
  const unit8Done = unit8Recs.filter((r) => r.done).length;
  const unit9Pts = unit9Recs.reduce((a, b) => a + b.score, 0);
  const unit9Done = unit9Recs.filter((r) => r.done).length;
  const unit10Pts = unit10Recs.reduce((a, b) => a + b.score, 0);
  const unit10Done = unit10Recs.filter((r) => r.done).length;
  const unit11Pts = unit11Recs.reduce((a, b) => a + b.score, 0);
  const unit11Done = unit11Recs.filter((r) => r.done).length;
  const unit12Pts = unit12Recs.reduce((a, b) => a + b.score, 0);
  const unit12Done = unit12Recs.filter((r) => r.done).length;
  const unit13Pts = unit13Recs.reduce((a, b) => a + b.score, 0);
  const unit13Done = unit13Recs.filter((r) => r.done).length;
  const unit14Pts = unit14Recs.reduce((a, b) => a + b.score, 0);
  const unit14Done = unit14Recs.filter((r) => r.done).length;
  const unit15Pts = unit15Recs.reduce((a, b) => a + b.score, 0);
  const unit15Done = unit15Recs.filter((r) => r.done).length;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1c1917]">
      <FireworksCanvas active={fireworks} onDone={() => setFireworks(false)} />

      {/* Crisp White Header matching S.K.G reference layout */}
      <header className="relative z-40 bg-white border-b border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src={SKG_BRAND.logoPath}
              alt="Logo Trung tâm Ngoại ngữ S.K.G"
              referrerPolicy="no-referrer"
              className="w-16 h-16 sm:w-[72px] sm:h-[72px] object-contain shrink-0"
            />
            <div className="min-w-0">
              <p className="text-lg sm:text-xl font-extrabold text-[#c2410c] tracking-tight leading-tight truncate">
                {SKG_BRAND.centerName}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-stone-700 truncate">
                {SKG_BRAND.address} · Hotline: {SKG_BRAND.hotline}
              </p>
              <p className="text-xs sm:text-sm font-extrabold text-[#ea580c] uppercase tracking-wide mt-0.5 truncate">
                FAMILY AND FRIENDS 1 — {activeUnitTitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="text-right leading-snug mr-1">
              <p className="text-xs sm:text-sm font-extrabold text-stone-800">
                {state.student.name} · <span className="text-[#ea580c]">{state.student.className}</span>
              </p>
              <p className="text-xs sm:text-sm font-extrabold text-stone-700 tabular-nums">
                Score: <span className="text-[#ea580c]">{state.totalScore}</span> · Streak:{' '}
                <span className="text-[#ea580c]">{state.currentStreak}x</span> · Done:{' '}
                <span className="text-blue-700">{doneTasksCount}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setNameInput(state.student?.name ?? '');
                setClassInput(state.student?.className ?? '');
                setShowSwitchLogin(true);
              }}
              className="px-4 py-2 rounded-xl bg-white border border-orange-300 hover:bg-orange-50 text-[#c2410c] text-xs sm:text-sm font-extrabold whitespace-nowrap transition-colors"
            >
              Student Login
            </button>
            <button
              type="button"
              onClick={handleExportHtml}
              disabled={exporting}
              className="px-4 py-2 rounded-xl bg-white border border-orange-300 hover:bg-orange-50 text-stone-800 text-xs sm:text-sm font-extrabold whitespace-nowrap transition-colors"
            >
              {exporting ? 'Exporting...' : 'Export HTML'}
            </button>
            <button
              type="button"
              onClick={() => setReportOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs sm:text-sm font-extrabold whitespace-nowrap shadow-xs transition-colors"
            >
              Result Report (PNG / PDF)
            </button>
          </div>
        </div>

        {/* Soft Warm Unit Switcher + Section Band */}
        <div className="bg-[#fffaf4] border-t border-orange-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 space-y-2.5">
            {/* UNIT SWITCHER (Primary — larger & more prominent) */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#c2410c]">
                SELECT UNIT · FAMILY AND FRIENDS 1
              </p>
              <p className="text-xs font-bold text-stone-600">
                Wrong: <span className="text-red-600 tabular-nums">{state.totalWrong}</span> · Best Streak:{' '}
                <span className="text-[#ea580c] tabular-nums">{state.bestStreak}x</span>
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => switchUnit('starter')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'starter'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Starter Unit: Hello!</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'starter' ? 'text-orange-100' : 'text-stone-500'}`}>
                    20 Words · Greetings &amp; Numbers
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'starter' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {starterPts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'starter' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {starterDone} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit1')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit1'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 1: What’s this?</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit1' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Classroom &amp; a/an
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit1' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit1Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit1' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit1Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit2')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit2'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 2: Playtime!</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit2' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Toys &amp; my/your
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit2' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit2Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit2' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit2Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit3')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit3'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 3: This is my nose!</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit3' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Body &amp; This/These
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit3' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit3Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit3' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit3Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit4')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit4'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 4: He&rsquo;s a hero</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit4' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Jobs &amp; He’s/She’s
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit4' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit4Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit4' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit4Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit5')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit5'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 5: Where’s the ball?</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit5' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Park &amp; in/on/under
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit5' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit5Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit5' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit5Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit6')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit6'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 6: Billy’s teddy!</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit6' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Family &amp; ’s
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit6' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit6Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit6' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit6Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit7')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit7'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 7: Are these his trousers?</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit7' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Clothes &amp; his/her
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit7' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit7Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit7' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit7Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit8')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit8'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 8: Where’s Grandma?</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit8' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · House &amp; Rooms
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit8' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit8Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit8' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit8Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit9')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit9'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 9: Lunchtime!</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit9' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Food &amp; I’ve got
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit9' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit9Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit9' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit9Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit10')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit10'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 10: A new friend!</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit10' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Hair &amp; Shapes
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit10' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit10Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit10' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit10Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit11')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit11'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 11: I like monkeys!</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit11' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Zoo &amp; I like/don’t
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit11' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit11Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit11' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit11Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit12')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit12'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 12: Dinnertime!</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit12' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Food &amp; Do you like?
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit12' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit12Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit12' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit12Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit13')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit13'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 13: Tidy up!</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit13' ? 'text-orange-100' : 'text-stone-500'}`}>
                    17 Words · There’s/are &amp; 11–20
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit13' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit13Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit13' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit13Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit14')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit14'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 14: Action Boy can run!</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit14' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Actions &amp; can/can’t
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit14' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit14Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit14' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit14Done} done
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => switchUnit('unit15')}
                className={`px-4 py-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  unit === 'unit15'
                    ? 'bg-[#c2410c] border-[#9a3412] text-white shadow-sm'
                    : 'bg-white border-orange-300 hover:border-orange-500 text-stone-900'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-extrabold leading-tight truncate">Unit 15: Let&rsquo;s play ball!!</p>
                  <p className={`text-xs font-semibold truncate mt-0.5 ${unit === 'unit15' ? 'text-orange-100' : 'text-stone-500'}`}>
                    15 Words · Beach &amp; Let’s...
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className={`text-sm font-extrabold ${unit === 'unit15' ? 'text-yellow-200' : 'text-[#ea580c]'}`}>
                    {unit15Pts} pts
                  </p>
                  <p className={`text-[11px] font-bold ${unit === 'unit15' ? 'text-orange-100' : 'text-stone-500'}`}>
                    {unit15Done} done
                  </p>
                </div>
              </button>
            </div>

            {/* 3 TOPIC TABS (Secondary — compact & nested under the selected Unit) */}
            <nav aria-label="Main topics" className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-2.5 border-t border-orange-200/80">
              {[
                {
                  id: 'vocab' as MainSection,
                  title: `1. Vocabulary (${vocabLabelCount})`,
                  sub: vocabSub,
                  pts: Object.values(state.records)
                    .filter((r) => r.section.startsWith(`${activeUnitPrefix} · 1.`) || (unit === 'starter' && r.section.startsWith('1.')))
                    .reduce((a, b) => a + b.score, 0),
                  done: Object.values(state.records)
                    .filter((r) => (r.section.startsWith(`${activeUnitPrefix} · 1.`) || (unit === 'starter' && r.section.startsWith('1.'))) && r.done).length,
                },
                {
                  id: 'collocations' as MainSection,
                  title: '2. Structures & Collocations',
                  sub: `${activeUnitPrefix} · 20 Phrases & 4 Sets`,
                  pts: Object.values(state.records)
                    .filter((r) => r.section.startsWith(`${activeUnitPrefix} · 2.`) || (unit === 'starter' && r.section.startsWith('2.')))
                    .reduce((a, b) => a + b.score, 0),
                  done: Object.values(state.records)
                    .filter((r) => (r.section.startsWith(`${activeUnitPrefix} · 2.`) || (unit === 'starter' && r.section.startsWith('2.'))) && r.done).length,
                },
                {
                  id: 'grammar' as MainSection,
                  title: '3. Grammar',
                  sub: `${activeUnitPrefix} · Infographic & 4 × 10 MCQs`,
                  pts: Object.values(state.records)
                    .filter((r) => r.section.startsWith(`${activeUnitPrefix} · 3.`) || (unit === 'starter' && r.section.startsWith('3.')))
                    .reduce((a, b) => a + b.score, 0),
                  done: Object.values(state.records)
                    .filter((r) => (r.section.startsWith(`${activeUnitPrefix} · 3.`) || (unit === 'starter' && r.section.startsWith('3.'))) && r.done).length,
                },
              ].map((t) => {
                const active = mainTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => switchSection(t.id)}
                    className={`px-3.5 py-2 rounded-lg border text-left flex items-center justify-between gap-2.5 transition-colors ${
                      active
                        ? 'bg-[#1c1917] border-[#1c1917] text-white shadow-xs'
                        : 'bg-white border-orange-200 hover:border-orange-400 text-stone-800'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-extrabold leading-tight truncate">{t.title}</p>
                      <p className={`text-[11px] font-medium truncate ${active ? 'text-stone-300' : 'text-stone-500'}`}>
                        {t.sub}
                      </p>
                    </div>
                    <div className="text-right shrink-0 tabular-nums leading-tight">
                      <p className={`text-[11px] font-bold ${active ? 'text-orange-300' : 'text-[#ea580c]'}`}>
                        {t.pts} pts
                      </p>
                      <p className={`text-[10px] font-semibold ${active ? 'text-stone-300' : 'text-stone-500'}`}>
                        {t.done} done
                      </p>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main workspace — flashcards immediately visible above the fold */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Active Topic Module */}
        {mainTab === 'vocab' && (
          <VocabSection
            unit={unit}
            subMode={subMode}
            onSubModeChange={setSubMode}
            onCorrect={handleCorrect}
            onWrong={handleWrong}
            onComplete={handleComplete}
          />
        )}
        {mainTab === 'collocations' && (
          <CollocationsSection
            unit={unit}
            subMode={subMode}
            onSubModeChange={setSubMode}
            onCorrect={handleCorrect}
            onWrong={handleWrong}
            onComplete={handleComplete}
          />
        )}
        {mainTab === 'grammar' && (
          <GrammarSection
            unit={unit}
            subMode={subMode}
            onSubModeChange={setSubMode}
            onCorrect={handleCorrect}
            onWrong={handleWrong}
            onComplete={handleComplete}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t-2 border-orange-200 mt-10 py-5 px-4 text-center text-xs sm:text-sm font-bold text-stone-600">
        {SKG_BRAND.centerName} · {SKG_BRAND.address} · Hotline: {SKG_BRAND.hotline}
      </footer>

      <ReportModal open={reportOpen} state={state} onClose={() => setReportOpen(false)} />
    </div>
  );
}
