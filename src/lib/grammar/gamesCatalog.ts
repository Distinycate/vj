import type { GrammarCurriculumId, GrammarGameType } from './types.ts';

export interface GameMetadata {
  id: GrammarGameType;
  titleEn: string;
  titleTh: string;
  targetGradesTh: string;
  descriptionTh: string;
  accentColor: string;
  curriculumFocus: GrammarCurriculumId | 'both';
  tier: 'core' | 'supplemental';
}

export const GRAMMAR_GAMES_CATALOG: GameMetadata[] = [
  {
    id: 'sentence-builder',
    titleEn: 'Sentence Builder',
    titleTh: 'เรียงคำสร้างประโยค',
    targetGradesTh: 'ม.1–3',
    descriptionTh: 'สับคำจริงทุกข้อ! เรียงคำให้เป็นประโยคที่ถูกต้องตามโครงสร้างและคำแปล',
    accentColor: 'emerald',
    curriculumFocus: 'foundation',
    tier: 'core',
  },
  {
    id: 'grammar-detective',
    titleEn: 'Grammar Detective',
    titleTh: 'นักสืบจับผิดไวยากรณ์',
    targetGradesTh: 'ม.1–3',
    descriptionTh: 'วิเคราะห์ประโยคจริงว่าถูกต้องหรือมีจุดผิด พร้อมเฉลยวิธีแก้และเหตุผล',
    accentColor: 'rose',
    curriculumFocus: 'both',
    tier: 'core',
  },
  {
    id: 'word-class-hunter',
    titleEn: 'Word Class Hunter',
    titleTh: 'นักล่าชนิดคำ',
    targetGradesTh: 'ม.1–3',
    descriptionTh: 'ทายชนิดของคำที่ไฮไลต์ในประโยคจริง คละครบทั้ง N, V, Adj, Adv, Prep, Det',
    accentColor: 'blue',
    curriculumFocus: 'both',
    tier: 'core',
  },
  {
    id: 'grammar-boss-battle',
    titleEn: 'Grammar Boss Battle',
    titleTh: 'ตะลุยบอสไวยากรณ์',
    targetGradesTh: 'ม.1–3',
    descriptionTh: 'สุ่มโจทย์ 4 ตัวเลือกคละหัวข้อ สับช้อยส์ทุกรอบ ไม่มีตอบซ้ำเดิม',
    accentColor: 'orange',
    curriculumFocus: 'both',
    tier: 'core',
  },
  {
    id: 'phrase-puzzle',
    titleEn: 'Phrase Puzzle',
    titleTh: 'ทายชนิดวลี (NP / VP / PP)',
    targetGradesTh: 'ม.2–6',
    descriptionTh: 'จำแนกกลุ่มคำว่าเป็น NP, VP, PP, AdjP หรือ AdvP คละครบทุกชนิดวลี',
    accentColor: 'amber',
    curriculumFocus: 'both',
    tier: 'supplemental',
  },
  {
    id: 'transformation-challenge',
    titleEn: 'Transformation Challenge',
    titleTh: 'ท้าประลองแปลงประโยค',
    targetGradesTh: 'ม.3–6',
    descriptionTh: 'แปลง Active/Passive, Reported Speech และ Conditionals โดยคงความหมายเดิม',
    accentColor: 'cyan',
    curriculumFocus: 'both',
    tier: 'supplemental',
  },
  {
    id: 'syntax-tree-builder',
    titleEn: 'Syntax Tree Quiz',
    titleTh: 'ทายโครงสร้างแผนภูมิต้นไม้',
    targetGradesTh: 'ม.2–6',
    descriptionTh: 'ทายโครงสร้างองค์ประกอบหลักของประโยค แล้วเปิดดูแผนภูมิต้นไม้เฉลย',
    accentColor: 'violet',
    curriculumFocus: 'both',
    tier: 'supplemental',
  },
  {
    id: 'sentence-decoder',
    titleEn: 'Sentence Decoder',
    titleTh: 'ถอดรหัสประโยคซับซ้อน',
    targetGradesTh: 'ม.4–6',
    descriptionTh: 'ระบุ Main Clause, Embedded Clauses, Head และ Modifiers ในประโยคยาว',
    accentColor: 'indigo',
    curriculumFocus: 'advanced',
    tier: 'supplemental',
  },
];
