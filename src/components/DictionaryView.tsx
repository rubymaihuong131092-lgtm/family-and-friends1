import { useMemo, useState } from 'react';
import { Check, Search, Snail, Volume2, X } from 'lucide-react';
import { ALL_WORDS_WITH_UNIT, CURRICULUM } from '../data/curriculum';
import type { SpeechAccent } from '../types';
import { playSoundFx, speakEnglish } from '../utils/audio';

interface DictionaryViewProps {
  accent: SpeechAccent;
  soundEnabled: boolean;
  masteredWords: string[];
  onToggleMastered: (wordId: string) => void;
}

export function DictionaryView({ accent, soundEnabled, masteredWords, onToggleMastered }: DictionaryViewProps) {
  const [query, setQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'mastered' | 'learning'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_WORDS_WITH_UNIT.filter((item) => {
      if (unitFilter !== 'all' && item.unitId !== unitFilter) return false;
      const isMastered = masteredWords.includes(item.id);
      if (statusFilter === 'mastered' && !isMastered) return false;
      if (statusFilter === 'learning' && isMastered) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.vietnamese.toLowerCase().includes(q) ||
        item.unitCode.toLowerCase().includes(q)
      );
    });
  }, [masteredWords, query, statusFilter, unitFilter]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pop-in">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#14213D] mb-1.5">Từ điển hình ảnh</h1>
        <p className="text-slate-600">
          Chạm vào bất kỳ thẻ từ nào để nghe phát âm tiếng Anh chuẩn. Hiện có{' '}
          <strong className="text-[#14213D] tabular-nums">{ALL_WORDS_WITH_UNIT.length}</strong> từ từ Starter đến Unit 15.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6 flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm từ tiếng Anh hoặc nghĩa tiếng Việt..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#14213D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Xóa tìm kiếm"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <select
          value={unitFilter}
          onChange={(e) => setUnitFilter(e.target.value)}
          aria-label="Lọc theo bài học"
          className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#14213D] focus:outline-none focus:ring-2 focus:ring-sky-500/30"
        >
          <option value="all">Tất cả 16 bài học</option>
          {CURRICULUM.map((u) => (
            <option key={u.id} value={u.id}>
              {u.code}: {u.title}
            </option>
          ))}
        </select>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0">
          {(
            [
              { id: 'all', label: 'Tất cả' },
              { id: 'learning', label: 'Đang học' },
              { id: 'mastered', label: 'Đã thuộc' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                statusFilter === tab.id ? 'bg-white text-[#14213D] shadow-xs' : 'text-slate-600 hover:text-[#14213D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-xs text-slate-500 mb-4 tabular-nums">
        Hiển thị {filtered.length} từ vựng · Đã thuộc {masteredWords.length}/{ALL_WORDS_WITH_UNIT.length} từ
      </p>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
          <p className="text-slate-600 mb-3">Không tìm thấy từ vựng nào phù hợp với bộ lọc hiện tại.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setUnitFilter('all');
              setStatusFilter('all');
            }}
            className="px-4 py-2 rounded-xl bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 transition-colors"
          >
            Xem lại tất cả
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const mastered = masteredWords.includes(item.id);
            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-3 hover:border-sky-300 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.word, { accent, rate: 0.92 })}
                      className="w-14 h-14 shrink-0 rounded-xl bg-sky-50 hover:bg-sky-100 flex items-center justify-center text-3xl transition-colors"
                      aria-label={`Nghe từ ${item.word}`}
                    >
                      {item.emoji}
                    </button>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">
                        {item.unitCode} · {item.phonetic}
                      </p>
                      <h2 className="text-lg font-bold text-[#14213D] truncate">{item.word}</h2>
                      <p className="text-sm text-slate-600 truncate">{item.vietnamese}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onToggleMastered(item.id);
                      playSoundFx(mastered ? 'flip' : 'match', soundEnabled);
                    }}
                    title={mastered ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}
                    className={`w-8 h-8 shrink-0 rounded-lg border flex items-center justify-center transition-colors ${
                      mastered
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                        : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    <Check size={15} />
                  </button>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.word, { accent, rate: 0.92 })}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap"
                  >
                    <Volume2 size={14} />
                    Nghe từ
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.word, { accent, rate: 0.6 })}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 whitespace-nowrap"
                  >
                    <Snail size={14} />
                    Chậm
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.example, { accent, rate: 0.9 })}
                    className="text-xs font-medium text-slate-500 hover:text-[#14213D] whitespace-nowrap"
                  >
                    Nghe câu mẫu
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
