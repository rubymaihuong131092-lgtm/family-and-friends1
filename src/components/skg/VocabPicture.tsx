import { VOCAB_PHOTO_MAP, VOCAB_SHEETS, type SheetQuadrant } from '../../data/skgData';
import { UNIT1_PHOTO_MAP, UNIT1_SHEETS } from '../../data/unit1Data';
import { UNIT2_PHOTO_MAP, UNIT2_SHEETS, UNIT2_SINGLE_PHOTOS } from '../../data/unit2Data';
import { UNIT3_PHOTO_MAP, UNIT3_SHEETS, UNIT3_SINGLE_PHOTOS } from '../../data/unit3Data';
import { UNIT4_PHOTO_MAP, UNIT4_SHEETS, UNIT4_SINGLE_PHOTOS } from '../../data/unit4Data';
import { UNIT5_PHOTO_MAP, UNIT5_SHEETS } from '../../data/unit5Data';
import { UNIT6_PHOTO_MAP, UNIT6_SHEETS } from '../../data/unit6Data';
import { UNIT7_PHOTO_MAP, UNIT7_SHEETS } from '../../data/unit7Data';
import { UNIT8_PHOTO_MAP, UNIT8_SHEETS } from '../../data/unit8Data';
import { UNIT9_PHOTO_MAP, UNIT9_SHEETS } from '../../data/unit9Data';
import { UNIT10_PHOTO_MAP, UNIT10_SHEETS } from '../../data/unit10Data';
import { UNIT11_PHOTO_MAP, UNIT11_SHEETS } from '../../data/unit11Data';
import { UNIT12_PHOTO_MAP, UNIT12_SHEETS } from '../../data/unit12Data';
import { UNIT13_PHOTO_MAP, UNIT13_SHEETS } from '../../data/unit13Data';
import { UNIT14_PHOTO_MAP, UNIT14_SHEETS } from '../../data/unit14Data';
import { UNIT15_PHOTO_MAP, UNIT15_SHEETS } from '../../data/unit15Data';
import type { VocabEntry } from '../../types/skg';

interface VocabPictureProps {
  item: VocabEntry;
  size?: 'grid' | 'memory' | 'spotlight';
}

const QUAD_STYLE: Record<SheetQuadrant, React.CSSProperties> = {
  tl: { left: 0, top: 0 },
  tr: { right: 0, top: 0 },
  bl: { left: 0, bottom: 0 },
  br: { right: 0, bottom: 0 },
};

const NUMBER_PALETTE: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  '1': { bg: '#fef2f2', border: '#fca5a5', text: '#dc2626', dot: '#ef4444' },
  '2': { bg: '#fff7ed', border: '#fdba74', text: '#ea580c', dot: '#f97316' },
  '3': { bg: '#fefce8', border: '#fde047', text: '#ca8a04', dot: '#eab308' },
  '4': { bg: '#f0fdf4', border: '#86efac', text: '#16a34a', dot: '#22c55e' },
  '5': { bg: '#eff6ff', border: '#93c5fd', text: '#2563eb', dot: '#3b82f6' },
  '6': { bg: '#faf5ff', border: '#d8b4fe', text: '#9333ea', dot: '#a855f7' },
  '7': { bg: '#fdf2f8', border: '#f9a8d4', text: '#db2777', dot: '#ec4899' },
  '8': { bg: '#ecfeff', border: '#67e8f9', text: '#0891b2', dot: '#06b6d4' },
  '9': { bg: '#fffbeb', border: '#fcd34d', text: '#d97706', dot: '#f59e0b' },
  '10': { bg: '#eef2ff', border: '#a5b4fc', text: '#4f46e5', dot: '#6366f1' },
  '11': { bg: '#fef2f2', border: '#fca5a5', text: '#b91c1c', dot: '#ef4444' },
  '12': { bg: '#fff7ed', border: '#fdba74', text: '#c2410c', dot: '#f97316' },
  '13': { bg: '#fefce8', border: '#fde047', text: '#a16207', dot: '#eab308' },
  '14': { bg: '#f0fdf4', border: '#86efac', text: '#15803d', dot: '#22c55e' },
  '15': { bg: '#eff6ff', border: '#93c5fd', text: '#1d4ed8', dot: '#3b82f6' },
  '16': { bg: '#faf5ff', border: '#d8b4fe', text: '#7e22ce', dot: '#a855f7' },
  '17': { bg: '#fdf2f8', border: '#f9a8d4', text: '#be185d', dot: '#ec4899' },
  '18': { bg: '#ecfeff', border: '#67e8f9', text: '#0e7490', dot: '#06b6d4' },
  '19': { bg: '#fffbeb', border: '#fcd34d', text: '#b45309', dot: '#f59e0b' },
  '20': { bg: '#eef2ff', border: '#a5b4fc', text: '#4338ca', dot: '#6366f1' },
};

/** Displays direct crisp number illustrations for 1–20 and unique vivid realistic photographs for all other words */
export function VocabPicture({ item, size = 'grid' }: VocabPictureProps) {
  const frameClass =
    size === 'spotlight'
      ? 'w-44 h-44 mx-auto rounded-2xl border-4 border-white shadow-md'
      : size === 'memory'
        ? 'w-28 h-28 mx-auto rounded-xl border-2 border-orange-200 shadow-xs'
        : 'w-40 h-40 rounded-2xl border border-orange-100 shadow-xs';

  if (item.visualType === 'number') {
    const numCount = parseInt(item.visualValue, 10) || 0;
    const isTwoDigit = numCount >= 10;
    const pal = NUMBER_PALETTE[item.visualValue] ?? NUMBER_PALETTE['1'];
    const numTextClass =
      size === 'memory'
        ? isTwoDigit
          ? 'text-4xl'
          : 'text-6xl'
        : size === 'spotlight'
          ? isTwoDigit
            ? 'text-6xl'
            : 'text-8xl'
          : isTwoDigit
            ? 'text-5xl'
            : 'text-7xl';
    const dotClass =
      size === 'memory'
        ? isTwoDigit
          ? 'w-1.5 h-1.5'
          : 'w-2 h-2'
        : isTwoDigit
          ? 'w-2 h-2'
          : 'w-2.5 h-2.5';

    return (
      <div
        className={`${frameClass} flex flex-col items-center justify-center select-none p-2`}
        style={{ backgroundColor: pal.bg, borderColor: pal.border, borderWidth: size === 'spotlight' ? 4 : 2 }}
        aria-label={`Number ${item.visualValue}`}
      >
        <span
          className={`${numTextClass} font-extrabold leading-none tabular-nums`}
          style={{ color: pal.text }}
        >
          {item.visualValue}
        </span>
        {numCount > 0 && (
          <div className="flex flex-wrap justify-center gap-1 mt-2 max-w-[92%]">
            {Array.from({ length: numCount }).map((_, idx) => (
              <span
                key={idx}
                className={`${dotClass} rounded-full`}
                style={{ backgroundColor: pal.dot }}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  const singleSrc =
    UNIT2_SINGLE_PHOTOS[item.word] ?? UNIT3_SINGLE_PHOTOS[item.word] ?? UNIT4_SINGLE_PHOTOS[item.word];
  if (singleSrc) {
    return (
      <div className={`relative overflow-hidden bg-white ${frameClass}`}>
        <img
          src={singleSrc}
          alt={item.word}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover pointer-events-none select-none"
        />
      </div>
    );
  }

  const starterMapping = VOCAB_PHOTO_MAP[item.word];
  const unit1Mapping = UNIT1_PHOTO_MAP[item.word];
  const unit2Mapping = UNIT2_PHOTO_MAP[item.word];
  const unit3Mapping = UNIT3_PHOTO_MAP[item.word];
  const unit4Mapping = UNIT4_PHOTO_MAP[item.word];
  const unit5Mapping = UNIT5_PHOTO_MAP[item.word];
  const unit6Mapping = UNIT6_PHOTO_MAP[item.word];
  const unit7Mapping = UNIT7_PHOTO_MAP[item.word];
  const unit8Mapping = UNIT8_PHOTO_MAP[item.word];
  const unit9Mapping = UNIT9_PHOTO_MAP[item.word];
  const unit10Mapping = UNIT10_PHOTO_MAP[item.word];
  const unit11Mapping = UNIT11_PHOTO_MAP[item.word];
  const unit12Mapping = UNIT12_PHOTO_MAP[item.word];
  const unit13Mapping = UNIT13_PHOTO_MAP[item.word];
  const unit14Mapping = UNIT14_PHOTO_MAP[item.word];
  const unit15Mapping = UNIT15_PHOTO_MAP[item.word];
  const isUnit10 = item.id >= 1001 && item.id <= 1015 && Boolean(unit10Mapping);
  const isUnit11 = item.id >= 1101 && item.id <= 1115 && Boolean(unit11Mapping);
  const isUnit12 = item.id >= 1201 && item.id <= 1215 && Boolean(unit12Mapping);
  const isUnit13 = item.id >= 1301 && item.id <= 1317 && Boolean(unit13Mapping);
  const isUnit14 = item.id >= 1401 && item.id <= 1415 && Boolean(unit14Mapping);
  const isUnit15 = item.id >= 1501 && item.id <= 1515 && Boolean(unit15Mapping);
  const resolvedSrc = isUnit15 && unit15Mapping
    ? UNIT15_SHEETS[unit15Mapping.sheet]
    : isUnit14 && unit14Mapping
      ? UNIT14_SHEETS[unit14Mapping.sheet]
      : isUnit13 && unit13Mapping
        ? UNIT13_SHEETS[unit13Mapping.sheet]
        : isUnit12 && unit12Mapping
          ? UNIT12_SHEETS[unit12Mapping.sheet]
          : isUnit11 && unit11Mapping
            ? UNIT11_SHEETS[unit11Mapping.sheet]
            : isUnit10 && unit10Mapping
              ? UNIT10_SHEETS[unit10Mapping.sheet]
              : starterMapping
                ? VOCAB_SHEETS[starterMapping.sheet]
                : unit1Mapping
                  ? UNIT1_SHEETS[unit1Mapping.sheet]
                  : unit2Mapping
                    ? UNIT2_SHEETS[unit2Mapping.sheet]
                    : unit3Mapping
                      ? UNIT3_SHEETS[unit3Mapping.sheet]
                      : unit4Mapping
                        ? UNIT4_SHEETS[unit4Mapping.sheet]
                        : unit5Mapping
                          ? UNIT5_SHEETS[unit5Mapping.sheet]
                          : unit6Mapping
                            ? UNIT6_SHEETS[unit6Mapping.sheet]
                            : unit7Mapping
                              ? UNIT7_SHEETS[unit7Mapping.sheet]
                              : unit8Mapping
                                ? UNIT8_SHEETS[unit8Mapping.sheet]
                                : unit9Mapping
                                  ? UNIT9_SHEETS[unit9Mapping.sheet]
                                  : unit10Mapping
                                    ? UNIT10_SHEETS[unit10Mapping.sheet]
                                    : unit11Mapping
                                      ? UNIT11_SHEETS[unit11Mapping.sheet]
                                      : unit12Mapping
                                        ? UNIT12_SHEETS[unit12Mapping.sheet]
                                        : unit13Mapping
                                          ? UNIT13_SHEETS[unit13Mapping.sheet]
                                          : unit14Mapping
                                            ? UNIT14_SHEETS[unit14Mapping.sheet]
                                            : unit15Mapping
                                              ? UNIT15_SHEETS[unit15Mapping.sheet]
                                              : null;
  const resolvedQuad = isUnit15
    ? unit15Mapping?.quad
    : isUnit14
      ? unit14Mapping?.quad
      : isUnit13
        ? unit13Mapping?.quad
        : isUnit12
          ? unit12Mapping?.quad
          : isUnit11
            ? unit11Mapping?.quad
            : isUnit10
              ? unit10Mapping?.quad
              : starterMapping?.quad ??
                unit1Mapping?.quad ??
                unit2Mapping?.quad ??
                unit3Mapping?.quad ??
                unit4Mapping?.quad ??
                unit5Mapping?.quad ??
                unit6Mapping?.quad ??
                unit7Mapping?.quad ??
                unit8Mapping?.quad ??
                unit9Mapping?.quad ??
                unit10Mapping?.quad ??
                unit11Mapping?.quad ??
                unit12Mapping?.quad ??
                unit13Mapping?.quad ??
                unit14Mapping?.quad ??
                unit15Mapping?.quad;

  if (!resolvedSrc || !resolvedQuad) {
    return (
      <div className={`${frameClass} bg-orange-100 flex items-center justify-center font-extrabold text-orange-700`}>
        {item.word}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-white ${frameClass}`}>
      <img
        src={resolvedSrc}
        alt={item.word}
        referrerPolicy="no-referrer"
        className="absolute max-w-none pointer-events-none select-none"
        style={{
          width: '206%',
          height: '206%',
          objectFit: 'cover',
          ...QUAD_STYLE[resolvedQuad],
        }}
      />
    </div>
  );
}
