import { AdminClient } from './AdminClient';
import { getCourseModules } from '@/lib/course';

export default async function AdminPage() {
  const modules = await getCourseModules();

  return <AdminClient modules={modules} />;
}
