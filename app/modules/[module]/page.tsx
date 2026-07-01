import { notFound } from 'next/navigation';
import { ModuleClient } from '@/app/dashboard/module/[id]/ModuleClient';
import { getCourseModules, getModuleBySlug } from '@/lib/course';

export default async function ModulePage({
  params,
  searchParams,
}: {
  params: { module: string };
  searchParams?: { view?: string };
}) {
  const [moduleItem, modules] = await Promise.all([
    getModuleBySlug(params.module),
    getCourseModules(),
  ]);

  if (!moduleItem) {
    notFound();
  }

  return (
    <ModuleClient
      moduleItem={moduleItem}
      allLessonIds={modules.flatMap((moduleEntry) => moduleEntry.lessons.map((lesson) => lesson.id))}
      defaultOpenModuleSlugs={modules.filter((moduleEntry) => moduleEntry.defaultOpen).map((moduleEntry) => moduleEntry.slug)}
      activeView={searchParams?.view === 'materials' ? 'materials' : 'lessons'}
    />
  );
}
