import { SKG_BRAND } from '../../data/skgData';
import type { SkgState } from '../../types/skg';
import { downloadReportAsPng } from '../../utils/reportExport';

interface ReportModalProps {
  open: boolean;
  state: SkgState;
  onClose: () => void;
}

export function ReportModal({ open, state, onClose }: ReportModalProps) {
  if (!open) return null;

  const rows = Object.values(state.records);
  const doneCount = rows.filter((r) => r.done).length;
  const totalCorrectApprox = Math.round(state.totalScore / 10);
  const accuracy =
    totalCorrectApprox + state.totalWrong > 0
      ? Math.round((totalCorrectApprox / (totalCorrectApprox + state.totalWrong)) * 100)
      : 0;

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 flex items-center justify-center p-4">
      <div
        id="skg-printable-report"
        className="bg-white border-4 border-orange-600 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl animate-pop-in"
      >
        {/* Header with logo */}
        <div className="bg-orange-700 text-white p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={SKG_BRAND.logoPath}
              alt="Logo Trung tâm Ngoại ngữ S.K.G"
              referrerPolicy="no-referrer"
              className="w-20 h-20 rounded-2xl bg-white object-contain p-1.5 shrink-0"
            />
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">{SKG_BRAND.centerName}</h2>
              <p className="text-sm font-semibold text-orange-100">
                {SKG_BRAND.address} · Hotline: {SKG_BRAND.hotline}
              </p>
              <p className="text-sm font-extrabold text-yellow-200 mt-1">
                LEARNING REPORT CARD · FAMILY &amp; FRIENDS 1
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="no-print px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm"
          >
            Close
          </button>
        </div>

        {/* Student info & totals */}
        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-orange-50 border-2 border-orange-200 rounded-2xl p-4">
            <div>
              <p className="text-xs font-bold text-orange-800 uppercase">Student Name</p>
              <p className="text-lg font-extrabold text-stone-900">{state.student?.name ?? 'Guest'}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-orange-800 uppercase">Class</p>
              <p className="text-lg font-extrabold text-stone-900">{state.student?.className ?? '—'}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-orange-800 uppercase">Total Score</p>
              <p className="text-lg font-extrabold text-orange-700 tabular-nums">{state.totalScore} pts</p>
            </div>
            <div>
              <p className="text-xs font-bold text-orange-800 uppercase">Date</p>
              <p className="text-sm font-bold text-stone-700 mt-0.5">{new Date().toLocaleDateString('en-GB')}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="rounded-xl border-2 border-stone-200 p-3">
              <p className="text-xs font-bold text-stone-500">Tasks Done</p>
              <p className="text-2xl font-extrabold text-green-700 tabular-nums">{doneCount}</p>
            </div>
            <div className="rounded-xl border-2 border-stone-200 p-3">
              <p className="text-xs font-bold text-stone-500">Wrong Attempts</p>
              <p className="text-2xl font-extrabold text-red-600 tabular-nums">{state.totalWrong}</p>
            </div>
            <div className="rounded-xl border-2 border-stone-200 p-3">
              <p className="text-xs font-bold text-stone-500">Best Streak</p>
              <p className="text-2xl font-extrabold text-orange-600 tabular-nums">{state.bestStreak}</p>
            </div>
            <div className="rounded-xl border-2 border-stone-200 p-3">
              <p className="text-xs font-bold text-stone-500">Accuracy</p>
              <p className="text-2xl font-extrabold text-stone-900 tabular-nums">{accuracy}%</p>
            </div>
          </div>

          {/* Records table */}
          <div className="overflow-x-auto border-2 border-orange-200 rounded-2xl">
            <table className="w-full text-sm text-left">
              <thead className="bg-stone-900 text-white">
                <tr>
                  <th className="py-3 px-4 font-bold">Section / Task</th>
                  <th className="py-3 px-4 font-bold">Status</th>
                  <th className="py-3 px-4 font-bold text-right">Score</th>
                  <th className="py-3 px-4 font-bold text-right">Wrong</th>
                  <th className="py-3 px-4 font-bold text-right">Best Streak</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-orange-100">
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 px-4 text-center text-stone-500 font-semibold">
                      Complete any lesson, game, or quiz to record results here.
                    </td>
                  </tr>
                ) : (
                  rows.map((r) => (
                    <tr key={r.id}>
                      <td className="py-3 px-4 font-bold text-stone-900">
                        <span className="text-orange-700">{r.section}</span> — {r.title}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`font-extrabold ${r.done ? 'text-green-700' : 'text-orange-600'}`}>
                          {r.done ? 'DONE' : 'IN PROGRESS'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-extrabold tabular-nums">{r.score} pts</td>
                      <td className="py-3 px-4 text-right font-bold text-red-600 tabular-nums">{r.wrong}</td>
                      <td className="py-3 px-4 text-right font-bold text-orange-700 tabular-nums">{r.bestStreak}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="no-print flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => downloadReportAsPng(state)}
              className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-sm"
            >
              Save Report as PNG Image
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm"
            >
              Save / Print PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
