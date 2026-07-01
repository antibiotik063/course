import { notFound } from 'next/navigation';
import { ModuleClient } from './ModuleClient';
import { getModuleBySlug } from '@/lib/course';

export default async function ModulePage({ params }: { params: { id: string } }) {
  const moduleItem = await getModuleBySlug(params.id);

  if (!moduleItem) {
    notFound();
  }

  return <ModuleClient moduleItem={moduleItem} />;
}
