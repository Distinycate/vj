// BOOK PART 1 BEGINNING UNITS (บทที่ 1, 2, 4 ของหนังสือเรียน: ตัวอักษร A–Z → สระและการสะกดคำ → จากเสียงสู่คำ)
// ออกแบบสำหรับผู้เรียนชาวไทยที่เริ่มจากศูนย์จริง: ไม่มีตัวย่อชวนงง, อธิบายละเอียด, เทียบไทย–อังกฤษชัดเจน,
// มีตัวอย่างไล่ระดับ 3 ขั้น และตัวอย่างวิธีคิดทีละก้าว (Worked Examples)

import type {
  DualModeLessonPlan,
  EssentialVocabItem,
  GrammarTeachingUnit,
  TeachingQuestionSlide,
} from './types.ts';
import { makeSingleTopicPlan as buildCompactPlan } from './singleTopicHelper.ts';

function makeStarterQuestion(input: {
  id: string;
  questionNumber: number;
  sourceTag: string;
  prompt: string;
  promptTranslation: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  clueText: string;
  howToApproach: string[];
  mustKnowRule: string;
  essentialVocab: EssentialVocabItem[];
  explanation: string;
  choiceBreakdowns: [string, string, string, string];
}): TeachingQuestionSlide {
  const eliminatedIndices = ([0, 1, 2, 3] as const)
    .filter((idx) => idx !== input.correctIndex)
    .slice(0, 2);
  return {
    ...input,
    eliminatedIndices,
    eliminationReason: `ตัดตัวเลือกที่ไม่ตรงกับหลัก “${input.mustKnowRule}” และจุดสังเกต “${input.clueText}”`,
    keyTakeaway: input.mustKnowRule,
    teacherScript: `ชวนนักเรียนออกเสียงตามแล้วดูจุดสังเกต “${input.clueText}” ก่อนเลือกคำตอบ`,
  };
}

function makeStarterPlan(p: {
  unitNumber: number;
  cheatSheetId: string;
  hookPrompt: string;
  quickCheckQuestions: string[];
  focusSlideHint: string;
  notebookSummaryTarget: string;
  productionGoal: string;
  peerCheckPrompt: string;
  exitTicketPrompt: string;
  summaryTakeaway: string;
}): DualModeLessonPlan {
  const plan = buildCompactPlan({
    recommendedCheatSheetId: p.cheatSheetId,
    warmUpHook: p.hookPrompt,
    warmUpChecks: p.quickCheckQuestions,
    presentTarget: p.notebookSummaryTarget,
    practiceSystemRef: '/challenge/textbook',
    practiceTaskTitle: `ฝึกอ่านและออกเสียงพื้นฐาน (บทเริ่มต้นที่ ${p.unitNumber - 500})`,
    practiceSteps: [
      'กดฟังเสียงอ่านทุกตัวอักษรและตัวอย่างคำแล้วออกเสียงตามดังๆ 2 รอบ',
      'ทำแบบฝึกหัดท้ายบท 8 ข้อเพื่อเช็กความแม่นยำก่อนพลิกไปบทถัดไป',
    ],
    productionGoal: p.productionGoal,
    productionSteps: [p.productionGoal, p.peerCheckPrompt],
    productionDeliverable: 'อ่านออกเสียงและสะกดคำพื้นฐานได้คล่องด้วยตัวเอง',
    exitTicketPrompt: p.exitTicketPrompt,
    summaryTakeaway: p.summaryTakeaway,
    tblTaskType: 'listing_sorting',
    realWorldContext: 'การอ่านป้ายชื่อ สะกดชื่อตัวเอง และอ่านคำภาษาอังกฤษรอบตัวในชีวิตประจำวัน',
    usefulLanguage: [
      { phrase: 'How do you spell that?', meaning: 'คำนั้นสะกดอย่างไรครับ/คะ?' },
      { phrase: 'Could you say that slowly?', meaning: 'ช่วยพูดช้าๆ หน่อยได้ไหมครับ/คะ?' },
    ],
  });
  return {
    ...plan,
    twoW3P: {
      ...plan.twoW3P,
      present: { ...plan.twoW3P.present, focusSlideHint: p.focusSlideHint },
      production: { ...plan.twoW3P.production, peerCheckPrompt: p.peerCheckPrompt },
    },
  };
}

export const ALPHABET_AND_WORD_UNITS: GrammarTeachingUnit[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 501 (บทที่ 1 ของหนังสือ): ตัวอักษรภาษาอังกฤษ A–Z และเสียงพยัญชนะ 21 ตัว
  // ═══════════════════════════════════════════════════════════════════════════
  {
    unitNumber: 501,
    id: 'book-01-alphabet-and-consonant-sounds',
    title: 'บทที่ 1 [เริ่มจากศูนย์]: ตัวอักษรภาษาอังกฤษ A–Z (ตัวพิมพ์ใหญ่–เล็ก, ชื่อตัวอักษร vs เสียงอ่านจริง และพยัญชนะ 21 ตัว)',
    subtitle: 'ปูพื้นตั้งแต่วินาทีแรก: รู้จักตัวอักษรทั้ง 26 ตัว แยก "ชื่อตัวอักษร" ออกจาก "เสียงเวลาผสมคำ" เพื่อให้สะกดอ่านได้จริง',
    gradeLevel: 'M1',
    gradeLabel: 'ภาคที่ 1 — เริ่มจากศูนย์ (Pre-A1)',
    category: 'foundation',
    categoryLabel: 'ตัวอักษรและเสียงพื้นฐาน',
    durationMinutes: 50,
    cefrBand: 'Pre-A1',
    thaiStandards: ['ต 1.1', 'ต 2.2'],
    targetSkills: ['listening', 'speaking', 'reading'],
    l1InterferenceFocus: [
      'คนไทยมักจำแต่ "ชื่อตัวอักษร" (เอ บี ซี ดี) แต่ไม่รู้ "เสียงอ่านจริงเวลาผสมคำ" (แอะ เบอะ เคอะ เดอะ) จึงสะกดคำใหม่เองไม่ได้',
      'สับสนรูปตัวพิมพ์เล็กที่หน้าตาคล้ายกัน เช่น b กับ d, p กับ q, m กับ n',
    ],
    onetPartFocus: 'บทเริ่มต้นของหนังสือ — รากฐานตัวอักษร A–Z และเสียงพยัญชนะ',
    goldenTrick:
      'จำให้ขึ้นใจตั้งแต่วันแรก: ตัวอักษร 1 ตัวมี "2 อย่าง" คือ 1) ชื่อตัวอักษร (เอาไว้สะกดชื่อทีละตัว) กับ 2) เสียงอ่านจริง (เอาไว้ผสมคำ) เช่น ตัว B ชื่อ "บี" แต่เวลาอ่านคำออกเสียง "เบอะ" (บ.)!',
    overview:
      'บทที่ 1 ของหนังสือเรียนภาษาอังกฤษฉบับสมบูรณ์ เริ่มต้นจากตัวอักษร A–Z ทั้ง 26 ตัว แยกสระ 5 ตัวกับพยัญชนะ 21 ตัว สอนความต่างระหว่าง "ชื่อตัวอักษร" กับ "เสียงอ่านจริง" ที่ทำให้เด็กไทยสะกดคำได้เองตั้งแต่บทแรก',
    conceptSlides: [
      {
        slideTitle: '1. ทำความรู้จักตัวอักษร A–Z ทั้ง 26 ตัว: ทำไมท่อง A-B-C ได้แต่ยังอ่านคำไม่ออก?',
        keyFormula:
          'ตัวอักษรอังกฤษมี 26 ตัว = พยัญชนะ 21 ตัว + สระ 5 ตัว (A, E, I, O, U) | ทุกตัวมี 2 หน้าตา: ตัวพิมพ์ใหญ่ (A–Z) และตัวพิมพ์เล็ก (a–z)',
        thaiContrastIntro:
          'ในภาษาไทยเราเรียนทั้งชื่อและเสียงพยัญชนะไปพร้อมกัน (เช่น ก.ไก่ อ่านว่า "กอ") แต่ในภาษาอังกฤษ "ชื่อของตัวอักษร" กับ "เสียงเวลาเอาไปผสมคำ" มักไม่เหมือนกัน! เช่น ตัว C ชื่อว่า "ซี" แต่ในคำว่า cat ไม่อ่านว่า "ซี-เอ-ที" แต่ออกเสียงว่า "เคอะ-แอะ-เทอะ = แค็ท" นี่คือเหตุผลที่บทแรกของหนังสือเล่มนี้จะสอนทั้งชื่อและเสียงคู่กันครบทั้ง 26 ตัว',
        thaiVsEnglishPairs: [
          {
            thaiHabit: 'เอา "ชื่อตัวอักษร" มาอ่านรวมกันตรงๆ (ซี-เอ-ที)',
            wrongLiteral: 'C-A-T อ่านแบบชื่อตัวอักษร = ซี-เอ-ที (ไม่ใช่คำอ่านจริง)',
            correctEnglish: 'cat = เสียง เคอะ (/k/) + แอะ (/æ/) + เทอะ (/t/) = แค็ท (แมว)',
            explanation: 'เวลาสะกดให้เพื่อนจดใช้ "ชื่อตัวอักษร" (ซี-เอ-ที) แต่เวลาอ่านออกเสียงคำให้ใช้ "เสียงโฟนิกส์" เสมอ',
          },
          {
            thaiHabit: 'เขียนตัวพิมพ์ใหญ่ปนกับตัวพิมพ์เล็กมั่วๆ เพราะภาษาไทยไม่มีตัวใหญ่–เล็ก',
            wrongLiteral: 'my name is somchai. i live in bangkok.',
            correctEnglish: 'My name is Somchai. I live in Bangkok.',
            explanation: 'ตัวพิมพ์ใหญ่ใช้ใน 4 จุดสำคัญ: 1) ตัวแรกของประโยค 2) คำว่า I (ฉัน) 3) ชื่อเฉพาะของคน เมือง ประเทศ 4) ชื่อวันและเดือน',
          },
          {
            thaiHabit: 'สับสนเสียงตัวอักษรที่ออกเสียงได้มากกว่า 1 แบบ เช่น C และ G',
            wrongLiteral: 'คิดว่า C ออกเสียง ซ.โซ่ เสมอทุกคำ',
            correctEnglish: 'C เสียงหลักคือ ค.ควาย (cat, cup, car) | จะออกเสียง ซ.โซ่ เมื่อตามด้วย e, i, y (city, ice)',
            explanation: 'จำเสียงหลักของ C = ค.ควาย (/k/) และ G = ก.ไก่ (/g/) ก่อน จะอ่านคำพื้นฐานได้ถูกกว่า 85% ทันที',
          },
        ],
        bulletPoints: [
          '【ตัวพิมพ์ใหญ่ (Capital Letters)】 A B C D E F G H I J K L M N O P Q R S T U V W X Y Z — ใช้ขึ้นต้นประโยค ชื่อคน ชื่อประเทศ วัน เดือน และคำว่า I',
          '【ตัวพิมพ์เล็ก (Lowercase Letters)】 a b c d e f g h i j k l m n o p q r s t u v w x y z — ใช้เขียนเนื้อความปกติเกือบทั้งหมดในหนังสือและบทความ',
          '【เคล็ดลับแยก b กับ d ไม่ให้สลับ】 เขียนคำว่า "bed" (เตียงนอน) แล้วสังเกตว่า b หันท้องไปทางขวาเป็นหัวเตียง และ d หันท้องมาทางซ้ายเป็นปลายเตียง!',
        ],
        signalTable: [
          {
            categoryBadge: 'กลุ่มที่ 1 : A – G',
            colorTheme: 'blue',
            signal: 'Aa (แอะ) • Bb (เบอะ/บ) • Cc (เคอะ/ค) • Dd (เดอะ/ด) • Ee (เอะ) • Ff (เฟอะ/ฟ) • Gg (เกอะ/ก)',
            ruleOrMeaning: 'สระในกลุ่มนี้คือ A และ E | พยัญชนะ F วางฟันบนแตะริมฝีปากล่างแล้วเป่าลมเบาๆ',
            example: 'apple, bag, cat, dog, egg, fan, go',
            exampleTranslation: 'แอปเปิล, กระเป๋า, แมว, สุนัข, ไข่, พัดลม, ไป',
            extraExamples: [
              {
                sentence: 'A big dog ran past the green gate.',
                translation: 'สุนัขตัวใหญ่ตัวหนึ่งวิ่งผ่านประตูรั้วสีเขียว',
                note: 'ฝึกสังเกตเสียง b (big), d (dog), g (green, gate)',
              },
            ],
          },
          {
            categoryBadge: 'กลุ่มที่ 2 : H – N',
            colorTheme: 'emerald',
            signal: 'Hh (เฮอะ/ฮ) • Ii (อิ) • Jj (เจอะ/จ) • Kk (เคอะ/ค) • Ll (เลอะ/ล) • Mm (เมอะ/ม) • Nn (เนอะ/น)',
            ruleOrMeaning: 'สระในกลุ่มนี้คือ I | ตัว L เอาปลายลิ้นแตะปุ่มเหงือกด้านหลังฟันบนให้ชัด (ไม่กลืนเสียง)',
            example: 'hat, ink, jam, key, lamp, map, net',
            exampleTranslation: 'หมวก, หมึก, แยม, กุญแจ, โคมไฟ, แผนที่, ตาข่าย',
            extraExamples: [
              {
                sentence: 'My mother made mango jam in a clean jar.',
                translation: 'แม่ของฉันทำแยมมะม่วงใส่โหลที่สะอาด',
                note: 'ฝึกเสียง m (my, mother, made, mango) และ j (jam, jar)',
              },
            ],
          },
          {
            categoryBadge: 'กลุ่มที่ 3 : O – T',
            colorTheme: 'amber',
            signal: 'Oo (เอาะ/ออ) • Pp (เพอะ/พ) • Qq (เควอะ/คว) • Rr (เรอะ/ร) • Ss (เซอะ/ซ) • Tt (เทอะ/ท)',
            ruleOrMeaning: 'สระในกลุ่มนี้คือ O | ตัว Q มักมาคู่กับ u เสมอเป็น qu- อ่านเสียง "คว-" (queen, quick) | ตัว R ห่อปากม้วนลิ้นไม่แตะเพดาน',
            example: 'orange, pen, queen, red, sun, tiger',
            exampleTranslation: 'ส้ม, ปากกา, ราชินี, สีแดง, ดวงอาทิตย์, เสือ',
            extraExamples: [
              {
                sentence: 'Please pass the red pen to the quiet student.',
                translation: 'กรุณาส่งปากกาสีแดงให้เพื่อนนักเรียนที่เงียบๆ คนนั้นหน่อย',
                note: 'ฝึกเสียง p (please, pass, pen), r (red) และ qu (quiet)',
              },
            ],
          },
          {
            categoryBadge: 'กลุ่มที่ 4 : U – Z',
            colorTheme: 'purple',
            signal: 'Uu (อะ) • Vv (เวอะ/ฟสั่นคอ) • Ww (เวอะ/ว) • Xx (คส/-กซ์) • Yy (เยอะ/ย) • Zz (เซอะ/ซสั่นคอ)',
            ruleOrMeaning: 'สระในกลุ่มนี้คือ U | แยก V (ฟันบนแตะปากล่างสั่นคอ) กับ W (ห่อปากกลมเหมือน ว.แหวน) ให้ขาดตั้งแต่บทแรก!',
            example: 'umbrella, van, water, box, yellow, zoo',
            exampleTranslation: 'ร่ม, รถตู้, น้ำ, กล่อง, สีเหลือง, สวนสัตว์',
            extraExamples: [
              {
                sentence: 'We visited a very warm zoo in a yellow van.',
                translation: 'พวกเราไปเที่ยวสวนสัตว์ที่อากาศอบอุ่นมากด้วยรถตู้สีเหลือง',
                note: 'เทียบเสียง W (we, warm) กับ V (visited, very, van) และ Z (zoo)',
              },
            ],
          },
        ],
        commonTrap: {
          trap: 'เขียนตัวอักษรพิมพ์เล็กบางตัวกลับด้าน (b/d, p/q) หรือออกเสียง V กับ W เหมือนกันหมดเป็น ว.แหวน',
          howToFix: 'ฝึกเขียนคู่ b–d พร้อมนึกภาพคำว่า "bed" และฝึกแตะฟันบนที่ริมฝีปากล่างทุกครั้งที่เห็นตัว V (very, van, five, love)',
        },
        teacherScript:
          'ชวนนักเรียนออกเสียงทั้ง 26 ตัวแบบ "เสียงโฟนิกส์" (แอะ เบอะ เคอะ เดอะ...) แทนการร้องเพลง A-B-C แบบเดิม 2 รอบ เด็กจะเริ่มจับคู่ตัวอักษรกับเสียงจริงได้ทันที',
      },
      {
        slideTitle: '2. แยกพยัญชนะ 21 ตัวเป็น 4 กลุ่มเสียงตามอวัยวะในปาก (จำครั้งเดียวไม่ลืม)',
        keyFormula: 'กลุ่มริมฝีปาก (P, B, M, W) | กลุ่มฟัน+ปากล่าง (F, V) | กลุ่มลิ้นแตะเหงือก (T, D, N, L, S, Z) | กลุ่มในคอและพิเศษ (K, G, H, J, R, Q, X, Y)',
        bulletPoints: [
          '【คู่เสียง "ไม่สั่นคอ" vs "สั่นคอ"】 ลองเอามือจับคอแล้วลองพูด: P กับ B • T กับ D • K กับ G • F กับ V • S กับ Z — ปากอยู่ท่าเดียวกันเป๊ะ ต่างกันแค่เส้นเสียงในคอสั่นหรือไม่สั่น!',
          '【พยัญชนะที่ต้องมีลมพุ่งออกมา】 P (pen), T (tea), K (key) เวลาอยู่ต้นคำในภาษาอังกฤษจะมีลมพุ่งออกมาเบาๆ (เหมือน พ.พาน, ท.ทหาร, ค.ควาย ไม่ใช่ ป.ปลา, ต.เต่า, ก.ไก่)',
          '【ตัว Y ผู้ช่วยพิเศษ】 เมื่อ Y อยู่ต้นคำเป็นพยัญชนะเสียง ย.ยักษ์ (yes, yellow) แต่เมื่ออยู่ท้ายคำมักทำหน้าที่เป็นสระเสียง อี หรือ ไอ (happy = แฮพ-พี, sky = สกาย)',
        ],
        signalTable: [
          {
            categoryBadge: 'คู่เสียงฟันบนแตะปากล่าง',
            colorTheme: 'blue',
            signal: 'F (เป่าลมไม่สั่นคอ) vs V (สั่นคอ)',
            ruleOrMeaning: 'ลองจับคอ: fan (คอไม่สั่น) vs van (คอสั่น) — ท่าปากเหมือนกันทุกอย่าง!',
            example: 'Five friendly volunteers visit the village.',
            exampleTranslation: 'อาสาสมัครที่เป็นมิตรห้าคนมาเยี่ยมหมู่บ้าน',
          },
          {
            categoryBadge: 'คู่เสียงลมลอดไรฟัน',
            colorTheme: 'emerald',
            signal: 'S (เป่าลม "ซซซ" ไม่สั่น) vs Z (สั่นเหมือนผึ้ง "ซซซ")',
            ruleOrMeaning: 'แยก sip (จิบ) ออกจาก zip (ซิป) และ bus ออกจาก buzz ให้ชัดด้วยความสั่นที่ลำคอ',
            example: 'Seven zebras rest under the sunny sky at the zoo.',
            exampleTranslation: 'ม้าลายเจ็ดตัวพักผ่อนใต้ท้องฟ้าแดดจ้าในสวนสัตว์',
          },
        ],
        gradedExamples: [
          {
            level: 'basic',
            sentence: 'Ben bought a big blue ball.',
            translation: 'เบนซื้อลูกบอลสีฟ้าลูกใหญ่หนึ่งลูก',
            note: 'ระดับพื้นฐาน: ฝึกเสียง B ชัดๆ ต้นคำ และตัวพิมพ์ใหญ่ขึ้นต้นประโยคกับชื่อคน (Ben)',
          },
          {
            level: 'basic',
            sentence: 'My name is Mali. I am from Thailand.',
            translation: 'ฉันชื่อมะลิ ฉันมาจากประเทศไทย',
            note: 'ระดับพื้นฐาน: สังเกตตัวพิมพ์ใหญ่ที่ My, Mali, I และ Thailand',
          },
          {
            level: 'intermediate',
            sentence: 'Can you spell your nickname? — Sure, it is N-I-D-A.',
            translation: 'ช่วยสะกดชื่อเล่นของคุณหน่อยได้ไหม? — ได้เลย สะกดว่า เอ็น-ไอ-ดี-เอ',
            note: 'ระดับกลาง: ใช้ "ชื่อตัวอักษร" เวลาสะกดชื่อให้คนอื่นจดลงกระดาษ',
          },
          {
            level: 'intermediate',
            sentence: 'The quick brown fox jumps over the lazy dog.',
            translation: 'สุนัขจิ้งจอกสีน้ำตาลที่ว่องไวกระโดดข้ามสุนัขขี้เกียจ',
            note: 'ระดับกลาง: ประโยคคลาสสิกที่มีตัวอักษรภาษาอังกฤษครบทุกตัวตั้งแต่ A ถึง Z (Pangram)!',
          },
          {
            level: 'applied',
            sentence: 'Every Monday in January, Victor reads English books at the city library.',
            translation: 'ทุกวันจันทร์ในเดือนมกราคม วิกเตอร์อ่านหนังสือภาษาอังกฤษที่ห้องสมุดเมือง',
            note: 'ระดับประยุกต์: ครบกฎตัวพิมพ์ใหญ่ทุกข้อ (ต้นประโยค Every, วัน Monday, เดือน January, ชื่อคน Victor, ภาษา English) และคำว่า city ที่ C ออกเสียง ซ.โซ่',
          },
        ],
        workedExamples: [
          {
            title: 'ตัวอย่างวิธีคิดที่ 1: แยกชื่อตัวอักษร vs เสียงอ่านจริง',
            thaiPrompt: 'โจทย์: ทำไมคำว่า "dog" จึงอ่านว่า "ด็อก" ไม่ใช่อ่านว่า "ดี-โอ-จี"?',
            steps: [
              'ขั้นที่ 1 — ตัว d มีชื่อว่า "ดี" แต่เสียงอ่านจริงคือ "เดอะ (/d/)"',
              'ขั้นที่ 2 — ตัว o มีเสียงสั้นคือ "เอาะ (/ɒ/)" และตัว g มีเสียงคือ "เกอะ (/g/)"',
              'ขั้นที่ 3 — เอาเสียงอ่านจริงมาชนกัน: เดอะ + เอาะ + เกอะ → ด็อก (dog)!',
            ],
            finalAnswer: 'dog = /d/ + /ɒ/ + /g/ (ด็อก = สุนัข)',
            takeaway: 'อ่านคำให้ใช้ "เสียงตัวอักษร" เสมอ ส่วน "ชื่อตัวอักษร" เอาไว้บอกตัวสะกดทีละตัว',
          },
          {
            title: 'ตัวอย่างวิธีคิดที่ 2: ตรวจจุดที่ต้องใช้ตัวพิมพ์ใหญ่ในประโยค',
            thaiPrompt: 'โจทย์: แก้ตัวพิมพ์ใหญ่ให้ถูกต้องในประโยค "on friday, i will meet ton in chiang mai."',
            steps: [
              'ขั้นที่ 1 — ตัวแรกของประโยคต้องใหญ่: on → On',
              'ขั้นที่ 2 — ชื่อวัน (friday → Friday) และคำว่า "ฉัน" (i → I) ต้องใหญ่เสมอ',
              'ขั้นที่ 3 — ชื่อคนและชื่อเมือง (ton → Ton, chiang mai → Chiang Mai) ต้องขึ้นต้นตัวใหญ่ทุกคำ',
            ],
            finalAnswer: 'On Friday, I will meet Ton in Chiang Mai.',
            takeaway: 'จำ 4 จุดตัวพิมพ์ใหญ่: ต้นประโยค • คำว่า I • ชื่อคน/สถานที่/ภาษา • วันและเดือน',
          },
        ],
        commonTrap: {
          trap: 'เขียนคำว่า "i" ตัวพิมพ์เล็กกลางประโยค (เช่น "My friend and i go home.") หรือไม่ใส่ตัวใหญ่ให้ชื่อภาษา (english → English)',
          howToFix: 'คำว่า I (ฉัน) ต้องเป็นตัวพิมพ์ใหญ่เสมอไม่ว่าจะอยู่ตรงไหนของประโยค รวมถึงชื่อภาษาและสัญชาติด้วย (Thai, English, Japanese)',
        },
        teacherScript:
          'ให้ทุกคนสะกดชื่อเล่นของตัวเองเป็นภาษาอังกฤษด้วย "ชื่อตัวอักษร" แล้วบอก "เสียงอ่านจริง" ของตัวอักษรตัวแรกของชื่อตัวเอง',
      },
    ],
    practiceQuestions: [
      makeStarterQuestion({
        id: 'u501-p1',
        questionNumber: 1,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 1 ข้อที่ 1',
        prompt: 'Which group contains ALL FIVE English vowels (สระภาษาอังกฤษครบทั้ง 5 ตัว)?',
        promptTranslation: 'ข้อใดมีสระภาษาอังกฤษครบทั้ง 5 ตัว?',
        choices: ['A, E, I, O, Y', 'A, E, I, O, U', 'A, E, U, W, Y', 'A, I, O, U, H'],
        correctIndex: 1,
        clueText: 'สระหลักในภาษาอังกฤษมี 5 ตัวจากทั้งหมด 26 ตัว',
        howToApproach: ['ท่องสระหลัก 5 ตัว: A, E, I, O, U', 'ส่วน Y เป็นพยัญชนะที่บางครั้งทำหน้าที่เป็นสระเสริม'],
        mustKnowRule: 'สระภาษาอังกฤษ 5 ตัว คือ A, E, I, O, U (ที่เหลือ 21 ตัวเป็นพยัญชนะ)',
        essentialVocab: [{ term: 'vowel', partOfSpeech: 'คำนาม', meaning: 'สระ (A, E, I, O, U)' }],
        explanation: 'ตอบ B (A, E, I, O, U) คือสระหลักทั้ง 5 ตัวของภาษาอังกฤษ',
        choiceBreakdowns: [
          'ผิด เพราะขาดตัว U และใส่ Y แทน',
          'ถูกต้อง! A, E, I, O, U คือสระหลักครบ 5 ตัว',
          'ผิด เพราะขาดตัว I และ O',
          'ผิด เพราะขาดตัว E และใส่ H ซึ่งเป็นพยัญชนะ',
        ],
      }),
      makeStarterQuestion({
        id: 'u501-p2',
        questionNumber: 2,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 1 ข้อที่ 2',
        prompt: 'Which sentence uses English capital letters (ตัวพิมพ์ใหญ่) 100% correctly?',
        promptTranslation: 'ประโยคใดใช้ตัวพิมพ์ใหญ่ภาษาอังกฤษได้ถูกต้องครบถ้วน 100%?',
        choices: [
          'my friend and i study english on monday.',
          'My friend and I study English on Monday.',
          'My Friend and i study English on monday.',
          'My friend and I study english on Monday.',
        ],
        correctIndex: 1,
        clueText: 'เช็ก 4 จุด: ต้นประโยค, คำว่า I, ชื่อภาษา (English), และชื่อวัน (Monday)',
        howToApproach: [
          'คำแรก My ต้องใหญ่ และคำว่า I ต้องใหญ่เสมอ',
          'ชื่อภาษา (English) และวันในสัปดาห์ (Monday) ต้องขึ้นต้นตัวใหญ่ ส่วนคำนามทั่วไป (friend) ใช้ตัวเล็ก',
        ],
        mustKnowRule: 'ตัวพิมพ์ใหญ่ใช้กับ: ต้นประโยค, คำว่า I, ชื่อคน/เมือง/ภาษา, และวัน–เดือน',
        essentialVocab: [{ term: 'capital letter', partOfSpeech: 'กลุ่มคำนาม', meaning: 'ตัวอักษรพิมพ์ใหญ่' }],
        explanation: 'ตอบ B เพราะใช้ตัวพิมพ์ใหญ่ถูกต้องครบทุกจุด (My, I, English, Monday)',
        choiceBreakdowns: [
          'ผิด เพราะ my, i, english, monday เป็นตัวพิมพ์เล็กทั้งหมด',
          'ถูกต้อง! ครบกฎตัวพิมพ์ใหญ่ทุกจุด',
          'ผิด เพราะ i และ monday เป็นตัวเล็ก ส่วน Friend ไม่ใช่ชื่อเฉพาะ',
          'ผิด เพราะชื่อภาษา English ต้องขึ้นต้นตัวใหญ่',
        ],
      }),
      makeStarterQuestion({
        id: 'u501-p3',
        questionNumber: 3,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 1 ข้อที่ 3',
        prompt: 'How do you pronounce the consonant "V" in words like "very" and "van"?',
        promptTranslation: 'พยัญชนะตัว "V" ในคำว่า very และ van ออกเสียงอย่างไรให้ถูกต้อง?',
        choices: [
          'Round both lips like Thai ว.แหวน',
          'Touch the top teeth gently to the bottom lip and vibrate the throat',
          'Stick the tongue out between the teeth',
          'Keep both lips closed tightly like ม.ม้า',
        ],
        correctIndex: 1,
        clueText: 'ตัว V เป็นคู่เสียงสั่นคอของตัว F (ฟันบนแตะริมฝีปากล่าง)',
        howToApproach: [
          'จำคู่เสียง F (ฟันบนแตะปากล่างไม่สั่นคอ) vs V (ฟันบนแตะปากล่าง + สั่นคอ)',
          'แยกให้ออกจาก W ซึ่งใช้การห่อริมฝีปากกลม',
        ],
        mustKnowRule: 'เสียง /v/ = ฟันบนแตะริมฝีปากล่างเบาๆ แล้วเปล่งเสียงให้ลำคอสั่น',
        essentialVocab: [{ term: 'consonant', partOfSpeech: 'คำนาม', meaning: 'พยัญชนะ (21 ตัวในภาษาอังกฤษ)' }],
        explanation: 'ตอบ B เพราะเสียง /v/ เกิดจากฟันบนแตะริมฝีปากล่างและสั่นสายเสียง ต่างจาก /w/ ที่ห่อปากกลม',
        choiceBreakdowns: [
          'ผิด นั่นคือวิธีออกเสียงตัว W ไม่ใช่ตัว V',
          'ถูกต้อง! ฟันบนแตะปากล่างเบาๆ พร้อมสั่นลำคอ',
          'ผิด นั่นคือวิธีออกเสียง th',
          'ผิด นั่นคือวิธีออกเสียงตัว M',
        ],
      }),
      makeStarterQuestion({
        id: 'u501-p4',
        questionNumber: 4,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 1 ข้อที่ 4',
        prompt: 'In which word does the letter "C" make the soft /s/ sound (เสียง ซ.โซ่)?',
        promptTranslation: 'คำใดที่ตัวอักษร "C" ออกเสียงเป็นเสียง ซ.โซ่ (/s/)?',
        choices: ['cat', 'cup', 'city', 'car'],
        correctIndex: 2,
        clueText: 'ดูตัวอักษรที่ตามหลังตัว C: ถ้าตามด้วย e, i, y ตัว C จะออกเสียง /s/',
        howToApproach: ['cat, cup, car ตามด้วย a/u จึงออกเสียง ค.ควาย (/k/)', 'city ตามด้วยตัว i จึงออกเสียง ซ.โซ่ (/s/ = ซิ-ที)'],
        mustKnowRule: 'C + a/o/u ออกเสียง /k/ (ค.) | C + e/i/y ออกเสียง /s/ (ซ.)',
        essentialVocab: [{ term: 'city', partOfSpeech: 'คำนาม', meaning: 'เมืองใหญ่ (อ่านว่า ซิ-ที)' }],
        explanation: 'ตอบ C (city) เพราะตัว C ตามด้วยตัว i จึงออกเสียง /s/ (ซิ-ที)',
        choiceBreakdowns: [
          'ผิด เพราะ cat ออกเสียง /k/ (แค็ท)',
          'ผิด เพราะ cup ออกเสียง /k/ (คัพ)',
          'ถูกต้อง! city (C + i) ออกเสียง /s/ (ซิ-ที)',
          'ผิด เพราะ car ออกเสียง /k/ (คาร์)',
        ],
      }),
      makeStarterQuestion({
        id: 'u501-p5',
        questionNumber: 5,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 1 ข้อที่ 5',
        prompt: 'Which letter pair ALWAYS works together at the start of English words like "queen" and "quick"?',
        promptTranslation: 'ตัวอักษรคู่ใดที่มักอยู่คู่กันเสมอต้นคำภาษาอังกฤษอย่างคำว่า queen และ quick?',
        choices: ['q + w', 'q + u', 'k + u', 'c + w'],
        correctIndex: 1,
        clueText: 'ตัว Q ในภาษาอังกฤษแทบทุกคำจะมีเพื่อนสนิทตามมาทันทีเพื่อสร้างเสียง "คว-"',
        howToApproach: ['นึกคำที่ขึ้นต้นด้วย q: queen, quick, quiet, question → ล้วนเป็น qu- ทั้งหมด'],
        mustKnowRule: 'qu- ออกเสียงควบ "คว-" เช่น queen, quick, quiet, question',
        essentialVocab: [{ term: 'quiet', partOfSpeech: 'คำคุณศัพท์', meaning: 'เงียบสงบ' }],
        explanation: 'ตอบ B (q + u) เพราะในภาษาอังกฤษ q มักตามด้วย u เป็น qu- เพื่อออกเสียง "คว-"',
        choiceBreakdowns: [
          'ผิด ไม่มีรูปสะกด qw- ในคำภาษาอังกฤษมาตรฐาน',
          'ถูกต้อง! qu- เช่น queen, quick, question',
          'ผิด ไม่ใช่คู่สะกดของ queen/quick',
          'ผิด ไม่ใช่คู่สะกดมาตรฐานของเสียง /kw/',
        ],
      }),
    ],
    realOnetQuestions: [
      makeStarterQuestion({
        id: 'u501-e1',
        questionNumber: 1,
        sourceTag: 'ฝึกประยุกต์ท้ายบทที่ 1 ข้อที่ 1',
        prompt: 'A hotel receptionist asks: "How do you spell your surname?" Which reply uses letter names correctly?',
        promptTranslation: 'พนักงานต้อนรับโรงแรมถามว่า "นามสกุลของคุณสะกดอย่างไร?" ข้อใดตอบการสะกดคำได้ถูกต้อง?',
        choices: ['It is S-U-K-J-A-I.', 'It is forty baht.', 'I am twelve years old.', 'Yes, I live in Thailand.'],
        correctIndex: 0,
        clueText: 'คำถาม "How do you spell...?" ถามการสะกดทีละตัวอักษร',
        howToApproach: ['คำว่า spell แปลว่า สะกดคำ → คำตอบต้องไล่ชื่อตัวอักษรทีละตัว'],
        mustKnowRule: 'How do you spell ...? = สะกดอย่างไร? (ตอบด้วยชื่อตัวอักษร A–Z ทีละตัว)',
        essentialVocab: [{ term: 'spell', partOfSpeech: 'คำกริยา', meaning: 'สะกดตัวอักษรทีละตัว' }],
        explanation: 'ตอบ A เพราะเป็นการบอกตัวสะกดชื่อทีละตัวอักษรอย่างถูกต้อง',
        choiceBreakdowns: [
          'ถูกต้อง! บอกตัวอักษรทีละตัวตรงคำถาม How do you spell',
          'ผิด เพราะตอบเป็นราคา',
          'ผิด เพราะตอบเป็นอายุ',
          'ผิด เพราะตอบเรื่องที่อยู่',
        ],
      }),
      makeStarterQuestion({
        id: 'u501-e2',
        questionNumber: 2,
        sourceTag: 'ฝึกประยุกต์ท้ายบทที่ 1 ข้อที่ 2',
        prompt: 'Which pair of words starts with the SAME consonant sound (ออกเสียงพยัญชนะต้นเหมือนกัน)?',
        promptTranslation: 'คำคู่ใดออกเสียงพยัญชนะต้นเหมือนกัน?',
        choices: ['cat — kite', 'city — cup', 'fan — van', 'sip — zip'],
        correctIndex: 0,
        clueText: 'ฟังที่ "เสียงอ่านจริง" ไม่ใช่แค่ตัวอักษรที่เห็นด้วยตา!',
        howToApproach: ['cat (/k/) และ kite (/k/) ออกเสียง ค.ควาย เหมือนกันทั้งคู่ แม้สะกดด้วย c และ k ต่างกัน'],
        mustKnowRule: 'ตัวอักษรต่างกันแต่ออกเสียงเดียวกันได้ เช่น c (หน้า a/o/u) กับ k ล้วนออกเสียง /k/',
        essentialVocab: [{ term: 'kite', partOfSpeech: 'คำนาม', meaning: 'ว่าว' }],
        explanation: 'ตอบ A เพราะทั้ง cat และ kite ขึ้นต้นด้วยเสียง /k/ เหมือนกัน',
        choiceBreakdowns: [
          'ถูกต้อง! cat และ kite ขึ้นต้นด้วยเสียง /k/ เหมือนกัน',
          'ผิด เพราะ city ออกเสียง /s/ แต่ cup ออกเสียง /k/',
          'ผิด เพราะ fan ไม่สั่นคอ (/f/) แต่ van สั่นคอ (/v/)',
          'ผิด เพราะ sip ไม่สั่นคอ (/s/) แต่ zip สั่นคอ (/z/)',
        ],
      }),
      makeStarterQuestion({
        id: 'u501-e3',
        questionNumber: 3,
        sourceTag: 'ฝึกประยุกต์ท้ายบทที่ 1 ข้อที่ 3',
        prompt: 'In which word does the letter "Y" act as a VOWEL sound at the end (ทำหน้าที่เป็นเสียงสระท้ายคำ)?',
        promptTranslation: 'คำใดที่ตัว "Y" อยู่ท้ายคำและทำหน้าที่เป็นเสียงสระ?',
        choices: ['yes', 'yellow', 'happy', 'yard'],
        correctIndex: 2,
        clueText: 'สังเกตตำแหน่งของตัว Y: ต้นคำ = พยัญชนะ ย.ยักษ์ | ท้ายคำ = เสียงสระ อี หรือ ไอ',
        howToApproach: ['yes, yellow, yard ล้วนมี y อยู่ต้นคำ (เสียง ย.)', 'happy มี y อยู่ท้ายคำ ออกเสียงสระ "อี" (แฮพ-พี)'],
        mustKnowRule: 'Y ต้นคำ = เสียง ย.ยักษ์ | Y ท้ายคำ = เสียงสระ อี (happy, sunny) หรือ ไอ (sky, my)',
        essentialVocab: [{ term: 'yard', partOfSpeech: 'คำนาม', meaning: 'สนามหญ้า/ลานบ้าน' }],
        explanation: 'ตอบ C (happy) เพราะตัว y อยู่ท้ายคำและออกเสียงสระ /i/ (แฮพ-พี)',
        choiceBreakdowns: [
          'ผิด เพราะ y อยู่ต้นคำ (เสียงพยัญชนะ ย.)',
          'ผิด เพราะ y อยู่ต้นคำ (เสียงพยัญชนะ ย.)',
          'ถูกต้อง! y ท้ายคำทำหน้าที่เสียงสระ (แฮพ-พี)',
          'ผิด เพราะ y อยู่ต้นคำ (เสียงพยัญชนะ ย.)',
        ],
      }),
    ],
    dualModePlan: makeStarterPlan({
      unitNumber: 501,
      cheatSheetId: 'alphabet-phonics-decoding',
      hookPrompt: 'เขียนคำว่า "cat" บนกระดานแล้วถามนักเรียนว่า "ทำไมเราไม่อ่านคำนี้ว่า ซี-เอ-ที?" เพื่อเปิดประเด็นความต่างระหว่างชื่อตัวอักษรกับเสียงอ่านจริง',
      quickCheckQuestions: ['ภาษาอังกฤษมีตัวอักษรกี่ตัว และมีสระกี่ตัว?', 'จุดไหนบ้างในประโยคที่ต้องใช้ตัวอักษรพิมพ์ใหญ่?'],
      focusSlideHint: 'ฝึกออกเสียงพยัญชนะทีละกลุ่ม 4 กลุ่ม (A–G, H–N, O–T, U–Z) เน้นจับลำคอแยกคู่เสียงไม่สั่น/สั่นคอ',
      notebookSummaryTarget: 'คัดตัวพิมพ์ใหญ่–พิมพ์เล็ก A–Z คู่เสียงอ่านจริงลงสมุด 1 หน้า และเขียนชื่อเล่นตัวเองเป็นภาษาอังกฤษ',
      productionGoal: 'จับคู่ถาม–ตอบการสะกดชื่อเล่นของเพื่อน ("How do you spell your nickname?") และแยกคำที่ขึ้นต้นด้วยเสียงพยัญชนะ 5 คู่',
      peerCheckPrompt: 'ตรวจสมุดเพื่อนว่าเขียนตัว b/d และ p/q ไม่สลับด้าน และขึ้นต้นชื่อเฉพาะด้วยตัวพิมพ์ใหญ่ครบ',
      exitTicketPrompt: 'เขียนประโยคสั้น 1 ประโยคแนะนำชื่อและจังหวัดของตัวเองโดยใช้ตัวพิมพ์ใหญ่ให้ถูกทุกจุด',
      summaryTakeaway: 'จำความต่างระหว่างชื่อตัวอักษร (ไว้สะกด) กับเสียงอ่านจริง (ไว้ผสมคำ) และจำ 4 จุดที่ใช้ตัวพิมพ์ใหญ่',
    }),
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 502 (บทที่ 2 ของหนังสือ): สระ 5 ตัว เสียงสั้น–ยาว, Magic E และการผสมเสียงอ่านคำ
  // ═══════════════════════════════════════════════════════════════════════════
  {
    unitNumber: 502,
    id: 'book-02-vowels-magic-e-and-blending',
    title: 'บทที่ 2 [เริ่มจากศูนย์]: สระ 5 ตัว (A, E, I, O, U) เสียงสั้น–ยาว, กฎ Magic E, สระประสม และการผสมเสียงอ่านคำ',
    subtitle: 'ปลดล็อกทักษะ "เห็นคำใหม่แล้วอ่านเองได้ทันที" ด้วยหลักการผสมเสียง พยัญชนะ–สระ–พยัญชนะ, ตัว E วิเศษ และพยัญชนะคู่ (sh/ch/th/ph)',
    gradeLevel: 'M1',
    gradeLabel: 'ภาคที่ 1 — เริ่มจากศูนย์ (Pre-A1)',
    category: 'foundation',
    categoryLabel: 'การอ่านและผสมเสียงคำ',
    durationMinutes: 50,
    cefrBand: 'Pre-A1',
    thaiStandards: ['ต 1.1', 'ต 2.2'],
    targetSkills: ['listening', 'speaking', 'reading'],
    l1InterferenceFocus: [
      'ภาษาอังกฤษมีรูปสระแค่ 5 ตัว (a, e, i, o, u) แต่แทนเสียงได้กว่า 15–20 เสียง ทำให้คนไทยเดาสระผิดเวลาไม่มีกฎ Magic E และสระประสมช่วย',
      'ไม่รู้จักพยัญชนะคู่ (sh, ch, th, ph, ng) และตัวอักษรเงียบ (kn-, wr-, -mb) จึงอ่านแยกตัวทีละตัวจนเพี้ยน',
    ],
    onetPartFocus: 'บทที่ 2 ของหนังสือ — ทักษะถอดรหัสและอ่านคำภาษาอังกฤษด้วยตนเอง (Phonics Decoding)',
    goldenTrick:
      'จำกฎทอง 3 ข้อเพื่ออ่านคำอังกฤษเองได้เกือบทุกคำ: 1) สระเดี่ยวปิดท้ายด้วยตัวสะกด = เสียงสั้น (cap, bit, hop)  2) มีตัว e ต่อท้าย (Magic E) = สระข้างหน้าพูด "ชื่อตัวเอง" เป็นเสียงยาวแล้วตัว e เงียบ (cape, bite, hope!)  3) สระ 2 ตัวเดินคู่กัน = ตัวแรกมักพูดชื่อตัวเอง (rain, boat, meat)',
    overview:
      'ต่อยอดจากตัวอักษร A–Z สู่การ "อ่านคำได้จริง" ในบทที่ 2 นี้ผู้เรียนจะได้ฝึกผสมเสียง 3 ตัวอักษร (พยัญชนะ–สระ–พยัญชนะ), แยกสระเสียงสั้นกับเสียงยาวด้วยกฎ Magic E, รู้จักสระประสมและพยัญชนะคู่ที่เจอบ่อยที่สุด รวมถึงตัวอักษรที่ไม่ออกเสียง',
    conceptSlides: [
      {
        slideTitle: '1. กฎสระเสียงสั้น vs เสียงยาว & พลังของ "ตัว E วิเศษ (Magic E)"',
        keyFormula:
          'สระสั้น (พยัญชนะ+สระ+พยัญชนะ): a=แอะ (hat) • e=เอะ (pet) • i=อิ (sit) • o=เอาะ (hop) • u=อะ (cut) | เติม Magic E ท้ายคำ → สระเปลี่ยนเป็น "ชื่อตัวอักษร": a=เอ (hate) • i=ไอ (site) • o=โอ (hope) • u=ยู (cute)!',
        thaiContrastIntro:
          'ภาษาไทยมีรูปสระแยกชัดว่าอันไหนสระสั้น (อะ อิ อุ) อันไหนสระยาว (อา อี อู) แต่ภาษาอังกฤษใช้รูปสระแค่ 5 ตัว (a, e, i, o, u) แทนทั้งเสียงสั้นและเสียงยาว! เคล็ดลับที่จะทำให้เด็กไทย "อ๋อ!" ทันทีคือดูที่ท้ายคำ: ถ้าคำสั้นๆ จบด้วยตัวสะกดธรรมดา (cap, pin, not, cub) สระจะออกเสียงสั้น แต่พอมีตัว "e" โผล่มาปิดท้าย (cape, pine, note, cube) ตัว e จะส่งพลังให้สระข้างหน้าเปลี่ยนเป็นเสียงยาวตามชื่อตัวอักษร แล้วตัว e เองจะเงียบเสียงไป!',
        thaiVsEnglishPairs: [
          {
            thaiHabit: 'อ่านคำลงท้ายด้วย e โดยออกเสียงตัว e ข้างหลังด้วย หรืออ่านเหมือนคำสั้นเดิม',
            wrongLiteral: 'อ่าน "hope" เป็น ฮอพ-เพอะ หรืออ่านเป็น ฮอพ เหมือน hop',
            correctEnglish: 'hop (ฮอพ = กระโดด) → เติม e เป็น hope (โฮพ = ความหวัง) — ตัว o ออกเสียง "โอ" และ e เงียบ!',
            explanation: 'Magic E ไม่ต้องออกเสียงตัวมันเอง มีหน้าที่เดียวคือเปลี่ยนสระตัวหน้าให้เป็นเสียงยาวตามชื่อตัวอักษร',
          },
          {
            thaiHabit: 'อ่านคำว่า cut (ตัด) กับ cat (แมว) สับสนกันเพราะสระคล้ายกัน',
            wrongLiteral: 'ออกเสียง cat กับ cut เป็น "คัด" เหมือนกันทั้งคู่',
            correctEnglish: 'cat = แค็ท (อ้าปากกว้างเสียง แอะ) | cut = คัท (ปากสบายๆ เสียง อะ สั้น)',
            explanation: 'ฝึกแยกสระสั้น 5 ตัวให้ชัด: bat (แบ็ท) • bet (เบ็ท) • bit (บิท) • bot (บ็อท) • but (บัท)',
          },
          {
            thaiHabit: 'อ่านพยัญชนะคู่ sh, ch, ph แยกทีละตัว',
            wrongLiteral: 'อ่าน "phone" เป็น พ-โฮน หรือ "ship" เป็น ส-ฮิพ',
            correctEnglish: 'ph = เสียง ฟ.ฟัน (phone = โฟน) | sh = เสียง ช.ช้างลากลม (ship = ชิพ) | ch = เสียง ช.ช้างสั้น (chip = ชิพ)',
            explanation: 'พยัญชนะคู่ 2 ตัวมารวมกันจะสร้าง "เสียงใหม่ 1 เสียง" ไม่ได้อ่านแยกทีละตัว',
          },
        ],
        bulletPoints: [
          '【ขั้นที่ 1: ผสมเสียงคำสั้น 3 ตัวอักษร (CVC)】 เอาเสียงพยัญชนะ + สระสั้น + ตัวสะกด มาชนกันทีละเสียง เช่น m-a-p → แมพ, p-e-n → เพ็น, s-i-t → ซิท, d-o-g → ด็อก, c-u-p → คัพ',
          '【ขั้นที่ 2: กฎ Magic E เปลี่ยนเสียงและเปลี่ยนความหมายทันที】 cap (หมวกแก๊ป) → cape (ผ้าคลุม) | kit (ชุดอุปกรณ์) → kite (ว่าว) | not (ไม่) → note (โน้ต) | tub (อ่าง) → tube (หลอด)',
          '【ขั้นที่ 3: สระ 2 ตัวเดินคู่กัน (Vowel Teams)】 ai/ay = เอ (rain, day) • ee/ea = อี (tree, tea) • oa = โอ (boat, road) • oo = อู/อุ (moon, book) • ou/ow = เอา (house, cow)',
        ],
        signalTable: [
          {
            categoryBadge: 'คู่เทียบ สระสั้น vs Magic E',
            colorTheme: 'blue',
            signal: 'a: mad → made | i: bit → bite | o: hop → hope | u: cut → cute',
            ruleOrMeaning: 'ไม่มี e ท้ายคำ = เสียงสั้น | มี e ท้ายคำ = สระตัวหน้าออกเสียงยาวตามชื่อตัวอักษร (เอ / ไอ / โอ / ยู)',
            example: 'The cute cat can hop, and I hope it does not bite.',
            exampleTranslation: 'แมวน่ารักตัวนั้นกระโดดได้ และฉันหวังว่ามันจะไม่กัด',
            extraExamples: [
              {
                sentence: 'Please write a short note and put the cap back on the pen.',
                translation: 'กรุณาเขียนโน้ตสั้นๆ และปิดฝาปากกากลับคืนด้วย',
                note: 'เทียบ write / note (มี Magic E เสียงยาว) กับ cap / pen (เสียงสั้น)',
              },
            ],
          },
          {
            categoryBadge: 'สระประสมที่ใช้บ่อยที่สุด 6 คู่',
            colorTheme: 'emerald',
            signal: 'ai/ay (เอ) • ee/ea (อี) • oa (โอ) • oo (อู/อุ) • ou/ow (เอา) • oi/oy (ออย)',
            ruleOrMeaning: 'จำแค่ 6 คู่นี้จะอ่านคำศัพท์ระดับประถม–มัธยมได้เพิ่มขึ้นทันทีหลายร้อยคำ!',
            example: 'On a rainy day, we drank green tea on a wooden boat near the house.',
            exampleTranslation: 'ในวันที่ฝนตก พวกเราดื่มชาเขียวบนเรือไม้ใกล้บ้าน',
            extraExamples: [
              {
                sentence: 'The boy read a good book under the bright moon.',
                translation: 'เด็กชายอ่านหนังสือดีๆ เล่มหนึ่งใต้ดวงจันทร์สว่าง',
                note: 'รวม boy (oy), good/book (oo เสียงสั้น) และ moon (oo เสียงยาว)',
              },
            ],
          },
          {
            categoryBadge: 'พยัญชนะคู่ 5 ชุด & ตัวอักษรเงียบ (Silent Letters)',
            colorTheme: 'amber',
            signal: 'sh (ช.ลากลม) • ch (ช.สั้น) • th (ธ/ท แลบลิ้น) • ph (ฟ.) • ng (ง.) | เงียบเสียง: kn- (know), wr- (write), -mb (climb)',
            ruleOrMeaning: 'เห็น kn- ไม่อ่านตัว k (know = โน, knee = นี) | เห็น wr- ไม่อ่านตัว w (write = ไรท์, wrong = รอง) | เห็น -mb ไม่อ่านตัว b (climb = ไคลม์, thumb = ธัม)',
            example: 'I know how to write my name and share photos on my phone.',
            exampleTranslation: 'ฉันรู้วิธีเขียนชื่อตัวเองและแชร์รูปภาพบนโทรศัพท์ของฉัน',
            extraExamples: [
              {
                sentence: 'Check the cheap watch in the shop before you sing the song.',
                translation: 'ตรวจดูนาฬิการาคาถูกในร้านก่อนที่คุณจะร้องเพลง',
                note: 'รวม ch (check, cheap, watch), sh (shop) และ ng (sing, song)',
              },
            ],
          },
        ],
        commonTrap: {
          trap: 'ออกเสียงตัว k ในคำว่า know / knife ("เคอ-โน") หรือออกเสียงตัว w ใน write / wrong ("เวอ-ไรท์")',
          howToFix: 'จำกลุ่มตัวอักษรเงียบ 4 กลุ่มยอดฮิต: kn- ตัด k (know, knee, knife) • wr- ตัด w (write, wrong, wrap) • -mb ตัด b (climb, lamb, comb) • -gh- กลางคำมักเงียบ (night, light, high)',
        },
        teacherScript:
          'เขียนคู่คำบนกระดาน 5 คู่ (cap/cape, kit/kite, hop/hope, cut/cute, mad/made) แล้วใช้ปากกาสีแดงวงกลมตัว e ข้างหลังพร้อมลากลูกศรย้อนกลับมาชี้สระตัวหน้า นักเรียนจะเห็นกลไกการอ่านคำได้ภายใน 3 นาที',
      },
      {
        slideTitle: '2. ฝึกถอดรหัสอ่านคำใหม่ทีละก้าว (Worked Examples & ตัวอย่างไล่ระดับ 3 ขั้น)',
        keyFormula: '3 ก้าวอ่านคำที่ไม่เคยเห็นมาก่อน: 1) มองหาสระหรือสระคู่ในคำ → 2) เช็กว่ามี Magic E หรือพยัญชนะคู่ไหม → 3) ผสมเสียงจากซ้ายไปขวาแล้วเช็กเสียงท้ายคำ',
        bulletPoints: [
          '【วิธีแบ่งพยางค์คำยาวให้กล้าอ่าน】 คำภาษาอังกฤษมีกี่เสียงสระก็มักมีจำนวนพยางค์เท่านั้น เช่น bas-ket (2 พยางค์), win-dow (2 พยางค์), fan-tas-tic (3 พยางค์)',
          '【อย่ากลัวคำยาว】 พอหั่นคำยาวเป็นชิ้นละ 3–4 ตัวอักษร ทุกชิ้นใช้กฎสระสั้น–ยาวและ Magic E แบบเดียวกับคำสั้นทั้งหมด!',
          '【ฝึกอ่านออกเสียงวันละ 5 นาที】 กดฟังเสียงทุกประโยคด้านล่างแล้วอ่านตามช้าๆ ให้ชัดทั้งสระและเสียงท้ายคำ',
        ],
        signalTable: [
          {
            categoryBadge: 'คำ 1 พยางค์ → คำ 2–3 พยางค์',
            colorTheme: 'purple',
            signal: 'sun + shine = sunshine | note + book = notebook | un + der + stand = understand',
            ruleOrMeaning: 'หั่นคำยาวตามเสียงสระแล้วอ่านทีละท่อน จากนั้นค่อยเชื่อมให้ลื่นเป็นคำเดียว',
            example: 'Every student can understand English step by step.',
            exampleTranslation: 'นักเรียนทุกคนสามารถเข้าใจภาษาอังกฤษได้ทีละขั้น',
          },
        ],
        gradedExamples: [
          {
            level: 'basic',
            sentence: 'The red hen sits on a big nest.',
            translation: 'แม่ไก่สีแดงนั่งอยู่บนรังใบใหญ่',
            note: 'ระดับพื้นฐาน: คำสระเสียงสั้นล้วน (red, hen, sits, big, nest) ผสมเสียงตรงตัวทุกคำ',
          },
          {
            level: 'basic',
            sentence: 'Mike likes to ride his white bike by the lake.',
            translation: 'ไมค์ชอบปั่นจักรยานสีขาวของเขาไปริมทะเลสาบ',
            note: 'ระดับพื้นฐาน: รวมคำ Magic E ครบ 6 คำ (Mike, likes, ride, white, bike, lake)',
          },
          {
            level: 'intermediate',
            sentence: 'Please wash the fresh fish and place it on a clean plate.',
            translation: 'กรุณาล้างปลาสดแล้ววางลงบนจานที่สะอาด',
            note: 'ระดับกลาง: ผสมพยัญชนะคู่ sh (wash, fresh, fish) คู่สระคู่ ea (clean) และ Magic E (place, plate)',
          },
          {
            level: 'applied',
            sentence: 'At night, I write three short notes in my notebook before I turn off the bright light.',
            translation: 'ตอนกลางคืน ฉันเขียนโน้ตสั้นๆ สามข้อลงในสมุดก่อนปิดไฟสว่าง',
            note: 'ระดับประยุกต์: รวม Silent Letters (night, write, bright, light), พยัญชนะคู่ (three, short) และคำผสม (notebook)',
          },
        ],
        workedExamples: [
          {
            title: 'ตัวอย่างวิธีคิดที่ 1: อ่านคำใหม่ "shade" ที่ไม่เคยเห็นมาก่อน',
            thaiPrompt: 'โจทย์: จะอ่านคำว่า "shade" (ร่มเงา) อย่างไรให้ถูกเป๊ะโดยไม่ต้องเปิดพจนานุกรม?',
            steps: [
              'ขั้นที่ 1 — มองต้นคำ: เจอพยัญชนะคู่ "sh" → ออกเสียง ช.ช้างลากลม (/ʃ/)',
              'ขั้นที่ 2 — มองท้ายคำ: เจอ "Magic E" ปิดท้าย → ตัว e เงียบ และส่งพลังให้ตัว a ข้างหน้าอ่านเสียงยาว "เอ (/eɪ/)"',
              'ขั้นที่ 3 — รวมเสียงพร้อมตัวสะกด d: ช. + เอ + ด. → "เชด" (shade)!',
            ],
            finalAnswer: 'shade = /ʃeɪd/ (เชด = ร่มเงา)',
            takeaway: 'มอง sh + a_e แค่ 2 วินาทีก็ถอดรหัสอ่านคำใหม่ได้ทันที!',
          },
          {
            title: 'ตัวอย่างวิธีคิดที่ 2: หั่นคำยาว 3 พยางค์ "remember" เพื่ออ่านให้ถูก',
            thaiPrompt: 'โจทย์: เจอคำยาว "remember" จะหั่นพยางค์อ่านอย่างไรไม่ให้ลิ้นพันกัน?',
            steps: [
              'ขั้นที่ 1 — นับสระในคำ: มี e อยู่ 3 จุด → แบ่งเป็น 3 พยางค์: re - mem - ber',
              'ขั้นที่ 2 — อ่านทีละชิ้น: re (รี) + mem (เม็ม — สระสั้น) + ber (เบอะ)',
              'ขั้นที่ 3 — รวมเสียงและลงน้ำหนักพยางค์กลาง: รี-เม็ม-เบอะ (remember = จำได้)',
            ],
            finalAnswer: 're-mem-ber (รี-เม็ม-เบอะ = จำได้)',
            takeaway: 'เจอคำยาวอย่าตกใจ! หั่นเป็นชิ้นตามสระแล้วอ่านทีละชิ้นเหมือนคำสั้นๆ',
          },
        ],
        commonTrap: {
          trap: 'คิดว่าคำว่า "read" หรือ "ea" อ่านเหมือนกันทุกคำเสมอ (เช่น read ปัจจุบันอ่าน "รีด" แต่ read อดีตอ่าน "เรด" และ bread อ่าน "เบรด")',
          howToFix: 'กฎสระประสมครอบคลุมประมาณ 80% ของคำทั้งหมด อีก 20% เป็นคำข้อยกเว้นที่ใช้บ่อย (เช่น bread, head, said, friend) ให้กดฟังเสียงอ่านจริง 🔊 ควบคู่เสมอ',
        },
        teacherScript:
          'สุ่มเขียนคำปลอมง่ายๆ (Nonsense Words เช่น "bape", "shote", "fime") บนกระดานเพื่อวัดว่าเด็กเข้าใจกฎการผสมเสียงจริงหรือไม่ (ไม่ใช่แค่จำคำเดิม)',
      },
    ],
    practiceQuestions: [
      makeStarterQuestion({
        id: 'u502-p1',
        questionNumber: 1,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 2 ข้อที่ 1',
        prompt: 'What happens to the vowel sound when you add Magic E to change "hop" into "hope"?',
        promptTranslation: 'เมื่อเติมตัว E วิเศษ (Magic E) เปลี่ยนจาก hop เป็น hope เสียงสระเปลี่ยนไปอย่างไร?',
        choices: [
          'The vowel stays short and you say "e" at the end.',
          'The "o" becomes a long /oʊ/ sound ("โอ") and the final "e" stays silent.',
          'Both "o" and "e" are silent.',
          'The "h" becomes silent.',
        ],
        correctIndex: 1,
        clueText: 'กฎ Magic E: ตัว e ท้ายคำเงียบเสียง และเปลี่ยนสระข้างหน้าเป็นเสียงยาวตามชื่อตัวอักษร',
        howToApproach: ['hop ออกเสียงสั้น ฮอพ', 'hope เติม e ท้ายคำ → o อ่านเสียงยาว โอ และ e เงียบ = โฮพ'],
        mustKnowRule: 'Magic E ท้ายคำเงียบเสียง แต่ทำให้สระตัวหน้าออกเสียงยาวตามชื่อตัวอักษร (a=เอ, i=ไอ, o=โอ, u=ยู)',
        essentialVocab: [{ term: 'silent', partOfSpeech: 'คำคุณศัพท์', meaning: 'เงียบ, ไม่ออกเสียง' }],
        explanation: 'ตอบ B เพราะ Magic E ทำให้ตัว o ออกเสียงยาวเป็น "โอ" ส่วนตัว e ท้ายคำไม่ออกเสียง',
        choiceBreakdowns: [
          'ผิด เพราะตัว e ท้ายคำไม่ออกเสียงและสระต้องเปลี่ยนเป็นเสียงยาว',
          'ถูกต้อง! o ออกเสียง โอ และ e เงียบ (โฮพ)',
          'ผิด เพราะยังออกเสียง o อยู่',
          'ผิด เพราะตัว h ยังออกเสียง ฮ.นกฮูก ตามปกติ',
        ],
      }),
      makeStarterQuestion({
        id: 'u502-p2',
        questionNumber: 2,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 2 ข้อที่ 2',
        prompt: 'Which word has a SILENT first letter (ตัวอักษรตัวแรกไม่ออกเสียง)?',
        promptTranslation: 'คำใดที่ตัวอักษรตัวแรกเงียบ (ไม่ออกเสียง)?',
        choices: ['kite', 'know', 'king', 'keep'],
        correctIndex: 1,
        clueText: 'มองหาคู่พยัญชนะ kn- ต้นคำซึ่งตัว k จะเงียบเสียงเสมอ',
        howToApproach: ['kite, king, keep ออกเสียง /k/ ชัดเจน', 'know ขึ้นต้นด้วย kn- จึงไม่อ่าน k (อ่านว่า โน)'],
        mustKnowRule: 'kn- ต้นคำไม่ออกเสียงตัว k (know, knee, knife, knock)',
        essentialVocab: [{ term: 'know', partOfSpeech: 'คำกริยา', meaning: 'รู้, รู้จัก (อ่านว่า โน)' }],
        explanation: 'ตอบ B (know) เพราะขึ้นต้นด้วย kn- ทำให้ตัว k เงียบเสียง',
        choiceBreakdowns: [
          'ผิด เพราะ kite ออกเสียง k (ไคท์)',
          'ถูกต้อง! know ไม่ออกเสียง k (โน)',
          'ผิด เพราะ king ออกเสียง k (คิง)',
          'ผิด เพราะ keep ออกเสียง k (คีพ)',
        ],
      }),
      makeStarterQuestion({
        id: 'u502-p3',
        questionNumber: 3,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 2 ข้อที่ 3',
        prompt: 'Which pair of letters makes the /f/ sound (เสียง ฟ.ฟัน) in "photo" and "elephant"?',
        promptTranslation: 'พยัญชนะคู่ใดออกเสียง ฟ.ฟัน (/f/) ในคำว่า photo และ elephant?',
        choices: ['sh', 'ch', 'ph', 'th'],
        correctIndex: 2,
        clueText: 'สังเกตพยัญชนะคู่ในคำว่า photo, phone, elephant',
        howToApproach: ['ph อ่านรวมเป็นเสียง ฟ.ฟัน (/f/) เสมอ'],
        mustKnowRule: 'พยัญชนะคู่ ph ออกเสียง ฟ.ฟัน (/f/) เช่น phone, photo, elephant, alphabet',
        essentialVocab: [{ term: 'alphabet', partOfSpeech: 'คำนาม', meaning: 'ชุดตัวอักษร (แอล-ฟะ-เบ็ท)' }],
        explanation: 'ตอบ C (ph) เพราะ ph ออกเสียง /f/ ในคำภาษาอังกฤษที่ยืมจากรากกรีก',
        choiceBreakdowns: [
          'ผิด เพราะ sh ออกเสียง ช.ลากลม',
          'ผิด เพราะ ch ออกเสียง ช.สั้น',
          'ถูกต้อง! ph ออกเสียง /f/ (โฟ-โท, เอ็ล-ลิ-เฟินท์)',
          'ผิด เพราะ th ออกเสียงแลบลิ้นแตะฟันบน',
        ],
      }),
      makeStarterQuestion({
        id: 'u502-p4',
        questionNumber: 4,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 2 ข้อที่ 4',
        prompt: 'Which word has the LONG vowel sound /eɪ/ (เสียง เอ) like in "rain"?',
        promptTranslation: 'คำใดมีเสียงสระยาว "เอ" เหมือนคำว่า rain?',
        choices: ['cat', 'cake', 'cap', 'can'],
        correctIndex: 1,
        clueText: 'มองหาคำที่มี Magic E ปิดท้ายเพื่อทำให้ตัว a ออกเสียงยาว "เอ"',
        howToApproach: ['cat, cap, can ไม่มี e ท้ายคำ → ออกเสียงสั้น แอะ', 'cake มี Magic E ท้ายคำ → ออกเสียงยาว เอ (เค้ก)'],
        mustKnowRule: 'a_e (Magic E) และ ai / ay ออกเสียงยาว "เอ" (/eɪ/)',
        essentialVocab: [{ term: 'rain', partOfSpeech: 'คำนาม/กริยา', meaning: 'ฝน, ฝนตก' }],
        explanation: 'ตอบ B (cake) เพราะมี Magic E เปลี่ยนเสียง a เป็นเสียงยาว "เอ" เหมือน rain',
        choiceBreakdowns: [
          'ผิด เพราะ cat เป็นสระสั้น แอะ',
          'ถูกต้อง! cake ออกเสียง เอ เหมือน rain',
          'ผิด เพราะ cap เป็นสระสั้น แอะ',
          'ผิด เพราะ can เป็นสระสั้น แอะ',
        ],
      }),
      makeStarterQuestion({
        id: 'u502-p5',
        questionNumber: 5,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 2 ข้อที่ 5',
        prompt: 'How many syllables (พยางค์) does the word "notebook" have?',
        promptTranslation: 'คำว่า "notebook" มีกี่พยางค์?',
        choices: ['1 syllable', '2 syllables (note-book)', '3 syllables', '4 syllables'],
        correctIndex: 1,
        clueText: 'นับจำนวน "เสียงสระ" ที่ได้ยินจริง (note = 1 เสียง, book = 1 เสียง)',
        howToApproach: ['note (โน้ต) = 1 พยางค์ เพราะ e เงียบ', 'book (บุ๊ค) = 1 พยางค์ เพราะ oo ออกเสียงเดียว → รวมเป็น 2 พยางค์'],
        mustKnowRule: 'จำนวนพยางค์นับจาก "จำนวนเสียงสระที่ออกเสียงจริง" ไม่ใช่นับจำนวนตัวอักษรสระที่เห็น',
        essentialVocab: [{ term: 'syllable', partOfSpeech: 'คำนาม', meaning: 'พยางค์' }],
        explanation: 'ตอบ B (2 syllables: note-book) เพราะมี 2 เสียงสระที่ออกเสียงจริง',
        choiceBreakdowns: [
          'ผิด เพราะมี 2 คำรวมกันเป็น 2 พยางค์',
          'ถูกต้อง! note-book = 2 พยางค์',
          'ผิด เพราะตัว e ท้าย note เงียบ ไม่นับเป็นพยางค์',
          'ผิด เพราะ oo อ่านรวมเป็น 1 เสียง',
        ],
      }),
    ],
    realOnetQuestions: [
      makeStarterQuestion({
        id: 'u502-e1',
        questionNumber: 1,
        sourceTag: 'ฝึกประยุกต์ท้ายบทที่ 2 ข้อที่ 1',
        prompt: 'Which pair of words has the SAME vowel sound (ออกเสียงสระเหมือนกัน)?',
        promptTranslation: 'คำคู่ใดออกเสียงสระเหมือนกัน?',
        choices: ['boat — coat', 'hop — hope', 'bit — bite', 'cut — cute'],
        correctIndex: 0,
        clueText: 'สังเกตสระคู่ oa เทียบกับคู่สระสั้น/Magic E',
        howToApproach: ['boat และ coat ต่างใช้สระคู่ oa ออกเสียง "โอ" เหมือนกัน', 'ส่วน B, C, D เป็นคู่สระสั้นเทียบกับสระยาว'],
        mustKnowRule: 'สระคู่ oa ออกเสียงยาว "โอ" เสมอ เช่น boat, coat, road, soap',
        essentialVocab: [{ term: 'coat', partOfSpeech: 'คำนาม', meaning: 'เสื้อโค้ต/เสื้อคลุม' }],
        explanation: 'ตอบ A เพราะ boat และ coat ออกเสียงสระยาว "โอ" เหมือนกัน',
        choiceBreakdowns: [
          'ถูกต้อง! ทั้งคู่ใช้สระ oa เสียง โอ',
          'ผิด เพราะ hop สั้น แต่ hope ยาว',
          'ผิด เพราะ bit สั้น แต่ bite ยาว',
          'ผิด เพราะ cut สั้น แต่ cute ยาว',
        ],
      }),
      makeStarterQuestion({
        id: 'u502-e2',
        questionNumber: 2,
        sourceTag: 'ฝึกประยุกต์ท้ายบทที่ 2 ข้อที่ 2',
        prompt: 'Which word has a silent "w" at the beginning (ไม่ออกเสียงตัว w ต้นคำ)?',
        promptTranslation: 'คำใดไม่ออกเสียงตัว w ที่อยู่ต้นคำ?',
        choices: ['water', 'window', 'write', 'welcome'],
        correctIndex: 2,
        clueText: 'คู่พยัญชนะ wr- ต้นคำ ไม่ออกเสียงตัว w',
        howToApproach: ['water, window, welcome ออกเสียง ว.แหวน ชัดเจน', 'write ขึ้นต้นด้วย wr- จึงไม่อ่าน w (อ่านว่า ไรท์)'],
        mustKnowRule: 'wr- ต้นคำตัดเสียง w ออก อ่านเสียง r ทันที (write, wrong, wrist, wrap)',
        essentialVocab: [{ term: 'wrong', partOfSpeech: 'คำคุณศัพท์', meaning: 'ผิด (อ่านว่า รอง)' }],
        explanation: 'ตอบ C (write) เพราะ wr- ต้นคำตัว w เงียบเสียง',
        choiceBreakdowns: [
          'ผิด เพราะ water ออกเสียง w',
          'ผิด เพราะ window ออกเสียง w',
          'ถูกต้อง! write ไม่ออกเสียง w (ไรท์)',
          'ผิด เพราะ welcome ออกเสียง w',
        ],
      }),
      makeStarterQuestion({
        id: 'u502-e3',
        questionNumber: 3,
        sourceTag: 'ฝึกประยุกต์ท้ายบทที่ 2 ข้อที่ 3',
        prompt: 'Which sentence contains ONLY words with short vowel sounds (สระเสียงสั้นล้วน)?',
        promptTranslation: 'ประโยคใดมีเฉพาะคำสระเสียงสั้นล้วนๆ?',
        choices: ['Ten red hens sit.', 'Jane made a big cake.', 'Mike rode a white bike.', 'Green trees grow near boats.'],
        correctIndex: 0,
        clueText: 'ตรวจดูว่าประโยคไหนไม่มี Magic E และไม่มีสระคู่เสียงยาว',
        howToApproach: ['Ten (เอะ), red (เอะ), hens (เอะ), sit (อิ) ล้วนเป็นสระเสียงสั้นทั้งหมด'],
        mustKnowRule: 'คำ 3–4 ตัวอักษรที่มีสระเดี่ยวและมีตัวสะกดปิดท้ายมักเป็นสระเสียงสั้น',
        essentialVocab: [{ term: 'hen', partOfSpeech: 'คำนาม', meaning: 'แม่ไก่' }],
        explanation: 'ตอบ A เพราะทุกคำ (Ten, red, hens, sit) ใช้สระเสียงสั้นทั้งหมด',
        choiceBreakdowns: [
          'ถูกต้อง! ทุกคำเป็นสระเสียงสั้นล้วน',
          'ผิด เพราะ Jane, made, cake มี Magic E เสียงยาว',
          'ผิด เพราะ Mike, rode, white, bike มี Magic E เสียงยาว',
          'ผิด เพราะ Green, trees, grow, near, boats เป็นสระคู่เสียงยาว',
        ],
      }),
    ],
    dualModePlan: makeStarterPlan({
      unitNumber: 502,
      cheatSheetId: 'alphabet-phonics-decoding',
      hookPrompt: 'โชว์คำคู่ "bit → bite" และ "hop → hope" แล้วถามว่าตัว e เพียงตัวเดียวเปลี่ยนทั้งเสียงและความหมายได้อย่างไร',
      quickCheckQuestions: ['คำว่า cap กับ cape อ่านต่างกันอย่างไร?', 'คำว่า know และ write มีตัวอักษรไหนที่ไม่ต้องออกเสียง?'],
      focusSlideHint: 'เน้น 3 กุญแจถอดรหัสการอ่าน: CVC เสียงสั้น → Magic E เสียงยาว → สระคู่และพยัญชนะคู่',
      notebookSummaryTarget: 'จดตารางสระสั้น 5 ตัวคู่กับ Magic E 5 คู่ และพยัญชนะคู่ sh/ch/th/ph/ng พร้อมคำตัวอย่างอย่างละ 2 คำ',
      productionGoal: 'ฝึกอ่านออกเสียงประโยคจากคลังตัวอย่าง 4 ประโยคให้เพื่อนฟังและสลับกันเช็กสระสั้น–ยาว',
      peerCheckPrompt: 'เช็กว่าเพื่อนไม่ได้ออกเสียงตัว e หลัง Magic E และไม่ได้ออกเสียง k ใน know หรือ w ใน write',
      exitTicketPrompt: 'ยกตัวอย่างคู่คำสระสั้น vs Magic E ที่จำได้ด้วยตัวเองมา 2 คู่ (เช่น cap/cape)',
      summaryTakeaway: 'รู้แค่ 3 กฎ (สระสั้น CVC, Magic E, สระคู่/พยัญชนะคู่) ก็ถอดรหัสอ่านคำภาษาอังกฤษใหม่ๆ ได้เองทันที',
    }),
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // UNIT 503 (บทที่ 4 ของหนังสือ): จากเสียงสู่ "คำ" (Word Building & First Core Words)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    unitNumber: 503,
    id: 'book-04-from-sounds-to-words-and-phrases',
    title: 'บทที่ 4 [เริ่มจากศูนย์]: จากเสียงสู่ "คำ" และ "กลุ่มคำ" (Word Building, คำความถี่สูง 100 คำแรก และวิธีจำศัพท์แบบไม่ลืม)',
    subtitle: 'สะพานเชื่อมจาก "อ่านคำออก" ไปสู่ "รู้ความหมายและต่อเป็นกลุ่มคำได้จริง" อ้างอิงงานวิจัยคลังคำศัพท์ NGSL ของ Paul Nation',
    gradeLevel: 'M1',
    gradeLabel: 'ภาคที่ 1 — เริ่มจากศูนย์ (Pre-A1)',
    category: 'vocabulary',
    categoryLabel: 'สร้างคลังคำและกลุ่มคำแรก',
    durationMinutes: 50,
    cefrBand: 'Pre-A1',
    thaiStandards: ['ต 1.1', 'ต 1.2', 'ต 1.3'],
    targetSkills: ['reading', 'speaking', 'writing'],
    l1InterferenceFocus: [
      'นักเรียนไทยมักท่องคำศัพท์แยกเดี่ยวเป็นรายการ A–Z แล้วลืมใน 3 วัน เพราะไม่เชื่อมกับกลุ่มคำและบริบทชีวิตจริง',
      'ไม่รู้จักคำเชื่อมเล็กๆ ที่พบบ่อยที่สุดในภาษาอังกฤษ (Sight Words: the, is, are, and, in, on, to, my, this) ทั้งที่คำพวกนี้ครองพื้นที่กว่า 50% ของทุกประโยค',
    ],
    onetPartFocus: 'บทที่ 4 ของหนังสือ — เชื่อมจากเสียงโฟนิกส์สู่คลังคำและกลุ่มคำพื้นฐาน',
    goldenTrick:
      'อยากอ่านภาษาอังกฤษออกเร็วที่สุด ให้เริ่มจาก 2 ก้อนก่อนเสมอ: 1) "คำเชื่อมจิ๋วที่โผล่ทุกประโยค" (the, a, is, are, in, on, my, this, and) + 2) "กลุ่มคำความหมายใกล้ตัว" (คน + สิ่งของ + การกระทำ) แล้วต่อเป็นกลุ่มคำ 2–3 คำทันที!',
    overview:
      'ก่อนจะเข้าสู่การแต่งประโยคเต็มรูป บทที่ 4 พาผู้เรียนสร้าง "คลังคำแรกที่คุ้มค่าที่สุด" อ้างอิงงานวิจัยความถี่คำ (NGSL & Nation, 2007) โดยแบ่งคำเป็น 4 ก้อนที่ใช้บ่อยที่สุดในชีวิตประจำวัน และฝึกต่อคำเดี่ยวให้เป็นกลุ่มคำที่สื่อความหมายได้ทันที',
    conceptSlides: [
      {
        slideTitle: '1. ทำไมจำแค่ 100 คำแรกถึงอ่านเข้าใจได้เกือบครึ่งหน้าหนังสือ? (พลังของคำความถี่สูง)',
        keyFormula:
          'คำความถี่สูง 100 คำแรกครอบคลุมเกือบ 50% ของคำทั้งหมดที่ปรากฏในหนังสือและบทสนทนาภาษาอังกฤษ! แบ่งจำแค่ 4 ก้อน: คำชี้/เชื่อม + คน/สิ่งของ + คำบอกลักษณะ + คำกริยาหลัก',
        thaiContrastIntro:
          'งานวิจัยด้านคำศัพท์ของ Paul Nation และคลังคำ NGSL พิสูจน์ว่า คำภาษาอังกฤษไม่ได้สำคัญเท่ากันทุกคำ! มีคำเพียงประมาณ 100 คำแรกที่โผล่ซ้ำแล้วซ้ำอีกในเกือบทุกประโยค (เช่น the, a, is, are, I, you, my, this, in, on, and, have, go, like) แทนที่จะท่องคำยากๆ แบบสุ่ม การจำ 4 ก้อนคำพื้นฐานนี้และหัดต่อเป็นกลุ่มคำ 2–3 คำจะช่วยให้เริ่มอ่านและสื่อสารได้ทันทีตั้งแต่วันแรกๆ',
        thaiVsEnglishPairs: [
          {
            thaiHabit: 'ท่องศัพท์ทีละคำเดี่ยวๆ แบบไม่มีบริบท (เช่น "big = ใหญ่, dog = หมา") แล้วเอาไปพูดไม่เป็น',
            wrongLiteral: 'ท่องแยกคำเดี่ยวโดยไม่ฝึกต่อเป็นกลุ่มคำ',
            correctEnglish: 'ฝึกเป็นก้อนคำ (Chunks) ทันที: a big dog • my new bag • on the table • go to school',
            explanation: 'สมองจำคำที่ผูกเป็นกลุ่มความหมาย 2–3 คำได้นานกว่าการท่องคำเดี่ยวลอยๆ ถึง 2 เท่า และดึงไปพูดได้ทันที',
          },
          {
            thaiHabit: 'อ่านคำพบบ่อย (Sight Words) ตามกฎสะกดตรงตัวจนงง เช่น the, was, said, one, two',
            wrongLiteral: 'อ่าน "one" เป็น โอน หรือ "two" เป็น ทะ-โว',
            correctEnglish: 'one (วัน = 1) • two (ทู = 2) • the (เดอะ/ดิ) • said (เซด = พูดแล้ว) • have (แฮฟ = มี)',
            explanation: 'คำกลุ่ม Sight Words คือคำสั้นที่เจอบ่อยมากแต่สะกดไม่ตรงกฎ ให้จำหน้าตาและเสียงอ่านทั้งคำไปเลย!',
          },
        ],
        bulletPoints: [
          '【ก้อนที่ 1: คำจิ๋วที่เจอทุกประโยค (Sight & Function Words)】 a, an, the, is, am, are, I, you, he, she, it, we, they, my, your, this, that, in, on, at, to, for, with, and, but',
          '【ก้อนที่ 2: คำกริยาชีวิตประจำวัน 12 คำแรก】 go (ไป), come (มา), eat (กิน), drink (ดื่ม), read (อ่าน), write (เขียน), look (ดู), listen (ฟัง), speak (พูด), like (ชอบ), want (ต้องการ), have (มี)',
          '【ก้อนที่ 3: คำบอกลักษณะตรงข้าม 6 คู่ (จำคู่กันได้ทีละ 2 คำ!)】 big ↔ small • hot ↔ cold • new ↔ old • good ↔ bad • fast ↔ slow • easy ↔ hard',
        ],
        signalTable: [
          {
            categoryBadge: 'ก้อนที่ 1: กลุ่มคำนาม (คำนำหน้า + ลักษณะ + คำนาม)',
            colorTheme: 'blue',
            signal: 'a / an / the / my / this + [คำบอกลักษณะ] + [คำนามหลัก]',
            ruleOrMeaning: 'ต่อคำเดี่ยว 3 คำเป็นกลุ่มคำภาษาอังกฤษที่ถูกต้องทันที (อย่าลืมวางคำบอกลักษณะไว้หน้าคำนาม!)',
            example: 'a hot cup of tea • my small blue bag • this new English book',
            exampleTranslation: 'ชาร้อนหนึ่งถ้วย • กระเป๋าสีฟ้าใบเล็กของฉัน • หนังสือภาษาอังกฤษเล่มใหม่นี้',
            extraExamples: [
              {
                sentence: 'two cold bottles of water • an easy first lesson',
                translation: 'น้ำเย็นสองขวด • บทเรียนแรกที่เข้าใจง่ายหนึ่งบท',
                note: 'ฝึกจับคู่คำบอกจำนวน + คำบอกลักษณะ + คำนาม',
              },
            ],
          },
          {
            categoryBadge: 'ก้อนที่ 2: กลุ่มกริยาพร้อมใช้ (กริยา + สิ่งที่ทำ)',
            colorTheme: 'emerald',
            signal: 'read a book • drink water • go to school • open the door • listen to music',
            ruleOrMeaning: 'จำกริยาคู่กับกรรมที่ใช้จริงบ่อยที่สุด จะพูดและเขียนได้ลื่นโดยไม่ติดขัด',
            example: 'I read a book and listen to music at home.',
            exampleTranslation: 'ฉันอ่านหนังสือและฟังเพลงที่บ้าน',
            extraExamples: [
              {
                sentence: 'Please open your notebook and write three new words.',
                translation: 'กรุณาเปิดสมุดบันทึกของคุณและเขียนคำศัพท์ใหม่สามคำ',
                note: 'ต่อกลุ่มคำเป็นประโยคคำสั่งสุภาพที่ใช้งานจริงได้ทันที',
              },
            ],
          },
        ],
        gradedExamples: [
          {
            level: 'basic',
            sentence: 'a big cat • a small dog • my red pen • this clean desk',
            translation: 'แมวตัวใหญ่ • สุนัขตัวเล็ก • ปากกาสีแดงของฉัน • โต๊ะสะอาดตัวนี้',
            note: 'ระดับพื้นฐาน: ฝึกสร้างกลุ่มคำ 3 คำโดยเรียงคำบอกลักษณะไว้หน้าคำนามเสมอ',
          },
          {
            level: 'basic',
            sentence: 'I like cold water and hot soup.',
            translation: 'ฉันชอบน้ำเย็นและซุปร้อน',
            note: 'ระดับพื้นฐาน: นำกลุ่มคำ (cold water / hot soup) มาต่อหลัง "I like..." กลายเป็นประโยคสมบูรณ์ทันที!',
          },
          {
            level: 'intermediate',
            sentence: 'This new English book is easy to read and fun to study.',
            translation: 'หนังสือภาษาอังกฤษเล่มใหม่นี้ อ่านง่ายและเรียนสนุก',
            note: 'ระดับกลาง: ใช้คำตรงข้ามและกลุ่มคำนามมาเป็นประธานของประโยค',
          },
          {
            level: 'applied',
            sentence: 'When you learn new words in short phrases instead of alone, you remember them much longer.',
            translation: 'เมื่อคุณเรียนคำศัพท์ใหม่เป็นกลุ่มคำสั้นๆ แทนที่จะท่องคำเดี่ยว คุณจะจำมันได้นานกว่ามาก',
            note: 'ระดับประยุกต์: หลักการจำคำศัพท์แบบ Chunking ตามงานวิจัยด้านความจำ',
          },
        ],
        workedExamples: [
          {
            title: 'ตัวอย่างวิธีคิดที่ 1: ต่อคำเดี่ยวให้เป็นกลุ่มคำและประโยคสั้นใน 3 ขั้น',
            thaiPrompt: 'โจทย์: มีคำเดี่ยว 4 คำคือ "I", "have", "new", "notebook" จะเรียงเป็นประโยคว่า "ฉันมีสมุดใหม่หนึ่งเล่ม" อย่างไร?',
            steps: [
              'ขั้นที่ 1 — สร้างกลุ่มคำนามก่อน: สมุด 1 เล่มต้องมี "a" นำหน้า และวาง "new" หน้า "notebook" → a new notebook',
              'ขั้นที่ 2 — วางประธานและกริยาไว้ข้างหน้า → I have...',
              'ขั้นที่ 3 — เชื่อมเข้าด้วยกัน: I have a new notebook.',
            ],
            finalAnswer: 'I have a new notebook.',
            takeaway: 'ฝึกสร้าง "กลุ่มคำนาม" ให้คล่องก่อน แล้วเอามาวางต่อหลัง I have / I like / This is จะแต่งได้เป็นร้อยประโยคทันที!',
          },
          {
            title: 'ตัวอย่างวิธีคิดที่ 2: วิธีจำคำศัพท์ 1 คำให้ได้ทีเดียว 3 คำ (Word Family & Opposites)',
            thaiPrompt: 'โจทย์: พอจำคำว่า "happy (มีความสุข)" ได้แล้ว ต่อยอดอย่างไรให้คุ้มค่าที่สุด?',
            steps: [
              'ขั้นที่ 1 — จำคู่ตรงข้ามทันที: happy (มีความสุข) ↔ sad (เศร้า) หรือ unhappy (ไม่มีความสุข)',
              'ขั้นที่ 2 — จำกลุ่มคำที่ใช้บ่อย: a happy family (ครอบครัวที่มีความสุข) / feel happy (รู้สึกมีความสุข)',
              'ขั้นที่ 3 — ลองแต่งประโยคเกี่ยวกับตัวเอง 1 ประโยค: I feel happy today.',
            ],
            finalAnswer: 'happy ↔ sad / unhappy → "I feel happy with my family today."',
            takeaway: 'จำคำเป็น "คู่ตรงข้าม + กลุ่มคำ + ประโยคตัวเอง" ดีกว่าท่องเรียง A–Z หลายเท่า',
          },
        ],
        commonTrap: {
          trap: 'จำคำว่า "listen" เดี่ยวๆ แล้วพูดว่า "I listen music" (ลืมคำคู่ to) หรือเรียง "book new" แบบภาษาไทย',
          howToFix: 'จำคำเป็นก้อนสำเร็จรูปตั้งแต่แรกเลย: "listen to music", "go to school", "a new book" แล้วจะไม่พลาดอีกเลย',
        },
        teacherScript:
          'แจกบัตรคำ 3 กอง (คำนำหน้า a/my/this • คำบอกลักษณะ big/new/red • คำนาม bag/dog/book) ให้นักเรียนสุ่มหยิบกองละ 1 ใบมาประกอบเป็นกลุ่มคำแล้วอ่านออกเสียงพร้อมคำแปล',
      },
      {
        slideTitle: '2. รู้จักครอบครัวคำพื้นฐาน (Word Families) และการอ่านคำพบบ่อยที่ไม่ตรงกฎ (Sight Words)',
        keyFormula: 'จำ Sight Words 15 คำยอดฮิต (the, was, were, said, one, two, have, come, some, do, does, are, you, they, who) + รากคำง่ายๆ เพื่ออ่านประโยคได้ลื่นไม่สะดุด',
        bulletPoints: [
          '【Sight Words ที่ต้องจำทั้งคำ (ห้ามสะกดทีละตัว)】 the (เดอะ/ดิ) • one (วัน) • two (ทู) • said (เซด) • was (วอซ) • were (เวอ) • have (แฮฟ) • come (คัม) • some (ซัม) • who (ฮู) • what (วอท) • where (แวร์)',
          '【เทคนิค Spaced Repetition (ทบทวนแบบเว้นระยะ)】 ทบทวนคำใหม่ในวันที่ 1 → วันที่ 3 → วันที่ 7 → วันที่ 14 จะย้ายคำศัพท์จากความจำระยะสั้นเข้าสู่ความจำระยะยาวได้ถาวร',
          '【พร้อมเข้าสู่บทที่ 5】 เมื่อรู้จักตัวอักษร A–Z, อ่านผสมเสียงได้, และต่อเป็นกลุ่มคำได้แล้ว บทถัดไปเราจะเริ่มใช้ประโยคทักทายและสื่อสารในชีวิตจริง!',
        ],
        signalTable: [
          {
            categoryBadge: 'ตาราง Sight Words ยอดฮิตที่สะกดไม่ตรงกฎ',
            colorTheme: 'rose',
            signal: 'one (วัน) • two (ทู) • said (เซด) • some (ซัม) • come (คัม) • friend (เฟรนด์)',
            ruleOrMeaning: 'คำกลุ่มนี้ปรากฏแทบทุกหน้าในหนังสือภาษาอังกฤษ จำเสียงอ่านทั้งคำไว้เลยจะช่วยให้อ่านคล่องขึ้นทันที',
            example: 'My friend said, "Come here! I have two books and some snacks for you."',
            exampleTranslation: 'เพื่อนของฉันพูดว่า "มานี่สิ! ฉันมีหนังสือสองเล่มและขนมบ้างมาฝากเธอ"',
          },
          {
            categoryBadge: 'ครอบครัวคำแบบง่าย (เพิ่มคำ 1 ราก = ได้หลายคำ)',
            colorTheme: 'blue',
            signal: 'teach (สอน) → teacher (ครู) | play (เล่น) → player (ผู้เล่น) | help (ช่วย) → helpful (มีประโยชน์/ชอบช่วย)',
            ruleOrMeaning: 'เติม -er ท้ายคำกริยามักแปลว่า "ผู้ทำสิ่งนั้น" และเติม -ful มักแปลว่า "เต็มไปด้วย..."',
            example: 'Our kind teacher is very helpful to every student.',
            exampleTranslation: 'คุณครูใจดีของเรามีน้ำใจช่วยเหลือทุกคนมาก',
          },
        ],
        commonTrap: {
          trap: 'พยายามอ่านคำว่า "friend" เป็น "ฟราย-เอนด์" หรือ "said" เป็น "เซด/เสด" แบบสับสนกับ "say"',
          howToFix: 'กดฟังเสียงคำ Sight Words บ่อยๆ: friend อ่าน "เฟรนด์" (ตัดเสียง i), said อ่าน "เซด" (เสียงสั้น เอะ), says อ่าน "เซซ"',
        },
        teacherScript:
          'ชวนนักเรียนทายเสียงอ่านของ Sight Words 6 คำ (one, two, said, come, some, friend) แล้วกดเสียงอ่านจริงบนหน้าจอให้ฟังพร้อมกัน',
      },
    ],
    practiceQuestions: [
      makeStarterQuestion({
        id: 'u503-p1',
        questionNumber: 1,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 4 ข้อที่ 1',
        prompt: 'Which English phrase correctly translates "กระเป๋าสีฟ้าใบใหม่ของฉัน"?',
        promptTranslation: 'กลุ่มคำภาษาอังกฤษใดแปลคำว่า "กระเป๋าสีฟ้าใบใหม่ของฉัน" ได้ถูกต้อง?',
        choices: ['bag blue new my', 'my bag new blue', 'my new blue bag', 'new my blue bag'],
        correctIndex: 2,
        clueText: 'คำนำหน้าเจ้าของ (my) อยู่หน้าสุด และคำนามหลัก (bag) อยู่ขวาสุดเสมอ',
        howToApproach: ['วาง my หน้าสุด', 'วางคำบอกลักษณะ (new, blue) ไว้หน้าคำนามหลัก (bag)'],
        mustKnowRule: 'กลุ่มคำนามอังกฤษ: คำนำหน้านาม (my/a/this) + คำบอกลักษณะ + คำนามหลักขวาสุด',
        essentialVocab: [{ term: 'phrase', partOfSpeech: 'คำนาม', meaning: 'กลุ่มคำ/วลี' }],
        explanation: 'ตอบ C (my new blue bag) เพราะเรียงคำนำหน้าเจ้าของ + คำบอกลักษณะ + คำนามหลักขวาสุดถูกต้อง',
        choiceBreakdowns: [
          'ผิด เพราะเรียงกลับด้านแบบภาษาไทย',
          'ผิด เพราะวางคำนาม bag ไว้หน้าคำขยาย',
          'ถูกต้อง! my + new + blue + bag',
          'ผิด เพราะต้องวาง my ไว้หน้าคำคุณศัพท์',
        ],
      }),
      makeStarterQuestion({
        id: 'u503-p2',
        questionNumber: 2,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 4 ข้อที่ 2',
        prompt: 'Which pair is a correct OPPOSITE pair (คู่คำความหมายตรงข้าม)?',
        promptTranslation: 'คู่คำใดมีความหมายตรงข้ามกันถูกต้อง?',
        choices: ['big — large', 'fast — slow', 'new — clean', 'hot — happy'],
        correctIndex: 1,
        clueText: 'fast = เร็ว ตรงข้ามกับ slow = ช้า',
        howToApproach: ['big กับ large ความหมายคล้ายกัน (ใหญ่)', 'fast (เร็ว) ตรงข้ามกับ slow (ช้า)'],
        mustKnowRule: 'จำคำคุณศัพท์เป็นคู่ตรงข้าม (big/small, fast/slow, hot/cold, easy/hard)',
        essentialVocab: [{ term: 'opposite', partOfSpeech: 'คำนาม/คุณศัพท์', meaning: 'ตรงข้ามกัน' }],
        explanation: 'ตอบ B (fast — slow) เป็นคู่คำตรงข้ามที่ถูกต้อง (เร็ว ↔ ช้า)',
        choiceBreakdowns: [
          'ผิด เพราะ big และ large แปลว่าใหญ่เหมือนกัน',
          'ถูกต้อง! fast (เร็ว) ตรงข้ามกับ slow (ช้า)',
          'ผิด เพราะ new (ใหม่) ตรงข้ามกับ old (เก่า)',
          'ผิด เพราะ hot (ร้อน) ตรงข้ามกับ cold (เย็น)',
        ],
      }),
      makeStarterQuestion({
        id: 'u503-p3',
        questionNumber: 3,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 4 ข้อที่ 3',
        prompt: 'Which phrase uses the verb "listen" with its natural partner word?',
        promptTranslation: 'วลีใดใช้กริยา "listen" คู่กับคำบุพบทประจำตัวได้ถูกต้อง?',
        choices: ['listen music', 'listen to music', 'listen at music', 'listen in music'],
        correctIndex: 1,
        clueText: 'จำคำเป็นก้อน: listen ต้องมีคำว่า to นำหน้าสิ่งที่ฟังเสมอ',
        howToApproach: ['listen + to + สิ่งที่ฟัง (listen to music / listen to the teacher)'],
        mustKnowRule: 'listen to + สิ่งที่ฟัง (ต้องมี to เสมอ ห้ามละ)',
        essentialVocab: [{ term: 'listen to', partOfSpeech: 'กลุ่มคำกริยา', meaning: 'ฟัง (ต้องมี to ตามเสมอ)' }],
        explanation: 'ตอบ B (listen to music) เพราะ listen ต้องคู่กับ to เมื่อมีสิ่งที่ฟังตามหลัง',
        choiceBreakdowns: [
          'ผิด เพราะลืมคำว่า to หลัง listen',
          'ถูกต้อง! listen to music',
          'ผิด เพราะไม่ใช้ at หลัง listen',
          'ผิด เพราะไม่ใช้ in หลัง listen',
        ],
      }),
      makeStarterQuestion({
        id: 'u503-p4',
        questionNumber: 4,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 4 ข้อที่ 4',
        prompt: 'Adding "-er" to the verb "teach" makes "teacher". What does "reader" mean?',
        promptTranslation: 'การเติม -er หลังคำว่า teach (สอน) ได้คำว่า teacher (ผู้สอน/ครู) แล้วคำว่า "reader" แปลว่าอะไร?',
        choices: ['A person who reads (ผู้อ่าน)', 'A small red book', 'To read very fast', 'A quiet library'],
        correctIndex: 0,
        clueText: 'กริยา + -er มักแปลว่า "ผู้ทำสิ่งนั้น"',
        howToApproach: ['read = อ่าน → reader = ผู้อ่าน (เหมือน play → player, sing → singer)'],
        mustKnowRule: 'กริยา + -er = คนที่ทำสิ่งนั้น (teach → teacher, read → reader, sing → singer)',
        essentialVocab: [{ term: 'reader', partOfSpeech: 'คำนาม', meaning: 'ผู้อ่าน' }],
        explanation: 'ตอบ A เพราะ read + -er แปลว่า ผู้อ่าน',
        choiceBreakdowns: [
          'ถูกต้อง! read (อ่าน) + -er = ผู้อ่าน',
          'ผิด ไม่ได้แปลว่าหนังสือ',
          'ผิด เพราะ reader เป็นคำนาม ไม่ใช่กริยา',
          'ผิด ไม่ได้แปลว่าห้องสมุด',
        ],
      }),
      makeStarterQuestion({
        id: 'u503-p5',
        questionNumber: 5,
        sourceTag: 'แบบฝึกหัดท้ายบทที่ 4 ข้อที่ 5',
        prompt: 'Which Sight Word is pronounced /sed/ (ออกเสียงสั้นว่า "เซด")?',
        promptTranslation: 'คำพบบ่อย (Sight Word) คำใดออกเสียงสั้นว่า "เซด"?',
        choices: ['sad', 'said', 'side', 'seed'],
        correctIndex: 1,
        clueText: 'คำอดีตของ say (พูด) สะกดว่า s-a-i-d แต่ออกเสียงสั้นว่า "เซด"',
        howToApproach: ['sad = แซด, side = ไซด์, seed = ซีด, said = เซด'],
        mustKnowRule: 'said (ช่องที่ 2 ของ say) เป็นคำ Sight Word ที่ออกเสียงสั้นว่า "เซด" (/sed/)',
        essentialVocab: [{ term: 'said', partOfSpeech: 'คำกริยา (อดีต)', meaning: 'พูดแล้ว (อ่านว่า เซด)' }],
        explanation: 'ตอบ B (said) ซึ่งเป็น Sight Word ที่สะกดด้วย ai แต่ออกเสียงสั้นว่า "เซด"',
        choiceBreakdowns: [
          'ผิด เพราะ sad อ่านว่า แซด (เศร้า)',
          'ถูกต้อง! said อ่านว่า เซด (พูดแล้ว)',
          'ผิด เพราะ side อ่านว่า ไซด์ (ด้าน/ข้าง)',
          'ผิด เพราะ seed อ่านว่า ซีด (เมล็ดพันธุ์)',
        ],
      }),
    ],
    realOnetQuestions: [
      makeStarterQuestion({
        id: 'u503-e1',
        questionNumber: 1,
        sourceTag: 'ฝึกประยุกต์ท้ายบทที่ 4 ข้อที่ 1',
        prompt: 'Complete the sentence with a natural English phrase: "I always ______ before bed."',
        promptTranslation: 'เติมกลุ่มคำภาษาอังกฤษที่เป็นธรรมชาติให้สมบูรณ์: "ฉันมักจะ ______ ก่อนนอนเสมอ"',
        choices: ['read a book', 'book a read', 'open a sleep', 'eat a water'],
        correctIndex: 0,
        clueText: 'เลือกกลุ่มคำกริยา + กรรมที่ถูกต้องตามธรรมชาติภาษาอังกฤษ',
        howToApproach: ['read a book (อ่านหนังสือ) เป็นคู่คำธรรมชาติและเหมาะกับเวลาก่อนนอน'],
        mustKnowRule: 'จำกริยาคู่กับกรรมที่ใช้จริง (read a book, drink water, go to bed)',
        essentialVocab: [{ term: 'before bed', partOfSpeech: 'วลีบอกเวลา', meaning: 'ก่อนเข้านอน' }],
        explanation: 'ตอบ A (read a book) เพราะเป็นกลุ่มคำกริยาที่ถูกต้องและเป็นธรรมชาติ',
        choiceBreakdowns: [
          'ถูกต้อง! read a book = อ่านหนังสือ',
          'ผิด เพราะเรียงสลับตำแหน่งคำนามกับกริยา',
          'ผิด เพราะไม่ใช้ open กับ sleep',
          'ผิด เพราะน้ำใช้ drink ไม่ใช่ eat',
        ],
      }),
      makeStarterQuestion({
        id: 'u503-e2',
        questionNumber: 2,
        sourceTag: 'ฝึกประยุกต์ท้ายบทที่ 4 ข้อที่ 2',
        prompt: 'Which study method helps Thai learners remember new English words longest?',
        promptTranslation: 'วิธีเรียนคำศัพท์แบบใดช่วยให้ผู้เรียนไทยจำคำศัพท์ใหม่ได้นานที่สุดตามงานวิจัย?',
        choices: [
          'Cramming 100 isolated words the night before a test',
          'Learning words in short phrases and reviewing them on Day 1, Day 3, and Day 7',
          'Reading the dictionary from A to Z without examples',
          'Never saying the words aloud',
        ],
        correctIndex: 1,
        clueText: 'ทบทวนแบบเว้นระยะ (Spaced Repetition) + จำเป็นกลุ่มคำ (Chunking)',
        howToApproach: ['งานวิจัยยืนยันว่าการจำคำในกลุ่มคำ/ประโยคและทบทวนเว้นระยะให้ผลดีที่สุด'],
        mustKnowRule: 'จำคำเป็นกลุ่มคำ (Chunks) + ทบทวนแบบเว้นระยะ (Day 1 → 3 → 7 → 14)',
        essentialVocab: [{ term: 'review', partOfSpeech: 'คำกริยา', meaning: 'ทบทวน' }],
        explanation: 'ตอบ B เพราะการจำคำพร้อมกลุ่มคำและทบทวนแบบเว้นระยะช่วยสร้างความจำระยะยาวได้ดีที่สุด',
        choiceBreakdowns: [
          'ผิด การอัดจำคืนเดียวทำให้ลืมเร็วมาก',
          'ถูกต้อง! ตรงกับหลัก Chunking และ Spaced Repetition',
          'ผิด การท่องเรียง A–Z ไม่มีบริบททำให้ดึงไปใช้ไม่เป็น',
          'ผิด การออกเสียงช่วยเสริมความจำทางหูและปาก',
        ],
      }),
      makeStarterQuestion({
        id: 'u503-e3',
        questionNumber: 3,
        sourceTag: 'ฝึกประยุกต์ท้ายบทที่ 4 ข้อที่ 3',
        prompt: 'Choose the sentence where every word and phrase is in natural English order.',
        promptTranslation: 'เลือกประโยคที่เรียงคำและกลุ่มคำเป็นธรรมชาติภาษาอังกฤษถูกต้องทั้งหมด',
        choices: [
          'This is a book English good.',
          'This is a good English book.',
          'Is this good a book English.',
          'A good book English this is.',
        ],
        correctIndex: 1,
        clueText: 'This is + a + คำบอกลักษณะ (good) + คำขยายชนิด (English) + คำนามหลัก (book)',
        howToApproach: ['วางคำนามหลัก book ไว้ขวาสุด และวาง a good English ไว้ด้านหน้า'],
        mustKnowRule: 'This is + a/an + คำบอกลักษณะ + คำนามหลัก',
        essentialVocab: [{ term: 'natural order', partOfSpeech: 'กลุ่มคำนาม', meaning: 'ลำดับคำที่เป็นธรรมชาติ' }],
        explanation: 'ตอบ B (This is a good English book.) เรียงลำดับกลุ่มคำนามได้ถูกต้องสมบูรณ์',
        choiceBreakdowns: [
          'ผิด เพราะวางคำขยายไว้หลัง book แบบภาษาไทย',
          'ถูกต้อง! This is a good English book.',
          'ผิด เพราะเรียงสลับตำแหน่งไม่ถูกโครงสร้าง',
          'ผิด เพราะเอาคำนามขึ้นก่อนและเรียงขยายผิดตำแหน่ง',
        ],
      }),
    ],
    dualModePlan: makeStarterPlan({
      unitNumber: 503,
      cheatSheetId: 'alphabet-phonics-decoding',
      hookPrompt: 'โชว์ประโยคสั้น "This is a good book." แล้วชี้ให้ดูว่าทุกคำในประโยคนี้มาจากกลุ่มคำความถี่สูง 100 คำแรกทั้งหมด!',
      quickCheckQuestions: ['ทำไมการจำคำเป็นกลุ่มคำ (a red pen) จึงดีกว่าจำคำเดี่ยว?', 'คำว่า said และ friend ออกเสียงอย่างไร?'],
      focusSlideHint: 'เน้นการประกอบคำ 3 ชิ้นเป็นกลุ่มคำนาม และจำ Sight Words ที่พบบ่อยที่สุด',
      notebookSummaryTarget: 'จด 6 คู่คำตรงข้าม, 6 กลุ่มคำกริยาชีวิตจริง, และ Sight Words 10 คำลงสมุด',
      productionGoal: 'สร้างกลุ่มคำของตัวเอง 5 กลุ่ม (เช่น my warm tea, a quiet room) แล้วนำไปต่อหลัง "I like..." หรือ "I have..."',
      peerCheckPrompt: 'เช็กว่าคำนามหลักอยู่ขวาสุดของกลุ่มคำ และไม่ลืม a/an/my หน้าคำนามนับได้ 1 ชิ้น',
      exitTicketPrompt: 'แต่งประโยคจากคำความถี่สูง 1 ประโยคที่มีกลุ่มคำอย่างน้อย 1 ก้อน (เช่น I have a new blue pen.)',
      summaryTakeaway: 'ต่อคำเดี่ยวเป็นกลุ่มคำ 2–3 คำให้คล่อง จะกลายเป็นสะพานพาเข้าสู่การแต่งประโยคในบทถัดไปได้อย่างง่ายดาย',
    }),
  },
];
