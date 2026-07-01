import { ModulesClient } from '@/app/dashboard/modules/ModulesClient';
import { getCourseModules } from '@/lib/course';

export default async function ModulesPage() {
  const modules = await getCourseModules();

  return <ModulesClient modules={modules} />;
}
