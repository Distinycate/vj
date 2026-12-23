import type { TeachingLesson } from '../types';
import { ONET_2568 } from '../../onet/onetData';

const PDF_2568 = ONET_2568.pdfCleanUrl;

const Q_LIST = ONET_2568.questions.filter((q) => q.number >= 20 && q.number <= 23 && q.type === 'single');

export const LESSON_T31: TeachingLesson = {
  id: 'T-31',
  stage: 6,
  order: 32,
  titleTh: 'O-NET Part 4: Reading Comprehension & Full Exam',
  titleEn: 'Real O-NET Reading & Full Exam Mode',
  summaryTh: 'เทคนิค Skim/Scan, Main Idea, Reference, Inference พร้อมลิงก์เปิดโหมดข้อสอบเต็มปี /admin/onet/tv',
  slides: [
    {
      id: 't31-s1',
      kind: 'concept',
      step: 'concept',
      title: 'เทคนิคอ่านบทความ O-NET ให้ทันเวลา',
      subtitle: 'อ่านคำถามก่อน แล้วค่อยกวาดตาหาคำตอบ',
      bullets: [
        'Skimming: อ่านประโยคแรก–สุดท้ายของแต่ละย่อหน้าเพื่อจับใจความสำคัญ (Main Idea)',
        'Scanning: กวาดตาหาตัวเลข ชื่อคน สถานที่ หรือวันที่ เพื่อตอบคำถามรายละเอียด',
        'Inference: สรุปความจากหลักฐานในบทความ ไม่เดานอกเรื่อง',
      ],
      tipTh: 'เมื่อต้องการตะลุยข้อสอบจริงเต็มปี (2559–2568) ให้ไปที่หน้า /admin/onet/tv จากเมนูผู้ดูแลได้เลยครับ',
    },
    ...Q_LIST.map((q) => ({
      id: `t31-q${q.number}`,
      kind: 'onet-real' as const,
      step: 'practice' as const,
      title: `O-NET 2568 — ข้อที่ ${q.number} (Reading)`,
      year: 2568,
      partLabel: 'Part 2: Reading & Ordering',
      questionNumber: q.number,
      pdfUrl: PDF_2568,
      options: [
        { key: 'A' as const, label: 'ตัวเลือก A (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'B' as const, label: 'ตัวเลือก B (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'C' as const, label: 'ตัวเลือก C (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'D' as const, label: 'ตัวเลือก D (ดูจาก PDF ข้อสอบจริง)' },
      ],
      correctKey: (typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A') as 'A' | 'B' | 'C' | 'D',
      explanationTh: `เฉลยตามคีย์จริง O-NET ม.3 ปีการศึกษา 2568 ในระบบ VJ: ข้อ ${q.correctAnswer} — ชี้หลักฐานประโยคในบทความจากไฟล์ PDF`,
    })),
  ],
};

export default LESSON_T31;
