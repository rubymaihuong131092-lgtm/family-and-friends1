import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { ALL_PHONICS_WITH_UNIT } from '../data/curriculum';
import type { SpeechAccent } from '../types';
import { speakEnglish } from '../utils/audio';

interface PhonicsBoardViewProps {
  accent: SpeechAccent;
  onOpenUnitPhonics: (unitId: string) => void;
}

type PhonicsGroup = 'all' | 'alphabet' | 'digraphs' | 'vowels';

export function PhonicsBoardView({ accent, onOpenUnitPhonics }: PhonicsBoardViewProps) {
  const [group, setGroup] = useState<PhonicsGroup>('all');

  const items = ALL_PHONICS_WITH_UNIT.filter((item) => {
    if (group === 'all') return true;
    const unitNum = item.unitCode === 'Starter' ? 0 : Number(item.unitCode.replace('Unit ', ''));
    if (group === 'alphabet') return unitNum >= 1 && unitNum <= 6;
    if (group === 'digraphs') return unitNum >= 7 && unitNum <= 9;
    return unitNum >= 10 && unitNum <= 15;
  });

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pop-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[#14213D] mb-1.5">Bảng ngữ âm Phonics</h1>
          <p className="text-slate-600">
            Luyện phát âm chuẩn từ bảng chữ cái Aa–Zz, âm ghép sh/ch/th đến nguyên âm ngắn a, e, i, o, u.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start">
          {(
            [
              { id: 'all', label: 'Tất cả' },
              { id: 'alphabet', label: 'Aa–Zz' },
              { id: 'digraphs', label: 'sh · ch · th' },
              { id: 'vowels', label: 'a · e · i · o · u' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGroup(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                group === tab.id ? 'bg-white text-[#14213D] shadow-xs' : 'text-slate-600 hover:text-[#14213D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
        {items.map((item) => (
          <div
            key={`${item.unitId}-${item.id}`}
            className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-3 hover:border-sky-300 transition-colors"
          >
            <button
              type="button"
              onClick={() => speakEnglish(item.soundPrompt, { accent, rate: 0.85 })}
              className="text-left group"
            >
              <div className="flex items-start justify-between mb-2">
                <span className="font-display text-2xl font-bold text-sky-700">{item.symbol}</span>
                <Volume2 size={16} className="text-slate-400 group-hover:text-sky-600 transition-colors" />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl" aria-hidden="true">{item.emoji}</span>
                <span className="text-sm font-bold text-[#14213D] truncate">{item.exampleWord}</span>
              </div>
              <p className="text-xs text-slate-500 truncate">
                {item.soundHint} · {item.exampleVi}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onOpenUnitPhonics(item.unitId)}
              className="pt-2 border-t border-slate-100 text-left text-xs font-medium text-slate-500 hover:text-sky-700 transition-colors truncate"
            >
              Ôn trong {item.unitCode}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
