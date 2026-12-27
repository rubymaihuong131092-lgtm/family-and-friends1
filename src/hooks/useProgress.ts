import { useCallback, useEffect, useMemo, useState } from 'react';
import { CURRICULUM, TOTAL_POSSIBLE_STARS } from '../data/curriculum';
import type { ActivityId, ProgressState, SpeechAccent, StickerBadge, UnitProgress } from '../types';

const STORAGE_KEY = 'ff1_2e_progress_v1';

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

const DEFAULT_PROGRESS: ProgressState = {
  units: {},
  masteredWords: [],
  lastUnitId: 'starter',
  soundEnabled: true,
  accent: 'en-GB',
  streakDays: 1,
  lastActiveDate: getTodayIso(),
};

function loadProgress(): ProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const today = getTodayIso();
    let streakDays = parsed.streakDays ?? 1;
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      const prev = new Date(parsed.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
      streakDays = diffDays === 1 ? streakDays + 1 : 1;
    }
    return {
      units: parsed.units ?? {},
      masteredWords: Array.isArray(parsed.masteredWords) ? parsed.masteredWords : [],
      lastUnitId: parsed.lastUnitId ?? 'starter',
      soundEnabled: parsed.soundEnabled ?? true,
      accent: parsed.accent === 'en-US' ? 'en-US' : 'en-GB',
      streakDays,
      lastActiveDate: today,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function getUnitStars(progress: UnitProgress | undefined): number {
  if (!progress) return 0;
  return (
    (progress.flashcards ?? 0) +
    (progress.quiz ?? 0) +
    (progress.match ?? 0) +
    (progress.phonics ?? 0) +
    (progress.sentence ?? 0)
  );
}

export function getUnitCompletedActivities(progress: UnitProgress | undefined): number {
  if (!progress) return 0;
  const activities: ActivityId[] = ['flashcards', 'quiz', 'match', 'phonics', 'sentence'];
  return activities.filter((id) => (progress[id] ?? 0) > 0).length;
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const recordActivityStars = useCallback((unitId: string, activityId: ActivityId, stars: number) => {
    const clamped = Math.max(0, Math.min(3, Math.round(stars)));
    setProgress((prev) => {
      const unitPrev = prev.units[unitId] ?? {};
      const existing = unitPrev[activityId] ?? 0;
      if (clamped <= existing && prev.lastUnitId === unitId) return prev;
      return {
        ...prev,
        lastUnitId: unitId,
        lastActiveDate: getTodayIso(),
        units: {
          ...prev.units,
          [unitId]: {
            ...unitPrev,
            [activityId]: Math.max(existing, clamped),
          },
        },
      };
    });
  }, []);

  const toggleMasteredWord = useCallback((wordId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredWords.includes(wordId);
      return {
        ...prev,
        masteredWords: exists
          ? prev.masteredWords.filter((id) => id !== wordId)
          : [...prev.masteredWords, wordId],
      };
    });
  }, []);

  const markWordMastered = useCallback((wordId: string) => {
    setProgress((prev) => {
      if (prev.masteredWords.includes(wordId)) return prev;
      return {
        ...prev,
        masteredWords: [...prev.masteredWords, wordId],
      };
    });
  }, []);

  const setLastUnit = useCallback((unitId: string) => {
    setProgress((prev) => (prev.lastUnitId === unitId ? prev : { ...prev, lastUnitId: unitId }));
  }, []);

  const toggleSound = useCallback(() => {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const setAccent = useCallback((accent: SpeechAccent) => {
    setProgress((prev) => ({ ...prev, accent }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress({
      ...DEFAULT_PROGRESS,
      soundEnabled: progress.soundEnabled,
      accent: progress.accent,
      lastActiveDate: getTodayIso(),
    });
  }, [progress.accent, progress.soundEnabled]);

  const totalStars = useMemo(() => {
    return Object.values(progress.units).reduce((sum, u) => sum + getUnitStars(u), 0);
  }, [progress.units]);

  const completedUnitsCount = useMemo(() => {
    return CURRICULUM.filter((unit) => getUnitCompletedActivities(progress.units[unit.id]) >= 3).length;
  }, [progress.units]);

  const stickers: StickerBadge[] = useMemo(() => {
    const masteredCount = progress.masteredWords.length;
    const phonicsDone = CURRICULUM.filter((u) => (progress.units[u.id]?.phonics ?? 0) > 0).length;
    const sentenceDone = CURRICULUM.filter((u) => (progress.units[u.id]?.sentence ?? 0) > 0).length;
    const matchDone = CURRICULUM.filter((u) => (progress.units[u.id]?.match ?? 0) > 0).length;

    return [
      {
        id: 'first-star',
        title: 'Khởi hành vui vẻ',
        description: 'Đạt ngôi sao đầu tiên',
        emoji: '⭐',
        unlocked: totalStars >= 1,
        progressText: `${Math.min(totalStars, 1)}/1 sao`,
      },
      {
        id: 'word-collector',
        title: 'Nhà sưu tầm từ vựng',
        description: 'Thuộc 20 từ vựng tiếng Anh',
        emoji: '📚',
        unlocked: masteredCount >= 20,
        progressText: `${Math.min(masteredCount, 20)}/20 từ`,
      },
      {
        id: 'phonics-explorer',
        title: 'Đôi tai tinh anh',
        description: 'Hoàn thành 5 bài Ngữ âm',
        emoji: '🎧',
        unlocked: phonicsDone >= 5,
        progressText: `${Math.min(phonicsDone, 5)}/5 bài`,
      },
      {
        id: 'memory-champ',
        title: 'Trí nhớ siêu phàm',
        description: 'Chơi thắng 5 bài Ghép cặp',
        emoji: '🧩',
        unlocked: matchDone >= 5,
        progressText: `${Math.min(matchDone, 5)}/5 bài`,
      },
      {
        id: 'sentence-builder',
        title: 'Cây bút nhí',
        description: 'Hoàn thành 5 bài Xây câu',
        emoji: '✍️',
        unlocked: sentenceDone >= 5,
        progressText: `${Math.min(sentenceDone, 5)}/5 bài`,
      },
      {
        id: 'halfway-hero',
        title: 'Nửa chặng đường',
        description: 'Hoàn thành ít nhất 8 Unit',
        emoji: '🚀',
        unlocked: completedUnitsCount >= 8,
        progressText: `${Math.min(completedUnitsCount, 8)}/8 Unit`,
      },
      {
        id: 'star-hunter',
        title: 'Thợ săn sao',
        description: 'Tích lũy 50 ngôi sao',
        emoji: '🌟',
        unlocked: totalStars >= 50,
        progressText: `${Math.min(totalStars, 50)}/50 sao`,
      },
      {
        id: 'ff1-champion',
        title: 'Quán quân FF1',
        description: 'Chinh phục 16/16 Unit',
        emoji: '🏆',
        unlocked: completedUnitsCount >= 16,
        progressText: `${completedUnitsCount}/16 Unit`,
      },
    ];
  }, [completedUnitsCount, progress.masteredWords.length, progress.units, totalStars]);

  return {
    progress,
    totalStars,
    totalPossibleStars: TOTAL_POSSIBLE_STARS,
    completedUnitsCount,
    stickers,
    recordActivityStars,
    toggleMasteredWord,
    markWordMastered,
    setLastUnit,
    toggleSound,
    setAccent,
    resetAllProgress,
  };
}
