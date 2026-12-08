// COMPREHENSIVE GRAMMAR BIBLE: 12 TENSES MASTER REFERENCE (คัมภีร์ 12 Tenses ฉบับสมบูรณ์)
// แยกครบทั้ง 3 กาล x 4 ลักษณะ • บอกเล่า/ปฏิเสธ/คำถาม • หลักการใช้ • คำบอกเวลา • 6 คู่เปรียบเทียบออกสอบ • กับดักข้อสอบจริง

import type { QuickGrammarCheatSheet } from './cheatSheetTypes.ts';

export const TENSES_12_BIBLE_SHEET: QuickGrammarCheatSheet = {
  id: 'tenses',
  category: 'verbs_tenses',
  title: '12 Tenses ฉบับสมบูรณ์ (ผัง 3×4 + ครบทุกโครงสร้าง + 6 คู่เทียบออกสอบ + กับดัก)',
  shortTitle: '12 Tenses (คัมภีร์ฉบับเต็ม)',
  icon: '⏱️',
  badge: 'หัวใจแกรมม่า • ม.1 → ม.ปลาย/B2',
  summaryFormula:
    '• 3 เวลา (Time): Present (V.1 / is-am-are / has-have) • Past (V.2 / was-were / had) • Future (will + V.inf)\n• 4 ลักษณะ (Aspect): Simple (ทั่วไป/จบ) • Continuous (กำลังทำ = be + V-ing) • Perfect (สมบูรณ์/เกี่ยวเนื่อง = have + V.3) • Perfect Cont. (ทำต่อเนื่องมานาน = have + been + V-ing)\n• สูตรสแกนข้อสอบ 3 ขั้น: 1) หาคำบอกเวลา ➔ 2) เช็กประธานเอกพจน์/พหูพจน์ ➔ 3) เช็กว่าทำเอง (Active) หรือถูกกระทำ (Passive)',
  memoryTip:
    'จำแค่ 3 ไม้ตายหลัก: "กำลังทำ" ต้องมี be + V-ing เสมอ  |  "สมบูรณ์/เคย/ต่อเนื่องถึงจุดเวลา" ต้องมี have/has/had + V.3 เสมอ  |  "หลัง do/does/did/will" กริยาต้องกลับเป็น V.inf ไม่ผันเด็ดขาด!',
  relatedUnitNumber: 313,
  sections: [
    // ═════════════════════════════════════════════════════════════════════════
    // SECTION 1: ผังตรรกะ 3 เวลา × 4 ลักษณะ (ไม่ต้องท่องจำมั่ว)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '1. ผังตรรกะ 12 Tenses (3 เวลา × 4 ลักษณะ) — เข้าใจสูตรเดียวจำได้ครบทั้ง 12!',
      color: 'purple',
      description: '12 Tenses ไม่ใช่เรื่องแยก 12 เรื่อง แต่คือการจับคู่ "เวลา 3 ช่วง" กับ "ลักษณะการกระทำ 4 แบบ"',
      rows: [
        {
          label: 'ลักษณะที่ 1 : SIMPLE (ธรรมดา / ข้อเท็จจริง / เหตุการณ์ทั่วไป)',
          rule: '• Present Simple: S + V.1 (s/es)\n• Past Simple: S + V.2\n• Future Simple: S + will + V.inf\nวิธีคิด: ใช้เล่ากิจวัตร ความจริง เหตุการณ์ที่จบแล้วในอดีต หรือการตัดสินใจ/ทำนายอนาคต',
          example: 'I study English every day. / I studied yesterday. / I will study tomorrow.',
          translation: 'ฉันเรียนภาษาอังกฤษทุกวัน / เมื่อวานฉันเรียน / พรุ่งนี้ฉันจะเรียน',
        },
        {
          label: 'ลักษณะที่ 2 : CONTINUOUS (กำลังดำเนินอยู่ ณ จุดเวลาใดเวลาหนึ่ง) = be + V-ing',
          rule: '• Present Continuous: S + is / am / are + V-ing\n• Past Continuous: S + was / were + V-ing\n• Future Continuous: S + will + be + V-ing\nวิธีคิด: เห็นคำว่า Continuous ให้มองหา be + V-ing ทันที!',
          example: 'I am reading now. / I was reading at 8 p.m. / I will be reading at 8 p.m. tomorrow.',
          translation: 'ตอนนี้ฉันกำลังอ่าน / ตอนสองทุ่มเมื่อวานฉันกำลังอ่าน / ตอนสองทุ่มพรุ่งนี้ฉันจะกำลังอ่านอยู่',
        },
        {
          label: 'ลักษณะที่ 3 : PERFECT (ทำเสร็จแล้ว / เคยทำ / เชื่อม 2 จุดเวลา) = have + V.3',
          rule: '• Present Perfect: S + have / has + V.3 (เชื่อม อดีต ➔ ปัจจุบัน)\n• Past Perfect: S + had + V.3 (เกิดก่อนอีกเหตุการณ์ในอดีต)\n• Future Perfect: S + will + have + V.3 (จะเสร็จสิ้นก่อนจุดเวลาในอนาคต)\nวิธีคิด: เห็นคำว่า Perfect ให้มองหา have/has/had + V.3 ทันที!',
          example: 'I have finished it. / I had finished before he came. / I will have finished by Friday.',
          translation: 'ฉันทำเสร็จแล้ว (ตอนนี้) / ฉันทำเสร็จก่อนเขามา / ฉันจะทำเสร็จภายในวันศุกร์',
        },
        {
          label: 'ลักษณะที่ 4 : PERFECT CONTINUOUS (ทำต่อเนื่องยาวนานจนถึงจุดเวลาหนึ่ง) = have + been + V-ing',
          rule: '• Present Perfect Cont.: S + have / has + been + V-ing\n• Past Perfect Cont.: S + had + been + V-ing\n• Future Perfect Cont.: S + will + have + been + V-ing\nวิธีคิด: เน้น "ความต่อเนื่องและระยะเวลา" (มักเจอคำว่า for + เวลา, all day, since)',
          example: 'She has been studying for 3 hours. / She had been waiting for an hour before the bus arrived.',
          translation: 'เธออ่านหนังสือต่อเนื่องมา 3 ชม. แล้ว / เธอรอต่อเนื่องมา 1 ชม. ก่อนรถเมล์จะมาถึง',
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // SECTION 2: PRESENT GROUP (ปัจจุบัน 4 Tenses)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '2. กลุ่มปัจจุบัน — PRESENT GROUP (Tenses ที่ 1–4 ครบทุกโครงสร้าง & กฎสะกด)',
      color: 'blue',
      description: 'ใช้กับเหตุการณ์ในปัจจุบัน กิจวัตร ความจริง สิ่งที่กำลังทำ และสิ่งที่เชื่อมจากอดีตมาถึงปัจจุบัน',
      rows: [
        {
          label: '1. Present Simple (กิจวัตรประจำวัน / ความจริงทางวิทยาศาสตร์ / ตารางเวลา)',
          rule: '• บอกเล่า: S + V.1 (ประธานเอกพจน์ He/She/It/นาม 1 สิ่ง เติม -s/-es | พหูพจน์ I/You/We/They ไม่เติม)\n• ปฏิเสธ: S + do / does + not + V.inf (ไม่ผัน!)\n• คำถาม: Do / Does + S + V.inf?\n• กฎเติม -s/-es: ลงท้าย s, ss, sh, ch, x, o เติม -es (goes, watches) | พยัญชนะ + y เปลี่ยนเป็น -ies (study ➔ studies)\n• หลักการใช้: 1) นิสัย/กิจวัตร 2) ความจริงทั่วไป (Water boils at 100°C) 3) ตารางเวลารถไฟ/เครื่องบิน/โรงเรียน\n• คำบอกเวลา (Signal Words): always, usually, often, sometimes, rarely, never, every day/week/year, on Mondays, once a week',
          example: 'The school library opens at 7:30 a.m. every weekday, and it does not open on Sundays.',
          translation: 'ห้องสมุดโรงเรียนเปิดเวลา 7.30 น. ทุกวันธรรมดา และไม่เปิดในวันอาทิตย์',
        },
        {
          label: '2. Present Continuous (กำลังเกิดขึ้นตอนนี้ / ช่วงชั่วคราว / นัดหมายแน่นอนในอนาคต)',
          rule: '• บอกเล่า: S + is / am / are + V-ing\n• ปฏิเสธ: S + is / am / are + not + V-ing\n• คำถาม: Is / Am / Are + S + V-ing?\n• กฎเติม -ing: ลงท้าย e ตัด e เติม -ing (make ➔ making) | พยางค์เดียวเสียงสั้น เบิ้ลตัวท้าย (run ➔ running, sit ➔ sitting)\n• ข้อห้ามออกสอบ! Stative Verbs (know, believe, understand, love, hate, want, own, seem, belong) ห้ามใช้รูป -ing เด็ดขาด!\n• คำบอกเวลา (Signal Words): now, right now, at the moment, currently, today, these days, Look!, Listen!',
          example: 'Look! The students are conducting a chemistry experiment in the lab right now.',
          translation: 'ดูสิ! นักเรียนกำลังทำการทดลองเคมีอยู่ในห้องแล็บตอนนี้เลย',
        },
        {
          label: '3. Present Perfect (อดีตต่อเนื่องถึงปัจจุบัน / ประสบการณ์ชีวิต / เพิ่งเสร็จแล้วมีผลถึงตอนนี้)',
          rule: '• บอกเล่า: S + have / has + V.3 (I/You/We/They ใช้ have | He/She/It ใช้ has)\n• ปฏิเสธ: S + have / has + not + V.3\n• คำถาม: Have / Has + S + V.3?\n• หลักการใช้ 4 ข้อ: 1) เริ่มในอดีตยังทำถึงตอนนี้ (since + จุดเวลา / for + ช่วงเวลา) 2) ประสบการณ์ (ever/never) 3) เพิ่งจบ/ผลยังอยู่ (just/already/yet) 4) โครงสร้างขั้นสูงสุด (This is the best ... I have ever seen)\n• คำบอกเวลา (Signal Words): since / for, just, already, yet (ปฏิเสธ/คำถาม), ever, never, recently, lately, so far, up to now',
          example: 'She has lived in Chiang Mai since 2018, and she has already visited Doi Suthep five times.',
          translation: 'เธออาศัยอยู่ที่เชียงใหม่ตั้งแต่ปี 2018 และเธอเคยไปดอยสุเทพมาแล้ว 5 ครั้ง',
        },
        {
          label: '4. Present Perfect Continuous (ทำต่อเนื่องไม่หยุดตั้งแต่อดีตจนถึงวินาทีนี้ — เน้นความยาวนาน)',
          rule: '• บอกเล่า: S + have / has + been + V-ing\n• ปฏิเสธ: S + have / has + not + been + V-ing\n• คำถาม: Have / Has + S + been + V-ing?\n• ต่างจาก Present Perfect อย่างไร?: Present Perfect เน้น "ผลลัพธ์/จำนวนครั้ง" (I have read 3 chapters) | Present Perfect Cont. เน้น "ความต่อเนื่อง/เหนื่อย/ระยะเวลา" (I have been reading all afternoon)\n• คำบอกเวลา (Signal Words): all day, all morning, for + ระยะเวลา, since + จุดเริ่มเวลา, How long...?',
          example: 'My eyes are tired because I have been reviewing grammar notes for three hours.',
          translation: 'ตาของฉันล้ามากเพราะฉันอ่านทบทวนโน้ตแกรมม่าต่อเนื่องมา 3 ชั่วโมงแล้ว',
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // SECTION 3: PAST GROUP (อดีต 4 Tenses)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '3. กลุ่มอดีต — PAST GROUP (Tenses ที่ 5–8 ครบโครงสร้าง + คู่เหตุการณ์อดีต)',
      color: 'amber',
      description: 'ใช้เล่าเหตุการณ์ที่เกิดขึ้นและจบลงไปแล้วในอดีต รวมถึงการลำดับว่าเหตุการณ์ไหนเกิดก่อน-หลัง หรือแทรกกัน',
      rows: [
        {
          label: '5. Past Simple (เหตุการณ์ที่เกิดขึ้นและจบสิ้นไปแล้วในอดีต — ระบุเวลาชัดเจน)',
          rule: '• บอกเล่า: S + V.2 (Regular เติม -ed | Irregular เปลี่ยนรูปตามตารางกริยา 3 ช่อง เช่น go ➔ went)\n• ปฏิเสธ: S + did not (didn’t) + V.inf (ห้ามใส่ V.2 ซ้ำ!)\n• คำถาม: Did + S + V.inf?\n• หลักการใช้: 1) จบแล้วในอดีต 2) เล่าเหตุการณ์ต่อเนื่องเป็นลำดับ 1-2-3 ในอดีต 3) นิสัยในอดีต (used to + V.inf)\n• คำบอกเวลา (Signal Words): yesterday, last night/week/year, ... ago, in 2016, from 2011 to 2016, when I was young',
          example: 'Smartphone ownership increased sharply from 2011 to 2016, but it did not change much in 2010.',
          translation: 'การเป็นเจ้าของสมาร์ตโฟนเพิ่มขึ้นอย่างรวดเร็วตั้งแต่ปี 2011 ถึง 2016 แต่ไม่ได้เปลี่ยนมากนักในปี 2010',
        },
        {
          label: '6. Past Continuous (กำลังเกิดขึ้น ณ จุดหนึ่งในอดีต / ถูกอีกเหตุการณ์มาแทรก)',
          rule: '• บอกเล่า: S + was / were + V-ing (I/He/She/It ใช้ was | You/We/They ใช้ were)\n• ปฏิเสธ: S + was / were + not + V-ing\n• คำถาม: Was / Were + S + V-ing?\n• สูตรทอง when / while (ออกสอบทุกปี!):\n  - เหตุการณ์กำลังทำอยู่ (ยาว) = Past Continuous (was/were + V-ing) — มักตามหลัง while / as\n  - เหตุการณ์เข้ามาแทรก (สั้น) = Past Simple (V.2) — มักตามหลัง when\n  - ทำคู่ขนานพร้อมกัน 2 อย่าง = Past Cont. + while + Past Cont.\n• คำบอกเวลา (Signal Words): at 8 p.m. yesterday, at this time last week, when / while / as',
          example: 'While the students were writing their essays, the fire alarm suddenly rang.',
          translation: 'ขณะที่นักเรียนกำลังเขียนเรียงความอยู่ สัญญาณเตือนไฟไหม้ก็ดังขึ้นอย่างกะทันหัน',
        },
        {
          label: '7. Past Perfect (อดีตของอดีต — เหตุการณ์ที่ "เกิดและจบก่อน" อีกเหตุการณ์ในอดีต)',
          rule: '• บอกเล่า: S + had + V.3 (ใช้ had กับประธานทุกตัว)\n• ปฏิเสธ: S + had not (hadn’t) + V.3\n• คำถาม: Had + S + V.3?\n• สูตรทองจับคู่ 2 เหตุการณ์ในอดีต:\n  - เกิดก่อน (อดีตที่ 1) = Past Perfect (had + V.3)\n  - เกิดทีหลัง (อดีตที่ 2) = Past Simple (V.2)\n  - โครงสร้างออกสอบ: By the time + Past Simple, S + had + V.3  |  After + Past Perfect, Past Simple\n• คำบอกเวลา (Signal Words): before, after, by the time, already, until, because (เล่าสาเหตุที่เกิดก่อน)',
          example: 'By the time we arrived at the cinema, the movie had already started.',
          translation: 'กว่าพวกเราจะไปถึงโรงหนัง หนังก็ได้เริ่มฉายไปก่อนหน้านั้นแล้ว (เริ่มก่อน = had started, ไปถึงทีหลัง = arrived)',
        },
        {
          label: '8. Past Perfect Continuous (ทำต่อเนื่องมาเป็นระยะเวลาหนึ่ง "ก่อน" อีกเหตุการณ์ในอดีต)',
          rule: '• บอกเล่า: S + had + been + V-ing\n• ปฏิเสธ: S + had not + been + V-ing\n• คำถาม: Had + S + been + V-ing?\n• หลักการใช้: เน้นระยะเวลาที่ทำต่อเนื่องมาก่อนจุดตัดในอดีต (เช่น รอมา 1 ชม. ก่อนรถมาถึง)\n• คำบอกเวลา (Signal Words): for + ระยะเวลา + before / when / by the time + Past Simple (V.2)',
          example: 'She had been practicing the piano for two hours before her friends knocked on the door.',
          translation: 'เธอฝึกซ้อมเปียโนต่อเนื่องมา 2 ชั่วโมงแล้วก่อนที่เพื่อนๆ จะมาเคาะประตู',
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // SECTION 4: FUTURE GROUP (อนาคต 4 Tenses + กฎห้าม will)
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '4. กลุ่มอนาคต — FUTURE GROUP (Tenses ที่ 9–12 + แยก will vs be going to + กฎห้าม will)',
      color: 'emerald',
      description: 'ใช้พูดถึงแผนการ การตัดสินใจ การคาดการณ์ และเหตุการณ์ที่จะกำลังทำหรือจะเสร็จสมบูรณ์ในอนาคต',
      rows: [
        {
          label: '9. Future Simple (will vs be going to vs Present Continuous สำหรับอนาคต)',
          rule: '• บอกเล่า: S + will + V.inf  (ปฏิเสธ: S + will not / won’t + V.inf  |  คำถาม: Will + S + V.inf?)\n• แยกความต่าง 3 รูปแบบอนาคต (ออกสอบบ่อยมาก!):\n  1) will + V.inf = ตัดสินใจกะทันหันตอนพูด (I’ll get it!), ให้สัญญา, คาดเดาจากความเห็น (I think it will rain)\n  2) be going to + V.inf = วางแผนไว้ล่วงหน้าแล้ว หรือ มีหลักฐานชัดเจนตรงหน้า (Look at those dark clouds! It is going to rain)\n  3) is/am/are + V-ing = นัดหมายลงตารางชัดเจนแน่นอนแล้ว (I am meeting the dentist at 3 p.m. tomorrow)\n• กฎเหล็กห้ามใส่ will!: หลังคำเชื่อมเวลา/เงื่อนไข (when, as soon as, before, after, until, if, unless, by the time) ห้ามใส่ will เด็ดขาด ให้ใช้ Present Simple แทน!\n• คำบอกเวลา (Signal Words): tomorrow, next week/month/year, soon, tonight, in the future, in 2030',
          example: 'Look at the dark clouds! It is going to rain, so I will call you as soon as I get home.',
          translation: 'ดูเมฆดำนั่นสิ! ฝนกำลังจะตกแล้ว (มีหลักฐาน) เดี๋ยวฉันจะโทรหาเธอทันทีที่ถึงบ้าน (หลัง as soon as ใช้ get ห้ามใช้ will get)',
        },
        {
          label: '10. Future Continuous (จะกำลังทำสิ่งนั้นอยู่ ณ เวลาที่ระบุชัดเจนในอนาคต)',
          rule: '• บอกเล่า: S + will + be + V-ing\n• ปฏิเสธ: S + will not (won’t) + be + V-ing\n• คำถาม: Will + S + be + V-ing?\n• หลักการใช้: เจาะจงเวลาเป๊ะในอนาคตว่า "เวลานั้นเป๊ะ เรากำลังทำอะไรอยู่"\n• คำบอกเวลา (Signal Words): at this time tomorrow, at 9 a.m. next Monday, this time next week',
          example: 'At nine o’clock tomorrow morning, all M.3 students will be taking the O-NET exam.',
          translation: 'พรุ่งนี้ตอนเก้าโมงเช้าเป๊ะ นักเรียน ม.3 ทุกคนจะกำลังนั่งทำข้อสอบ O-NET กันอยู่',
        },
        {
          label: '11. Future Perfect (จะทำเสร็จเรียบร้อย "ภายใน/ก่อน" กำหนดเวลาในอนาคต)',
          rule: '• บอกเล่า: S + will + have + V.3\n• ปฏิเสธ: S + will not (won’t) + have + V.3\n• คำถาม: Will + S + have + V.3?\n• หลักการใช้: มองข้ามไปจุดเส้นตายในอนาคตว่า "ถึงเวลานั้น งานนี้จะเสร็จเรียบร้อยไปแล้ว"\n• คำบอกเวลา (Signal Words): by tomorrow, by next Friday, by the end of the year, by the time + Present Simple',
          example: 'By the end of this month, our class will have completed all twelve grammar units.',
          translation: 'ภายในสิ้นเดือนนี้ ห้องของเราจะเรียนจบครบทั้ง 12 บทไวยากรณ์เรียบร้อยแล้ว',
        },
        {
          label: '12. Future Perfect Continuous (จะทำต่อเนื่องมาจนครบระยะเวลาหนึ่ง ณ จุดหนึ่งในอนาคต)',
          rule: '• บอกเล่า: S + will + have + been + V-ing\n• ปฏิเสธ: S + will not (won’t) + have + been + V-ing\n• คำถาม: Will + S + have + been + V-ing?\n• หลักการใช้: ต้องมีครบ 2 สัญญาณ คือ "จุดเวลาอนาคต (by...)" + "ระยะเวลาที่ทำต่อเนื่อง (for...)"\n• คำบอกเวลา (Signal Words): by + เวลาอนาคต + for + ระยะเวลา (เช่น by next June ... for five years)',
          example: 'By next year, Kru Somchai will have been teaching English at this school for fifteen years.',
          translation: 'ถึงปีหน้า ครูสมชายจะสอนภาษาอังกฤษที่โรงเรียนนี้ต่อเนื่องมาครบ 15 ปีพอดี',
        },
      ],
    },

    // ═════════════════════════════════════════════════════════════════════════
    // SECTION 5: 6 ตารางเปรียบเทียบคู่ Tense ออกสอบบ่อยที่สุด
    // ═════════════════════════════════════════════════════════════════════════
    {
      heading: '5. 6 คู่เปรียบเทียบ Tense ที่ออกสอบบ่อยที่สุด (Contrastive Exam Matrix)',
      color: 'rose',
      description: 'ข้อสอบเกือบทั้งหมดไม่ได้ถาม Tense เดี่ยวๆ แต่เอาคู่ที่เด็กสับสนบ่อยมาวางเทียบกันในช้อยส์!',
      rows: [
        {
          label: 'คู่ที่ 1 : Present Simple vs Present Continuous',
          rule: '• Present Simple (V.1 s/es) = ทำเป็นประจำ / ความจริง / Stative Verbs (every day, always, usually)\n• Present Continuous (is/am/are + V-ing) = กำลังทำอยู่ ณ วินาทีนี้ หรือชั่วคราวช่วงนี้ (now, right now, Look!, at the moment)',
          example: 'She usually walks to school, but today she is taking the bus because of the rain.',
          translation: 'ปกติเธอเดินไปโรงเรียน (กิจวัตร = walks) แต่วันนี้เธอกำลังนั่งรถเมล์เพราะฝนตก (ชั่วคราววันนี้ = is taking)',
        },
        {
          label: 'คู่ที่ 2 : Past Simple vs Past Continuous (when / while)',
          rule: '• Past Continuous (was/were + V-ing) = เหตุการณ์หลักที่ "กำลังดำเนินอยู่ยาวๆ"\n• Past Simple (V.2) = เหตุการณ์สั้นที่ "โผล่เข้ามาแทรกกลางคัน"',
          example: 'I was studying in my room when the electricity suddenly went out.',
          translation: 'ฉันกำลังอ่านหนังสืออยู่ในห้อง (was studying) ตอนที่ไฟดับกะทันหัน (went out)',
        },
        {
          label: 'คู่ที่ 3 : Past Simple vs Present Perfect (ออกสอบ O-NET & ม.ปลาย ทุกปี!)',
          rule: '• Past Simple (V.2) = อดีตจบขาดแล้ว ระบุเวลาอดีตชัดเจน (yesterday, last year, in 2020, 2 days ago)\n• Present Perfect (have/has + V.3) = ไม่ระบุเวลาอดีต หรือเชื่อมต่อเนื่องถึงปัจจุบัน (since, for, yet, already, ever, never, recently)',
          example: 'I visited Japan in 2019, and I have visited three other countries since then.',
          translation: 'ฉันไปเที่ยวญี่ปุ่นในปี 2019 (จบแล้วระบุปี = visited) และฉันไปเที่ยวมาอีก 3 ประเทศนับตั้งแต่นั้นมา (เชื่อมถึงปัจจุบัน = have visited)',
        },
        {
          label: 'คู่ที่ 4 : Past Simple vs Past Perfect (ลำดับก่อน-หลังในอดีต)',
          rule: '• Past Perfect (had + V.3) = เหตุการณ์ที่เกิด "ก่อน" (อดีตที่ 1)\n• Past Simple (V.2) = เหตุการณ์ที่เกิด "ทีหลัง" (อดีตที่ 2)\n• เทคนิค: ถ้ามีเหตุการณ์อดีตแค่ 1 เหตุการณ์ ห้ามใช้ had + V.3 ใช้แค่ Past Simple!',
          example: 'After she had checked all her answers, she handed in the test paper.',
          translation: 'หลังจากตรวจคำตอบทั้งหมดเสร็จก่อนแล้ว (had checked) เธอก็ส่งกระดาษคำตอบ (handed in)',
        },
        {
          label: 'คู่ที่ 5 : will vs be going to vs Present Continuous (อนาคต 3 ระดับ)',
          rule: '• will = ตัดสินใจสดๆ เดี๋ยวนี้ / คำสัญญา / เดาจากความคิด (I think...)\n• be going to = ตั้งใจ/วางแผนไว้ก่อนแล้ว / เห็นหลักฐานจะจะตรงหน้า\n• is/am/are + V-ing = นัดหมายลงเวลา-สถานที่เรียบร้อยแล้ว',
          example: 'We are flying to Phuket at 7 a.m. tomorrow (นัดตั๋วแล้ว) — I promise I will bring you souvenirs (สัญญาสดๆ).',
          translation: 'พรุ่งนี้ 7 โมงเช้าพวกเราจะบินไปภูเก็ต (ตั๋วพร้อมแล้ว) ฉันสัญญาว่าจะซื้อของฝากมาให้เธอ',
        },
        {
          label: 'คู่ที่ 6 : Future Continuous vs Future Perfect (เจาะเวลาเป๊ะ vs เส้นตาย)',
          rule: '• Future Continuous (will be + V-ing) = ใช้กับ "at + เวลาเป๊ะในอนาคต" (เวลานั้นกำลังทำอยู่)\n• Future Perfect (will have + V.3) = ใช้กับ "by + เส้นตายในอนาคต" (ภายในเวลานั้นจะเสร็จแล้ว)',
          example: 'At 10 a.m. tomorrow I will be writing the report, and by 5 p.m. I will have submitted it.',
          translation: 'พรุ่งนี้สิบโมงเช้าฉันจะกำลังเขียนรายงานอยู่ (will be writing) และภายในห้าโมงเย็นฉันจะส่งมันเสร็จเรียบร้อยแล้ว (will have submitted)',
        },
      ],
    },
  ],
  examTraps: [
    {
      wrong: '❌ Did she went to the library yesterday? / He didn’t knew the answer.',
      right: '✅ Did she go to the library yesterday? / He didn’t know the answer.',
      why: 'เมื่อมี Did หรือ didn’t มาช่วยแล้ว กริยาแท้ต้องกลับไปเป็น V.inf (go / know) ห้ามใส่ V.2 ซ้ำ!',
    },
    {
      wrong: '❌ I am knowing the answer right now. / She is having two brothers.',
      right: '✅ I know the answer right now. / She has two brothers.',
      why: 'Stative Verbs (know, understand, believe, own, have ที่แปลว่า "มี/ครอบครอง") ห้ามเติม -ing เด็ดขาด แม้จะมีคำว่า right now',
    },
    {
      wrong: '❌ I have visited Chiang Mai last year.',
      right: '✅ I visited Chiang Mai last year.',
      why: 'เมื่อระบุเวลาอดีตที่จบขาดแล้ว (last year, yesterday, in 2020, ago) ห้ามใช้ Present Perfect ต้องใช้ Past Simple (V.2) เท่านั้น!',
    },
    {
      wrong: '❌ I will text you as soon as I will arrive at the airport.',
      right: '✅ I will text you as soon as I arrive at the airport.',
      why: 'หลังคำเชื่อมเวลาและเงื่อนไข (when, as soon as, before, after, until, if, by the time) ห้ามใส่ will ให้ใช้ Present Simple แทน',
    },
    {
      wrong: '❌ She has lived in Thailand since five years.',
      right: '✅ She has lived in Thailand for five years. (หรือ since 2021)',
      why: 'since + จุดเริ่มต้นของเวลา (2021, Monday, last month) | for + ระยะเวลาที่เป็นจำนวน (five years, two hours)',
    },
    {
      wrong: '❌ Yesterday I had eaten noodles for lunch.',
      right: '✅ Yesterday I ate noodles for lunch.',
      why: 'Past Perfect (had + V.3) ต้องมีเหตุการณ์อดีต 2 เหตุการณ์มาเทียบก่อน-หลัง ถ้ามีแค่ 1 เหตุการณ์ในอดีต ให้ใช้ Past Simple (ate) เท่านั้น',
    },
    {
      wrong: '❌ By the end of next week, they will finish the science project.',
      right: '✅ By the end of next week, they will have finished the science project.',
      why: 'เจอคำว่า "By + เส้นตายในอนาคต" (by tomorrow / by next week / by 2030) ข้อสอบต้องการ Future Perfect (will have + V.3)',
    },
  ],
};
