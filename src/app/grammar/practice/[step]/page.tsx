import React from 'react';
import { notFound } from 'next/navigation';
import { getKbLessonById } from '@/data/grammar/kb/index';
import { findUnifiedStepByOrder } from '@/lib/grammar/unifiedCourseMeta';
import GrammarPracticeRunner from '@/components/grammar/GrammarPracticeRunner';

interface PracticeStepPageProps {
  params: Promise<{ step: string }>;
}

export default async function GrammarPracticeStepPage({ params }: PracticeStepPageProps) {
  const { step: rawStep } = await params;
  const order = Number(rawStep);
  if (!Number.isInteger(order) || order < 1 || order > 20) {
    notFound();
  }

  const unifiedStep = findUnifiedStepByOrder(order);
  if (!unifiedStep) notFound();

  const lesson = getKbLessonById(unifiedStep.kbLessonId, false);
  if (!lesson) notFound();

  return <GrammarPracticeRunner step={unifiedStep} lesson={lesson} />;
}
