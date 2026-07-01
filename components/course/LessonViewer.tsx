'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { ArrowLeft, BookOpen, Lock } from 'lucide-react';
import { MarkdownRenderer } from './MarkdownRenderer';
import { LessonActions } from '@/app/dashboard/module/[id]/lesson/[lessonSlug]/LessonActions';
import { useCoursePlatform } from '@/hooks/use-course-platform';
import type { CourseLesson, CourseModule } from '@/lib/course';

interface LessonViewerProps {
  moduleItem: CourseModule;
  lesson: CourseLesson;
  markdown: string;
  previousLesson: CourseLesson | null;
  nextLesson: CourseLesson | null;
  allLessonIds: string[];
  defaultOpenModuleSlugs: string[];
}

export function LessonViewer({
  moduleItem,
  lesson,
  markdown,
  previousLesson,
  nextLesson,
  allLessonIds,
  defaultOpenModuleSlugs,
}: LessonViewerProps) {
  const { isModuleOpen, setLastLessonHref } = useCoursePlatform(allLessonIds, defaultOpenModuleSlugs);
  const moduleIsOpen = isModuleOpen(moduleItem.slug);

  useEffect(() => {
    if (moduleIsOpen) {
      setLastLessonHref(lesson.href);
    }
  }, [lesson.href, moduleIsOpen, setLastLessonHref]);

  if (!moduleIsOpen) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="glass-card rounded-2xl p-8 max-w-xl text-center">
          <Lock className="w-12 h-12 text-gold-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-3">{moduleItem.title}</h1>
          <p className="text-muted-foreground mb-6">
            Урок недоступен, потому что модуль пока закрыт. Откройте модуль через `/admin`.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href={moduleItem.href}>
              <button className="btn-outline-gold inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium">
                К модулю
              </button>
            </Link>
            <Link href="/admin">
              <button className="btn-primary inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium">
                Открыть в админке
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <Link
          href={moduleItem.href}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold-500 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />К урокам модуля
        </Link>

        <article className="glass-card rounded-3xl p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
            <span className="gold-text font-medium">Модуль {moduleItem.number}</span>
            <span className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              {lesson.title}
            </span>
            <span>{lesson.fileName}</span>
          </div>

          <MarkdownRenderer markdown={markdown} lessonRelativePath={lesson.relativePath} />

          <LessonActions
            currentLesson={lesson}
            allLessonIds={allLessonIds}
            defaultOpenModuleSlugs={defaultOpenModuleSlugs}
            previousLesson={previousLesson}
            nextLesson={nextLesson}
          />
        </article>
      </div>
    </div>
  );
}
