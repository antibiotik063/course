'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useCourseProgress } from '@/hooks/use-course-progress';
import { CourseModule } from '@/lib/course';

interface ModulesClientProps {
  modules: CourseModule[];
}

export function ModulesClient({ modules }: ModulesClientProps) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { completedSet } = useCourseProgress(modules.flatMap((moduleItem) => moduleItem.lessons.map((lesson) => lesson.id)));

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [loading, router, user]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold-500 transition-colors mb-3"
            >
              <ArrowLeft className="w-4 h-4" />
              Назад в кабинет
            </Link>
            <h1 className="text-3xl font-bold text-white">Модули курса</h1>
            <p className="text-muted-foreground mt-2">
              Открытые модули можно проходить уже сейчас, остальные пока отображаются как закрытые.
            </p>
          </div>
        </div>

        <div className="grid gap-4">
          {modules.map((moduleItem) => {
            const completedLessons = moduleItem.lessons.filter((lesson) => completedSet.has(lesson.id)).length;
            const moduleProgress = Math.round((completedLessons / Math.max(moduleItem.lessons.length, 1)) * 100);

            return (
              <div key={moduleItem.id} className={`module-card ${moduleItem.isLocked ? 'locked' : ''}`}>
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${
                      moduleItem.isLocked ? 'bg-secondary border border-border' : 'gold-gradient'
                    }`}
                  >
                    {moduleItem.isLocked ? (
                      <Lock className="w-6 h-6 text-muted-foreground" />
                    ) : (
                      <span className="text-black font-bold text-lg">{String(moduleItem.number).padStart(2, '0')}</span>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h2 className="text-xl font-semibold text-white">{moduleItem.title}</h2>
                      <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Модуль {moduleItem.number}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{moduleItem.description}</p>
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        {moduleItem.lessons.length} уроков
                      </span>
                      <span>{moduleProgress}% завершено</span>
                    </div>
                  </div>

                  {moduleItem.isLocked ? (
                    <span className="text-sm text-muted-foreground">Закрытый модуль</span>
                  ) : (
                    <Link href={`/dashboard/module/${moduleItem.slug}`}>
                      <Button className="btn-outline-gold group">
                        Перейти к урокам
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
