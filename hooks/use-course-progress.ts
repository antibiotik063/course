'use client';

import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'eurasia.course-progress';

interface StoredProgress {
  completedLessonIds: string[];
}

function readProgress(): StoredProgress {
  if (typeof window === 'undefined') {
    return { completedLessonIds: [] };
  }

  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);

    if (!rawValue) {
      return { completedLessonIds: [] };
    }

    const parsed = JSON.parse(rawValue) as StoredProgress;
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
    };
  } catch {
    return { completedLessonIds: [] };
  }
}

export function useCourseProgress(allLessonIds: string[]) {
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const progress = readProgress();
    setCompletedLessonIds(progress.completedLessonIds);
    setHydrated(true);
  }, []);

  const persist = (nextIds: string[]) => {
    const uniqueIds = Array.from(new Set(nextIds));
    setCompletedLessonIds(uniqueIds);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ completedLessonIds: uniqueIds }));
  };

  const completedSet = useMemo(() => new Set(completedLessonIds), [completedLessonIds]);
  const completedCount = allLessonIds.filter((lessonId) => completedSet.has(lessonId)).length;
  const totalCount = allLessonIds.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return {
    hydrated,
    completedLessonIds,
    completedSet,
    completedCount,
    totalCount,
    progressPercent,
    markLessonComplete: (lessonId: string) => persist([...completedLessonIds, lessonId]),
  };
}
