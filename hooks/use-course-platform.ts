'use client';

import { useEffect, useMemo, useState } from 'react';

const PROGRESS_KEY = 'eurasia.course-progress';
const ACCESS_KEY = 'eurasia.course-access';

interface StoredProgress {
  completedLessonIds: string[];
  lastLessonHref: string | null;
}

interface StoredAccess {
  openModuleSlugs: string[];
}

function readJson<T>(key: string, fallback: T) {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const rawValue = window.localStorage.getItem(key);
    return rawValue ? (JSON.parse(rawValue) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function useCoursePlatform(allLessonIds: string[], defaultOpenModuleSlugs: string[]) {
  const [hydrated, setHydrated] = useState(false);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [lastLessonHref, setLastLessonHrefState] = useState<string | null>(null);
  const [openModuleSlugs, setOpenModuleSlugs] = useState<string[]>(defaultOpenModuleSlugs);
  const defaultOpenKey = defaultOpenModuleSlugs.join('|');

  useEffect(() => {
    const progress = readJson<StoredProgress>(PROGRESS_KEY, {
      completedLessonIds: [],
      lastLessonHref: null,
    });
    const access = readJson<StoredAccess>(ACCESS_KEY, {
      openModuleSlugs: defaultOpenModuleSlugs,
    });

    setCompletedLessonIds(Array.isArray(progress.completedLessonIds) ? progress.completedLessonIds : []);
    setLastLessonHrefState(progress.lastLessonHref || null);
    setOpenModuleSlugs(
      Array.isArray(access.openModuleSlugs) && access.openModuleSlugs.length > 0
        ? access.openModuleSlugs
        : defaultOpenModuleSlugs
    );
    setHydrated(true);
  }, [defaultOpenKey]);

  const persistProgress = (nextValue: StoredProgress) => {
    setCompletedLessonIds(nextValue.completedLessonIds);
    setLastLessonHrefState(nextValue.lastLessonHref);
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(nextValue));
  };

  const persistAccess = (nextOpenModuleSlugs: string[]) => {
    const uniqueSlugs = Array.from(new Set(nextOpenModuleSlugs));
    setOpenModuleSlugs(uniqueSlugs);
    window.localStorage.setItem(ACCESS_KEY, JSON.stringify({ openModuleSlugs: uniqueSlugs }));
  };

  const completedSet = useMemo(() => new Set(completedLessonIds), [completedLessonIds]);
  const openModuleSet = useMemo(() => new Set(openModuleSlugs), [openModuleSlugs]);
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
    lastLessonHref,
    openModuleSlugs,
    openModuleSet,
    isModuleOpen: (moduleSlug: string) => openModuleSet.has(moduleSlug),
    markLessonComplete: (lessonId: string, href?: string) =>
      persistProgress({
        completedLessonIds: Array.from(new Set([...completedLessonIds, lessonId])),
        lastLessonHref: href || lastLessonHref,
      }),
    setLastLessonHref: (href: string) =>
      persistProgress({
        completedLessonIds,
        lastLessonHref: href,
      }),
    openModule: (moduleSlug: string) => persistAccess([...openModuleSlugs, moduleSlug]),
    closeModule: (moduleSlug: string) => persistAccess(openModuleSlugs.filter((slug) => slug !== moduleSlug)),
  };
}
