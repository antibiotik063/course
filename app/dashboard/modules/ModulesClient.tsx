'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCoursePlatform } from '@/hooks/use-course-platform';
import type { CourseModule } from '@/lib/course';

interface ModulesClientProps {
  modules: CourseModule[];
}

export function ModulesClient({ modules }: ModulesClientProps) {
  const allLessonIds = modules.flatMap((moduleItem) => moduleItem.lessons.map((lesson) => lesson.id));
  const defaultOpenModuleSlugs = modules.filter((moduleItem) => moduleItem.defaultOpen).map((moduleItem) => moduleItem.slug);
  const { completedSet, openModuleSet } = useCoursePlatform(allLessonIds, defaultOpenModuleSlugs);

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
            <h1 className="text-3xl font-bold text-white">Все модули курса</h1>
            <p className="text-muted-foreground mt-2">
              Здесь показаны все модули, их статус доступа и прогресс по каждому блоку.
            </p>
          </div>
        </div>

        <div className="grid gap-4">
          {modules.map((moduleItem) => {
            const isOpen = openModuleSet.has(moduleItem.slug);
            const completedLessons = moduleItem.lessons.filter((lesson) => completedSet.has(lesson.id)).length;
            const moduleProgress = Math.round((completedLessons / Math.max(moduleItem.lessons.length, 1)) * 100);

            return (
              <div key={moduleItem.id} className={`module-card ${isOpen ? '' : 'locked'}`}>
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${
                      isOpen ? 'gold-gradient' : 'bg-secondary border border-border'
                    }`}
                  >
                    {isOpen ? (
                      <span className="text-black font-bold text-lg">{String(moduleItem.number).padStart(2, '0')}</span>
                    ) : (
                      <Lock className="w-6 h-6 text-muted-foreground" />
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h2 className="text-xl font-semibold text-white">{moduleItem.title}</h2>
                      <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {isOpen ? 'Открыт' : 'Закрыт'}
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

                  <Link href={moduleItem.href}>
                    <Button className="btn-outline-gold group">
                      Открыть модуль
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
