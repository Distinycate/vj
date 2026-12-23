import type { TeachingLesson } from '../types';
import { ONET_2568 } from '../../onet/onetData';

const PDF_2568 = ONET_2568.pdfCleanUrl;

export const LESSON_T28: TeachingLesson = {
  id: 'T-28',
  stage: 6,
  order: 29,
  titleTh: 'O-NET Part 1: Conversation & Situation',
  titleEn: 'Real O-NET Conversation (2568)',
  summaryTh: 'กลยุทธ์จับบริบท/น้ำเสียง/สำนวนออกบ่อย พร้อมฝึกข้อสอบ O-NET จริงปี 2568 (ข้อ 1–5)',
  slides: [
    {
      id: 't28-s1',
      kind: 'concept',
      step: 'concept',
      title: 'วิธีทำพาร์ตบทสนทนา O-NET ให้แม่นยำ',
      subtitle: 'อ้างอิงโครงสร้างข้อสอบ O-NET ม.3 ปีการศึกษา 2568 (Part 1: ข้อ 1–9)',
      bullets: [
        'อ่านทั้ง "ประโยคก่อนหน้า" และ "ประโยคตอบกลับ" เพื่อจับน้ำเสียง (สุภาพ / เพื่อน / ร้านค้า)',
        'ระวังคำตอบที่ความหมายดีแต่ "ไม่ตรงคำถาม" (เช่น ถาม How often แต่ตอบเวลา)',
        'กดเปิดไฟล์ PDF ข้อสอบจริงในสไลด์ถัดไปเพื่ออ่านโจทย์พร้อมกันบนจอทีวี และใช้ Live Poll เก็บคำตอบทั้งห้อง',
      ],
    },
    {
      id: 't28-q1',
      kind: 'onet-real',
      step: 'practice',
      title: 'O-NET 2568 — ข้อที่ 1 (Conversation)',
      year: 2568,
      partLabel: 'Part 1: Listening & Speaking',
      questionNumber: 1,
      pdfUrl: PDF_2568,
      options: [
        { key: 'A', label: 'ตัวเลือก A (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'B', label: 'ตัวเลือก B (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'C', label: 'ตัวเลือก C (ดูจาก PDF ข้อสอบจริง)' },
        { key: 'D', label: 'ตัวเลือก D (ดูจาก PDF ข้อสอบจริง)' },
      ],
      correctKey: 'A',
      explanationTh: 'เฉลยตามคีย์จริง O-NET ม.3 ปีการศึกษา 2568 ในระบบ VJ: ข้อ A — ชวนนักเรียนอธิบายคำใบ้ในบทสนทนา',
    },
    {
      id: 't28-q2',
      kind: 'onet-real',
      step: 'practice',
      title: 'O-NET 2568 — ข้อที่ 2 (Conversation)',
      year: 2568,
      partLabel: 'Part 1: Listening & Speaking',
      questionNumber: 2,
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
    {
      id: 't28-q3',
      kind: 'onet-real',
      step: 'practice',
      title: 'O-NET 2568 — ข้อที่ 3 (Conversation)',
      year: 2568,
      partLabel: 'Part 1: Listening & Speaking',
      questionNumber: 3,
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
      id: 't28-q4',
      kind: 'onet-real',
      step: 'practice',
      title: 'O-NET 2568 — ข้อที่ 4 (Conversation)',
      year: 2568,
      partLabel: 'Part 1: Listening & Speaking',
      questionNumber: 4,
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
  ],
};

export default LESSON_T28;
