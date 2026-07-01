'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useCourseProgress } from '@/hooks/use-course-progress';
import { CourseModule } from '@/lib/course';

interface ModuleClientProps {
  moduleItem: CourseModule;
}

export function ModuleClient({ moduleItem }: ModuleClientProps) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { completedSet } = useCourseProgress(moduleItem.lessons.map((lesson) => lesson.id));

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

  if (moduleItem.isLocked) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="glass-card rounded-2xl p-8 max-w-xl text-center">
          <Lock className="w-12 h-12 text-gold-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-3">{moduleItem.title}</h1>
          <p className="text-muted-foreground mb-6">
            Этот модуль пока закрыт в моковой версии платформы. Дизайн и маршрут уже готовы, доступ откроем на следующем этапе.
          </p>
          <Link href="/dashboard/modules">
            <Button className="btn-outline-gold">Вернуться к списку модулей</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <Link
          href="/dashboard/modules"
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
            <div className="text-sm text-muted-foreground">
              {moduleItem.lessons.length} уроков
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          {moduleItem.lessons.map((lesson, index) => {
            const isCompleted = completedSet.has(lesson.id);

            return (
              <div key={lesson.id} className="module-card">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary border border-border flex items-center justify-center shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : (
                      <span className="text-sm text-white">{index + 1}</span>
                    )}
                  </div>

                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-white mb-1">{lesson.title}</h2>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      Урок {index + 1}
                    </p>
                  </div>

                  <Link href={lesson.href}>
                    <Button className="btn-outline-gold group">
                      {isCompleted ? 'Открыть снова' : 'Читать урок'}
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
