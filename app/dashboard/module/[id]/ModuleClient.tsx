'use client';

import Link from 'next/link';
import { ArrowLeft, BookOpen, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCoursePlatform } from '@/hooks/use-course-platform';
import type { CourseModule } from '@/lib/course';

interface ModuleClientProps {
  moduleItem: CourseModule;
  allLessonIds: string[];
  defaultOpenModuleSlugs: string[];
  activeView?: 'lessons' | 'materials';
}

export function ModuleClient({
  moduleItem,
  allLessonIds,
  defaultOpenModuleSlugs,
  activeView = 'lessons',
}: ModuleClientProps) {
  const { completedSet, isModuleOpen } = useCoursePlatform(allLessonIds, defaultOpenModuleSlugs);
  const moduleIsOpen = isModuleOpen(moduleItem.slug);
  const completedLessons = moduleItem.lessons.filter((lesson) => completedSet.has(lesson.id)).length;
  const moduleProgress = Math.round((completedLessons / Math.max(moduleItem.lessons.length, 1)) * 100);

  if (!moduleIsOpen) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="glass-card rounded-2xl p-8 max-w-xl text-center">
          <Lock className="w-12 h-12 text-gold-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-3">{moduleItem.title}</h1>
          <p className="text-muted-foreground mb-6">
            Этот модуль сейчас закрыт в mock-доступе. Откройте его через `/admin`, и он сразу станет доступен ученику.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/modules">
              <Button className="btn-outline-gold">К списку модулей</Button>
            </Link>
            <Link href="/admin">
              <Button className="btn-primary">Открыть через админку</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <Link
          href="/modules"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold-500 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Ко всем модулям
        </Link>

        <div className="glass-card rounded-2xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="w-16 h-16 gold-gradient rounded-2xl flex items-center justify-center shrink-0">
              <span className="text-black font-bold text-xl">{String(moduleItem.number).padStart(2, '0')}</span>
            </div>
            <div className="flex-1">
              <p className="text-sm uppercase tracking-[0.25em] text-muted-foreground mb-2">Модуль {moduleItem.number}</p>
              <h1 className="text-3xl font-bold text-white mb-3">{moduleItem.title}</h1>
              <p className="text-muted-foreground">{moduleItem.description}</p>
            </div>
            <div className="min-w-48">
              <div className="text-sm text-muted-foreground mb-2">Прогресс</div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden mb-2">
                <div className="h-full bg-gold-500 transition-all duration-300" style={{ width: `${moduleProgress}%` }} />
              </div>
              <div className="text-sm text-muted-foreground">
                {completedLessons}/{moduleItem.lessons.length} уроков
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          <Link href={moduleItem.href}>
            <Button className={activeView === 'lessons' ? 'btn-primary' : 'btn-outline-gold'}>Уроки</Button>
          </Link>
          <Link href={`${moduleItem.href}?view=materials`}>
            <Button className={activeView === 'materials' ? 'btn-primary' : 'btn-outline-gold'}>Материалы</Button>
          </Link>
        </div>

        {activeView === 'materials' ? (
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-2xl font-semibold text-white mb-4">Материалы модуля</h2>
            {moduleItem.materials ? (
              <>
                <div className="text-sm text-muted-foreground mb-4">
                  Файл: <span className="text-white">{moduleItem.materials.fileName}</span>
                </div>
                <div className="space-y-3 mb-6">
                  {moduleItem.materials.links.length > 0 ? (
                    moduleItem.materials.links.map((linkItem) => (
                      <a
                        key={linkItem.url}
                        href={linkItem.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-xl border border-border/70 px-4 py-3 text-sm text-muted-foreground hover:border-gold-500/40 hover:text-white transition-colors"
                      >
                        <span>{linkItem.label}</span>
                        <span className="text-gold-500">Открыть</span>
                      </a>
                    ))
                  ) : (
                    <p className="text-muted-foreground">В `materials.md` пока нет внешних ссылок.</p>
                  )}
                </div>
                <pre className="whitespace-pre-wrap rounded-2xl border border-border bg-secondary/30 p-4 text-sm text-muted-foreground overflow-x-auto">
                  {moduleItem.materials.markdown}
                </pre>
              </>
            ) : (
              <p className="text-muted-foreground">Для этого модуля `materials.md` не найден.</p>
            )}
          </div>
        ) : (
          <div className="grid gap-4">
            {moduleItem.lessons.map((lesson, index) => {
              const isCompleted = completedSet.has(lesson.id);

              return (
                <div key={lesson.id} className="module-card">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary border border-border flex items-center justify-center shrink-0">
                      <span className="text-sm text-white">{index + 1}</span>
                    </div>

                    <div className="flex-1">
                      <h2 className="text-lg font-semibold text-white mb-1">{lesson.title}</h2>
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        {lesson.fileName}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground">{isCompleted ? 'Завершён' : 'Не завершён'}</span>
                      <Link href={lesson.href}>
                        <Button className="btn-outline-gold">Открыть урок</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
