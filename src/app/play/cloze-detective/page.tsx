import React, { Suspense } from 'react';
import StudentClozeDetective from '@/components/clozeDetective/StudentClozeDetective';

export default function PlayClozeDetectivePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center text-slate-500">
          กำลังโหลดตัวควบคุมกลุ่ม...
        </div>
      }
    >
      <StudentClozeDetective />
    </Suspense>
  );
}
