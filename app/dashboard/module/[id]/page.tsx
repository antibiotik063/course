import { redirect } from 'next/navigation';

export default async function ModulePage({ params }: { params: { id: string } }) {
  redirect(`/modules/${params.id}`);
}
