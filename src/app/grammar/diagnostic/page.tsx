import { getAllKbLessons } from '@/data/grammar/kb/index';
import type { GrammarQuestion } from '@/lib/grammar/types';
import DiagnosticClient from './DiagnosticClient';

/**
 * Server Component wrapper: picks ONLY the 12 representative diagnostic questions
 * on the server so the massive Grammar KB (1.37 MB gz) is NEVER shipped to the browser!
 */
export default function GrammarDiagnosticPage() {
  const all = getAllKbLessons(false);
  const byModule = new Map<string, GrammarQuestion>();
  for (const lesson of all) {
    if (byModule.has(lesson.moduleId)) continue;
    const q = lesson.assessment.find((item) => item.options && item.options.length >= 2);
    if (q) byModule.set(lesson.moduleId, q);
  }
  const diagnosticQuestions = Array.from(byModule.values()).slice(0, 12);

  return <DiagnosticClient diagnosticQuestions={diagnosticQuestions} />;
}
