import { notFound } from 'next/navigation';
import { LessonViewer } from '@/components/course/LessonViewer';
import { getCourseModules, getLessonPageData } from '@/lib/course';

export default async function LessonPage({
  params,
}: {
  params: { module: string; lesson: string };
}) {
  const lessonPageData = await getLessonPageData(params.module, params.lesson);

  if (!lessonPageData) {
    notFound();
  }

  const modules = await getCourseModules();

  return (
    <LessonViewer
      moduleItem={lessonPageData.module}
      lesson={lessonPageData.lesson}
      markdown={lessonPageData.markdown}
      previousLesson={lessonPageData.previousLesson}
      nextLesson={lessonPageData.nextLesson}
      allLessonIds={modules.flatMap((moduleEntry) => moduleEntry.lessons.map((lesson) => lesson.id))}
      defaultOpenModuleSlugs={modules.filter((moduleEntry) => moduleEntry.defaultOpen).map((moduleEntry) => moduleEntry.slug)}
    />
  );
}
