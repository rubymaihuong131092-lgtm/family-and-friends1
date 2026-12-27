import { useState } from 'react';
import { Award, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { ALL_WORDS_WITH_UNIT, CURRICULUM } from '../data/curriculum';
import type { ProgressState, SpeechAccent, StickerBadge } from '../types';
import { getUnitStars } from '../hooks/useProgress';
import { StarRow } from './StarRow';

interface ProgressViewProps {
  progress: ProgressState;
  totalStars: number;
  totalPossibleStars: number;
  completedUnitsCount: number;
  stickers: StickerBadge[];
  onToggleSound: () => void;
  onChangeAccent: (accent: SpeechAccent) => void;
  onResetAll: () => void;
  onOpenUnit: (unitId: string) => void;
}

export function ProgressView({
  progress,
  totalStars,
  totalPossibleStars,
  completedUnitsCount,
  stickers,
  onToggleSound,
  onChangeAccent,
  onResetAll,
  onOpenUnit,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const unlockedCount = stickers.filter((s) => s.unlocked).length;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pop-in">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#14213D] mb-1.5">Tiến độ & Bộ sưu tập nhãn dán</h1>
        <p className="text-slate-600">
          Theo dõi số sao, từ vựng đã thuộc và phần thưởng khích lệ bé mỗi ngày học Family & Friends 1.
        </p>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500 mb-1">Tổng số sao</p>
          <p className="text-3xl font-bold text-[#14213D] tabular-nums">
            {totalStars}
            <span className="text-base font-medium text-slate-400">/{totalPossibleStars}</span>
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500 mb-1">Từ vựng đã thuộc</p>
          <p className="text-3xl font-bold text-[#14213D] tabular-nums">
            {progress.masteredWords.length}
            <span className="text-base font-medium text-slate-400">/{ALL_WORDS_WITH_UNIT.length}</span>
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500 mb-1">Bài học đã xong</p>
          <p className="text-3xl font-bold text-[#14213D] tabular-nums">
            {completedUnitsCount}
            <span className="text-base font-medium text-slate-400">/{CURRICULUM.length}</span>
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500 mb-1">Chuỗi ngày học</p>
          <p className="text-3xl font-bold text-[#14213D] tabular-nums">
            {progress.streakDays}
            <span className="text-base font-medium text-slate-400"> ngày</span>
          </p>
        </div>
      </div>

      {/* Stickers */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-[#14213D] flex items-center gap-2">
            <Award size={20} className="text-amber-500" />
            Nhãn dán thành tích ({unlockedCount}/{stickers.length})
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stickers.map((s) => (
            <div
              key={s.id}
              className={`rounded-2xl border p-5 transition-colors ${
                s.unlocked
                  ? 'bg-amber-50/70 border-amber-200'
                  : 'bg-white border-slate-200 opacity-75'
              }`}
            >
              <div className="text-4xl mb-3" aria-hidden="true">
                {s.unlocked ? s.emoji : '🔒'}
              </div>
              <h3 className="font-bold text-[#14213D] mb-0.5">{s.title}</h3>
              <p className="text-xs text-slate-600 mb-2">{s.description}</p>
              <p className={`text-xs font-semibold tabular-nums ${s.unlocked ? 'text-amber-700' : 'text-slate-400'}`}>
                {s.unlocked ? 'Đã mở khóa' : s.progressText}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Unit table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-[#14213D]">Bảng điểm từng Unit</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="py-3 px-6 font-medium">Bài học</th>
                <th className="py-3 px-3 font-medium text-center">Từ vựng</th>
                <th className="py-3 px-3 font-medium text-center">Nghe</th>
                <th className="py-3 px-3 font-medium text-center">Ghép cặp</th>
                <th className="py-3 px-3 font-medium text-center">Ngữ âm</th>
                <th className="py-3 px-3 font-medium text-center">Xây câu</th>
                <th className="py-3 px-6 font-medium text-right">Tổng sao</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CURRICULUM.map((unit) => {
                const up = progress.units[unit.id];
                const total = getUnitStars(up);
                return (
                  <tr key={unit.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-6">
                      <button
                        type="button"
                        onClick={() => onOpenUnit(unit.id)}
                        className="text-left hover:text-sky-700 font-medium text-[#14213D]"
                      >
                        <span className="text-slate-500 font-normal">{unit.code}:</span> {unit.title}
                      </button>
                    </td>
                    {(['flashcards', 'quiz', 'match', 'phonics', 'sentence'] as const).map((actId) => (
                      <td key={actId} className="py-3 px-3 text-center">
                        <StarRow earned={up?.[actId] ?? 0} total={3} size={13} />
                      </td>
                    ))}
                    <td className="py-3 px-6 text-right font-semibold tabular-nums text-[#14213D]">
                      {total}/15
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audio & Reset settings */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-[#14213D] hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            {progress.soundEnabled ? <Volume2 size={17} className="text-emerald-600" /> : <VolumeX size={17} className="text-slate-400" />}
            Hiệu ứng âm thanh: {progress.soundEnabled ? 'Bật' : 'Tắt'}
          </button>

          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => onChangeAccent('en-GB')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                progress.accent === 'en-GB' ? 'bg-white text-[#14213D] shadow-xs' : 'text-slate-600'
              }`}
            >
              Giọng Anh (UK)
            </button>
            <button
              type="button"
              onClick={() => onChangeAccent('en-US')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                progress.accent === 'en-US' ? 'bg-white text-[#14213D] shadow-xs' : 'text-slate-600'
              }`}
            >
              Giọng Mỹ (US)
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors self-start sm:self-auto whitespace-nowrap"
        >
          <RotateCcw size={15} />
          Đặt lại tiến độ
        </button>
      </div>

      {/* Confirmation modal (no window.confirm) */}
      {confirmReset && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-sm w-full shadow-lg animate-pop-in">
            <h3 className="text-lg font-bold text-[#14213D] mb-2">Xóa toàn bộ tiến độ học?</h3>
            <p className="text-sm text-slate-600 mb-5">
              Số sao, từ vựng đã thuộc và nhãn dán đã mở khóa trên thiết bị này sẽ trở về ban đầu.
            </p>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700"
              >
                Xác nhận đặt lại
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
