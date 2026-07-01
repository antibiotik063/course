import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { MarkdownRenderer } from '@/components/course/MarkdownRenderer';
import { getCourseModules, getLessonPageData } from '@/lib/course';
import { LessonActions } from './LessonActions';

export default async function LessonPage({
  params,
}: {
  params: { id: string; lessonSlug: string };
}) {
  const lessonPageData = await getLessonPageData(params.id, params.lessonSlug);

  if (!lessonPageData) {
    notFound();
  }

  const modules = await getCourseModules();
  const moduleIndex = modules.findIndex((moduleItem) => moduleItem.slug === lessonPageData.module.slug);
  const nextModuleFirstLesson =
    lessonPageData.nextLesson || moduleIndex === -1
      ? null
      : modules
          .slice(moduleIndex + 1)
          .find((moduleItem) => !moduleItem.isLocked && moduleItem.lessons.length > 0)
          ?.lessons[0] || null;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <Link
          href={`/dashboard/module/${lessonPageData.module.slug}`}
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold-500 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          К урокам модуля
        </Link>

        <article className="glass-card rounded-3xl p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
            <span className="gold-text font-medium">Модуль {lessonPageData.module.number}</span>
            <span className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              {lessonPageData.lesson.title}
            </span>
          </div>

          <MarkdownRenderer
            markdown={lessonPageData.markdown}
            lessonRelativePath={lessonPageData.lesson.relativePath}
          />

          <LessonActions
            currentLesson={lessonPageData.lesson}
            allLessonIds={modules.flatMap((moduleItem) => moduleItem.lessons.map((lesson) => lesson.id))}
            previousLesson={lessonPageData.previousLesson}
            nextLesson={lessonPageData.nextLesson}
            nextModuleFirstLesson={nextModuleFirstLesson}
          />
        </article>
      </div>
    </div>
  );
}
