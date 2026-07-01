'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen, Crown, Lock, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCoursePlatform } from '@/hooks/use-course-platform';
import type { CourseModule } from '@/lib/course';

interface DashboardClientProps {
  modules: CourseModule[];
}

function getModuleProgress(moduleItem: CourseModule, completedLessonIds: Set<string>) {
  const completedLessons = moduleItem.lessons.filter((lesson) => completedLessonIds.has(lesson.id)).length;
  const totalLessons = moduleItem.lessons.length;

  return {
    completedLessons,
    totalLessons,
    percent: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
  };
}

export function DashboardClient({ modules }: DashboardClientProps) {
  const allLessonIds = modules.flatMap((moduleItem) => moduleItem.lessons.map((lesson) => lesson.id));
  const defaultOpenModuleSlugs = modules.filter((moduleItem) => moduleItem.defaultOpen).map((moduleItem) => moduleItem.slug);
  const {
    hydrated,
    completedSet,
    completedCount,
    totalCount,
    progressPercent,
    lastLessonHref,
    openModuleSet,
  } = useCoursePlatform(allLessonIds, defaultOpenModuleSlugs);

  const accessibleModules = modules.filter((moduleItem) => openModuleSet.has(moduleItem.slug));
  const lastLesson =
    modules.flatMap((moduleItem) => moduleItem.lessons).find((lesson) => lesson.href === lastLessonHref) || null;
  const nextLesson =
    lastLesson ||
    accessibleModules.flatMap((moduleItem) => moduleItem.lessons).find((lesson) => !completedSet.has(lesson.id)) ||
    accessibleModules[0]?.lessons[0] ||
    modules[0]?.lessons[0] ||
    null;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 gold-gradient rounded-lg flex items-center justify-center">
              <Crown className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-semibold">
              <span className="text-white">Eurasia</span>{' '}
              <span className="gold-text">Technology</span>
            </span>
          </Link>

          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Sparkles className="w-4 h-4 text-gold-500" />
            Mock student access
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="glass-card rounded-2xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="w-16 h-16 rounded-2xl gold-gradient flex items-center justify-center shrink-0">
              <BookOpen className="w-8 h-8 text-black" />
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-white mb-2">Добро пожаловать в кабинет ученика</h1>
              <p className="text-muted-foreground mb-4">
                Здесь виден ваш прогресс, последний открытый урок и все модули курса.
              </p>
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <TrendingUp className="w-4 h-4 text-gold-500" />
                  Прогресс курса: <span className="gold-text font-semibold">{progressPercent}%</span>
                </span>
                <span className="text-muted-foreground">
                  {completedCount}/{totalCount} уроков завершено
                </span>
                <span className="text-muted-foreground">
                  Открыто модулей: {accessibleModules.length}/{modules.length}
                </span>
              </div>
            </div>

            <div className="w-full lg:w-64">
              <div className="text-sm text-muted-foreground mb-2">Общий прогресс</div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden">
                <div className="h-full bg-gold-500 transition-all duration-300" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-6 mb-8">
          <div className="glass-card rounded-2xl p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground mb-2">Продолжить</p>
            <h2 className="text-2xl font-semibold text-white mb-3">Последний открытый урок</h2>
            <p className="text-muted-foreground mb-5">
              {lastLesson
                ? `${lastLesson.moduleTitle} -> ${lastLesson.title}`
                : 'Вы ещё не открывали уроки. Начните с первого доступного модуля.'}
            </p>
            {nextLesson && (
              <Link href={nextLesson.href}>
                <Button className="btn-primary h-12 px-6 group">
                  Продолжить обучение
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            )}
          </div>

          <div className="glass-card rounded-2xl p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground mb-2">Статус</p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Гидратация состояния</span>
                <span className="text-white">{hydrated ? 'готово' : 'загрузка'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Последний урок</span>
                <span className="text-white text-right">{lastLesson?.title || 'ещё не выбран'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Админка</span>
                <Link href="/admin" className="text-gold-500 hover:text-gold-400">
                  открыть
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-8">
          <Link href="/modules">
            <Button variant="outline" className="btn-outline-gold h-12 px-6">
              Все модули
            </Button>
          </Link>
          {nextLesson && (
            <Link href={nextLesson.href}>
              <Button className="btn-primary h-12 px-6">Продолжить обучение</Button>
            </Link>
          )}
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-6">Список всех модулей</h2>
          <div className="grid gap-4">
            {modules.map((moduleItem) => {
              const isOpen = openModuleSet.has(moduleItem.slug);
              const moduleProgress = getModuleProgress(moduleItem, completedSet);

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
                        <h3 className="text-lg font-semibold text-white">{moduleItem.title}</h3>
                        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                          {isOpen ? 'Открыт' : 'Закрыт'}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{moduleItem.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span>{moduleItem.lessons.length} уроков</span>
                        <span>{moduleProgress.percent}% завершено</span>
                      </div>
                    </div>

                    <Link href={moduleItem.href}>
                      <Button className="btn-outline-gold">
                        {isOpen ? 'Открыть модуль' : 'Посмотреть статус'}
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
