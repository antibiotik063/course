import { DashboardClient } from './DashboardClient';
import { getCourseModules } from '@/lib/course';

export default async function DashboardPage() {
  const modules = await getCourseModules();

  return <DashboardClient modules={modules} />;
}
