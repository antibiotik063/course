'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, BookOpen, Crown, Lock, LogOut, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/contexts/AuthContext';
import { useCourseProgress } from '@/hooks/use-course-progress';
import { CourseModule } from '@/lib/course';

interface DashboardClientProps {
  modules: CourseModule[];
}

export function DashboardClient({ modules }: DashboardClientProps) {
  const router = useRouter();
  const { user, profile, loading, signOut } = useAuth();
  const allLessonIds = modules.flatMap((moduleItem) => moduleItem.lessons.map((lesson) => lesson.id));
  const { completedSet, completedCount, totalCount, progressPercent } = useCourseProgress(allLessonIds);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [loading, router, user]);

  if (loading || !user || !profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const completedModules = modules.filter((moduleItem) =>
    moduleItem.lessons.length > 0 && moduleItem.lessons.every((lesson) => completedSet.has(lesson.id))
  );
  const nextLesson =
    modules
      .filter((moduleItem) => !moduleItem.isLocked)
      .flatMap((moduleItem) => moduleItem.lessons)
      .find((lesson) => !completedSet.has(lesson.id)) || modules[0]?.lessons[0];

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

          <Button
            variant="ghost"
            onClick={signOut}
            className="text-muted-foreground hover:text-destructive"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Выйти
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="glass-card rounded-2xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
            <Avatar className="w-20 h-20 border-2 border-gold-500/30">
              <AvatarFallback className="bg-secondary text-2xl gold-text">
                {profile.full_name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <h1 className="text-2xl font-bold text-white mb-1">Добро пожаловать, {profile.full_name}!</h1>
              <p className="text-muted-foreground mb-4">{profile.email}</p>
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-gold-500" />
                  <span className="text-sm text-muted-foreground">Прогресс курса</span>
                  <span className="text-sm font-semibold gold-text">{progressPercent}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-gold-500" />
                  <span className="text-sm text-muted-foreground">
                    {completedCount}/{totalCount} уроков завершено
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">
                  {completedModules.length}/{modules.length} модулей закрыто полностью
                </div>
              </div>
            </div>

            <div className="w-full lg:w-56">
              <div className="text-sm text-muted-foreground mb-2">Общий прогресс</div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden">
                <div className="h-full bg-gold-500 transition-all duration-300" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-8">
          {nextLesson && (
            <Link href={nextLesson.href}>
              <Button className="btn-primary h-14 text-lg px-8 group">
                Продолжить обучение
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          )}
          <Link href="/dashboard/modules">
            <Button variant="outline" className="btn-outline-gold h-14 px-8">
              Все модули
            </Button>
          </Link>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-6">Ваш путь обучения</h2>
          <div className="grid gap-4">
            {modules.map((moduleItem) => {
              const moduleCompleted =
                moduleItem.lessons.length > 0 && moduleItem.lessons.every((lesson) => completedSet.has(lesson.id));
              const moduleLessonCount = moduleItem.lessons.filter((lesson) => completedSet.has(lesson.id)).length;

              return (
                <div
                  key={moduleItem.id}
                  className={`module-card ${moduleCompleted ? 'completed' : ''} ${moduleItem.isLocked ? 'locked' : ''}`}
                >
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
                      <h3 className="text-lg font-semibold text-white mb-1">{moduleItem.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{moduleItem.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          {moduleItem.lessons.length} уроков
                        </span>
                        <span>{Math.round((moduleLessonCount / Math.max(moduleItem.lessons.length, 1)) * 100)}% модуля</span>
                      </div>
                    </div>

                    {moduleItem.isLocked ? (
                      <span className="text-sm text-muted-foreground">Откроется позже</span>
                    ) : (
                      <Link href={`/dashboard/module/${moduleItem.slug}`}>
                        <Button className="btn-outline-gold group">
                          {moduleCompleted ? 'Повторить модуль' : 'Открыть модуль'}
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
    </div>
  );
}
