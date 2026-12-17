import React from 'react';
import { notFound } from 'next/navigation';
import { getPlainThaiLessonPackByOrder } from '@/lib/grammar/plainThaiLessonPack';
import GrammarPracticeRunner from '@/components/grammar/GrammarPracticeRunner';

interface PracticeStepPageProps {
  params: Promise<{ step: string }>;
  searchParams: Promise<{ view?: string }>;
}

export default async function GrammarPracticeStepPage({
  params,
  searchParams,
}: PracticeStepPageProps) {
  const { step: rawStep } = await params;
  const sp = await searchParams;
  const order = Number(rawStep);
  if (!Number.isInteger(order) || order < 1 || order > 20) {
    notFound();
  }

  const pack = getPlainThaiLessonPackByOrder(order);
  if (!pack) notFound();

  const initialView = sp.view === 'summary' ? 'summary' : 'quiz';

  return <GrammarPracticeRunner pack={pack} initialView={initialView} />;
}
