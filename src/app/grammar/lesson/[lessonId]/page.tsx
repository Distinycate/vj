import React from 'react';
import { notFound } from 'next/navigation';
import { getKbLessonById, getModuleById } from '@/data/grammar/kb/index';
import LessonRendererView from '@/components/grammar/LessonRendererView';

interface LessonPageProps {
  params: Promise<{ lessonId: string }>;
}

export default async function GrammarLessonPage({ params }: LessonPageProps) {
  const { lessonId } = await params;
  const lesson = getKbLessonById(lessonId, false);
  if (!lesson) notFound();

  const mod = getModuleById(lesson.moduleId);
  const backHref = mod ? `/grammar/${mod.curriculum}/${mod.id}` : '/grammar';
  const backLabel = mod ? `กลับไป ${mod.id}: ${mod.title.en}` : 'กลับหน้าหลักสูตร Grammar';

  return (
    <div className="min-h-screen bg-[#060813] text-slate-100 pb-16">
      <LessonRendererView lesson={lesson} backHref={backHref} backLabel={backLabel} />
    </div>
  );
}
