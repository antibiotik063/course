'use client';

import Link from 'next/link';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCoursePlatform } from '@/hooks/use-course-platform';
import type { CourseLesson } from '@/lib/course';

interface LessonActionsProps {
  currentLesson: CourseLesson;
  allLessonIds: string[];
  defaultOpenModuleSlugs: string[];
  previousLesson: CourseLesson | null;
  nextLesson: CourseLesson | null;
}

export function LessonActions({
  currentLesson,
  allLessonIds,
  defaultOpenModuleSlugs,
  previousLesson,
  nextLesson,
}: LessonActionsProps) {
  const { completedSet, markLessonComplete } = useCoursePlatform(allLessonIds, defaultOpenModuleSlugs);
  const isCompleted = completedSet.has(currentLesson.id);

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-12 pt-8 border-t border-border">
        {previousLesson ? (
          <Link
            href={previousLesson.href}
            className="flex items-center gap-2 text-muted-foreground hover:text-gold-500 transition-colors group"
          >
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <div className="text-left">
              <div className="text-xs text-muted-foreground mb-1">Предыдущий урок</div>
              <div className="text-sm font-medium">{previousLesson.title}</div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() => markLessonComplete(currentLesson.id, currentLesson.href)}
            className="btn-primary"
            disabled={isCompleted}
          >
            <Check className="w-4 h-4 mr-2" />
            {isCompleted ? 'Урок завершён' : 'Завершить урок'}
          </Button>

          {nextLesson && (
            <Link href={nextLesson.href}>
              <Button className="btn-outline-gold group">
                Следующий урок
                <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          )}
        </div>
      </div>

      {nextLesson && (
        <div className="glass-card rounded-2xl p-6 mt-8">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2">Продолжение</p>
          <h2 className="text-2xl font-semibold text-white mb-3">После этого урока можно сразу идти дальше</h2>
          <p className="text-muted-foreground mb-5">
            Платформа запоминает прогресс и помогает быстро вернуться к следующему шагу без лишней навигации.
          </p>
          <Link href={nextLesson.href}>
            <Button className="btn-primary group">
              Перейти дальше
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      )}
    </>
  );
}
