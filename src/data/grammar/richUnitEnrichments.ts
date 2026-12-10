// RESEARCH-BACKED RICH PEDAGOGICAL ENRICHMENTS FOR CORE TEACHING UNITS (LEVELS 1–5)
// อ้างอิง:
// 1. Bennui (2008) & Watcharapunyawong & Usaha (2013): Contrastive Analysis เทียบภาษาไทยกับอังกฤษ
// 2. Sweller & Cooper (1985): Worked Examples ตัวอย่างวิธีคิดทีละก้าว 3 ขั้น
// 3. Nation (2007): Graded Contextual Examples ตัวอย่างชีวิตจริงคนไทย ไล่ระดับ ง่าย → กลาง → ประยุกต์

import type {
  ConceptSlide,
  GradedExampleItem,
  GrammarTeachingUnit,
  ThaiEnglishContrastPair,
  WorkedExampleItem,
} from './types.ts';
import { RICH_UNIT_ENRICHMENTS_MORE } from './richUnitEnrichmentsMore.ts';
import { expandGrammarAbbreviations } from './plainThaiFormatter.ts';

export interface RichUnitEnrichmentPack {
  slide1ThaiContrastIntro: string;
  slide1ThaiVsEnglishPairs: ThaiEnglishContrastPair[];
  gradedExamplesSlideTitle: string;
  gradedExamplesFormula: string;
  gradedExamples: GradedExampleItem[];
  workedExamplesSlideTitle: string;
  workedExamplesFormula: string;
  workedExamples: WorkedExampleItem[];
  commonTrap: {
    trap: string;
    howToFix: string;
  };
  teacherScript: string;
}

export const RICH_UNIT_ENRICHMENTS: Record<number, RichUnitEnrichmentPack> = {
  // ─── ระดับ 1 • บทที่ 1.1 (Unit 201): โฟนิกส์ & เสียงที่ไม่มีในไทย ───
  201: {
    slide1ThaiContrastIntro:
      'สาเหตุที่คนไทยฟังฝรั่งไม่ทันหรือพูดแล้วต่างชาติฟังไม่ค่อยออก ไม่ใช่เพราะเราไม่เก่งภาษา แต่เพราะระบบเสียงภาษาไทยไม่มีเสียงบางตัว (เช่น /th/, /v/, /z/, /sh/) และเวลาพูดภาษาไทยเราไม่ปล่อยลมตรงพยัญชนะท้ายคำ การรู้จุดต่าง 4 จุดนี้ตั้งแต่ก้าวแรกจะช่วยให้ฟังออกและพูดชัดขึ้นทันที',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'ออกเสียง th เป็นเสียง ต.เต่า หรือ ท.ทหาร (ติ้ง / ติส)',
        wrongLiteral: 'I tink dis is tree baht. (ฟังเป็นคำว่าต้นไม้ tree!)',
        correctEnglish: 'I think this is three baht. (แลบลิ้นแตะฟันบนเบาๆ แล้วปล่อยลม)',
        explanation: 'เสียง th ต้องให้ปลายลิ้นแตะขอบฟันบนแล้วเป่าลมเบาๆ จะแยกคำว่า three (สาม) ออกจาก tree (ต้นไม้) ได้ชัดเจน',
      },
      {
        thaiHabit: 'กลืนเสียงตัวสะกดท้ายคำแบบภาษาไทย เช่น rice / like / nine',
        wrongLiteral: 'I lie rie. (คนฟังแยกไม่ออกว่าระหว่าง like/lie หรือ rice/right)',
        correctEnglish: 'I like fried rice. (ปล่อยเสียง /k/ ท้าย like และเสียง /s/ ท้าย rice เบาๆ)',
        explanation: 'ภาษาอังกฤษใช้เสียงท้ายคำแยกความหมายคำ เช่น nine (เก้า) vs night (กลางคืน) vs nice (ดี/น่ารัก)',
      },
      {
        thaiHabit: 'ออกเสียง v เป็น ว.แหวน (เวอรี่ / แวน)',
        wrongLiteral: 'wery good / wine (เมื่อจะพูดว่า vine)',
        correctEnglish: 'very good / van (ฟันบนแตะริมฝีปากล่างเบาๆ แล้วสั่นคอ)',
        explanation: 'วางฟันบนแตะริมฝีปากล่างแล้วเปล่งเสียง จะแยก very ออกจาก wary และ van ออกจาก wan ได้ทันที',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างฝึกออกเสียงคำและประโยคชีวิตจริง (ไล่ระดับ ง่าย → กลาง → ประยุกต์)',
    gradedExamplesFormula: 'ฝึกอ่านออกเสียงทีละขั้น: คู่คำเสียงคล้าย → ประโยคสั้นชัดเสียงท้าย → ประโยคพูดจริงในห้องเรียน',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'This red ship has three white sheep.',
        translation: 'เรือสีแดงลำนี้มีแกะสีขาวสามตัว',
        note: 'ฝึกแยกสระสั้น ship (เรือ) กับสระยาว sheep (แกะ) พร้อมเสียง th ใน this และ three',
      },
      {
        level: 'basic',
        sentence: 'I like fresh rice and hot soup.',
        translation: 'ฉันชอบข้าวสวยร้อนๆ และซุปร้อน',
        note: 'ฝึกออกเสียงท้ายคำ -k (like), -sh (fresh), -s (rice), -t (hot), -p (soup) เบาๆ ชัดๆ',
      },
      {
        level: 'intermediate',
        sentence: 'My sister visits the zoo every Friday afternoon.',
        translation: 'พี่สาวของฉันไปสวนสัตว์ทุกบ่ายวันศุกร์',
        note: 'ฝึกเสียง /v/ (visits, every) คู่เสียง /z/ (zoo) และเสียง /f/ (Friday)',
      },
      {
        level: 'intermediate',
        sentence: 'Please close the books and check your desks.',
        translation: 'กรุณาปิดหนังสือและตรวจดูโต๊ะเรียนของพวกเธอ',
        note: 'ฝึกเสียง -s ท้ายคำนามพหูพจน์ (books, desks) ไม่ให้ตกหล่น',
      },
      {
        level: 'applied',
        sentence: 'Thanks for telling me that the train leaves at three thirty.',
        translation: 'ขอบคุณที่บอกฉันว่ารถไฟออกเวลาบ่ายสามโมงครึ่ง',
        note: 'ฝึกแยกเสียง th ใน Thanks / that / three / thirty ออกจากเสียง t ใน telling / train',
      },
      {
        level: 'applied',
        sentence: 'She practiced reading aloud five minutes a day and improved very fast.',
        translation: 'เธอฝึกอ่านออกเสียงวันละห้านาทีและพัฒนาเร็วมาก',
        note: 'ฝึกเสียงลงท้าย -ed (/t/ ใน practiced และ /d/ ใน improved) พร้อมเสียง /v/ ใน five / very',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีฝึกออกเสียงทีละก้าว (Worked Examples)',
    workedExamplesFormula: '3 ก้าวออกเสียงชัด: 1) เช็กตำแหน่งลิ้น/ฟัน → 2) เน้นพยางค์หลัก → 3) เติมเสียงท้ายคำเบาๆ',
    workedExamples: [
      {
        title: 'วิธีฝึกที่ 1: แยกคำว่า three (สาม) ออกจาก tree (ต้นไม้)',
        thaiPrompt: 'โจทย์: จะพูดว่า "มีต้นไม้สามต้น" (three trees) ไม่ให้ฝรั่งฟังเป็น "ต้นไม้ ต้นไม้" ทำอย่างไร?',
        steps: [
          'ขั้นที่ 1 — คำว่า three: ยื่นปลายลิ้นแตะขอบฟันบน เป่าลมเบาๆ แล้วค่อยม้วนลิ้นเข้าเสียง r → "ธรี"',
          'ขั้นที่ 2 — คำว่า trees: เอาปลายลิ้นแตะปุ่มเหงือกด้านใน ไม่แลบลิ้น → "ทรีส" และปล่อยเสียง /z/ เบาๆ ท้ายคำเพราะมีหลายต้น',
          'ขั้นที่ 3 — พูดต่อกันช้าๆ 3 รอบ: "three trees" แล้วค่อยเพิ่มความเร็วเป็นธรรมชาติ',
        ],
        finalAnswer: 'There are three tall trees near my school.',
        takeaway: 'แลบลิ้นแตะฟันบน = th (three) | ลิ้นแตะเหงือกข้างใน = t (tree)',
      },
      {
        title: 'วิธีฝึกที่ 2: แยกเสียงท้ายคำ -s, -t, -d ในคำว่า nice / nine / night',
        thaiPrompt: 'โจทย์: ทำไมพูดคำว่า "คืนที่ดี" (nice night) แล้วคนฟังสับสน?',
        steps: [
          'ขั้นที่ 1 — คำว่า nice: จบด้วยเสียงลม /s/ ยาวเบาๆ ("ไนซ์")',
          'ขั้นที่ 2 — คำว่า night: จบด้วยเสียงแตะลม /t/ สั้นๆ ("ไนท์")',
          'ขั้นที่ 3 — ลองเทียบกับ nine ที่จบด้วยเสียงขึ้นจมูก /n/ ("ไนน์") จะเห็นความต่างทั้ง 3 คำทันที',
        ],
        finalAnswer: 'Have a nice night! See you at nine.',
        takeaway: 'เสียงท้ายคำในภาษาอังกฤษคือตัวกำหนดความหมาย ห้ามตัดทิ้งเหมือนตัวสะกดภาษาไทย',
      },
      {
        title: 'วิธีฝึกที่ 3: ออกเสียงลงท้าย -ed ให้เป็นธรรมชาติ (ไม่อ่าน "เอ็ด" ทุกคำ!)',
        thaiPrompt: 'โจทย์: อ่านคำว่า worked, played, wanted ต่างกันอย่างไร?',
        steps: [
          'ขั้นที่ 1 — worked ลงท้ายเสียง /k/ (ไม่สั่นคอ) → ออกเสียง -ed เป็น /t/ สั้นๆ ("เวิร์คท์" 1 พยางค์ ไม่ใช่ เวิร์ค-เค็ด)',
          'ขั้นที่ 2 — played ลงท้ายสระ (สั่นคอ) → ออกเสียง -ed เป็น /d/ สั้นๆ ("เพลย์ด" 1 พยางค์)',
          'ขั้นที่ 3 — wanted ลงท้าย /t/ อยู่แล้ว → จึงอ่านเพิ่มอีกพยางค์เป็น /ɪd/ ("วอน-ทิด" 2 พยางค์)',
        ],
        finalAnswer: 'He worked hard, played football, and wanted some cold water.',
        takeaway: 'อ่าน -ed เป็นพยางค์เพิ่ม (-ทิด/-ดิด) เฉพาะคำที่ลงท้ายด้วยเสียง t หรือ d เท่านั้น!',
      },
    ],
    commonTrap: {
      trap: 'อ่านเติมพยางค์ "-เอ็ด" ให้กริยาเติม -ed ทุกคำ เช่น อ่าน liked เป็น "ไลค์-เค็ด" หรือ watched เป็น "วอทช์-เช็ด"',
      howToFix: 'ออกเสียงเพิ่มพยางค์เฉพาะคำที่ลงท้ายด้วย t หรือ d (เช่น wanted, needed, decided) นอกนั้นออกเสียงลม /t/ หรือ /d/ เบาๆ ต่อท้ายพยางค์เดิมเลย',
    },
    teacherScript:
      'ให้นักเรียนเอามือแตะที่ลำคอเพื่อสัมผัสความสั่นเวลาฝึก /s/ (ไม่สั่น) กับ /z/ (สั่น) และ /f/ (ไม่สั่น) กับ /v/ (สั่น) เด็กจะจำตำแหน่งปากได้แม่นกว่าการฟังอย่างเดียว',
  },

  // ─── ระดับ 1 • บทที่ 1.3 (Unit 301): เวลา วัน เดือน และ in/on/at ───
  301: {
    slide1ThaiContrastIntro:
      'เวลาคนไทยพูดเรื่องเวลา เรามักพูดตรงๆ ว่า "ฉันตื่นหกโมง" หรือ "เจอกันวันจันทร์" โดยไม่ต้องมีคำเชื่อมก็ได้ แต่ในภาษาอังกฤษ เวลา วัน และเดือนต้องมีคำบุพบท (at / on / in) นำหน้าเสมอ และแต่ละคำเลือกตาม "ความกว้างของเวลา" เหมือนสามเหลี่ยมกลับหัว',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'แปลตรงตัวจาก "ฉันตื่นนอน 6 โมงครึ่ง" โดยไม่ใส่ at',
        wrongLiteral: 'I wake up 6:30 a.m.',
        correctEnglish: 'I wake up at 6:30 a.m.',
        explanation: 'เวลาเป๊ะบนหน้าปัดนาฬิกาต้องมีคำว่า at นำหน้าเสมอ',
      },
      {
        thaiHabit: 'ใช้คำว่า "ในวันจันทร์" แล้วเผลอแปลว่า in Monday',
        wrongLiteral: 'We have an English test in Monday.',
        correctEnglish: 'We have an English test on Monday.',
        explanation: 'วันทั้ง 7 และวันที่มีเลขวันที่ (on May 1st) ต้องใช้ on เสมอ ไม่ใช่ in',
      },
      {
        thaiHabit: 'ใช้ in กับคำว่า night เพราะจำว่า in the morning / in the afternoon',
        wrongLiteral: 'My dog sleeps outside in night.',
        correctEnglish: 'My dog sleeps outside at night.',
        explanation: 'ช่วงเช้า/บ่าย/เย็น ใช้ in the morning/afternoon/evening แต่คำว่ากลางคืน (night) เป็นข้อยกเว้น ใช้ at night!',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างประโยคบอกเวลาและกิจวัตรชีวิตจริง (ง่าย → กลาง → ประยุกต์)',
    gradedExamplesFormula: 'จำสามเหลี่ยมเวลา: กว้างสุดใช้ in (ปี/เดือน/ฤดู) → กลางใช้ on (วัน/วันที่) → จุดเวลาเป๊ะใช้ at (ชั่วโมง/นาที/night)',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'Our school starts at 8:00 a.m. and finishes at 3:30 p.m.',
        translation: 'โรงเรียนของเราเริ่มเรียนเวลา 8.00 น. และเลิกเรียนเวลา 15.30 น.',
        note: 'ระดับพื้นฐาน: ใช้ at หน้าเวลาบนหน้าปัดนาฬิกาทุกครั้ง',
      },
      {
        level: 'basic',
        sentence: 'We wear sports uniforms on Wednesdays.',
        translation: 'พวกเราใส่ชุดพละในทุกวันพุธ',
        note: 'ระดับพื้นฐาน: วันในสัปดาห์ใช้ on และเติม -s หลัง Wednesday เพื่อสื่อว่า "ทุกๆ วันพุธ"',
      },
      {
        level: 'basic',
        sentence: 'The Songkran festival takes place in April.',
        translation: 'เทศกาลสงกรานต์จัดขึ้นในเดือนเมษายน',
        note: 'ระดับพื้นฐาน: ชื่อเดือนเดี่ยวๆ (ไม่มีเลขวันที่) ใช้ in',
      },
      {
        level: 'intermediate',
        sentence: 'Songkran begins on April 13th every year.',
        translation: 'วันสงกรานต์เริ่มต้นในวันที่ 13 เมษายนของทุกปี',
        note: 'ระดับกลาง: พอมีเลขวันที่ (13th) พ่วงท้ายเดือน ต้องเปลี่ยนจาก in เป็น on ทันที!',
      },
      {
        level: 'intermediate',
        sentence: 'I usually review vocabulary in the morning, but I read stories at night.',
        translation: 'ปกติฉันทบทวนคำศัพท์ตอนเช้า แต่ฉันอ่านนิทานตอนกลางคืน',
        note: 'ระดับกลาง: เทียบชัดเจนระหว่าง in the morning กับ at night',
      },
      {
        level: 'applied',
        sentence: 'The school bus arrives on time at 7:15 a.m. on weekdays, even in the rainy season.',
        translation: 'รถโรงเรียนมาตรงเวลาตอน 7.15 น. ในวันธรรมดา แม้กระทั่งในฤดูฝน',
        note: 'ระดับประยุกต์: รวมครบทั้ง at (เวลา), on (กลุ่มวัน), in (ฤดูกาล) และสำนวน on time (ตรงเวลา)',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples: เลือก in / on / at ไม่พลาด)',
    workedExamplesFormula: 'ดูแค่คำที่อยู่ "หลังช่องว่าง" ว่าเป็น (1) นาฬิกา/จุดเวลา → at | (2) วัน/วันที่ → on | (3) เดือน/ปี/ช่วงวัน → in',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: เลือกบุพบทหน้า "May 15th"',
        thaiPrompt: 'โจทย์: "The new school term opens ______ May 15th." (in / on / at)',
        steps: [
          'ขั้นที่ 1 — ดูคำหลังช่องว่าง: มีทั้งเดือน (May) และเลขวันที่ (15th)',
          'ขั้นที่ 2 — นึกกฎ: ถ้ามีแค่เดือน (May) ใช้ in แต่ถ้าเจาะจงลงมาเป็น "1 วัน (วันที่ 15)" ต้องใช้ on',
          'ขั้นที่ 3 — ตรวจคำตอบ: on May 15th',
        ],
        finalAnswer: 'The new school term opens on May 15th.',
        takeaway: 'มีเดือนอย่างเดียวใช้ in แต่ถ้ามี "วันที่" ติดมาด้วย เปลี่ยนเป็น on ทันที!',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: เลือกบุพบทหน้า "Friday evening"',
        thaiPrompt: 'โจทย์: "Our family eats dinner together ______ Friday evening." (in / on / at)',
        steps: [
          'ขั้นที่ 1 — ปกติ "the evening" ใช้ in the evening',
          'ขั้นที่ 2 — แต่ข้อนี้มี "ชื่อวัน (Friday)" ระบุไว้ด้านหน้า กลายเป็นช่วงเวลาของวันศุกร์วันเดียว',
          'ขั้นที่ 3 — กฎเหล็ก: เมื่อมีชื่อวันนำหน้าช่วงเวลา (Monday morning / Friday evening) ให้ยึด "วัน" เป็นหลัก จึงใช้ on!',
        ],
        finalAnswer: 'Our family eats dinner together on Friday evening.',
        takeaway: 'in the evening แต่พอมีชื่อวันนำหน้า เปลี่ยนเป็น on Friday evening เสมอ',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 3: แต่งประโยคกิจวัตรที่มีทั้งเวลาและวัน',
        thaiPrompt: 'โจทย์: แต่งประโยคภาษาอังกฤษว่า "ฉันเรียนดนตรีตอนบ่ายสองโมงทุกวันเสาร์"',
        steps: [
          'ขั้นที่ 1 — เขียนแกนหลัก: I study music',
          'ขั้นที่ 2 — เติมเวลาเป๊ะ (บ่ายสองโมง): at 2:00 p.m.',
          'ขั้นที่ 3 — เติมวัน (ทุกวันเสาร์): on Saturdays (วางหน่วยเล็กก่อนหน่วยใหญ่: เวลา → วัน)',
        ],
        finalAnswer: 'I study music at 2:00 p.m. on Saturdays.',
        takeaway: 'ใส่บุพบทหน้าทั้งเวลา (at) และวัน (on) ครบทั้งสองจุด ห้ามละตัวใดตัวหนึ่ง',
      },
    ],
    commonTrap: {
      trap: 'ใส่ in/on/at ซ้ำหน้าคำว่า today, tomorrow, yesterday, every day, last week, next Monday เช่น I go to school on every Monday.',
      howToFix: 'จำข้อยกเว้นทองคำ! หน้าคำว่า every / this / last / next / today / tomorrow / yesterday ห้ามใส่ in, on, at เด็ดขาด (เขียน every Monday หรือ next Friday ตรงๆ ได้เลย)',
    },
    teacherScript:
      'ให้นักเรียนลองพูดประโยคจริง 1 ประโยคที่รวมครบทั้ง at, on และ in เกี่ยวกับวันเกิดหรือตารางเรียนของตัวเอง เช่น "My English club meets at 4 p.m. on Fridays in July."',
  },

  // ─── ระดับ 2 • บทที่ 2.1 (Unit 202): หัวใจประโยค ห้ามละ is/am/are และลำดับคำขยาย ───
  202: {
    slide1ThaiContrastIntro:
      'นี่คือบทเรียนที่งานวิจัยด้านภาษาอังกฤษของนักเรียนไทย (Bennui, 2008) ยืนยันว่าสำคัญที่สุด! เพราะภาษาไทยสามารถพูดว่า "ฉันหิว", "ห้องนี้สะอาด", "รถสีแดง" ได้เลยโดยไม่ต้องมีกริยาเชื่อมและวางคำขยายไว้ข้างหลัง แต่ภาษาอังกฤษมีกฎเหล็ก 2 ข้อที่ตรงข้ามกับภาษาไทยอย่างสิ้นเชิง คือ (1) ทุกประโยคต้องมีกริยาเสมอ หากไม่มีกริยาแสดงการกระทำ ต้องใส่ is/am/are มาเชื่อม และ (2) คำขยายลักษณะต้องวางไว้ "ข้างหน้า" คำนามเสมอ',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'แปลตรงตัวจาก "ฉันหิวมาก" / "เพื่อนของฉันใจดี" โดยไม่ใส่กริยาเชื่อม',
        wrongLiteral: 'I very hungry. / My friend very kind.',
        correctEnglish: 'I am very hungry. / My friend is very kind.',
        explanation: 'คำว่า hungry และ kind เป็นคำคุณศัพท์ (บอกลักษณะ) ไม่ใช่กริยา จึงต้องมี am / is / are มาเชื่อมประธานเสมอ',
      },
      {
        thaiHabit: 'แปลตรงตัวจาก "ฝนกำลังตก" / "วันนี้ร้อนมาก" โดยละประธานทิ้งแบบภาษาไทย',
        wrongLiteral: 'Is raining now. / Today very hot.',
        correctEnglish: 'It is raining now. / Today is very hot. (หรือ It is very hot today.)',
        explanation: 'ภาษาอังกฤษเป็นภาษาที่ "ห้ามละประธาน" เรื่องอากาศ เวลา และระยะทางต้องใช้คำว่า It เป็นประธานเสมอ',
      },
      {
        thaiHabit: 'เรียงคำขยายไว้หลังคำนามแบบไทย เช่น "กระเป๋าสีดำ" → "bag black"',
        wrongLiteral: 'She bought a bag black and a uniform new.',
        correctEnglish: 'She bought a black bag and a new uniform.',
        explanation: 'ในภาษาอังกฤษให้วางคำบอกลักษณะ (black, new) ไว้ "หน้า" คำนามหลัก (bag, uniform) เสมอ',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างประโยคที่ถูกต้องสมบูรณ์ ไล่ระดับ 3 ขั้น (ง่าย → กลาง → ประยุกต์)',
    gradedExamplesFormula: 'เช็ก 2 ข้อทุกครั้งก่อนจบประโยค: 1) มีประธานและกริยา (is/am/are หรือกริยาการกระทำ) ครบไหม?  2) คำขยายอยู่หน้าคำนามหรือยัง?',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'I am ready for the English class.',
        translation: 'ฉันพร้อมสำหรับคาบเรียนภาษาอังกฤษแล้ว',
        note: 'ระดับพื้นฐาน: ready เป็นคำคุณศัพท์ จึงต้องมี am เชื่อมหลัง I',
      },
      {
        level: 'basic',
        sentence: 'This tall building is our school library.',
        translation: 'ตึกสูงหลังนี้คือห้องสมุดโรงเรียนของเรา',
        note: 'ระดับพื้นฐาน: วางคำขยาย tall หน้า building และใช้ is เชื่อมกับคำนามด้านหลัง',
      },
      {
        level: 'basic',
        sentence: 'It is sunny and warm this morning.',
        translation: 'เช้านี้แดดออกและอากาศอบอุ่น',
        note: 'ระดับพื้นฐาน: ใช้ It เป็นประธานบอกสภาพอากาศ และมี is เชื่อมหน้า sunny and warm',
      },
      {
        level: 'intermediate',
        sentence: 'My two younger brothers are very curious about space.',
        translation: 'น้องชายสองคนของฉันอยากรู้อยากเห็นเรื่องอวกาศมาก',
        note: 'ระดับกลาง: ประธานมี 2 คน (พหูพจน์) จึงเลือก are และวาง two younger หน้า brothers',
      },
      {
        level: 'intermediate',
        sentence: 'The spicy noodles from that small shop are delicious.',
        translation: 'ก๋วยเตี๋ยวรสเผ็ดจากร้านเล็กๆ ร้านนั้นอร่อยมาก',
        note: 'ระดับกลาง: คำว่า spicy ขยาย noodles และ small ขยาย shop อยู่หน้าคำนามทั้งคู่',
      },
      {
        level: 'applied',
        sentence: 'Although the new science project is challenging, our hardworking team is confident.',
        translation: 'แม้ว่าโครงงานวิทยาศาสตร์ชิ้นใหม่จะท้าทาย แต่ทีมที่ขยันของเราก็มั่นใจ',
        note: 'ระดับประยุกต์: มีคำคุณศัพท์ 2 จุด (challenging, confident) และใส่ is เชื่อมครบทั้งสองอนุประโยค',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples: แก้ประโยคสไตล์คนไทยให้ถูก 100%)',
    workedExamplesFormula: '3 ก้าวตรวจแก้: 1) หาประธาน → 2) เช็กว่ามีกริยาแท้หรือยัง (ถ้ายังไม่มีและเป็นคำบอกสภาพ ใส่ is/am/are) → 3) ตรวจลำดับคำขยายหน้าคำนาม',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: แก้ประโยคลืม Verb to be',
        thaiPrompt: 'ประโยคที่นักเรียนเขียนผิด: "My English teacher very friendly."',
        steps: [
          'ขั้นที่ 1 — หาประธาน: My English teacher (คุณครู 1 คน = เอกพจน์)',
          'ขั้นที่ 2 — มองหากริยา: คำว่า friendly เป็นคำคุณศัพท์ (ใจดี/เป็นมิตร) ไม่ใช่กริยา ประโยคนี้จึงขาดกริยา!',
          'ขั้นที่ 3 — เติมกริยาเชื่อมสำหรับประธาน 1 คน (is) ลงไประหว่างประธานกับคำขยาย',
        ],
        finalAnswer: 'My English teacher is very friendly.',
        takeaway: 'หน้าคำบอกความรู้สึกหรือลักษณะ (happy, tired, busy, friendly, clean) ต้องมี is/am/are เสมอ!',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: แปลงกลุ่มคำนามภาษาไทยเป็นภาษาอังกฤษ',
        thaiPrompt: 'โจทย์: แปลคำว่า "สมุดจดสีฟ้าเล่มใหม่ของฉัน" เป็นภาษาอังกฤษ',
        steps: [
          'ขั้นที่ 1 — หา "คำนามหลัก" (สิ่งของจริงคืออะไร?): คือ "สมุดจด (notebook)" → เอาไปวางไว้ขวาสุดเลย!',
          'ขั้นที่ 2 — เอาคำแสดงเจ้าของไว้หน้าสุด: "ของฉัน (my)"',
          'ขั้นที่ 3 — เอาคำบอกลักษณะ (ใหม่, สีฟ้า) มาเรียงคั่นกลางก่อนคำนามหลัก → my + new + blue + notebook',
        ],
        finalAnswer: 'my new blue notebook',
        takeaway: 'ภาษาอังกฤษสร้างกลุ่มคำนามแบบ "อ่านถอยหลังจากหลังมาหน้า" คำหลักอยู่ขวาสุดเสมอ',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 3: ระวังอย่าใส่ is/am/are ซ้ำหน้ากริยาช่องที่ 1 ธรรมดา!',
        thaiPrompt: 'ประโยคที่นักเรียนแก้เกิน: "I am agree with you." และ "He is walk to school."',
        steps: [
          'ขั้นที่ 1 — เช็กคำว่า agree (เห็นด้วย) และ walk (เดิน): ทั้งคู่เป็น "คำกริยาแท้" อยู่แล้ว ไม่ใช่คำคุณศัพท์',
          'ขั้นที่ 2 — กฎเหล็ก: ห้ามวาง is/am/are ชนกับกริยาช่องที่ 1 ตรงๆ (ยกเว้นกำลังทำอยู่ให้เติม -ing เช่น is walking)',
          'ขั้นที่ 3 — ตัด am ออกในประโยคแรก และตัด is ออกแล้วเติม -s ที่ walk ในประโยคที่สอง',
        ],
        finalAnswer: 'I agree with you. / He walks to school.',
        takeaway: 'ใช้ is/am/are หน้าคำนามหรือคำคุณศัพท์ (am happy) เท่านั้น ห้ามใส่ชนกริยาช่องที่ 1 (ห้ามเขียน I am agree!)',
      },
    ],
    commonTrap: {
      trap: 'พอครูย้ำว่าห้ามลืม Verb to be เด็กหลายคนจึงเผลอเติม is/am/are ไปทุกประโยคแม้มีกริยาแท้อยู่แล้ว เช่น "I am like music." หรือ "She is go home."',
      howToFix: 'เช็ก 1 วินาที: คำหลังประธานเป็น "คำกริยาการกระทำ" (like, go, eat, agree) หรือ "คำบอกสภาพ" (happy, tall, tired, a student)? ถ้าเป็นคำกริยาการกระทำ ไม่ต้องเติม is/am/are ชนหน้ามัน!',
    },
    teacherScript:
      'เทียบ 2 ประโยคคู่กันบนกระดานทุกคาบในสัปดาห์แรก: "I am happy." (ต้องมี am) vs "I like apples." (ห้ามมี am) จะช่วยแก้ปัญหาทั้งการลืม be และการเติม be เกินได้พร้อมกัน',
  },

  // ─── ระดับ 2 • บทที่ 2.2 (Unit 11): a/an/the, พหูพจน์ และ There is/are ───
  11: {
    slide1ThaiContrastIntro:
      'งานวิจัยของ Kampookaew (2020) และ Bennui (2008) พบว่าข้อผิดพลาด 2 อันดับแรกที่ติดตัวเด็กไทยยาวไปจนถึงมหาวิทยาลัยคือ (1) การลืม a/an/the และการลืมเติม -s ที่คำนามพหูพจน์ และ (2) การใช้คำว่า "have" แทน "There is / There are" เพราะภาษาไทยใช้คำว่า "มี" คำเดียวทั้งสองความหมาย เช่น "ในห้องมีโต๊ะ" (การมีอยู่) กับ "ฉันมีโต๊ะ" (ความเป็นเจ้าของ)',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'แปลคำว่า "ในห้องเรียนมีนักเรียน 30 คน" โดยใช้คำว่า have',
        wrongLiteral: 'In the classroom have 30 students.',
        correctEnglish: 'There are 30 students in the classroom.',
        explanation: 'หากต้องการบอกว่า "มีสิ่งนั้นอยู่ ณ สถานที่ใด" โดยไม่ได้พูดว่าใครเป็นเจ้าของ ต้องใช้ There is (1 สิ่ง) หรือ There are (2 สิ่งขึ้นไป) เสมอ',
      },
      {
        thaiHabit: 'ปล่อยคำนามนับได้เอกพจน์ยืนเปลือยๆ โดยไม่มี a/an/the หรือ my',
        wrongLiteral: 'I want to buy book and umbrella.',
        correctEnglish: 'I want to buy a book and an umbrella.',
        explanation: 'คำนามนับได้ 1 ชิ้นห้ามยืนเปล่าๆ ต้องมีคำนำหน้าเสมอ (a หน้าเสียงพยัญชนะ, an หน้าเสียงสระ a-e-i-o-u)',
      },
      {
        thaiHabit: 'ใส่เลขจำนวนมากหน้าคำนามแล้วลืมเติม -s เพราะภาษาไทยไม่ต้องเปลี่ยนรูปคำนาม',
        wrongLiteral: 'She has three sister and five cat.',
        correctEnglish: 'She has three sisters and five cats.',
        explanation: 'ในภาษาอังกฤษทันทีที่มีตั้งแต่ 2 ชิ้นขึ้นไป (two, three, many, several) คำนามนับได้ต้องเปลี่ยนเป็นรูปพหูพจน์เสมอ',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างการใช้ a/an/the, พหูพจน์ และ There is/are ในชีวิตจริง',
    gradedExamplesFormula: 'เช็ก 3 เรื่องคู่กัน: 1) มีเจ้าของใช้ have / บอกว่ามีอยู่ที่ไหนใช้ There is-are  2) ของ 1 ชิ้นใส่ a/an  3) 2 ชิ้นขึ้นไปเติม -s หรือเปลี่ยนรูป',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'There is a quiet reading corner in our classroom.',
        translation: 'มีมุมอ่านหนังสือเงียบๆ หนึ่งมุมอยู่ในห้องเรียนของเรา',
        note: 'ระดับพื้นฐาน: มุมอ่านหนังสือ 1 มุม จึงใช้ There is + a',
      },
      {
        level: 'basic',
        sentence: 'There are twelve chairs and two fans in this room.',
        translation: 'มีเก้าอี้สิบสองตัวและพัดลมสองตัวในห้องนี้',
        note: 'ระดับพื้นฐาน: เก้าอี้หลายตัวจึงใช้ There are + chairs (เติม -s)',
      },
      {
        level: 'basic',
        sentence: 'My father has an old bicycle, and I have a new backpack.',
        translation: 'พ่อของฉันมีจักรยานเก่าหนึ่งคัน และฉันมีกระเป๋าเป้ใบใหม่หนึ่งใบ',
        note: 'ระดับพื้นฐาน: มีคนเป็นเจ้าของ (My father / I) จึงใช้ has / have และใช้ an หน้าเสียงสระ old',
      },
      {
        level: 'intermediate',
        sentence: 'He waited for an hour near a university in Bangkok.',
        translation: 'เขารอเป็นเวลาหนึ่งชั่วโมงใกล้มหาวิทยาลัยแห่งหนึ่งในกรุงเทพฯ',
        note: 'ระดับกลาง: ดูที่ "เสียงอ่าน" ไม่ใช่ตัวสะกด! hour อ่านออกเสียง "เอา-เออะ" (เสียงสระ → an) ส่วน university อ่านขึ้นต้นด้วยเสียง "ยู" (เสียงพยัญชนะ → a)',
      },
      {
        level: 'intermediate',
        sentence: 'Three children are feeding the white ducks in the park.',
        translation: 'เด็กสามคนกำลังให้อาหารเป็ดสีขาวในสวนสาธารณะ',
        note: 'ระดับกลาง: child เปลี่ยนรูปพหูพจน์เป็น children (ห้ามเติม -s เป็น childrens) และใช้ the เพราะชี้เฉพาะเป็ดในสวนนั้น',
      },
      {
        level: 'applied',
        sentence: 'There is a helpful library near my house. The library opens early, and there are hundreds of English storybooks inside.',
        translation: 'มีห้องสมุดที่มีประโยชน์แห่งหนึ่งใกล้บ้านฉัน ห้องสมุดแห่งนั้นเปิดเช้า และมีหนังสือนิทานภาษาอังกฤษหลายร้อยเล่มอยู่ข้างใน',
        note: 'ระดับประยุกต์: พูดถึงครั้งแรกใช้ a library พอพูดซ้ำครั้งที่สองเปลี่ยนเป็น The library เพราะผู้ฟังรู้แล้วว่าหมายถึงแห่งไหน',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples)',
    workedExamplesFormula: 'ถามตัวเอง 2 คำถาม: (1) บอกเจ้าของหรือบอกว่ามีอยู่? → (2) นับได้กี่ชิ้น (1 ชิ้น หรือ 2+ ชิ้น)?',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: เลือก There is / There are vs have',
        thaiPrompt: 'โจทย์: แต่งประโยคภาษาอังกฤษว่า "บนโต๊ะมีแอปเปิลสามลูก"',
        steps: [
          'ขั้นที่ 1 — เช็กความหมาย: ประโยคนี้บอกว่า "มีสิ่งของตั้งอยู่บนโต๊ะ" ไม่มีใครเป็นเจ้าของ → ต้องใช้ There is / There are (ห้ามใช้ have!)',
          'ขั้นที่ 2 — นับจำนวน: แอปเปิลสามลูก (three apples = พหูพจน์) → เลือก There are',
          'ขั้นที่ 3 — เติมสถานที่ไว้ท้ายประโยค → on the table',
        ],
        finalAnswer: 'There are three apples on the table.',
        takeaway: 'แปล "มี (อยู่ที่...)" = There is / There are เสมอ และอย่าลืมเติม -s ที่ apples',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: เลือก a หรือ an จากเสียงอ่าน',
        thaiPrompt: 'โจทย์: เติม a หรือ an หน้าคำว่า "___ honest student" และ "___ uniform"',
        steps: [
          'ขั้นที่ 1 — ลองออกเสียงคำว่า honest: ตัว h ไม่ออกเสียง อ่านว่า "ออน-เนิสท์" (เสียงสระ ออ) → ใช้ an honest student',
          'ขั้นที่ 2 — ลองออกเสียงคำว่า uniform: อ่านว่า "ยู-นิ-ฟอร์ม" (เสียงพยัญชนะ ย.ยักษ์) → ใช้ a uniform',
          'ขั้นที่ 3 — สรุปหลัก: ฟังด้วย "หู" (เสียงสระ ออ/เอ/แอ/อิ/อุ = an) อย่าดูแค่ตัวอักษรด้วยตา!',
        ],
        finalAnswer: 'an honest student / a uniform',
        takeaway: 'ใช้ an หน้าเสียงสระ (an hour, an honest boy) และใช้ a หน้าเสียงพยัญชนะ (a university, a uniform)',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 3: เลือก a กับ the ให้ถูกในเนื้อเรื่องต่อเนื่อง',
        thaiPrompt: 'โจทย์: "I saw ___ stray puppy this morning. ___ puppy looked very hungry."',
        steps: [
          'ขั้นที่ 1 — ช่องแรกเพิ่งกล่าวถึงลูกหมาเป็น "ครั้งแรก" ผู้ฟังยังไม่รู้จักมาก่อน → ใช้ a (a stray puppy)',
          'ขั้นที่ 2 — ช่องที่สองกล่าวถึงลูกหมาตัวเดิมเป็น "ครั้งที่สอง" ผู้ฟังรู้ชัดแล้วว่าตัวไหน → ใช้ The (The puppy)',
          'ขั้นที่ 3 — อ่านทวนทั้ง 2 ประโยค',
        ],
        finalAnswer: 'I saw a stray puppy this morning. The puppy looked very hungry.',
        takeaway: 'กล่าวครั้งแรกไม่เจาะจงใช้ a/an → กล่าวซ้ำหรือชี้เฉพาะให้รู้กันทั้งคู่ใช้ the',
      },
    ],
    commonTrap: {
      trap: 'เขียน "There have many people in the market." หรือ "He has two childrens."',
      howToFix: 'ห้ามเขียน There have เด็ดขาด! ใช้ There are many people และจำคำพหูพจน์เปลี่ยนรูปที่ออกสอบบ่อย: child → children, person → people, man → men, woman → women, tooth → teeth, foot → feet (ห้ามเติม -s ซ้ำ!)',
    },
    teacherScript:
      'ชี้ไปรอบห้องเรียนแล้วสลับฝึกพูด 2 แบบทันที: "There is a whiteboard on the wall." (มีอยู่) vs "I have a red pen." (ฉันเป็นเจ้าของ) จนนักเรียนแยกได้โดยอัตโนมัติ',
  },

  // ─── ระดับ 2 • บทที่ 2.4 (Unit 304): Present Simple ───
  304: {
    slide1ThaiContrastIntro:
      'ภาษาไทยไม่ต้องเปลี่ยนหน้าตากริยาไม่ว่าประธานจะเป็นใคร (ฉันกิน / เขากิน / พวกเขากิน ใช้คำว่า "กิน" เหมือนกันหมด) แต่ในภาษาอังกฤษเมื่อเล่ากิจวัตรหรือความจริงในปัจจุบัน (Present Simple) หากประธานมีเพียง "1 คน/1 สิ่ง" (He, She, It หรือชื่อคน/สิ่งของ 1 อัน) กริยาแท้ต้องเติม -s หรือ -es เสมอ นี่คือจุดที่งานวิจัยพบว่านักเรียนไทยลืมบ่อยที่สุดแม้จะเข้าใจความหมายดีแล้วก็ตาม',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'ไม่เติม -s หลังกริยาเมื่อประธานคือ He / She / My mother',
        wrongLiteral: 'My sister wake up at 6 a.m. and go to school by bus.',
        correctEnglish: 'My sister wakes up at 6 a.m. and goes to school by bus.',
        explanation: 'พี่สาวมี 1 คน (เอกพจน์) กริยาทุกตัวของเธอใน Present Simple จึงต้องเติม -s / -es (wakes, goes)',
      },
      {
        thaiHabit: 'เติม -s ซ้ำทั้งที่ใส่ doesn’t หรือ Does แล้ว',
        wrongLiteral: 'He doesn’t likes spicy food. / Does she plays piano?',
        correctEnglish: 'He doesn’t like spicy food. / Does she play piano?',
        explanation: 'เมื่อมี does / doesn’t มาช่วยแล้ว ตัว s ย้ายไปอยู่ที่ does เรียบร้อย กริยาแท้ข้างหลังต้องถอด -s กลับเป็นรูปเดิมทันที!',
      },
      {
        thaiHabit: 'ใช้ doesn’t กับประธาน I / You / We / They หรือใช้ don’t กับ He / She',
        wrongLiteral: 'She don’t know the answer.',
        correctEnglish: 'She doesn’t know the answer.',
        explanation: 'ประธาน 1 คน/สิ่ง (He, She, It) ใช้ does / doesn’t เท่านั้น ส่วน I, You, We, They ใช้ do / don’t',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างประโยค Present Simple ครบทั้งบอกเล่า ปฏิเสธ คำถาม (ง่าย → ประยุกต์)',
    gradedExamplesFormula: 'ประธาน 1 คน/สิ่ง → กริยาเติม -s/-es (ปฏิเสธใช้ doesn’t + รูปเดิม) | ประธาน I/You/We/They/หลายคน → กริยารูปเดิม (ปฏิเสธใช้ don’t + รูปเดิม)',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'I brush my teeth and drink a glass of water every morning.',
        translation: 'ฉันแปรงฟันและดื่มน้ำหนึ่งแก้วทุกเช้า',
        note: 'ระดับพื้นฐาน: ประธานเป็น I กริยาใช้รูปเดิม (brush, drink) ไม่ต้องเติม -s',
      },
      {
        level: 'basic',
        sentence: 'My grandmother waters her orchids before breakfast.',
        translation: 'คุณยายของฉันรดน้ำกล้วยไม้ก่อนอาหารเช้า',
        note: 'ระดับพื้นฐาน: คุณยาย 1 คน (เอกพจน์) จึงเติม -s ที่ waters',
      },
      {
        level: 'basic',
        sentence: 'Water boils at 100 degrees Celsius.',
        translation: 'น้ำเดือดที่อุณหภูมิ 100 องศาเซลเซียส',
        note: 'ระดับพื้นฐาน: ความจริงทางวิทยาศาสตร์ใช้ Present Simple เสมอ (Water นับไม่ได้ถือเป็นเอกพจน์ → boils)',
      },
      {
        level: 'intermediate',
        sentence: 'Nida studies hard on weekdays, so she does not stay up late.',
        translation: 'นิดาตั้งใจเรียนในวันธรรมดา ดังนั้นเธอจึงไม่นอนดึก',
        note: 'ระดับกลาง: study ลงท้ายพยัญชนะ + y เปลี่ยน y เป็น ies (studies) และหลัง does not ใช้ stay รูปเดิม',
      },
      {
        level: 'intermediate',
        sentence: 'Does your school library open on Saturday mornings?',
        translation: 'ห้องสมุดโรงเรียนของคุณเปิดในเช้าวันเสาร์ไหม?',
        note: 'ระดับกลาง: ประธาน your school library มี 1 แห่ง จึงขึ้นต้นคำถามด้วย Does และใช้ open ไม่เติม -s',
      },
      {
        level: 'applied',
        sentence: 'The express train to Chiang Mai departs at 6:10 p.m. and arrives early the next morning.',
        translation: 'รถไฟด่วนไปเชียงใหม่ออกเดินทางเวลา 18.10 น. และถึงจุดหมายเช้าตรู่วันถัดไป',
        note: 'ระดับประยุกต์: ตารางเวลารถไฟ/เครื่องบิน/โรงเรียน ใช้ Present Simple แม้จะพูดถึงรอบที่กำลังจะมาถึง',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples: เปลี่ยนบอกเล่าเป็นปฏิเสธและคำถาม)',
    workedExamplesFormula: '3 ขั้นตอน: 1) นับจำนวนประธาน (1 คน หรือ หลายคน) → 2) เลือกรูปกริยาหรือ do/does → 3) เช็กกริยาแท้หลัง do/does ว่าถอด -s แล้ว',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: เปลี่ยนประโยคบอกเล่าเป็นปฏิเสธ',
        thaiPrompt: 'โจทย์: เปลี่ยน "Somchai watches cartoons after dinner." เป็นประโยคปฏิเสธ',
        steps: [
          'ขั้นที่ 1 — ดูประธาน: Somchai (สมชาย 1 คน = เอกพจน์) → ต้องเรียกกริยาช่วย "does not (doesn’t)" มาช่วย',
          'ขั้นที่ 2 — ถอด -es ออกจาก watches ให้กลับเป็นกริยาช่องที่ 1 รูปเดิมคือ "watch"',
          'ขั้นที่ 3 — ประกอบประโยคใหม่: Somchai does not watch cartoons after dinner.',
        ],
        finalAnswer: 'Somchai does not (doesn’t) watch cartoons after dinner.',
        takeaway: 'พอมี does not มาแล้ว กริยาแท้ข้างหลังต้องคืนร่างเป็นรูปเดิม (watch) ห้ามเหลือ -es ไว้!',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: เปลี่ยนเป็นประโยคคำถาม Yes/No',
        thaiPrompt: 'โจทย์: แต่งคำถามภาษาอังกฤษว่า "พ่อของคุณดื่มกาแฟตอนเช้าไหม?"',
        steps: [
          'ขั้นที่ 1 — หาประธาน: your father (พ่อ 1 คน = เอกพจน์) → ขึ้นต้นคำถามด้วย "Does"',
          'ขั้นที่ 2 — วางประธานตามหลัง Does → "Does your father"',
          'ขั้นที่ 3 — ตามด้วยกริยาช่องที่ 1 รูปเดิม (drink ไม่เติม -s) + ส่วนขยาย → "drink coffee in the morning?"',
        ],
        finalAnswer: 'Does your father drink coffee in the morning?',
        takeaway: 'โครงสร้างคำถาม: Do/Does + ประธาน + กริยาช่องที่ 1 รูปเดิม?',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 3: เลือกผันคำที่ลงท้ายด้วย -y ให้ถูก (play vs study)',
        thaiPrompt: 'โจทย์: เติมกริยาให้ถูก "He ______ (play) guitar, and she ______ (study) French."',
        steps: [
          'ขั้นที่ 1 — ดูหน้าตัว y ของคำว่า play: หน้า y เป็นตัว a (สระ) → เติม -s ได้เลยเป็น plays',
          'ขั้นที่ 2 — ดูหน้าตัว y ของคำว่า study: หน้า y เป็นตัว d (พยัญชนะ) → เปลี่ยน y เป็น i แล้วเติม -es เป็น studies',
          'ขั้นที่ 3 — อ่านตรวจความถูกต้องทั้งประโยค',
        ],
        finalAnswer: 'He plays guitar, and she studies French.',
        takeaway: 'สระ + y เติม -s เลย (plays, buys) | พยัญชนะ + y เปลี่ยนเป็น -ies (studies, carries, tries)',
      },
    ],
    commonTrap: {
      trap: 'เผลอใช้ "is" มาช่วยตั้งคำถามกับกริยาแท้ เช่น "Is she like mango?" หรือ "Are you go to school by bus?"',
      howToFix: 'จำกฎแยกตระกูล: ถ้าในประโยคมีกริยาแสดงการกระทำ (like, go, study, play) ต้องใช้ Do / Does มาตั้งคำถามและทำปฏิเสธ (Does she like...? / Do you go...?) ไม่ใช่ Is / Are!',
    },
    teacherScript:
      'ให้นักเรียนฝึกแปลงประโยคบอกเล่า 1 ประโยคให้ครบ 3 รูปทันที: บอกเล่า (She reads) → ปฏิเสธ (She doesn’t read) → คำถาม (Does she read?) จะเห็นจังหวะการย้ายตัว -s ได้ชัดมาก',
  },

  // ─── ระดับ 2 • บทที่ 2.5 (Unit 305): Present Continuous ───
  305: {
    slide1ThaiContrastIntro:
      'เวลาภาษาไทยบอกว่า "กำลังทำอยู่" เราแค่เติมคำว่า "กำลัง" หน้ากริยาเฉยๆ (ฉันกำลังกิน) แต่นักเรียนไทยจำนวนมากเผลอเขียนแค่ "I eating" โดยลืม is/am/are! ในภาษาอังกฤษ คำว่า "กำลังทำ" ต้องมาเป็นแพ็กเกจคู่เสมอ คือ [is / am / are] + [กริยาเติม -ing] ขาดตัวใดตัวหนึ่งไม่ได้เด็ดขาด',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'ใส่กริยาเติม -ing ตัวเดียวโดยไม่มี is / am / are นำหน้า',
        wrongLiteral: 'The students listening to the teacher now.',
        correctEnglish: 'The students are listening to the teacher now.',
        explanation: 'กริยาเติม -ing จะเป็นกริยาแท้บอกกาลไม่ได้ถ้าไม่มี is / am / are อยู่ข้างหน้าเสมอ',
      },
      {
        thaiHabit: 'เติม -ing กับกริยาความรู้สึก/ความเข้าใจ (Stative Verbs) เพราะไทยพูดว่า "ฉันกำลังรู้ / กำลังเข้าใจ / กำลังชอบ"',
        wrongLiteral: 'I am knowing the answer now. / She is liking this song.',
        correctEnglish: 'I know the answer now. / She likes this song.',
        explanation: 'กริยาบอกสภาพจิตใจและความรู้ (know, understand, believe, like, love, want, own) ไม่นิยมใช้รูป -ing ให้ใช้ Present Simple แทน',
      },
      {
        thaiHabit: 'สับสนระหว่างกิจวัตรทุกวันกับสิ่งที่ทำเฉพาะตอนพูด',
        wrongLiteral: 'Every morning I am brushing my teeth.',
        correctEnglish: 'Every morning I brush my teeth. (แต่ตอนนี้: Look! He is brushing his teeth.)',
        explanation: 'ทำเป็นนิสัยทุกวันใช้ Present Simple | กำลังทำอยู่ตรงหน้าตอนนี้หรือช่วงชั่วคราวนี้ใช้ Present Continuous',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่าง Present Continuous เทียบ Present Simple ในชีวิตจริง',
    gradedExamplesFormula: 'กำลังทำอยู่ตอนนี้ / ช่วงนี้ = ประธาน + is / am / are + กริยาเติม -ing | กิจวัตรปกติ = Present Simple',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'Listen! The birds are singing outside our classroom window.',
        translation: 'ฟังสิ! นกกำลังร้องเพลงอยู่นอกหน้าต่างห้องเรียนของเรา',
        note: 'ระดับพื้นฐาน: คำว่า Listen! ส่งสัญญาณว่ากำลังเกิดขึ้นตอนนี้ ประธานพหูพจน์ใช้ are singing',
      },
      {
        level: 'basic',
        sentence: 'I am writing new vocabulary words in my notebook right now.',
        translation: 'ตอนนี้ฉันกำลังจดคำศัพท์ใหม่ลงในสมุดบันทึกของฉัน',
        note: 'ระดับพื้นฐาน: write ลงท้าย e ให้ตัด e ออกก่อนเติม -ing เป็น writing',
      },
      {
        level: 'intermediate',
        sentence: 'Normally Dad drives to work, but today he is taking the BTS skytrain.',
        translation: 'ปกติพ่อขับรถไปทำงาน แต่วันนี้พ่อกำลังนั่งรถไฟฟ้าบีทีเอสไป',
        note: 'ระดับกลาง: เทียบชัดๆ ในประโยคเดียว! นิสัยปกติ (drives) vs เหตุการณ์พิเศษชั่วคราววันนี้ (is taking)',
      },
      {
        level: 'intermediate',
        sentence: 'Why are they running so fast? — Because the school bell is ringing.',
        translation: 'ทำไมพวกเขากำลังวิ่งเร็วขนาดนั้น? — เพราะกริ่งโรงเรียนกำลังดังอยู่',
        note: 'ระดับกลาง: run เป็นคำ 1 พยางค์เสียงสั้น เบิ้ลตัวสะกดท้ายเป็น running',
      },
      {
        level: 'applied',
        sentence: 'My cousin is staying with us in Bangkok this week while his parents are attending a conference.',
        translation: 'ลูกพี่ลูกน้องของฉันมาพักอยู่กับเราที่กรุงเทพฯ สัปดาห์นี้ ระหว่างที่พ่อแม่ของเขากำลังเข้าร่วมงานประชุม',
        note: 'ระดับประยุกต์: ใช้กับสถานการณ์ชั่วคราวช่วงนี้ (this week) แม้ไม่ได้กำลังยืนอยู่ตรงหน้าในวินาทีที่พูด',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples)',
    workedExamplesFormula: 'เช็ก 3 ขั้น: 1) เช็กว่าเป็นเหตุการณ์ตอนนี้/ชั่วคราว หรือ นิสัยประจำ → 2) เช็กว่าใช่กริยาห้ามเติม -ing ไหม → 3) ใส่ is/am/are ให้ตรงประธาน',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: แยก Present Simple ออกจาก Present Continuous ในประโยคเดียวกัน',
        thaiPrompt: 'โจทย์: "Ploy usually ______ (wear) sneakers, but today she ______ (wear) traditional Thai shoes."',
        steps: [
          'ขั้นที่ 1 — ท่อนแรกมีคำว่า usually (ปกติ/ประจำ) → ใช้ Present Simple และ Ploy มี 1 คน จึงเติม -s เป็น wears',
          'ขั้นที่ 2 — ท่อนหลังมีคำว่า but today (พิเศษเฉพาะวันนี้) → ใช้ Present Continuous: is wearing',
          'ขั้นที่ 3 — อ่านตรวจความหมายเทียบกันทั้งสองท่อน',
        ],
        finalAnswer: 'Ploy usually wears sneakers, but today she is wearing traditional Thai shoes.',
        takeaway: 'usually / always / every day = ทำประจำ (Present Simple) | today / right now / this week = ชั่วคราวตอนนี้ (is/am/are + -ing)',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: ระวังกับดัก Stative Verbs (know / understand / want)',
        thaiPrompt: 'โจทย์: "Look! Now I ______ (understand) why English needs Verb to be."',
        steps: [
          'ขั้นที่ 1 — แม้จะมีคำว่า Look! และ Now แต่ให้เช็กกริยาในวงเล็บ: understand (เข้าใจ)',
          'ขั้นที่ 2 — understand เป็นกริยาบอกสภาพความเข้าใจ (Stative Verb) ห้ามใช้รูป am understanding',
          'ขั้นที่ 3 — จึงต้องใช้ Present Simple: understand',
        ],
        finalAnswer: 'Look! Now I understand why English needs Verb to be.',
        takeaway: 'เจอ know, understand, believe, love, hate, want, need → ห้ามเติม -ing แม้มีคำว่า now!',
      },
    ],
    commonTrap: {
      trap: 'เขียนประโยคคำถามโดยใช้ Do/Does คู่กับ -ing เช่น "Do you reading now?" หรือ "Does he sleeping?"',
      howToFix: 'เมื่อมี is/am/are อยู่แล้ว ให้ยก is/am/are ขึ้นหน้าประธานเพื่อตั้งคำถามได้เลย (Are you reading now? / Is he sleeping?) ห้ามเอา Do/Does มาปน!',
    },
    teacherScript:
      'ให้เพื่อน 1 คนทำท่าทางหน้าห้อง (เช่น อ่านหนังสือ ดื่มน้ำ เขียนกระดาน) แล้วให้ทั้งห้องพูดพร้อมกันว่า "He is reading." เพื่อตอกย้ำว่าต้องมี is + -ing คู่กันเสมอ',
  },

  // ─── ระดับ 3 • บทที่ 3.3 (Unit 306): Past Simple & กริยาช่องที่ 2 ───
  306: {
    slide1ThaiContrastIntro:
      'งานวิจัยของ Watcharapunyawong & Usaha (2013) ชี้ว่าเมื่อนักเรียนไทยเขียนเล่าเรื่องในอดีต ข้อผิดพลาดอันดับ 1 คือการใช้กริยาช่องที่ 1 ล้วนๆ เพราะภาษาไทยแค่ใส่คำว่า "เมื่อวาน" ก็รู้ว่าเป็นอดีตแล้ว แต่ในภาษาอังกฤษเราต้องเปลี่ยนรูปกริยาเป็น "ช่องที่ 2" ในประโยคบอกเล่าเสมอ และเมื่อทำเป็นปฏิเสธหรือคำถามด้วย did ให้คืนกริยาแท้กลับเป็นรูปเดิมทันที',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'ใส่คำบอกเวลาอดีต (yesterday) แต่ลืมเปลี่ยนกริยาเป็นช่องที่ 2',
        wrongLiteral: 'Yesterday I go to the night market and eat mango sticky rice.',
        correctEnglish: 'Yesterday I went to the night market and ate mango sticky rice.',
        explanation: 'เล่าเรื่องอดีตในประโยคบอกเล่าต้องเปลี่ยนกริยาทุกตัวเป็นช่องที่ 2 (go → went, eat → ate)',
      },
      {
        thaiHabit: 'ใช้กริยาช่องที่ 2 ซ้ำหลัง didn’t หรือ Did',
        wrongLiteral: 'She didn’t went to class. / Did you saw him?',
        correctEnglish: 'She didn’t go to class. / Did you see him?',
        explanation: 'คำว่า did / didn’t รับหน้าที่บอกอดีตไปแล้ว กริยาข้างหลังต้องกลับเป็นช่องที่ 1 รูปเดิม (go, see) เสมอ!',
      },
      {
        thaiHabit: 'ใช้ didn’t กับคำคุณศัพท์แทน wasn’t / weren’t',
        wrongLiteral: 'I didn’t busy yesterday.',
        correctEnglish: 'I was not (wasn’t) busy yesterday.',
        explanation: 'busy เป็นคำคุณศัพท์ (ยุ่ง) ไม่ใช่กริยาการกระทำ จึงใช้อดีตของ Verb to be คือ was / were (wasn’t / weren’t)',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างการเล่าเรื่องในอดีต (Past Simple) ไล่ระดับ 3 ขั้น',
    gradedExamplesFormula: 'บอกเล่า = ประธาน + กริยาช่องที่ 2 | ปฏิเสธ = ประธาน + didn’t + กริยาช่องที่ 1 รูปเดิม | คำถาม = Did + ประธาน + กริยาช่องที่ 1 รูปเดิม?',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'We visited our grandparents in Chiang Rai last weekend.',
        translation: 'พวกเราไปเยี่ยมคุณปู่คุณย่าที่เชียงรายเมื่อสุดสัปดาห์ที่แล้ว',
        note: 'ระดับพื้นฐาน: กริยาปกติเติม -ed (visit → visited)',
      },
      {
        level: 'basic',
        sentence: 'He bought two notebooks and gave one to his sister.',
        translation: 'เขาซื้อสมุดสองเล่มและให้พี่สาวไปหนึ่งเล่ม',
        note: 'ระดับพื้นฐาน: กริยาเปลี่ยนรูป buy → bought และ give → gave',
      },
      {
        level: 'intermediate',
        sentence: 'I did not understand the rule yesterday, so I asked my teacher for more examples.',
        translation: 'เมื่อวานฉันไม่เข้าใจกฎข้อนั้น ฉันเลยขอตัวอย่างเพิ่มเติมจากคุณครู',
        note: 'ระดับกลาง: หลัง did not ใช้ understand รูปเดิม ส่วนประโยคบอกเล่าด้านหลังใช้ asked ช่องที่ 2',
      },
      {
        level: 'intermediate',
        sentence: 'Were the roads flooded after the heavy rain last night?',
        translation: 'ถนนน้ำท่วมไหมหลังฝนตกหนักเมื่อคืนนี้?',
        note: 'ระดับกลาง: ประธาน the roads เป็นพหูพจน์ และใช้กับสภาพ จึงใช้ Were ขึ้นต้นคำถาม (ไม่ใช้ Did)',
      },
      {
        level: 'applied',
        sentence: 'In 2017, Thai researchers developed FRELE-TH to align English standards with Thai learners’ real needs.',
        translation: 'ในปี 2017 นักวิจัยไทยได้พัฒนาเกณฑ์ FRELE-TH เพื่อปรับมาตรฐานภาษาอังกฤษให้สอดคล้องกับความต้องการจริงของนักเรียนไทย',
        note: 'ระดับประยุกต์: ระบุปีอดีตชัดเจน (In 2017) ใช้ Past Simple เสมอ',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples)',
    workedExamplesFormula: '3 ก้าวเล่าอดีตไม่พลาด: 1) เช็กว่ามีกริยาการกระทำหรือเป็นคำบอกสภาพ → 2) เช็กว่าเป็นบอกเล่า/ปฏิเสธ/คำถาม → 3) ตรวจว่าหลัง did คืนรูปเดิมแล้ว',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: เลือกใช้ didn’t vs wasn’t/weren’t',
        thaiPrompt: 'โจทย์: เติมคำให้ถูก "They ______ (not / be) late, and they ______ (not / forget) their homework."',
        steps: [
          'ขั้นที่ 1 — ช่องแรกมีคำว่า late (คำคุณศัพท์) และประธาน They (พหูพจน์) → ใช้อดีตของ Verb to be: were not (weren’t)',
          'ขั้นที่ 2 — ช่องที่สองมีคำว่า forget (กริยาการกระทำ) → ใช้ did not (didn’t) + forget รูปเดิม',
          'ขั้นที่ 3 — อ่านทวนทั้งประโยคให้ลื่นไหล',
        ],
        finalAnswer: 'They weren’t late, and they didn’t forget their homework.',
        takeaway: 'คำบอกสภาพใช้ wasn’t / weren’t | กริยาการกระทำใช้ didn’t + กริยาช่องที่ 1 รูปเดิม',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: จดจำกริยาเปลี่ยนรูปเป็น "กลุ่มเสียง" แทนการท่อง A–Z',
        thaiPrompt: 'โจทย์: ทำอย่างไรให้จำกริยาช่อง 2–3 ได้เร็วไม่ลืม?',
        steps: [
          'ขั้นที่ 1 — กลุ่มเสียง i → a → u: sing–sang–sung, drink–drank–drunk, swim–swam–swum, begin–began–begun',
          'ขั้นที่ 2 — กลุ่มลงท้าย -ought / -aught: buy–bought–bought, bring–brought–brought, think–thought–thought, teach–taught–taught',
          'ขั้นที่ 3 — กลุ่มรูปเดิม 3 ช่อง: cut–cut–cut, put–put–put, hit–hit–hit, read–read–read (ออกเสียง "เรด" ในช่อง 2–3)',
        ],
        finalAnswer: 'จัดเป็นกลุ่มเสียง 5–6 กลุ่ม จำเร็วกว่าการท่องเรียง A–Z ถึง 3 เท่า!',
        takeaway: 'สมองจำรูปแบบเสียงได้ดีกว่าจำรายการยาวๆ ที่ไม่เชื่อมโยงกัน',
      },
    ],
    commonTrap: {
      trap: 'เติม -ed ใส่กริยาเปลี่ยนรูป (เช่น goed, buyed, eated) หรือใช้ did ซ้อน was (เช่น Did you were at home?)',
      howToFix: 'จำกฎแยกตระกูล: ถ้ามี was/were อยู่แล้วให้สลับขึ้นต้นคำถามเลย (Were you at home?) ห้ามใช้ Did ซ้อนกับ was/were เด็ดขาด!',
    },
    teacherScript:
      'ให้นักเรียนเล่า 3 กิจกรรมที่ทำเมื่อวานเย็นด้วยกริยาช่องที่ 2 ต่อกันเป็นเรื่องสั้น เช่น "Yesterday I finished school, ate noodles, and watched a movie."',
  },

  // ─── ระดับ 4 • บทที่ 4.2 (Unit 309): Present Perfect vs Past Simple ───
  309: {
    slide1ThaiContrastIntro:
      'Present Perfect (have/has + กริยาช่องที่ 3) เป็นกาลที่คนไทยสับสนมากที่สุด เพราะภาษาไทยไม่มีกาลที่ "เชื่อมจากอดีตลากยาวมาถึงปัจจุบัน" เราจึงมักแปลรวมเป็นอดีตหมด วิธีแยกที่ง่ายที่สุดคือถามตัวเองว่า **"เวลานั้นจบขาดไปแล้วในอดีต (Past Simple) หรือ ยังเชื่อมโยงมาถึงตอนนี้ (Present Perfect)?"**',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'ใช้ Present Perfect คู่กับเวลาที่จบขาดไปแล้วในอดีต (yesterday / last year / in 2020)',
        wrongLiteral: 'I have visited Chiang Mai last year.',
        correctEnglish: 'I visited Chiang Mai last year. (หรือ I have visited Chiang Mai twice.)',
        explanation: 'ถ้าบอกเวลาอดีตเป๊ะๆ (last year) ต้องใช้ Past Simple เท่านั้น! Present Perfect ใช้เมื่อไม่ระบุเวลาเป๊ะหรือเน้นประสบการณ์สะสมจนถึงวันนี้',
      },
      {
        thaiHabit: 'ใช้ Present Simple เล่าสิ่งที่ทำต่อเนื่องมาตั้งแต่อดีตจนถึงตอนนี้',
        wrongLiteral: 'I live in Korat since 2015. / I know him for five years.',
        correctEnglish: 'I have lived in Korat since 2015. / I have known him for five years.',
        explanation: 'ทันทีที่เห็นคำว่า since (ตั้งแต่...) หรือ for (เป็นเวลา...) ที่ยังต่อเนื่องมาถึงปัจจุบัน ต้องใช้ have/has + กริยาช่องที่ 3 เสมอ',
      },
      {
        thaiHabit: 'สับสนระหว่าง since กับ for',
        wrongLiteral: 'She has studied English since three years.',
        correctEnglish: 'She has studied English for three years. (หรือ since 2023)',
        explanation: 'since + จุดเริ่มต้นบนปฏิทิน/นาฬิกา (since 2023, since Monday) | for + จำนวนระยะเวลา (for 3 years, for two hours)',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างเปรียบเทียบ Present Perfect vs Past Simple ในชีวิตจริง',
    gradedExamplesFormula: 'จบขาดในอดีต (yesterday / ago / in 2022) = Past Simple | เชื่อมถึงตอนนี้ (since / for / already / yet / ever / never) = Present Perfect',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'I have already finished my math homework, so I can help you now.',
        translation: 'ฉันทำการบ้านคณิตศาสตร์เสร็จเรียบร้อยแล้ว ตอนนี้เลยช่วยเธอได้',
        note: 'ระดับพื้นฐาน: ทำเสร็จแล้วและมีผลถึงปัจจุบัน (ตอนนี้ว่างช่วยได้) → have already finished',
      },
      {
        level: 'basic',
        sentence: 'Have you ever tried northern Thai Khao Soi?',
        translation: 'คุณเคยลองกินข้าวซอยทางเหนือบ้างไหม?',
        note: 'ระดับพื้นฐาน: ถามประสบการณ์ชีวิตตั้งแต่อดีตจนถึงวันนี้ (ไม่ระบุเวลาเป๊ะ) ใช้ Have ... ever + ช่อง 3',
      },
      {
        level: 'intermediate',
        sentence: 'She has lived in Phuket since 2019, and she loves the sea.',
        translation: 'เธออาศัยอยู่ที่ภูเก็ตตั้งแต่ปี 2019 (และตอนนี้ก็ยังอยู่) และเธอรักทะเลมาก',
        note: 'ระดับกลาง: เริ่มในปี 2019 และยังอยู่จนถึงตอนนี้ จึงใช้ has lived + since 2019',
      },
      {
        level: 'intermediate',
        sentence: 'Compare: "I lost my key yesterday." vs "Oh no! I have lost my key!"',
        translation: 'เทียบกัน: "เมื่อวานฉันทำกุญแจหาย" (เล่าอดีต) กับ "แย่แล้ว! ฉันทำกุญแจหาย" (ตอนนี้ยังหาไม่เจอเข้าบ้านไม่ได้)',
        note: 'ระดับกลาง: ประโยคหลังเน้นผลที่เกิดขึ้นตอนนี้ (ยังเข้าบ้านไม่ได้) จึงใช้ Present Perfect',
      },
      {
        level: 'applied',
        sentence: 'Over the past five years, our school has improved its English curriculum and launched four new skill labs.',
        translation: 'ตลอดห้าปีที่ผ่านมา โรงเรียนของเราได้พัฒนาหลักสูตรภาษาอังกฤษและเปิดตัวห้องฝึกทักษะใหม่สี่แห่ง',
        note: 'ระดับประยุกต์: วลี Over the past ... years เชื่อมตั้งแต่อดีตมาจนถึงปัจจุบัน จึงใช้ Present Perfect',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples)',
    workedExamplesFormula: 'เช็ก 2 วินาที: เห็นคำบอกอดีตจบขาด (yesterday/ago/last/in 2018) → ช่องที่ 2 | เห็น since/for/yet/already/ever/so far → have/has + ช่องที่ 3',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: แยก has gone to กับ has been to',
        thaiPrompt: 'โจทย์: เพื่อนกลับมาอยู่ที่โรงเรียนแล้วและเล่าว่าไปญี่ปุ่นมา ควรพูดว่า "She has gone to Japan" หรือ "She has been to Japan"?',
        steps: [
          'ขั้นที่ 1 — has gone to = ไปแล้วยังอยู่ที่นั่น (ยังไม่กลับมาตอนนี้)',
          'ขั้นที่ 2 — has been to = เคยไปมาแล้ว (และตอนนี้กลับมาแล้ว)',
          'ขั้นที่ 3 — ในโจทย์เพื่อนกลับมาเล่าเรื่องแล้ว จึงต้องใช้ has been to Japan!',
        ],
        finalAnswer: 'She has been to Japan twice, and she brought back matcha snacks.',
        takeaway: 'ไปแล้วยังไม่กลับ = has gone to | เคยไปและกลับมาแล้ว = has been to',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: เชื่อม since กับประโยคอดีต',
        thaiPrompt: 'โจทย์: "He ______ (know) his best friend since they ______ (be) in Grade 4."',
        steps: [
          'ขั้นที่ 1 — กฎเหล็กของ since: หน้า since (ผลต่อเนื่องถึงวันนี้) ใช้ Present Perfect → has known',
          'ขั้นที่ 2 — หลัง since (จุดเริ่มต้นในอดีต) ใช้ Past Simple → were',
          'ขั้นที่ 3 — ประกอบประโยคเต็ม',
        ],
        finalAnswer: 'He has known his best friend since they were in Grade 4.',
        takeaway: 'สูตรออกสอบทุกปี: Present Perfect (have/has + ช่อง 3) + since + Past Simple (ช่อง 2)',
      },
    ],
    commonTrap: {
      trap: 'ใส่ Present Perfect ในประโยคที่ขึ้นต้นด้วย "When did...?" เช่น "When have you arrived?"',
      howToFix: 'คำถาม "When...?" ต้องการคำตอบเป็นเวลาที่จบไปแล้วในอดีต จึงใช้ Past Simple เสมอ: "When did you arrive?" (ถ้าอยากใช้ Present Perfect ให้ถามระยะเวลาด้วย "How long have you been here?")',
    },
    teacherScript:
      'วาดเส้นเวลาบนกระดาน 2 เส้นเทียบกัน: เส้นแรกมีจุดกากบาทจบในอดีต (Past Simple) เส้นที่สองลากลูกศรจากอดีตพุ่งตรงมาชนคำว่า "NOW" (Present Perfect) เด็กจะเห็นภาพความต่างทันที',
  },

  // ─── ระดับ 4 • บทที่ 4.3 (Unit 311): Passive Voice ───
  311: {
    slide1ThaiContrastIntro:
      'ภาษาไทยมักใช้คำว่า "ถูก" หรือ "โดน" กับเรื่องไม่ดีเป็นหลัก (ถูกตี โดนดุ) แต่ในภาษาอังกฤษ Passive Voice (Verb to be + กริยาช่องที่ 3) ใช้เป็นกลางและใช้บ่อยมากในข่าว ป้ายประกาศ การทำอาหาร วิทยาศาสตร์ และงานวิชาการ เมื่อเราต้องการเน้น "สิ่งที่ถูกทำ" มากกว่าว่าใครเป็นคนทำ',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'แปลเรื่องสิ่งของแบบไม่ต้องมีคำว่า "ถูก" เช่น "ข้าวผัดทำจากข้าว" แล้วเขียนเป็นรูปทำเอง',
        wrongLiteral: 'Fried rice makes from rice and eggs.',
        correctEnglish: 'Fried rice is made from rice and eggs.',
        explanation: 'ข้าวผัดลงมือทำตัวเองไม่ได้ ต้องถูกทำขึ้น จึงต้องใช้รูปถูกกระทำ: is made',
      },
      {
        thaiHabit: 'นำกริยาที่ไม่ต้องการกรรม (happen, occur, arrive, die) มาทำเป็น Passive Voice',
        wrongLiteral: 'The accident was happened last night.',
        correctEnglish: 'The accident happened last night.',
        explanation: 'กริยา happen, occur, arrive, appear, sleep ไม่มีกรรมมารับ ห้ามทำเป็น Passive Voice เด็ดขาด!',
      },
      {
        thaiHabit: 'ลืมคำว่า Verb to be หรือลืมเปลี่ยนกริยาเป็นช่องที่ 3',
        wrongLiteral: 'The bridge built in 1995. / The room is clean every day.',
        correctEnglish: 'The bridge was built in 1995. / The room is cleaned every day.',
        explanation: 'หัวใจของ Passive Voice ต้องมีครบ 2 ส่วนเสมอ: [Verb to be ตามกาล] + [กริยาช่องที่ 3]',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่าง Passive Voice ในบริบทชีวิตจริง ข่าว และวิชาการ',
    gradedExamplesFormula: 'แกนเดียวจำครบทุกกาล: [Verb to be ผันตามกาลนั้นๆ] + [กริยาช่องที่ 3] เช่น is made / was built / is being repaired / has been sent / will be announced',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'Thai jasmine rice is exported to many countries around the world.',
        translation: 'ข้าวหอมมะลิไทยถูกส่งออกไปยังหลายประเทศทั่วโลก',
        note: 'ระดับพื้นฐาน: ความจริงทั่วไปปัจจุบัน ใช้ is + กริยาช่องที่ 3 (exported)',
      },
      {
        level: 'basic',
        sentence: 'This historic temple was built more than three hundred years ago.',
        translation: 'วัดเก่าแก่แห่งนี้ถูกสร้างขึ้นเมื่อกว่าสามร้อยปีก่อน',
        note: 'ระดับพื้นฐาน: เหตุการณ์อดีตชัดเจน ใช้ was + กริยาช่องที่ 3 (built)',
      },
      {
        level: 'intermediate',
        sentence: 'Please use the side entrance because the main hall is being painted right now.',
        translation: 'กรุณาใช้ประตูด้านข้างเพราะหอประชุมหลักกำลังถูกทาสีอยู่ในขณะนี้',
        note: 'ระดับกลาง: กำลังถูกทำอยู่ตอนนี้ ต้องมีคำว่า being คั่นกลาง (is being painted)',
      },
      {
        level: 'intermediate',
        sentence: 'All scholarship applications must be submitted before 5:00 p.m. on Friday.',
        translation: 'ใบสมัครทุนทั้งหมดต้องถูกส่งก่อนเวลา 17.00 น. ของวันศุกร์',
        note: 'ระดับกลาง: หลังกริยาช่วย (must, can, should, will) ใช้ be + กริยาช่องที่ 3 เสมอ',
      },
      {
        level: 'applied',
        sentence: 'After the feedback was reviewed, three new chapters were added and every explanation has been expanded.',
        translation: 'หลังจากข้อเสนอแนะได้รับการทบทวน มีการเพิ่มบทใหม่สามบทและทุกคำอธิบายได้รับการขยายให้ละเอียดขึ้นแล้ว',
        note: 'ระดับประยุกต์: ผสาน Past Simple Passive (was reviewed, were added) กับ Present Perfect Passive (has been expanded)',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples)',
    workedExamplesFormula: '3 ขั้นตอน: 1) เช็กว่าประธาน "ทำเอง" หรือ "ถูกทำ" → 2) หาคำบอกเวลาเพื่อเลือก Verb to be → 3) เติมกริยาช่องที่ 3',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: เช็ก Active (ทำเอง) vs Passive (ถูกทำ)',
        thaiPrompt: 'โจทย์: "The library roof ______ (repair) by workers right now."',
        steps: [
          'ขั้นที่ 1 — ดูประธาน: The library roof (หลังคาห้องสมุด) หลังคาซ่อมตัวเองไม่ได้ ต้อง "ถูกซ่อม" → Passive Voice',
          'ขั้นที่ 2 — ดูคำบอกเวลา: right now (กำลังเกิดขึ้นตอนนี้) → Continuous Passive = is/am/are + being + ช่อง 3',
          'ขั้นที่ 3 — หลังคา 1 แห่งใช้ is → is being repaired',
        ],
        finalAnswer: 'The library roof is being repaired by workers right now.',
        takeaway: 'เห็น "กำลังถูกทำ" ให้ใส่คำว่า being คั่นกลางเสมอ (is/are + being + กริยาช่องที่ 3)',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: หลบกับดักกริยาห้ามทำ Passive (happen / occur / arrive)',
        thaiPrompt: 'โจทย์: "A minor earthquake ______ (occur) in the north early this morning."',
        steps: [
          'ขั้นที่ 1 — เห็นกริยา occur (เกิดขึ้น) ซึ่งอยู่กลุ่ม Intransitive Verb (ไม่ต้องมีกรรม)',
          'ขั้นที่ 2 — ห้ามใส่ was occurred เด็ดขาด! ใช้รูป Active ปกติได้เลย',
          'ขั้นที่ 3 — เวลาคือ early this morning (อดีต) → เปลี่ยนเป็นช่องที่ 2: occurred',
        ],
        finalAnswer: 'A minor earthquake occurred in the north early this morning.',
        takeaway: 'happen, occur, arrive, appear, disappear, exist ห้ามทำเป็น Passive Voice เด็ดขาด!',
      },
    ],
    commonTrap: {
      trap: 'เห็นคำว่า "by" หรือประธานเป็นสิ่งของแล้วใส่แค่ was/is + กริยาเติม -ing (เช่น The house was building) แทนที่จะใช้ช่องที่ 3',
      howToFix: 'จำแกนเดียวให้ขึ้นใจ: Passive Voice ต้องจบด้วย "กริยาช่องที่ 3" เสมอ ไม่มีข้อยกเว้น (was built / was being built)',
    },
    teacherScript:
      'ให้นักเรียนฝึกถามคำถามง่ายๆ หน้าทุกข้อว่า "ประธานตัวนี้ลุกขึ้นมาทำกริยานี้เองได้ไหม?" ถ้าทำเองไม่ได้ ให้เปิดสูตร Verb to be + กริยาช่องที่ 3 ทันที',
  },

  // ─── ระดับ 4 • บทที่ 4.4 (Unit 312): Conditional Sentences (If-Clause) ───
  312: {
    slide1ThaiContrastIntro:
      'ภาษาไทยพูดประโยคเงื่อนไขว่า "ถ้าพรุ่งนี้ฝนตก ฉันจะอยู่บ้าน" หรือ "ถ้าฉันรวย ฉันจะซื้อบ้าน" โดยใช้คำว่า "ถ้า...จะ..." เหมือนกันหมดทุกแบบ แต่ภาษาอังกฤษแยก "ระดับความเป็นไปได้" ออกเป็น 4 แบบชัดเจนผ่านการเปลี่ยนกาลของกริยาทั้ง 2 ฝั่ง ถ้าจับคู่กาลทั้ง 2 ฝั่งได้ถูก ประโยคเงื่อนไขจะกลายเป็นเรื่องที่ง่ายและทำคะแนนได้เต็มทุกสนามสอบ',
    slide1ThaiVsEnglishPairs: [
      {
        thaiHabit: 'แปลคำว่า "ถ้าพรุ่งนี้ฝนจะตก..." แล้วใส่ will ลงหลัง If',
        wrongLiteral: 'If it will rain tomorrow, we will stay inside.',
        correctEnglish: 'If it rains tomorrow, we will stay inside.',
        explanation: 'กฎเหล็ก! หลังคำว่า If / Unless (เงื่อนไขแบบที่ 1) ห้ามใส่ will เด็ดขาด ให้ใช้ Present Simple แทนแล้วค่อยไปใส่ will ในประโยคหลัก',
      },
      {
        thaiHabit: 'สมมติเรื่องไม่จริงในปัจจุบัน (ถ้าฉันเป็นคุณ) แต่ใช้ Present Simple กับ will',
        wrongLiteral: 'If I am you, I will accept the scholarship.',
        correctEnglish: 'If I were you, I would accept the scholarship.',
        explanation: 'เรื่องสมมติที่ตรงข้ามความจริงในปัจจุบัน (ฉันไม่ได้เป็นคุณ) ใช้เงื่อนไขแบบที่ 2: If + อดีต (were กับประธานทุกตัว) คู่กับ would + รูปเดิม',
      },
      {
        thaiHabit: 'ใส่ปฏิเสธซ้ำหลังคำว่า Unless (ถ้า...ไม่)',
        wrongLiteral: 'Unless you do not practice, you will not improve.',
        correctEnglish: 'Unless you practice, you will not improve.',
        explanation: 'Unless มีความหมายว่า "If ... not" อยู่แล้วในตัว จึงห้ามใส่ not ซ้ำเข้าไปอีก (ไม่งั้นความหมายจะกลับด้านทันที!)',
      },
    ],
    gradedExamplesSlideTitle: '3. ตัวอย่างประโยคเงื่อนไขทั้ง 4 แบบในชีวิตจริง (เทียบชัดๆ)',
    gradedExamplesFormula: 'แบบ 0 (ความจริงเสมอ): ปัจจุบัน + ปัจจุบัน | แบบ 1 (อนาคตเป็นไปได้): ปัจจุบัน + will | แบบ 2 (สมมติปัจจุบัน): ช่องที่ 2/were + would | แบบ 3 (เสียดายอดีต): had + ช่อง 3 + would have + ช่อง 3',
    gradedExamples: [
      {
        level: 'basic',
        sentence: 'If you heat ice, it melts into water.',
        translation: 'ถ้าคุณให้ความร้อนแก่น้ำแข็ง มันก็ละลายเป็นน้ำ',
        note: 'แบบที่ 0 (ความจริงทางวิทยาศาสตร์/เป็นจริง 100% เสมอ): Present Simple ทั้งสองฝั่ง',
      },
      {
        level: 'basic',
        sentence: 'If you review ten words every day, you will remember over three hundred words in a month.',
        translation: 'ถ้าคุณทบทวนคำศัพท์วันละสิบคำ คุณจะจำได้มากกว่าสามร้อยคำในหนึ่งเดือน',
        note: 'แบบที่ 1 (อนาคตที่เป็นไปได้จริง): หลัง If ใช้ Present Simple (review) คู่ will remember',
      },
      {
        level: 'intermediate',
        sentence: 'Unless we leave before 7:00 a.m., we will get stuck in heavy traffic.',
        translation: 'ถ้าเราไม่ออกจากบ้านก่อนเจ็ดโมงเช้า เราจะติดอยู่ในการจราจรที่หนาแน่น',
        note: 'การใช้ Unless (= If we do not leave) ไม่ต้องใส่ don’t ซ้ำ',
      },
      {
        level: 'intermediate',
        sentence: 'If I had more free time, I would learn to play the Thai ranat.',
        translation: 'ถ้าฉันมีเวลาว่างมากกว่านี้ ฉันคงเรียนตีระนาดเอก (ความจริงตอนนี้ไม่ค่อยมีเวลาว่าง)',
        note: 'แบบที่ 2 (สมมติตรงข้ามความจริงตอนนี้): ใช้ had (ช่องที่ 2 ของ have) คู่ would learn',
      },
      {
        level: 'applied',
        sentence: 'If the team had tested the audio earlier, the presentation would not have been delayed.',
        translation: 'หากทีมงานได้ทดสอบระบบเสียงเร็วกว่านี้ การนำเสนอคงไม่ล่าช้าไปแล้ว',
        note: 'แบบที่ 3 (สมมติย้อนกลับไปแก้ไขอดีตที่ผ่านไปแล้ว): had + ช่อง 3 คู่ would not have + ช่อง 3',
      },
    ],
    workedExamplesSlideTitle: '4. ตัวอย่างวิธีคิดทีละก้าว (Worked Examples)',
    workedExamplesFormula: 'วิธีทำโจทย์ If-Clause ใน 3 วินาที: ดู "ฝั่งที่โจทย์ให้มาครบแล้ว" → จับคู่กาลอีกฝั่งตามตาราง 4 แบบทันที',
    workedExamples: [
      {
        title: 'ตัวอย่างวิธีคิดที่ 1: จับคู่เงื่อนไขแบบที่ 2',
        thaiPrompt: 'โจทย์: "If our school ______ (have) a larger garden, students would grow their own vegetables."',
        steps: [
          'ขั้นที่ 1 — ดูฝั่งที่ให้มาครบ: "would grow" (would + กริยาช่องที่ 1 รูปเดิม) → นี่คือเงื่อนไขแบบที่ 2 (สมมติปัจจุบัน)',
          'ขั้นที่ 2 — ฝั่งหลัง If ของแบบที่ 2 ต้องใช้ "กริยาช่องที่ 2"',
          'ขั้นที่ 3 — กริยาช่องที่ 2 ของ have คือ had',
        ],
        finalAnswer: 'If our school had a larger garden, students would grow their own vegetables.',
        takeaway: 'เห็น would + รูปเดิม → ฝั่ง If ใช้ช่องที่ 2 (หรือ were) เสมอ',
      },
      {
        title: 'ตัวอย่างวิธีคิดที่ 2: แปลง If ... not เป็น Unless',
        thaiPrompt: 'โจทย์: เปลี่ยนประโยค "If you don’t wear a helmet, you cannot ride the motorbike." ให้ขึ้นต้นด้วย Unless',
        steps: [
          'ขั้นที่ 1 — แทนคำว่า "If ... don’t" ด้วยคำว่า "Unless" แล้วตัดคำว่า don’t ออก',
          'ขั้นที่ 2 — คงกริยา wear ไว้ (ระวังถ้าประธานเป็น he/she ต้องเติม -s กลับให้กริยาด้วย! เช่น If he doesn’t study → Unless he studies)',
          'ขั้นที่ 3 — คงประโยคหลักด้านหลังไว้เหมือนเดิม',
        ],
        finalAnswer: 'Unless you wear a helmet, you cannot ride the motorbike.',
        takeaway: 'Unless = If ... not ตัด don’t/doesn’t ออกแล้วอย่าลืมคืน -s ถ้าประธานเป็นเอกพจน์!',
      },
    ],
    commonTrap: {
      trap: 'แปลง "If he doesn’t hurry" เป็น "Unless he hurry" (ลืมคืน -es กลับมาที่กริยาพอตัด doesn’t ออก!)',
      howToFix: 'พอตัด doesn’t ออกไปแล้ว ประธานเอกพจน์ (he/she/it) ต้องเติม -s/-es กลับเข้าที่กริยาแท้ทันที: Unless he hurries!',
    },
    teacherScript:
      'ให้นักเรียนลองพูดประโยค 1 สถานการณ์ไล่ทั้ง 3 ระดับความเป็นไปได้ (เช่น เรื่องสอบผ่าน) เพื่อเห็นว่าทำไมภาษาอังกฤษจึงต้องแยกแบบที่ 1, 2 และ 3 ออกจากกัน',
  },
};

const ALL_RICH_ENRICHMENTS: Record<number, RichUnitEnrichmentPack> = {
  ...RICH_UNIT_ENRICHMENTS,
  ...RICH_UNIT_ENRICHMENTS_MORE,
};

/**
 * Expands cryptic cram-school grammar abbreviations into clear Plain Thai
 * across all user-facing text fields of a teaching unit.
 */
export function deabbreviateTeachingUnit(unit: GrammarTeachingUnit): GrammarTeachingUnit {
  return {
    ...unit,
    title: expandGrammarAbbreviations(unit.title),
    subtitle: expandGrammarAbbreviations(unit.subtitle),
    goldenTrick: expandGrammarAbbreviations(unit.goldenTrick),
    overview: expandGrammarAbbreviations(unit.overview),
    conceptSlides: unit.conceptSlides.map((slide) => ({
      ...slide,
      slideTitle: expandGrammarAbbreviations(slide.slideTitle),
      keyFormula: expandGrammarAbbreviations(slide.keyFormula),
      thaiContrastIntro: slide.thaiContrastIntro
        ? expandGrammarAbbreviations(slide.thaiContrastIntro)
        : undefined,
      bulletPoints: slide.bulletPoints.map(expandGrammarAbbreviations),
      signalTable: slide.signalTable.map((row) => ({
        ...row,
        signal: expandGrammarAbbreviations(row.signal),
        ruleOrMeaning: expandGrammarAbbreviations(row.ruleOrMeaning),
        exampleTranslation: expandGrammarAbbreviations(row.exampleTranslation),
      })),
      spotDifferences: slide.spotDifferences?.map((d) => ({
        ...d,
        topic: expandGrammarAbbreviations(d.topic),
        summary: expandGrammarAbbreviations(d.summary),
      })),
      examScanSteps: slide.examScanSteps?.map(expandGrammarAbbreviations),
      commonTrap: {
        trap: expandGrammarAbbreviations(slide.commonTrap.trap),
        howToFix: expandGrammarAbbreviations(slide.commonTrap.howToFix),
      },
      teacherScript: expandGrammarAbbreviations(slide.teacherScript),
    })),
    practiceQuestions: unit.practiceQuestions.map((q) => ({
      ...q,
      clueText: expandGrammarAbbreviations(q.clueText),
      howToApproach: q.howToApproach?.map(expandGrammarAbbreviations),
      mustKnowRule: q.mustKnowRule ? expandGrammarAbbreviations(q.mustKnowRule) : undefined,
      eliminationReason: expandGrammarAbbreviations(q.eliminationReason),
      explanation: expandGrammarAbbreviations(q.explanation),
      keyTakeaway: q.keyTakeaway ? expandGrammarAbbreviations(q.keyTakeaway) : undefined,
      choiceBreakdowns: q.choiceBreakdowns.map(expandGrammarAbbreviations) as [string, string, string, string],
      teacherScript: expandGrammarAbbreviations(q.teacherScript),
    })),
    realOnetQuestions: unit.realOnetQuestions.map((q) => ({
      ...q,
      clueText: expandGrammarAbbreviations(q.clueText),
      howToApproach: q.howToApproach?.map(expandGrammarAbbreviations),
      mustKnowRule: q.mustKnowRule ? expandGrammarAbbreviations(q.mustKnowRule) : undefined,
      eliminationReason: expandGrammarAbbreviations(q.eliminationReason),
      explanation: expandGrammarAbbreviations(q.explanation),
      keyTakeaway: q.keyTakeaway ? expandGrammarAbbreviations(q.keyTakeaway) : undefined,
      choiceBreakdowns: q.choiceBreakdowns.map(expandGrammarAbbreviations) as [string, string, string, string],
      teacherScript: expandGrammarAbbreviations(q.teacherScript),
    })),
  };
}

/**
 * Applies research-backed rich pedagogical expansions to matching teaching units:
 * - Injects Thai-vs-English contrast intro & pairs into Slide 1
 * - Appends dedicated Graded Real-Life Examples slide & Step-by-Step Worked Examples slide
 */
export function applyRichUnitEnrichments(unit: GrammarTeachingUnit): GrammarTeachingUnit {
  const pack = ALL_RICH_ENRICHMENTS[unit.unitNumber];
  if (!pack || unit.conceptSlides.length === 0) return deabbreviateTeachingUnit(unit);

  const updatedSlides: ConceptSlide[] = unit.conceptSlides.map((slide, idx) => {
    if (idx !== 0) return slide;
    return {
      ...slide,
      thaiContrastIntro: slide.thaiContrastIntro ?? pack.slide1ThaiContrastIntro,
      thaiVsEnglishPairs:
        slide.thaiVsEnglishPairs && slide.thaiVsEnglishPairs.length > 0
          ? slide.thaiVsEnglishPairs
          : pack.slide1ThaiVsEnglishPairs,
    };
  });

  const gradedSlide: ConceptSlide = {
    slideTitle: pack.gradedExamplesSlideTitle,
    keyFormula: pack.gradedExamplesFormula,
    bulletPoints: [
      '【ฝึกอ่านจากง่ายไปยาก】 ตัวอย่างด้านล่างคัดจากบริบทชีวิตจริงของคนไทย ไล่ระดับจากประโยคสั้นพื้นฐาน → ประโยคชีวิตประจำวัน → ประโยคประยุกต์',
      '【กดปุ่มลำโพง 🔊】 ฟังเสียงอ่านประกอบทุกประโยคและสังเกตหมายเหตุอธิบายจุดสำคัญด้านล่างของแต่ละข้อ',
      '【ฝึกประยุกต์ใช้จริง】 ลองเปลี่ยนคำนามหรือชื่อบุคคลในตัวอย่างเป็นเรื่องใกล้ตัวของคุณเอง เพื่อสร้างความจำระยะยาว',
    ],
    signalTable: [
      {
        categoryBadge: 'ตัวอย่างหลักที่ควรจำ',
        colorTheme: 'blue',
        signal: pack.gradedExamples[0]?.note ?? 'ตัวอย่างระดับพื้นฐาน',
        ruleOrMeaning: 'เปรียบเทียบโครงสร้างและคำแปลภาษาไทยที่เป็นธรรมชาติ',
        example: pack.gradedExamples[0]?.sentence ?? '',
        exampleTranslation: pack.gradedExamples[0]?.translation ?? '',
      },
      {
        categoryBadge: 'ตัวอย่างระดับประยุกต์',
        colorTheme: 'emerald',
        signal: pack.gradedExamples[pack.gradedExamples.length - 1]?.note ?? 'ตัวอย่างระดับประยุกต์',
        ruleOrMeaning: 'ดูวิธีต่อยอดโครงสร้างเดียวกันไปใช้ในประโยคที่ยาวและเป็นธรรมชาติมากขึ้น',
        example: pack.gradedExamples[pack.gradedExamples.length - 1]?.sentence ?? '',
        exampleTranslation: pack.gradedExamples[pack.gradedExamples.length - 1]?.translation ?? '',
      },
    ],
    gradedExamples: pack.gradedExamples,
    commonTrap: pack.commonTrap,
    teacherScript: pack.teacherScript,
  };

  const workedSlide: ConceptSlide = {
    slideTitle: pack.workedExamplesSlideTitle,
    keyFormula: pack.workedExamplesFormula,
    bulletPoints: [
      '【ตัวอย่างวิธีคิดทีละก้าว (Worked Examples)】 ศึกษาขั้นตอนการคิดทีละก้าว 1 → 2 → 3 ก่อนลงมือทำแบบฝึกหัดจริง เพื่อลดความสับสนและจับหลักได้แม่นยำขึ้น',
      '【จับจุดสังเกตก่อนเลือกคำตอบ】 ฝึกหาคำบอกใบ้และโครงสร้างของประโยคก่อนเสมอ แทนการเดาจากความคุ้นตา',
      '【พร้อมลุยแบบฝึกหัด】 เมื่อเข้าใจลำดับการคิดครบทุกตัวอย่างแล้ว กดไปขั้นฝึกทำโจทย์เพื่อวัดความแม่นยำทันที',
    ],
    signalTable: pack.workedExamples.slice(0, 2).map((w, idx) => ({
      categoryBadge: `สรุปวิธีคิดที่ ${idx + 1}`,
      colorTheme: idx === 0 ? 'purple' : 'amber',
      signal: w.title,
      ruleOrMeaning: w.takeaway,
      example: w.finalAnswer,
      exampleTranslation: w.thaiPrompt,
    })),
    workedExamples: pack.workedExamples,
    commonTrap: pack.commonTrap,
    teacherScript: pack.teacherScript,
  };

  return deabbreviateTeachingUnit({
    ...unit,
    conceptSlides: [...updatedSlides, gradedSlide, workedSlide],
  });
}
