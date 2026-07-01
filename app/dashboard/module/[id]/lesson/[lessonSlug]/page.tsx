import { redirect } from 'next/navigation';

export default async function LessonPage({
  params,
}: {
  params: { id: string; lessonSlug: string };
}) {
  redirect(`/modules/${params.id}/${params.lessonSlug}`);
}
