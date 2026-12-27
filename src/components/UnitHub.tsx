import { ArrowLeft, BookOpen, Headphones, LayoutGrid, MessageSquareText, Volume2, Wand2 } from 'lucide-react';
import type { ActivityId, SpeechAccent, UnitData, UnitProgress } from '../types';
import { UNIT_THEME_STYLES } from '../data/theme';
import { getUnitStars } from '../hooks/useProgress';
import { speakEnglish } from '../utils/audio';
import { StarRow } from './StarRow';
import { FlashcardsActivity } from './activities/FlashcardsActivity';
import { ListeningQuizActivity } from './activities/ListeningQuizActivity';
import { MemoryMatchActivity } from './activities/MemoryMatchActivity';
import { PhonicsActivity } from './activities/PhonicsActivity';
import { SentenceBuilderActivity } from './activities/SentenceBuilderActivity';

interface UnitHubProps {
  unit: UnitData;
  activeActivity: ActivityId;
  unitProgress: UnitProgress | undefined;
  accent: SpeechAccent;
  soundEnabled: boolean;
  masteredWords: string[];
  onBack: () => void;
  onSelectActivity: (id: ActivityId) => void;
  onToggleMastered: (wordId: string) => void;
  onActivityComplete: (activityId: ActivityId, stars: number) => void;
}

const ACTIVITIES: Array<{ id: ActivityId; label: string; icon: typeof BookOpen }> = [
  { id: 'flashcards', label: 'Thẻ từ vựng', icon: BookOpen },
  { id: 'quiz', label: 'Nghe & Chọn', icon: Headphones },
  { id: 'match', label: 'Ghép cặp', icon: LayoutGrid },
  { id: 'phonics', label: 'Ngữ âm', icon: Wand2 },
  { id: 'sentence', label: 'Xây câu', icon: MessageSquareText },
];

export function UnitHub({
  unit,
  activeActivity,
  unitProgress,
  accent,
  soundEnabled,
  masteredWords,
  onBack,
  onSelectActivity,
  onToggleMastered,
  onActivityComplete,
}: UnitHubProps) {
  const theme = UNIT_THEME_STYLES[unit.theme];
  const earnedStars = getUnitStars(unitProgress);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 animate-pop-in">
      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#14213D] mb-5 transition-colors whitespace-nowrap"
      >
        <ArrowLeft size={16} />
        Quay lại danh sách bài học
      </button>

      {/* Unit header split */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mb-6 grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-2">
              <span className={theme.textAccent}>{unit.code}</span>
              <span aria-hidden="true">·</span>
              <span>{unit.topic}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{unit.vocabulary.length} từ vựng</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#14213D] leading-tight text-balance mb-1">
              {unit.title}
            </h1>
            <p className="text-base text-slate-600 mb-5">{unit.titleVi}</p>

            {/* Grammar quick guide */}
            <div className={`${theme.surfaceSoft} rounded-xl p-4`}>
              <div className="flex items-center justify-between gap-3 mb-2">
                <p className={`text-xs font-semibold ${theme.textAccent}`}>Mẫu câu trọng tâm · {unit.grammar.title}</p>
                <button
                  type="button"
                  onClick={() => speakEnglish(unit.grammar.patterns.join(' '), { accent, rate: 0.9 })}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-[#14213D] whitespace-nowrap"
                >
                  <Volume2 size={14} />
                  Nghe mẫu
                </button>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-[#14213D] mb-1.5">
                {unit.grammar.patterns.map((p, idx) => (
                  <span key={idx}>“{p}”</span>
                ))}
              </div>
              <p className="text-xs text-slate-600">{unit.grammar.noteVi}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm text-slate-600">
            <span>Tiến độ bài học:</span>
            <strong className="text-[#14213D] tabular-nums">{earnedStars}/15 sao</strong>
            <StarRow earned={Math.round(earnedStars / 5)} total={3} size={15} />
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-full bg-slate-100">
          <img
            src={unit.bannerImage}
            alt={`Minh họa chủ đề ${unit.topic}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Activity tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 mb-6 -mx-1 px-1">
        {ACTIVITIES.map((act) => {
          const Icon = act.icon;
          const active = activeActivity === act.id;
          const stars = unitProgress?.[act.id] ?? 0;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => onSelectActivity(act.id)}
              className={`shrink-0 flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-semibold transition-all whitespace-nowrap ${
                active
                  ? `${theme.buttonBg} text-white border-transparent`
                  : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
              }`}
            >
              <Icon size={17} />
              <span>{act.label}</span>
              <span
                className={`text-xs tabular-nums ${
                  active ? 'text-white/90' : stars > 0 ? 'text-amber-600' : 'text-slate-400'
                }`}
              >
                {stars}/3★
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Activity Stage */}
      <div className="pb-6">
        {activeActivity === 'flashcards' && (
          <FlashcardsActivity
            unit={unit}
            accent={accent}
            soundEnabled={soundEnabled}
            masteredWords={masteredWords}
            onToggleMastered={onToggleMastered}
            onComplete={(stars) => onActivityComplete('flashcards', stars)}
          />
        )}
        {activeActivity === 'quiz' && (
          <ListeningQuizActivity
            unit={unit}
            accent={accent}
            soundEnabled={soundEnabled}
            onComplete={(stars) => onActivityComplete('quiz', stars)}
          />
        )}
        {activeActivity === 'match' && (
          <MemoryMatchActivity
            unit={unit}
            accent={accent}
            soundEnabled={soundEnabled}
            onComplete={(stars) => onActivityComplete('match', stars)}
          />
        )}
        {activeActivity === 'phonics' && (
          <PhonicsActivity
            unit={unit}
            accent={accent}
            soundEnabled={soundEnabled}
            onComplete={(stars) => onActivityComplete('phonics', stars)}
          />
        )}
        {activeActivity === 'sentence' && (
          <SentenceBuilderActivity
            unit={unit}
            accent={accent}
            soundEnabled={soundEnabled}
            onComplete={(stars) => onActivityComplete('sentence', stars)}
          />
        )}
      </div>
    </section>
  );
}
