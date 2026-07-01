'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useCourseProgress } from '@/hooks/use-course-progress';
import { CourseLesson } from '@/lib/course';

interface LessonActionsProps {
  currentLesson: CourseLesson;
  allLessonIds: string[];
  previousLesson: CourseLesson | null;
  nextLesson: CourseLesson | null;
  nextModuleFirstLesson: CourseLesson | null;
}

export function LessonActions({
  currentLesson,
  allLessonIds,
  previousLesson,
  nextLesson,
  nextModuleFirstLesson,
}: LessonActionsProps) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { completedSet, markLessonComplete } = useCourseProgress(allLessonIds);
  const isCompleted = completedSet.has(currentLesson.id);
  const suggestedNextLesson = nextLesson || nextModuleFirstLesson;

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [loading, router, user]);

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
            onClick={() => markLessonComplete(currentLesson.id)}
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

      {suggestedNextLesson && (
        <div className="glass-card rounded-2xl p-6 mt-8">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2">Продолжение</p>
          <h2 className="text-2xl font-semibold text-white mb-3">После этого урока можно сразу перейти дальше</h2>
          <p className="text-muted-foreground mb-5">
            Платформа автоматически подсказывает следующий шаг, чтобы студенту было проще двигаться по курсу без лишних кликов.
          </p>
          <Link href={suggestedNextLesson.href}>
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
