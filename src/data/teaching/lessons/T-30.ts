import type { TeachingLesson } from '../types';
import { ONET_2568 } from '../../onet/onetData';

const PDF_2568 = ONET_2568.pdfCleanUrl;

const Q_LIST = ONET_2568.questions.filter((q) => q.number >= 24 && q.number <= 27 && q.type === 'single');

export const LESSON_T30: TeachingLesson = {
  id: 'T-30',
  stage: 6,
  order: 31,
  titleTh: 'O-NET Part 3: Grammar & Sentence Structure',
  titleEn: 'Real O-NET Writing & Language Use (2568)',
  summaryTh: 'เชื่อมโยงกฎไวยากรณ์จากขั้นที่ 1–5 กับข้อสอบ O-NET จริงปี 2568 (Part 3: ข้อ 24–32)',
  slides: [
    {
      id: 't30-s1',
      kind: 'concept',
      step: 'concept',
      title: 'เชื่อมความรู้ขั้นที่ 1–5 สู่พาร์ต Writing & Language Use',
      subtitle: 'ตรวจตามลำดับนี้ทุกครั้งก่อนกาคำตอบ',
      bullets: [
        '1) ดูตำแหน่งช่องว่างว่าต้องการชนิดคำอะไร (T-02, T-06, T-16)',
        '2) ตรวจประธาน–กริยา และคำบอกเวลา Tense (T-07, T-08, T-10 ถึง T-13, T-25)',
        '3) ตรวจ Active/Passive, If-Clause, Non-finite และตัวเชื่อมประโยค (T-19 ถึง T-23)',
      ],
    },
    ...Q_LIST.map((q) => ({
      id: `t30-q${q.number}`,
      kind: 'onet-real' as const,
      step: 'practice' as const,
      title: `O-NET 2568 — ข้อที่ ${q.number} (Writing & Language Use)`,
      year: 2568,
      partLabel: 'Part 3: Writing & Language Use',
      questionNumber: q.number,
      pdfUrl: PDF_2568,
      options: [
        { key: 'A' as const, label: 'ตัวเลือก A (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'B' as const, label: 'ตัวเลือก B (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'C' as const, label: 'ตัวเลือก C (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'D' as const, label: 'ตัวเลือก D (ดูจาก PDF ข้อสอบจริง)' },
      ],
      correctKey: (typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A') as 'A' | 'B' | 'C' | 'D',
      explanationTh: `เฉลยตามคีย์จริง O-NET ม.3 ปีการศึกษา 2568 ในระบบ VJ: ข้อ ${q.correctAnswer} — ให้นักเรียนช่วยกันบอกเหตุผลไวยากรณ์จากบทที่เรียนมา`,
    })),
  ],
};

export default LESSON_T30;
