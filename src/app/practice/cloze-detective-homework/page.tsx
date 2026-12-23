import React, { Suspense } from 'react';
import HomeworkClozeDetective from '@/components/clozeDetective/HomeworkClozeDetective';

export const metadata = {
  title: 'Detective Cloze Homework — PA 1.8.3',
  description: 'Self-directed post-class O-NET Cloze Test rematch and 5-scene 4-color sentence builder.',
};

export default function ClozeDetectiveHomeworkPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6F3EC] flex items-center justify-center text-stone-500 text-sm font-bold">
          กำลังโหลดหน้าการบ้าน Detective Cloze...
        </div>
      }
    >
      <HomeworkClozeDetective />
    </Suspense>
  );
}
