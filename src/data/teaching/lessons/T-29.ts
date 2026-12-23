import type { TeachingLesson } from '../types';
import { ONET_2568 } from '../../onet/onetData';

const PDF_2568 = ONET_2568.pdfCleanUrl;

export const LESSON_T29: TeachingLesson = {
  id: 'T-29',
  stage: 6,
  order: 30,
  titleTh: 'O-NET Part 2: Vocabulary, Ordering & Cloze',
  titleEn: 'Real O-NET Vocabulary & Ordering (2568)',
  summaryTh: 'เทคนิคเดาศัพท์จากบริบทและเรียงลำดับขั้นตอน จากข้อสอบ O-NET จริงปี 2568',
  slides: [
    {
      id: 't29-s1',
      kind: 'concept',
      step: 'concept',
      title: 'กลยุทธ์เดาศัพท์และเรียงลำดับภาพ/ข้อความ',
      subtitle: 'ไม่ต้องรู้ศัพท์ทุกคำก็ตัดตัวเลือกที่ผิดออกได้',
      bullets: [
        'ดูคำเชื่อมลำดับขั้นตอน: First → Next / Then → After that → Finally',
        'มองหาคำชี้กลับ (Reference): it, this, that, they ว่ากล่าวถึงคำไหนก่อนหน้า',
        'อ่านทั้งประโยคหน้าและประโยคหลังเพื่อดูทิศทางบวกหรือลบของคำที่หายไป',
      ],
    },
    {
      id: 't29-q1',
      kind: 'onet-real',
      step: 'practice',
      title: 'O-NET 2568 — ข้อที่ 11 (Reading & Cloze)',
      year: 2568,
      partLabel: 'Part 2: Reading & Ordering',
      questionNumber: 11,
      pdfUrl: PDF_2568,
      options: [
        { key: 'A', label: 'ตัวเลือก A (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'B', label: 'ตัวเลือก B (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'C', label: 'ตัวเลือก C (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'D', label: 'ตัวเลือก D (ดูจาก PDF ข้อสอบจริง)' },
      ],
      correctKey: 'B',
      explanationTh: 'เฉลยตามคีย์จริง O-NET ม.3 ปีการศึกษา 2568 ในระบบ VJ: ข้อ B',
    },
    {
      id: 't29-q2',
      kind: 'onet-real',
      step: 'practice',
      title: 'O-NET 2568 — ข้อที่ 12 (Reading & Cloze)',
      year: 2568,
      partLabel: 'Part 2: Reading & Ordering',
      questionNumber: 12,
      pdfUrl: PDF_2568,
      options: [
        { key: 'A', label: 'ตัวเลือก A (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'B', label: 'ตัวเลือก B (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'C', label: 'ตัวเลือก C (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'D', label: 'ตัวเลือก D (ดูจาก PDF ข้อสอบจริง)' },
      ],
      correctKey: 'A',
      explanationTh: 'เฉลยตามคีย์จริง O-NET ม.3 ปีการศึกษา 2568 ในระบบ VJ: ข้อ A',
    },
    {
      id: 't29-q3',
      kind: 'onet-real',
      step: 'practice',
      title: 'O-NET 2568 — ข้อที่ 13 (Reading & Cloze)',
      year: 2568,
      partLabel: 'Part 2: Reading & Ordering',
      questionNumber: 13,
      pdfUrl: PDF_2568,
      options: [
        { key: 'A', label: 'ตัวเลือก A (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'B', label: 'ตัวเลือก B (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'C', label: 'ตัวเลือก C (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'D', label: 'ตัวเลือก D (ดูจาก PDF ข้อสอบจริง)' },
      ],
      correctKey: 'D',
      explanationTh: 'เฉลยตามคีย์จริง O-NET ม.3 ปีการศึกษา 2568 ในระบบ VJ: ข้อ D',
    },
  ],
};

export default LESSON_T29;
