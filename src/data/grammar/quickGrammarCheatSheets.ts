// QUICK GRAMMAR CHEAT SHEETS (คัมภีร์ข้างกาย — ภาษาไทยเป็นหลัก ยกตัวอย่างเต็มประโยค จัดเรียงแนวตั้งอ่านง่าย)

import type {
  BibleMasteryStage,
  CheatSheetCategory,
  CheatSheetExtraExample,
  CheatSheetRow,
  CheatSheetSection,
  CheatSheetThaiContrast,
  CheatSheetTrap,
  CheatSheetWorkedStep,
  QuickGrammarCheatSheet,
} from './cheatSheetTypes.ts';
import { PARTS_OF_SPEECH_BIBLE_SHEET } from './grammarBiblePartsOfSpeech.ts';
import { SENTENCE_SYNTAX_BIBLE_SHEET } from './grammarBibleSyntax.ts';
import { TENSES_12_BIBLE_SHEET } from './grammarBibleTenses.ts';
import { C1_MASTERY_BIBLE_SHEETS } from './grammarBibleC1Mastery.ts';
import {
  ALPHABET_PHONICS_BIBLE_SHEET,
  C2_PROFICIENCY_BIBLE_SHEET,
} from './grammarBibleBookEnds.ts';
import { applyGrammarBibleEnrichment } from './grammarBibleEnrichments.ts';
import { expandGrammarAbbreviations } from './plainThaiFormatter.ts';

export type {
  BibleMasteryStage,
  CheatSheetCategory,
  CheatSheetExtraExample,
  CheatSheetRow,
  CheatSheetSection,
  CheatSheetThaiContrast,
  CheatSheetTrap,
  CheatSheetWorkedStep,
  QuickGrammarCheatSheet,
};

export const CHEAT_SHEET_CATEGORIES: { key: 'all' | CheatSheetCategory; label: string }[] = [
  { key: 'all', label: 'ทั้งหมด (25 บท)' },
  { key: 'foundation', label: 'A–Z • พื้นฐานคำ & โครงสร้าง (6)' },
  { key: 'verbs_tenses', label: 'กริยา • 12 กาล (5)' },
  { key: 'onet_core', label: 'แกนหลัก ม.ต้น & O-NET (5)' },
  { key: 'b2_advanced', label: 'ต่อยอด ม.ปลาย / B2 (5)' },
  { key: 'c1_mastery', label: 'ระดับเชี่ยวชาญ C1 (3)' },
  { key: 'c2_proficiency', label: 'สูงสุด CEFR C2 (1)' },
];

export const BIBLE_STAGE_FILTERS: Array<{ key: 'all' | BibleMasteryStage; label: string }> = [
  { key: 'all', label: 'ทุกระดับ (A–Z → C2)' },
  { key: 1, label: 'ภาค 1–2 พื้นฐาน (Pre-A1–A1)' },
  { key: 3, label: 'ภาค 3 สื่อสารคล่อง (A2)' },
  { key: 4, label: 'ภาค 4 ประโยคซับซ้อน (B1)' },
  { key: 5, label: 'ภาค 5 วิชาการ (B2)' },
  { key: 6, label: 'ภาค 6 เชี่ยวชาญ (C1)' },
  { key: 7, label: 'ภาค 7 สูงสุด (C2)' },
];

const RAW_GRAMMAR_CHEAT_SHEETS: QuickGrammarCheatSheet[] = [
  // ═════════════════════════════════════════════════════════════════════════
  // หมวดที่ 1: ตัวอักษร A–Z, พื้นฐานคำ, โครงสร้างประโยค, คำนาม, พหูพจน์, สรรพนาม
  // ═════════════════════════════════════════════════════════════════════════
  ALPHABET_PHONICS_BIBLE_SHEET,
  PARTS_OF_SPEECH_BIBLE_SHEET,
  SENTENCE_SYNTAX_BIBLE_SHEET,

  {
    id: 'nouns-countable',
    category: 'foundation',
    title: 'Countable & Uncountable Nouns (คำนามนับได้ / นับไม่ได้ & คำบอกปริมาณ)',
    shortTitle: 'นามนับได้ / ไม่ได้',
    icon: '🍎',
    badge: 'พื้นฐานสำคัญ',
    summaryFormula:
      '• นับได้ (หลายชิ้น): ใช้ many (มาก) / a few (มีบ้างเล็กน้อย) / few (แทบไม่มี)\n• นับไม่ได้ (เอกพจน์เสมอ): ใช้ much (มาก) / a little (มีบ้าง) / little (แทบไม่มี)\n• ใช้ได้ทั้ง 2 แบบ: some (บอกเล่า) / any (ปฏิเสธ-คำถาม) / a lot of (มาก)',
    memoryTip:
      'คำนามนับไม่ได้ยอดฮิต (advice, information, equipment, news, homework, money) ห้ามใส่ a/an และห้ามเติม -s เด็ดขาด ใช้คู่กับ is / was เสมอ!',
    sections: [
      {
        heading: '1. แยกให้ออก: คำนามนับได้ vs คำนามนับไม่ได้',
        color: 'blue',
        rows: [
          {
            label: 'คำนามนับได้ (Countable Nouns)',
            rule: 'นับเป็น 1 ชิ้น, 2 ชิ้น, 3 ชิ้นได้\n• มี 1 ชิ้น ใช้ a / an นำหน้า (เช่น a book)\n• มีมากกว่า 1 ชิ้น เติม -s / -es (เช่น three books)',
            example: 'There are three English books and one notebook on the desk.',
            translation: 'มีหนังสือภาษาอังกฤษ 3 เล่มและสมุดโน้ต 1 เล่มวางอยู่บนโต๊ะ',
          },
          {
            label: 'คำนามนับไม่ได้ (Uncountable Nouns)',
            rule: 'เป็นของเหลว ผง มวลรวม หรือเรื่องนามธรรม:\nwater (น้ำ), milk (นม), rice (ข้าว), money (เงิน), time (เวลา),\ninformation (ข้อมูล), advice (คำแนะนำ), equipment (อุปกรณ์),\nnews (ข่าว), homework (การบ้าน), furniture (เฟอร์นิเจอร์)',
            example: 'The newly opened science lab has modern computer equipment.',
            translation: 'ห้องวิทยาศาสตร์ที่เปิดใหม่มีอุปกรณ์คอมพิวเตอร์ที่ทันสมัย (equipment ห้ามเติม -s เด็ดขาด!)',
          },
        ],
      },
      {
        heading: '2. คำบอกปริมาณที่ใช้คู่กัน (เรียงทีละบรรทัดอ่านง่าย)',
        color: 'emerald',
        rows: [
          {
            label: 'many / a few / few (ใช้กับคำนามนับได้พหูพจน์ เท่านั้น)',
            rule: '• many = มาก\n• a few = มีอยู่บ้างเล็กน้อย (พอใช้)\n• few = น้อยมากจนแทบไม่มีเลย',
            example: 'There are only a few students studying in the library right now.',
            translation: 'มีนักเรียนเพียงไม่กี่คนกำลังอ่านหนังสืออยู่ในห้องสมุดตอนนี้ (students นับได้เติม -s ใช้ a few)',
          },
          {
            label: 'much / a little / little (ใช้กับคำนามนับไม่ได้ เท่านั้น)',
            rule: '• much = มาก\n• a little = มีอยู่บ้างเล็กน้อย (พอใช้)\n• little = น้อยมากจนแทบไม่มีเลย',
            example: 'I do not have much money left in my wallet today.',
            translation: 'วันนี้ฉันมีเงินเหลืออยู่ในกระเป๋าสตางค์ไม่มากนัก (money นับไม่ได้ใช้ much)',
          },
          {
            label: 'some / any / a lot of (ใช้ได้ทั้งคำนามนับได้และนับไม่ได้)',
            rule: '• some = บ้าง (ใช้ในประโยคบอกเล่า / ขอร้อง)\n• any = บ้าง/เลย (ใช้ในประโยคปฏิเสธ / คำถาม)\n• a lot of = จำนวนมาก',
            example: 'Do you have any good advice for the O-NET exam? Yes, I have some.',
            translation: 'คุณมีคำแนะนำดีๆ สำหรับการสอบ O-NET บ้างไหม? มีครับ ฉันมีอยู่บ้าง',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ The teacher gave me many advices and an information.',
        right: '✅ The teacher gave me much advice and some information.',
        why: 'advice และ information เป็นคำนามนับไม่ได้ ห้ามเติม -s และห้ามใส่ a/an นำหน้า',
      },
    ],
  },

  {
    id: 'nouns-plural',
    category: 'foundation',
    title: 'Singular & Plural Nouns (เปลี่ยนเอกพจน์ เป็น พหูพจน์ ทั้งปกติและเปลี่ยนรูป)',
    shortTitle: 'เอกพจน์-พหูพจน์',
    icon: '📚',
    badge: 'พื้นฐานสำคัญ',
    summaryFormula:
      '• ทั่วไปเติม -s\n• ลงท้าย s, ss, sh, ch, x, z เติม -es\n• พยัญชนะ + y เปลี่ยน y เป็น -ies\n• คำเปลี่ยนรูปพิเศษ ต้องจำ (child ➔ children, person ➔ people)',
    memoryTip:
      'คำนามที่มีรูปเอกพจน์กับพหูพจน์เหมือนกันเป๊ะ (ห้ามเติม -s): sheep (แกะ), deer (กวาง), fish (ปลา), series (ซีรีส์)',
    sections: [
      {
        heading: '1. กฎการเติม -s / -es / -ies / -ves',
        color: 'blue',
        rows: [
          {
            label: 'แบบที่ 1 : เติม -s ท้ายคำได้เลย (คำนามทั่วไป)',
            rule: 'ใช้กับคำนามทั่วไป และคำที่ลงท้ายด้วยสระ (a, e, i, o, u) + y:\n• book ➔ books (หนังสือหลายเล่ม)\n• boy ➔ boys (เด็กชายหลายคน)',
            example: 'All students must return their library books before Friday.',
            translation: 'นักเรียนทุกคนต้องคืนหนังสือห้องสมุดก่อนวันศุกร์',
          },
          {
            label: 'แบบที่ 2 : เติม -es (ลงท้ายด้วย s, ss, sh, ch, x, z, และ o บางคำ)',
            rule: '• bus ➔ buses (รถเมล์)\n• class ➔ classes (ชั้นเรียน)\n• watch ➔ watches (นาฬิกา)\n• box ➔ boxes (กล่อง)\n• tomato ➔ tomatoes (มะเขือเทศ)',
            example: 'She bought two boxes of fresh tomatoes at the market.',
            translation: 'เธอซื้อมะเขือเทศสดสองกล่องจากตลาด',
          },
          {
            label: 'แบบที่ 3 : ลงท้ายด้วยพยัญชนะ + y ➔ ตัด y ทิ้งแล้วเติม -ies',
            rule: '• city ➔ cities (เมือง)\n• baby ➔ babies (ทารก)\n• story ➔ stories (เรื่องราว)\n• category ➔ categories (หมวดหมู่)',
            example: 'Bangkok is one of the largest cities in Southeast Asia.',
            translation: 'กรุงเทพฯ เป็นหนึ่งในเมืองที่ใหญ่ที่สุดในเอเชียตะวันออกเฉียงใต้ (หลัง one of the... ต้องเป็นพหูพจน์ cities)',
          },
          {
            label: 'แบบที่ 4 : ลงท้ายด้วย f / fe ➔ เปลี่ยนเป็น -ves',
            rule: '• knife ➔ knives (มีด)\n• leaf ➔ leaves (ใบไม้)\n• life ➔ lives (ชีวิต)',
            example: 'Yellow leaves are falling from the old trees in November.',
            translation: 'ใบไม้สีเหลืองกำลังร่วงหล่นจากต้นไม้เก่าแก่ในเดือนพฤศจิกายน',
          },
        ],
      },
      {
        heading: '2. คำนามเปลี่ยนรูปพิเศษ (ออกสอบบ่อย ต้องจำแยกเป็นบรรทัด!)',
        color: 'amber',
        rows: [
          {
            label: 'กลุ่มเปลี่ยนสระหรือเปลี่ยนคำใหม่ (ห้ามเติม -s!)',
            rule: '• man ➔ men (ผู้ชาย)\n• woman ➔ women (ผู้หญิง)\n• child ➔ children (เด็กๆ)\n• person ➔ people (ผู้คน)\n• tooth ➔ teeth (ฟัน)\n• foot ➔ feet (เท้า)\n• mouse ➔ mice (หนู)',
            example: 'Younger people were more likely to own a smartphone in 2016.',
            translation: 'ผู้คนที่มีอายุน้อยกว่ามีแนวโน้มจะเป็นเจ้าของสมาร์ตโฟนมากกว่าในปี 2016',
          },
          {
            label: 'กลุ่มคงรูปเดิม (มีหลายตัวก็ไม่ต้องเติม -s!)',
            rule: '• sheep ➔ sheep (แกะ)\n• deer ➔ deer (กวาง)\n• fish ➔ fish (ปลา)\n• series ➔ series (ชุด/ซีรีส์)',
            example: 'My uncle raises twenty sheep on his small farm in Chiang Mai.',
            translation: 'คุณลุงของฉันเลี้ยงแกะ 20 ตัวไว้ที่ฟาร์มเล็กๆ ในเชียงใหม่',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ There are five childs and ten sheeps in the picture.',
        right: '✅ There are five children and ten sheep in the picture.',
        why: 'child เปลี่ยนรูปเป็น children และ sheep ใช้รูปเดิมทั้งเอกพจน์และพหูพจน์ ห้ามเติม -s เด็ดขาด',
      },
    ],
  },

  {
    id: 'pronouns',
    category: 'foundation',
    title: 'Pronouns ครบทั้ง 5 ช่อง (คำสรรพนาม: ประธาน, กรรม, เจ้าของ, สะท้อนตัวเอง)',
    shortTitle: 'Pronouns (5 ช่อง)',
    icon: '👥',
    badge: 'พื้นฐานสำคัญ',
    summaryFormula:
      '• หน้ากริยา ➔ ใช้รูปประธาน (I, we, they, he, she)\n• หลังกริยา / หลังคำบุพบท ➔ ใช้รูปกรรม (me, us, them, him, her)\n• หน้าคำนาม ➔ ใช้แสดงความเป็นเจ้าของ (my, our, their, his, her)',
    memoryTip:
      'หลังคำกริยา (ask, give, tell) และหลังคำบุพบท (about, between, for, with) ต้องใช้รูปกรรม (me, us, them, him, her) เสมอ ห้ามใช้ I / he / she!',
    sections: [
      {
        heading: '1. เทียบหน้าที่สรรพนามครบทั้ง 5 แบบ (เรียงทีละแถวอ่านง่าย)',
        color: 'purple',
        rows: [
          {
            label: 'ช่องที่ 1 : รูปประธาน (วางไว้หน้าคำกริยา)',
            rule: 'I (ฉัน)  |  You (คุณ)  |  We (พวกเรา)  |  They (พวกเขา)  |  He (เขา)  |  She (เธอ)  |  It (มัน)',
            example: 'They asked me to pay more attention to my studies.',
            translation: 'พวกเขาขอให้ฉันตั้งใจเรียนมากขึ้น (They อยู่หน้ากริยา asked)',
          },
          {
            label: 'ช่องที่ 2 : รูปกรรม (วางหลังคำกริยา หรือ หลังคำบุพบท)',
            rule: 'me (ฉัน)  |  you (คุณ)  |  us (พวกเรา)  |  them (พวกเขา)  |  him (เขา)  |  her (เธอ)  |  it (มัน)',
            example: 'My mom and dad are worried about me spending so much time running.',
            translation: 'พ่อแม่กังวลเกี่ยวกับตัวฉันที่ใช้เวลาวิ่งมากเกินไป (หลังคำบุพบท about ต้องใช้ me)',
          },
          {
            label: 'ช่องที่ 3 : แสดงความเป็นเจ้าของ (ต้องมีคำนามตามหลัง)',
            rule: 'my + คำนาม\nyour + คำนาม\nour + คำนาม\ntheir + คำนาม\nhis + คำนาม\nher + คำนาม\nits + คำนาม',
            example: 'I understand their concern about my school grades.',
            translation: 'ฉันเข้าใจความกังวลของพวกเขาเกี่ยวกับผลการเรียนของฉัน (their อยู่หน้าคำนาม concern)',
          },
          {
            label: 'ช่องที่ 4 : แสดงความเป็นเจ้าของแบบอยู่เดี่ยวๆ (ไม่ต้องมีคำนามต่อท้าย)',
            rule: 'mine (ของฉัน)  |  yours (ของคุณ)  |  ours (ของพวกเรา)  |  theirs (ของพวกเขา)  |  his (ของเขา)  |  hers (ของเธอ)',
            example: 'You can use this pen because it is mine.',
            translation: 'คุณใช้ปากกาด้ามนี้ได้เลย เพราะมันเป็นของฉัน (mine วางจบประโยคได้ไม่ต้องมีคำว่า pen ตามหลัง)',
          },
          {
            label: 'ช่องที่ 5 : สรรพนามสะท้อนตัวเอง (แปลว่า ...ด้วยตนเอง)',
            rule: '• myself (ตัวฉันเอง)\n• yourself / yourselves (ตัวคุณเอง)\n• ourselves (ตัวพวกเราเอง)\n• themselves (ตัวพวกเขาเอง)\n• himself (ตัวเขาเอง)\n• herself (ตัวเธอเอง)\n• itself (ตัวมันเอง)',
            example: 'Yesterday I prepared myself for the charity run at the park.',
            translation: 'เมื่อวานนี้ฉันเตรียมตัวฉันเองให้พร้อมสำหรับงานวิ่งการกุศลที่สวนสาธารณะ (O-NET 2565 ข้อ 24)',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ This secret is between you and I. / This dictionary is my.',
        right: '✅ This secret is between you and me. / This dictionary is mine.',
        why: 'หลังบุพบท between ต้องใช้กรรม (me) และเมื่อไม่มีคำนามตามหลัง ต้องใช้ mine (ไม่ใช่ my)',
      },
    ],
  },

  // ═════════════════════════════════════════════════════════════════════════
  // หมวดที่ 2: กริยา, MODALS, 12 TENSES, IRREGULAR VERBS, VOICE (VERBS & TENSES)
  // ═════════════════════════════════════════════════════════════════════════
  TENSES_12_BIBLE_SHEET,

  {
    id: 'modals-sva',
    category: 'verbs_tenses',
    title: 'Modal Verbs ครบทุกตัว + กฎประธานสอดคล้องกับกริยา',
    shortTitle: 'กริยาช่วย & ประธาน',
    icon: '⚙️',
    badge: 'ครบทุกตัว + พื้นฐาน',
    summaryFormula:
      '• หลังคำกริยาช่วยทุกตัว (can, must, should, will, might, had better, used to) ต้องตามด้วย กริยาช่อง 1 รูปปกติ ไม่ผัน ห้ามเติม s/ed/ing!\n• ถ้าประธานถูกกระทำ ใช้: กริยาช่วย + be + กริยาช่อง 3',
    memoryTip:
      'กริยาช่วยห้ามเติม -s ท้ายคำ (ห้ามเขียน musts / cans) และห้ามใส่ to ต่อท้าย (ยกเว้น have to / ought to / used to ที่มี to ในตัวอยู่แล้ว)',
    sections: [
      {
        heading: '1. กริยาช่วยครบทุกตัว แยกตามความหมายและการใช้งาน',
        color: 'blue',
        rows: [
          {
            label: 'can / could / be able to (ความสามารถ และ ขออนุญาต)',
            rule: '• can = สามารถทำได้ (ปัจจุบัน)\n• could = สามารถทำได้ (อดีต) หรือ ใช้ขอร้องแบบสุภาพมาก',
            example: 'Participants can register for the English club from November 1st onward.',
            translation: 'ผู้เข้าร่วมสามารถลงทะเบียนเข้าชมรมภาษาอังกฤษได้ตั้งแต่วันที่ 1 พฤศจิกายนเป็นต้นไป',
          },
          {
            label: 'may / might (การขออนุญาต และ คาดเดาว่า "อาจจะ...")',
            rule: '• may = ขออนุญาตอย่างสุภาพ หรือ อาจจะ (มีโอกาสเกิด)\n• might = อาจจะ (ไม่ค่อยมั่นใจ น้อยกว่า may)',
            example: 'Take an umbrella with you because it might rain this afternoon.',
            translation: 'พกร่มไปด้วยนะ เพราะช่วงบ่ายวันนี้ฝนอาจจะตกก็ได้',
          },
          {
            label: 'must / have to (ความจำเป็นและข้อบังคับ = "ต้อง / จำเป็นต้อง")',
            rule: '• must = ต้องทำ (บังคับเด็ดขาด) • mustn\'t = ห้ามทำเด็ดขาด!\n• have to = จำเป็นต้องทำ • don\'t have to = ไม่จำเป็นต้องทำ (ไม่บังคับ)',
            example: 'All official registration forms must be returned to the advisor before five o\'clock.',
            translation: 'แบบฟอร์มลงทะเบียนทั้งหมดต้องถูกส่งคืนให้อาจารย์ที่ปรึกษาก่อนเวลา 5 โมงเย็น (ต้อง + ถูกส่งคืน)',
          },
          {
            label: 'should / ought to / had better (คำแนะนำ = "ควรจะ...")',
            rule: '• should / ought to = ควรจะ...\n• had better = ควรจะ...ดีกว่า (เชิงเตือนว่าถ้าไม่ทำอาจเกิดผลเสีย)',
            example: 'You had better check your answers carefully before submitting the exam.',
            translation: 'คุณควรตรวจเช็กคำตอบให้รอบคอบก่อนส่งกระดาษคำตอบจะดีกว่า',
          },
          {
            label: 'will / would / would rather (อนาคต และ ความต้องการ)',
            rule: '• will = จะ (อนาคต)\n• would = จะ (สุภาพ)\n• would rather + กริยาช่อง 1 + than = อยากจะ...มากกว่า...',
            example: 'She would rather read history books at home than go to a crowded mall.',
            translation: 'เธออยากอ่านหนังสือประวัติศาสตร์อยู่บ้านมากกว่าไปเดินห้างที่มีคนเยอะ',
          },
          {
            label: 'used to (เคยทำเป็นประจำในอดีต — ปัจจุบันเลิกทำแล้ว)',
            rule: '• used to + กริยาช่อง 1 = เคยทำในอดีต\n• (ระวังสับสน: be used to + คำกริยาเติม -ing = คุ้นเคยกับ...)',
            example: 'My father used to live in Chiang Mai before he moved to Bangkok.',
            translation: 'คุณพ่อของฉันเคยอาศัยอยู่ที่เชียงใหม่ก่อนที่ท่านจะย้ายมากรุงเทพฯ',
          },
        ],
      },
      {
        heading: '2. ประธานเอกพจน์ vs พหูพจน์ (เลือก is / are และกริยาเติม -s ให้ถูก)',
        color: 'emerald',
        rows: [
          {
            label: 'ประธาน 1 คน / 1 สิ่ง (He, She, It, นามไม่เติม -s, คำนามนับไม่ได้, Each/Everyone)',
            rule: '• ปัจจุบันใช้คู่กับ: is / has / does / คำกริยาเติม -s หรือ -es\n• อดีตใช้คู่กับ: was',
            example: 'Each actor\'s performance is believable and very impressive.',
            translation: 'การแสดงของนักแสดงแต่ละคนมีความสมจริงและน่าประทับใจมาก (performance มี 1 เดียว ใช้ is)',
          },
          {
            label: 'ประธาน 2 คนขึ้นไป / หลายสิ่ง (We, They, You, นามเติม -s / -es)',
            rule: '• ปัจจุบันใช้คู่กับ: are / have / do / คำกริยาช่อง 1 ไม่เติม -s\n• อดีตใช้คู่กับ: were',
            example: 'The school library windows are cleaned by the cleaning staff every Friday.',
            translation: 'หน้าต่างห้องสมุดโรงเรียนหลายบานถูกทำความสะอาดโดยพนักงานทุกวันศุกร์ (windows หลายบาน ใช้ are)',
          },
          {
            label: 'กฎข้อยกเว้น S-V Agreement ที่ออกสอบบ่อยที่สุด (จำให้ครบ 6 สูตร!)',
            rule: '• 1. The number of + นามพหูพจน์ ➔ กริยาเอกพจน์ (is/has) | A number of + นามพหูพจน์ ➔ กริยาพหูพจน์ (are/have)\n• 2. Either A or B / Neither A nor B / Not only A but also B ➔ ผันตามประธานตัวใกล้ (B)\n• 3. A + with / together with / as well as / along with + B ➔ ผันตามประธานตัวหน้า (A)\n• 4. กริยาขึ้นต้นเป็น Gerund (V-ing) เช่น Reading books... ➔ ถือเป็นเอกพจน์ (is / helps)\n• 5. ชื่อวิชา/ข่าว/โรคที่ลงท้าย -s (Mathematics, Physics, Economics, News) ➔ เอกพจน์เสมอ (is)\n• 6. There is / There are ➔ ผันตามคำนามที่อยู่ "ด้านหลัง" is/are',
            example: 'The number of applicants is rising, while a number of students are waiting outside.',
            translation: 'จำนวนผู้สมัครกำลังเพิ่มขึ้น (เอกพจน์ is) ขณะที่นักเรียนจำนวนหนึ่งกำลังรออยู่ข้างนอก (พหูพจน์ are)',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ Students must to study hard. / He should studies more.',
        right: '✅ Students must study hard. / He should study more.',
        why: 'หลังคำกริยาช่วย (must, should, can, will, might) ห้ามใส่ to และห้ามเติม -s หรือ -ed ที่กริยาเด็ดขาด',
      },
      {
        wrong: '❌ The teacher, along with her students, are attending the conference.',
        right: '✅ The teacher, along with her students, is attending the conference.',
        why: 'เจอ along with / as well as / together with ให้ยึดประธานตัวหน้า (The teacher = เอกพจน์) เป็นหลัก',
      },
      {
        wrong: '❌ You mustn’t wear a uniform on Saturday — it is optional.',
        right: '✅ You don’t have to wear a uniform on Saturday — it is optional.',
        why: 'mustn’t แปลว่า "ห้ามทำเด็ดขาด" ส่วน don’t have to แปลว่า "ไม่จำเป็นต้องทำ" (เลือกทำหรือไม่ทำก็ได้)',
      },
    ],
  },

  {
    id: 'irregular-verbs',
    category: 'verbs_tenses',
    title: 'Irregular Verbs (กริยา 3 ช่องยอดฮิต — จัดเรียงทีละกลุ่มให้อ่านง่าย)',
    shortTitle: 'กริยา 3 ช่อง (Irregular)',
    icon: '🔤',
    badge: 'จำเป็นต่อ Tense & Passive',
    summaryFormula:
      '• ช่อง 1 = ปัจจุบัน  |  ช่อง 2 = อดีต (Past Simple)  |  ช่อง 3 = ใช้หลัง has/have (Perfect) และหลัง is/am/are/was/were/be (ถูกกระทำ)',
    memoryTip:
      'อย่าจำสลับช่อง 2 กับช่อง 3 เด็ดขาด! เช่น wrote (ช่อง 2) กับ written (ช่อง 3) | saw (ช่อง 2) กับ seen (ช่อง 3)',
    sections: [
      {
        heading: 'กลุ่มที่ 1 : หน้าตาเหมือนกันทั้ง 3 ช่อง (จำง่ายที่สุด!)',
        color: 'blue',
        rows: [
          {
            label: 'cut / put / hit / let / set / read',
            rule: '• cut – cut – cut (ตัด)\n• put – put – put (วาง)\n• let – let – let (อนุญาต)\n• set – set – set (ตั้งค่า/จัดฉาก)\n• read – read – read (อ่าน — ช่อง 2 กับ 3 ออกเสียงว่า เรด)\n• cost – cost – cost (ราคา)',
            example: 'This exciting movie is set in Chiang Mai and features dramatic chase scenes.',
            translation: 'ภาพยนตร์สุดระทึกเรื่องนี้มีฉากหลังอยู่ที่เชียงใหม่และมีฉากไล่ล่าที่ตื่นเต้น (set = ช่อง 3)',
          },
        ],
      },
      {
        heading: 'กลุ่มที่ 2 : ช่องที่ 2 กับ ช่องที่ 3 เหมือนกันเป๊ะ',
        color: 'emerald',
        rows: [
          {
            label: 'กลุ่มลงท้าย -t (ส่ง / ใช้ / สร้าง / จับ / สอน / ซื้อ)',
            rule: '• send – sent – sent (ส่ง)\n• spend – spent – spent (ใช้เวลา/ใช้เงิน)\n• build – built – built (สร้าง)\n• catch – caught – caught (จับ/เป็นไข้)\n• teach – taught – taught (สอน)\n• buy – bought – bought (ซื้อ)\n• bring – brought – brought (นำมา)',
            example: 'The mysterious email was sent to all school teachers yesterday morning.',
            translation: 'อีเมลลึกลับถูกส่งไปให้ครูทุกคนเมื่อเช้าวานนี้ (หลัง was ใช้ช่อง 3 คือ sent)',
          },
          {
            label: 'คำอื่นๆ ที่ช่อง 2 กับ 3 เหมือนกัน (หา / มี / ทำ / จ่าย / บอก / ชนะ / ยืน)',
            rule: '• find – found – found (พบ)\n• make – made – made (ทำ)\n• pay – paid – paid (จ่าย/ให้)\n• tell – told – told (บอก)\n• stand – stood – stood (ยืน)',
            example: 'Participants can practice the English language skills they have learned at school.',
            translation: 'ผู้เข้าร่วมสามารถฝึกทักษะภาษาอังกฤษที่พวกเขาได้เรียนมาจากโรงเรียน',
          },
        ],
      },
      {
        heading: 'กลุ่มที่ 3 : เปลี่ยนหน้าตาทั้ง 3 ช่อง (ตัวออกข้อสอบบ่อยมาก!)',
        color: 'rose',
        rows: [
          {
            label: 'เขียน / ให้ / เอาไป / เห็น / ไป / ทำ / กิน',
            rule: '• write – wrote – written (เขียน)\n• give – gave – given (ให้)\n• take – took – taken (เอาไป/ใช้เวลา)\n• see – saw – seen (เห็น)\n• go – went – gone (ไป)\n• do – did – done (ทำ)\n• eat – ate – eaten (กิน)',
            example: 'This movie has the best cinematography that I have ever seen.',
            translation: 'หนังเรื่องนี้มีงานถ่ายภาพที่ดีที่สุดเท่าที่ฉันเคยเห็นมา (หลัง have ใช้ช่อง 3 คือ seen)',
          },
          {
            label: 'เริ่ม / พูด / แตก / รู้ / สวมใส่ / เลือก',
            rule: '• begin – began – begun (เริ่ม)\n• speak – spoke – spoken (พูด)\n• break – broke – broken (พัง/แตก)\n• know – knew – known (รู้จัก)\n• wear – wore – worn (สวมใส่)\n• choose – chose – chosen (เลือก)',
            example: 'English is spoken by millions of people all around the world.',
            translation: 'ภาษาอังกฤษถูกพูดโดยผู้คนหลายล้านคนทั่วโลก (หลัง is ใช้ช่อง 3 คือ spoken)',
          },
        ],
      },
      {
        heading: 'กลุ่มที่ 4 : ช่องที่ 1 กับ ช่องที่ 3 เหมือนกัน',
        color: 'purple',
        rows: [
          {
            label: 'มา / กลายเป็น / วิ่ง',
            rule: '• come – came – come (มา)\n• become – became – become (กลายเป็น)\n• run – ran – run (วิ่ง)',
            example: 'The most significant increases in 2016 came from people aged forty-five to fifty-four.',
            translation: 'การเพิ่มขึ้นที่ชัดเจนที่สุดในปี 2016 มาจากกลุ่มคนอายุ 45 ถึง 54 ปี (อดีตใช้ช่อง 2 คือ came)',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ The letter was wrote yesterday. / This is the best movie I have saw.',
        right: '✅ The letter was written yesterday. / This is the best movie I have seen.',
        why: 'หลัง was (ถูกกระทำ) และหลัง have (ประสบการณ์) ต้องใช้กริยาช่องที่ 3 (written / seen) เท่านั้น',
      },
    ],
  },

  {
    id: 'passive-voice',
    category: 'verbs_tenses',
    title: 'Active vs Passive Voice (ประธานทำเอง vs ประธานถูกกระทำ + ลดรูปขยายนาม)',
    shortTitle: 'Active & Passive Voice',
    icon: '🛡️',
    badge: 'Unit 3 • O-NET 100%',
    summaryFormula:
      '• ทำเอง (Active): ประธาน + คำกริยา\n• ถูกกระทำ (Passive): ประธาน + (is / am / are / was / were / be) + คำกริยาช่องที่ 3\n• ลดรูปขยายคำนาม: คำนาม + คำกริยาช่องที่ 3',
    memoryTip:
      'ถามตัวเองก่อน: "ประธานทำสิ่งนั้นเองได้ไหม?" ถ้าเป็นสิ่งของ/จดหมาย/หน้าต่าง/หนัง (ทำเองไม่ได้) ➔ เลือกที่มี is/are/was/were/be + ช่อง 3 ทันที!',
    relatedUnitNumber: 103,
    sections: [
      {
        heading: '1. ตารางเทียบประโยค "ทำเอง" กับ "ถูกกระทำ" แยกตามเวลา',
        color: 'blue',
        rows: [
          {
            label: 'ปัจจุบัน (Present Simple — เจอ every... / these days)',
            rule: '• ทำเอง: ประธาน + กริยาช่อง 1\n• ถูกกระทำ: ประธาน + is / am / are + กริยาช่อง 3',
            example: 'The school library windows are cleaned by the cleaning staff every Friday afternoon.',
            translation: 'หน้าต่างห้องสมุด (หลายบาน) ถูกทำความสะอาดโดยพนักงานทุกบ่ายวันศุกร์',
          },
          {
            label: 'อดีต (Past Simple — เจอ yesterday / last year / in 2022)',
            rule: '• ทำเอง: ประธาน + กริยาช่อง 2\n• ถูกกระทำ: ประธาน + was / were + กริยาช่อง 3',
            example: 'The mysterious email was sent to all school teachers yesterday morning.',
            translation: 'อีเมลลึกลับ (1 ฉบับ) ถูกส่งไปให้ครูทุกคนเมื่อเช้าวานนี้',
          },
          {
            label: 'อนาคต และ กริยาช่วย (เจอ will / must / can / should)',
            rule: '• ทำเอง: ประธาน + must / will + กริยาช่อง 1\n• ถูกกระทำ: ประธาน + must / will + be + กริยาช่อง 3',
            example: 'The brand-new sports complex will be opened by the city mayor next Monday.',
            translation: 'ศูนย์กีฬาแห่งใหม่จะถูกเปิดโดยนายกเทศมนตรีในวันจันทร์หน้า',
          },
          {
            label: 'Continuous Passive (กำลังถูกกระทำอยู่ — เจอ now / while)',
            rule: '• Present Continuous Passive: S + is / am / are + being + V.3\n• Past Continuous Passive: S + was / were + being + V.3',
            example: 'The school auditorium is being renovated right now, so the meeting was moved.',
            translation: 'หอประชุมโรงเรียนกำลังถูกปรับปรุงอยู่ในตอนนี้ (is being renovated)',
          },
          {
            label: 'Perfect Passive (ถูกกระทำมาแล้ว / ถูกทำเสร็จก่อนแล้ว — เจอ since / already / by)',
            rule: '• Present Perfect Passive: S + have / has + been + V.3\n• Past Perfect Passive: S + had + been + V.3\n• Future Perfect Passive: S + will + have + been + V.3',
            example: 'All exam results have been uploaded to the portal since this morning.',
            translation: 'ผลสอบทั้งหมดถูกอัปโหลดขึ้นระบบแล้วตั้งแต่เมื่อเช้านี้ (have been uploaded)',
          },
        ],
      },
      {
        heading: '2. รูปย่อขยายคำนาม (ลดรูป — ออกข้อสอบจริง O-NET 2568 ข้อ 32!) & กริยาห้ามทำ Passive',
        color: 'purple',
        rows: [
          {
            label: 'คำนาม (สิ่งของ) + คำกริยาช่องที่ 3 (ไม่ต้องใส่ is/was ซ้ำ)',
            rule: 'เมื่อประโยคมีกริยาแท้อยู่แล้ว (เช่นมีคำว่า is) ใช้กริยาช่อง 3 วางหลังคำนามเพื่อแปลว่า "ที่ถูก..." ได้เลย',
            example: 'Mission Impossible is the best action movie released in 2023.',
            translation: 'Mission Impossible คือหนังแอ็กชันที่ดีที่สุด ที่ถูกปล่อยฉายในปี 2023',
          },
          {
            label: 'กลุ่ม Intransitive Verbs ที่ห้ามเปลี่ยนเป็น Passive Voice เด็ดขาด!',
            rule: 'กริยาที่ไม่มีกรรมมารองรับ ห้ามใส่ be + V.3 เด็ดขาด:\n• happen (เกิดขึ้น) • occur (เกิดขึ้น) • take place (เกิดขึ้น)\n• arrive (มาถึง) • appear / disappear (ปรากฏ/หายไป) • die (ตาย) • belong to (เป็นของ)',
            example: 'The earthquake occurred suddenly at 2:00 a.m. last night.',
            translation: 'แผ่นดินไหวเกิดขึ้นอย่างกะทันหันเมื่อคืนตอนตีสอง (ใช้ occurred เท่านั้น ห้ามใช้ was occurred!)',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ Somchai praised by the teacher in front of the class.',
        right: '✅ Somchai was praised by the teacher in front of the class.',
        why: 'มีคำว่า by the teacher (ถูกครูชม) ต้องมี was อยู่หน้ากริยาช่อง 3 เสมอ',
      },
      {
        wrong: '❌ The traffic accident was happened near the bridge yesterday.',
        right: '✅ The traffic accident happened near the bridge yesterday.',
        why: 'happen, occur, arrive, appear เป็นอกรรมกริยา (ไม่มีกรรม) ห้ามเขียนเป็น Passive (was happened) เด็ดขาด',
      },
    ],
  },

  {
    id: 'gerund-infinitive',
    category: 'verbs_tenses',
    title: 'กริยาเติม -ing (Gerund) vs to + กริยาช่อง 1 (Infinitive)',
    shortTitle: 'คำกริยา -ing / to + ช่อง 1',
    icon: '⚡',
    badge: 'O-NET 2565–2567',
    summaryFormula:
      '• หลังคำบุพบท (about, in, on, of, for, look forward to) ➔ เติม -ing เสมอ!\n• บอกจุดประสงค์ ("เพื่อที่จะ...") และหลัง want / decide / send ➔ ใช้ to + กริยาช่อง 1',
    memoryTip:
      'ดอกจันล้านดวง: สำนวน "look forward to" (ตั้งตารอคอย) คำว่า to ตัวนี้เป็นคำบุพบท จึงต้องตามด้วยกริยาเติม -ing (going) ห้ามตอบ go เด็ดขาด!',
    sections: [
      {
        heading: '1. กฎบังคับใช้คำกริยาเติม -ing',
        color: 'emerald',
        rows: [
          {
            label: 'หลังคำบุพบททุกคำ (about, of, in, on, at, for, by)',
            rule: 'คำกริยาที่ตามหลังคำบุพบท ต้องเปลี่ยนเป็นรูปเติม -ing เสมอ',
            example: 'My mom and dad are worried about me spending too much time on games.',
            translation: 'พ่อแม่กังวลเกี่ยวกับการที่ฉันใช้เวลามากเกินไปกับการเล่นเกม (O-NET 2565 ข้อ 25)',
          },
          {
            label: 'หลังสำนวน look forward to (แปลว่า "ตั้งตารอคอยที่จะ...")',
            rule: 'คำว่า to ในสำนวนนี้ไม่เหมือนทั่วไป ต้องตามด้วยคำกริยาเติม -ing เท่านั้น',
            example: 'I am really looking forward to going to my new school tomorrow morning.',
            translation: 'ฉันตั้งตารอคอยที่จะได้ไปโรงเรียนใหม่ในเช้าวันพรุ่งนี้มากๆ (O-NET 2566 ข้อ 26)',
          },
        ],
      },
      {
        heading: '2. กฎบังคับใช้ to + กริยาช่องที่ 1 (รูปปกติไม่ผัน)',
        color: 'amber',
        rows: [
          {
            label: 'บอกวัตถุประสงค์ ("เพื่อที่จะ...") และตามหลังกริยา ask / want / decide / send',
            rule: 'ใช้ to + กริยาช่อง 1 รูปปกติเพื่อบอกว่า "เพื่อจะไปทำอะไร"',
            example: 'During her mother\'s pregnancy, she is sent away to spend time with her aunt.',
            translation: 'ช่วงที่แม่ตั้งครรภ์ เธอถูกส่งตัวไปเพื่อใช้เวลาอยู่กับครอบครัวของคุณป้า (O-NET 2567 ข้อ 29)',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ I am really looking forward to go to school tomorrow.',
        right: '✅ I am really looking forward to going to school tomorrow.',
        why: 'ในสำนวน look forward to ต้องตามด้วยคำกริยาเติม -ing (going) เท่านั้น!',
      },
    ],
  },

  // ═════════════════════════════════════════════════════════════════════════
  // หมวดที่ 3: พิชิตข้อสอบ O-NET WRITING & WORD ORDER (ONET CORE)
  // ═════════════════════════════════════════════════════════════════════════
  {
    id: 'connectors',
    category: 'onet_core',
    title: 'Connectors (คำเชื่อม 4 กลุ่มหลัก — คำไหนใช้ยังไง + ตัวอย่างเต็มประโยค)',
    shortTitle: 'Connectors (คำเชื่อม)',
    icon: '📘',
    badge: 'Unit 1 • หน้า 1–2',
    summaryFormula:
      '• เช็กหลังช่องว่าง: มีทั้ง "ประธาน + กริยา" หรือมีแค่ "ชื่อสิ่งของ/กลุ่มคำ"\n• เห็น ". ____, " (มีจุดหน้า + ลูกน้ำหลัง) ➔ ตอบ However, หรือ Therefore,',
    memoryTip:
      'ถ้าหน้าช่องว่างมีจุด (.) และหลังช่องว่างมีลูกน้ำ (,) ➔ ขัดแย้งตอบ However,  |  เป็นผลตามมาตอบ Therefore,',
    relatedUnitNumber: 101,
    sections: [
      {
        heading: '1. บอกสาเหตุ (แปลว่า เพราะว่า / เนื่องจาก)',
        color: 'blue',
        rows: [
          {
            label: 'because / since / as + ประโยคสมบูรณ์ (ประธาน + กริยา)',
            rule: 'ใช้เชื่อมเมื่อด้านหลังบอกต้นเหตุ และมีทั้งผู้กระทำกับคำกริยาครบ',
            example: 'Malee decided to stay at home because she had caught a severe fever.',
            translation: 'มาลีตัดสินใจอยู่บ้านเพราะว่าเธอป่วยเป็นไข้หนัก (she had caught = ประธาน + กริยา)',
          },
          {
            label: 'because of / due to + ชื่อสิ่งของ / กลุ่มคำนาม (ไม่มีกริยา)',
            rule: 'ใช้เชื่อมเมื่อด้านหลังเป็นแค่ชื่อสิ่งของ เหตุการณ์ หรือคำกริยาเติม -ing',
            example: 'The outdoor concert was completely cancelled because of the sudden electrical blackout.',
            translation: 'คอนเสิร์ตกลางแจ้งถูกยกเลิกทั้งหมดเนื่องจากเหตุการณ์ไฟฟ้าดับกะทันหัน',
          },
        ],
      },
      {
        heading: '2. บอกผลลัพธ์ (แปลว่า ดังนั้น / ด้วยเหตุนี้)',
        color: 'emerald',
        rows: [
          {
            label: ', so + ประโยคสมบูรณ์  |  . Therefore, + ประโยคสมบูรณ์',
            rule: '• so วางหลังลูกน้ำ (,) เชื่อมกลางประโยค\n• Therefore, ขึ้นประโยคใหม่ มีจุด (.) หรือเซมิโคลอน (;) ข้างหน้า และมีลูกน้ำ (,) ข้างหลัง',
            example: 'I understand my parents\' concern; therefore, I have decided to focus more on my classes.',
            translation: 'ฉันเข้าใจความกังวลของพ่อแม่ ดังนั้นฉันจึงตัดสินใจตั้งใจเรียนมากขึ้น (O-NET 2565 ข้อ 27)',
          },
        ],
      },
      {
        heading: '3. บอกความขัดแย้ง (แปลว่า แต่ / อย่างไรก็ตาม / แม้ว่า / ในขณะที่)',
        color: 'amber',
        rows: [
          {
            label: '. However, + ประโยคสมบูรณ์ (มีลูกน้ำตามหลังทันที)',
            rule: 'แปลว่า "อย่างไรก็ตาม" ใช้นำหน้าประโยคที่สวนทางกับประโยคก่อนหน้า',
            example: 'The weather forecast warned of heavy rain. However, the students went camping as planned.',
            translation: 'พยากรณ์อากาศเตือนว่าฝนจะตกหนัก อย่างไรก็ตาม นักเรียนก็ยังคงไปเข้าค่ายตามที่วางแผนไว้',
          },
          {
            label: 'although / even though + ประโยคสมบูรณ์ (ห้ามใส่ but ซ้ำ!)',
            rule: 'แปลว่า "แม้ว่า" ตามด้วยประโยคที่มีประธานและกริยา',
            example: 'I could not believe that he is sixty-one years old although he runs like a younger man.',
            translation: 'ฉันไม่อยากจะเชื่อเลยว่าเขาอายุ 61 ปีแล้ว แม้ว่าเขาจะวิ่งเหมือนคนหนุ่มก็ตาม (O-NET 2568 ข้อ 30)',
          },
          {
            label: 'despite / in spite of + ชื่อสิ่งของ / กลุ่มคำนาม',
            rule: 'แปลว่า "แม้ว่า / ทั้งๆ ที่" ตามด้วยกลุ่มคำที่ไม่มีกริยาแท้',
            example: 'Despite the heavy rain, all students arrived at school on time.',
            translation: 'แม้ว่าจะมีฝนตกหนัก แต่นักเรียนทุกคนก็มาถึงโรงเรียนตรงเวลา',
          },
          {
            label: 'while / whereas + ประโยคสมบูรณ์',
            rule: 'แปลว่า "ในขณะที่" ใช้เปรียบเทียบเรื่อง 2 ฝั่งที่แตกต่างกัน',
            example: 'Somchai prefers studying mathematics, while his twin brother enjoys reading history novels.',
            translation: 'สมชายชอบเรียนคณิตศาสตร์ ในขณะที่พี่ชายฝาแฝดชอบอ่านนิยายประวัติศาสตร์',
          },
        ],
      },
      {
        heading: '4. บอกเงื่อนไขและเวลา (ถ้า / ถ้าไม่... / เมื่อ...)',
        color: 'purple',
        rows: [
          {
            label: 'unless (= ถ้าไม่...)  |  once (= เมื่อ...แล้ว)',
            rule: '• unless ใช้แทน "if ... not" (เว้นแต่ว่า / ถ้าไม่)\n• once / as soon as ใช้บอกว่าเกิดเหตุการณ์ต่อเนื่องกันทันที',
            example: 'You will not be allowed to enter the laboratory unless you wear a proper safety coat.',
            translation: 'คุณจะไม่ได้รับอนุญาตให้เข้าห้องแล็บ ถ้าคุณไม่สวมเสื้อกาวน์นิรภัยที่เหมาะสม',
          },
          {
            label: 'ผังแยกโครงสร้าง 3 ชั้น (Clause vs Phrase vs Transition — สูตรตัดช้อยส์ 3 วินาที)',
            rule: '• ชั้นที่ 1 (+ ประโยค S+V): because, since, although, even though, while, whereas, unless\n• ชั้นที่ 2 (+ คำนาม/กลุ่มคำ/V-ing): because of, due to, owing to, despite, in spite of, during\n• ชั้นที่ 3 (หลังจุด . หรือ ; และมีลูกน้ำ , ตามหลัง): However, / Nevertheless, / Therefore, / Consequently, / Moreover, / Furthermore,',
            example: 'Despite the heavy traffic, we arrived on time; however, the meeting had been delayed.',
            translation: 'แม้รถจะติดหนัก (Despite + Noun) เราก็มาทันเวลา อย่างไรก็ตาม (; however, + S+V) การประชุมถูกเลื่อน',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ Although it rained heavily yesterday, but we went out to play football.',
        right: '✅ Although it rained heavily yesterday, we went out to play football.',
        why: 'ห้ามใช้ Although คู่กับ but ในประโยคเดียวกันเด็ดขาด ต้องเลือกใช้เพียงคำเดียว',
      },
      {
        wrong: '❌ Despite it rained heavily, we continued the trip.',
        right: '✅ Despite the heavy rain, we continued the trip. (หรือ Although it rained heavily...)',
        why: 'Despite / In spite of / Because of ต้องตามด้วยคำนามหรือ V-ing เท่านั้น ห้ามตามด้วย S+V ตรงๆ',
      },
    ],
  },

  {
    id: 'comparisons',
    category: 'onet_core',
    title: 'Comparisons (การเปรียบเทียบ 3 ระดับ + ยิ่ง...ก็ยิ่ง...)',
    shortTitle: 'Comparisons (เปรียบเทียบ)',
    icon: '📊',
    badge: 'Unit 2 • หน้า 3–4',
    summaryFormula:
      '• ขั้นเท่า: as + รูปปกติ + as\n• ขั้นกว่า: เติม -er / more ... + than\n• ขั้นสุด: the + เติม -est / the most ...\n• ขั้นกว่าคู่: The + ขั้นกว่า ..., the + ขั้นกว่า ...',
    memoryTip:
      'เห็น than = ขั้นกว่า | เห็น as...as = รูปปกติไม่เติมอะไร | เห็น one of the... = ขั้นสุดต้องมี the | เจอ better ใช้ much better (ห้าม more better)',
    relatedUnitNumber: 102,
    sections: [
      {
        heading: '1. โครงสร้างเปรียบเทียบครบทั้ง 4 แบบ (พร้อมตัวอย่างเต็มประโยค)',
        color: 'blue',
        rows: [
          {
            label: 'ขั้นเท่ากัน: as + คำบอกลักษณะรูปปกติ + as',
            rule: 'แปลว่า "...เท่ากับ..." (ถ้าปฏิเสธใช้ not as ... as) คำตรงกลางห้ามเติม -er/-est เด็ดขาด',
            example: 'Riding a bicycle in the city center is not as safe as traveling by underground train.',
            translation: 'การปั่นจักรยานในใจกลางเมืองไม่ปลอดภัยเท่ากับการเดินทางด้วยรถไฟใต้ดิน',
          },
          {
            label: 'ขั้นกว่า: เติม -er (คำสั้น) หรือใส่ more (คำยาว) + than',
            rule: 'แปลว่า "...กว่า..." สังเกตคำว่า than หลังช่องว่าง (ลงท้าย y เปลี่ยนเป็น ier เช่น heavy ➔ heavier)',
            example: 'This wooden shipping crate is much heavier than the cardboard carton.',
            translation: 'ลังไม้ขนส่งใบนี้หนักกว่ากล่องกระดาษมาก',
          },
          {
            label: 'ขั้นสุด: the + เติม -est หรือ the most + คำบอกลักษณะ',
            rule: 'แปลว่า "...ที่สุด" ต้องมีคำว่า the นำหน้าเสมอ มักใช้ในประโยค one of the ... in ...',
            example: 'Bangkok is one of the most densely populated cities in Southeast Asia.',
            translation: 'กรุงเทพฯ เป็นหนึ่งในเมืองที่มีประชากรหนาแน่นที่สุดในเอเชียตะวันออกเฉียงใต้',
          },
          {
            label: 'ขั้นกว่าคู่: The + ขั้นกว่า ..., the + ขั้นกว่า ... (ยิ่ง... ก็ยิ่ง...)',
            rule: 'หลังลูกน้ำต้องขึ้นด้วย "the + ขั้นกว่า" ติดกันก่อน แล้วจึงตามด้วย ประธาน + กริยา (O-NET 2568 ข้อ 25)',
            example: 'In general, the younger people were, the more likely they were to own a smartphone.',
            translation: 'โดยทั่วไป ยิ่งผู้คนอายุน้อยเท่าไร พวกเขาก็ยิ่งมีแนวโน้มเป็นเจ้าของสมาร์ตโฟนมากขึ้นเท่านั้น',
          },
        ],
      },
      {
        heading: '2. คำขยายขั้นกว่า (much) และคำเปลี่ยนรูปพิเศษ',
        color: 'emerald',
        rows: [
          {
            label: 'วาง "much" หน้าขั้นกว่าเพื่อเน้นว่า "...กว่ามาก"',
            rule: 'ห้ามใช้ more หรือ very วางหน้าขั้นกว่า ให้ใช้ much เท่านั้น!\n• good / well ➔ better ➔ best\n• bad ➔ worse ➔ worst\n• little ➔ less ➔ least',
            example: 'After practicing speaking every single day, his English pronunciation is much better now.',
            translation: 'หลังจากฝึกพูดทุกวัน ตอนนี้การออกเสียงภาษาอังกฤษของเขาดีขึ้นกว่าเดิมมากแล้ว',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ His English pronunciation is more better and very clearer now.',
        right: '✅ His English pronunciation is much better and much clearer now.',
        why: 'better และ clearer เป็นขั้นกว่าอยู่แล้ว ห้ามใส่ more ซ้ำ และ very ห้ามนำหน้าขั้นกว่า ให้ใช้ much แทน',
      },
    ],
  },

  {
    id: 'adjective-order',
    category: 'onet_core',
    title: 'Word Order (การจัดลำดับคำในประโยค • คำหลัก • สถานที่-เวลา • ความถี่)',
    shortTitle: 'Word Order (เรียงคำ)',
    icon: '📐',
    badge: 'Unit 5 • หน้า 9–10',
    summaryFormula:
      '• คำนามตัวหลัก อยู่ขวาสุดเสมอ!\n• ความเห็นของคนพูด (แพง/ตึงเครียด/ล่าสุด) อยู่หน้าสุด\n• ท้ายประโยค: สถานที่ มาก่อน เวลา เสมอ\n• คำบอกความถี่: หน้ากริยาแท้ — หลัง is / am / are',
    memoryTip:
      'เวลาเจอตัวเลือกสลับคำ 3–4 คำ ให้มองหา "ชื่อสิ่งของหลักของเรื่อง" แล้วดูตัวท้ายสุดของทุกช้อยส์ ตัดช้อยส์ผิดออกได้ทันที!',
    relatedUnitNumber: 105,
    sections: [
      {
        heading: '1. การเรียงกลุ่มคำนามและคำขยาย',
        color: 'emerald',
        rows: [
          {
            label: 'กฎเหล็ก : คำนามตัวหลัก (สิ่งของหลัก) อยู่ขวาสุดเสมอ',
            rule: 'ลำดับจากซ้ายไปขวา:\n1) ความเห็น / อารมณ์ (expensive, latest, dramatic, tense)\n2) สัญชาติ / วัสดุ / ประเภท (Italian, leather, all-in-one, action)\n3) คำนามตัวหลัก อยู่ท้ายสุด (bag, models, scenes)',
            example: 'My grandmother gave me an expensive Italian leather bag for my graduation gift.',
            translation: 'คุณยายให้กระเป๋าหนังอิตาลีราคาแพงแก่ฉันเป็นของขวัญรับปริญญา (bag อยู่ท้ายสุด)',
          },
          {
            label: 'ตัวอย่างข้อสอบจริง O-NET (วางคำหลักไว้ขวาสุด)',
            rule: '• หนังมี "ฉาก (scenes)" ➔ tense action scenes (O-NET 2568 ข้อ 31)\n• ห้องแล็บมี "รุ่น (models)" ➔ latest all-in-one models (O-NET 2566 ข้อ 25)',
            example: 'Mission Impossible features tense action scenes set to stunning frantic music.',
            translation: 'หนังเรื่องนี้มีฉากแอ็กชันสุดระทึกประกอบดนตรีที่เร่งเร้า (scenes อยู่ท้ายสุด)',
          },
        ],
      },
      {
        heading: '2. สถานที่มาก่อนเวลา & คำบอกความถี่เรียงเป็นแนวตั้งอ่านง่าย',
        color: 'blue',
        rows: [
          {
            label: 'ลำดับท้ายประโยค : สถานที่ (ที่ไหน) มาก่อน เวลา (เมื่อไร)',
            rule: 'วางส่วนบอกสถานที่ไว้ก่อน แล้วจึงปิดท้ายประโยคด้วยส่วนบอกเวลา',
            example: 'Our class organized a wonderful charity concert at the school auditorium last Friday.',
            translation: 'ห้องของเราจัดคอนเสิร์ตการกุศลที่หอประชุมโรงเรียน (สถานที่) เมื่อวันศุกร์ที่แล้ว (เวลา)',
          },
          {
            label: 'คำบอกความถี่ (เรียงระดับความบ่อยจาก 100% ➔ 0%)',
            rule: '• always = เสมอ (100%)\n• usually = เป็นประจำ (80%)\n• often = บ่อยๆ (60%)\n• sometimes = บางครั้ง (40%)\n• rarely = นานๆ ครั้ง / แทบไม่เคย (10%)\n• never = ไม่เคยเลย (0%)\n\nตำแหน่งวาง:\n1) วาง "หน้า" คำกริยาทั่วไป\n2) วาง "หลัง" คำว่า is / am / are',
            example: 'Danai is very health-conscious; he rarely drinks sugary carbonated soda.',
            translation: 'ดนัยเป็นคนรักสุขภาพมาก เขาแทบจะไม่ดื่มน้ำอัดลมรสหวานเลย (rarely อยู่หน้า drinks)',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ We organized a concert last Friday at the school auditorium. / He drinks rarely soda.',
        right: '✅ We organized a concert at the school auditorium last Friday. / He rarely drinks soda.',
        why: 'ต้องวางสถานที่ก่อนเวลาเสมอ และคำบอกความถี่ (rarely) ต้องวางหน้ากริยาแท้ (drinks)',
      },
    ],
  },

  {
    id: 'relative-pronouns',
    category: 'onet_core',
    title: 'Relative Pronouns (คำเชื่อมขยายคำนาม who / which / whom / whose)',
    shortTitle: 'who / which / whose',
    icon: '🏷️',
    badge: 'O-NET 2565 & 2568',
    summaryFormula:
      '• แทน "คน" + ตามด้วยกริยา ➔ ใช้ who\n• แทน "คน" + ตามด้วยคำนาม ➔ ใช้ whose (แปลว่า ของใคร)\n• แทน "สิ่งของ" หรือวางหลังคำบุพบท (against / in / on) ➔ ใช้ which',
    memoryTip:
      'ถ้าหน้าช่องว่างมีคำบุพบท (เช่น against ___, in ___, for ___) ห้ามตอบ that เด็ดขาด! ใช้ได้แค่ which (สิ่งของ) หรือ whom (คน)',
    sections: [
      {
        heading: '1. วิธีเลือก who / which / whose ใน 3 วินาที',
        color: 'purple',
        rows: [
          {
            label: 'who (ใช้แทน "คน" เมื่อด้านหลังเป็นคำกริยา)',
            rule: 'โครงสร้าง: ชื่อคน + who + คำกริยา...',
            example: 'In the movie, Tom Cruise, who plays Ethan Hunt, is on another dangerous mission.',
            translation: 'ในภาพยนตร์ ทอม ครูซ ผู้ซึ่งรับบทเป็นอีธาน ฮันต์ กำลังทำภารกิจครั้งใหม่ (O-NET 2568 ข้อ 28)',
          },
          {
            label: 'which (ใช้แทน "สิ่งของ / เรื่อง" และวางหลังบุพบทได้)',
            rule: 'โครงสร้าง: สิ่งของ + (คำบุพบท) + which + ประโยค...',
            example: 'This film is the new standard against which I will judge all future Batman films.',
            translation: 'หนังเรื่องนี้คือมาตรฐานใหม่ ซึ่งฉันจะใช้ตัดสินหนังแบทแมนทุกเรื่อง (O-NET 2565 ข้อ 29)',
          },
          {
            label: 'whose (แสดงความเป็นเจ้าของ "...ของเขา" — ต้องมีคำนามตามหลัง)',
            rule: 'โครงสร้าง: คน/สิ่งของ + whose + คำนาม + กริยา...',
            example: 'The young student whose red backpack was lost is talking to the teacher.',
            translation: 'นักเรียนที่กระเป๋าสีแดงของเขาหายกำลังพูดคุยกับคุณครู',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ This is the new standard against that I will judge all films.',
        right: '✅ This is the new standard against which I will judge all films.',
        why: 'หลังคำบุพบท (against, in, on, with) ห้ามใช้คำว่า that หรือ who เด็ดขาด! ต้องใช้ which',
      },
    ],
  },

  {
    id: 'prepositions-collocations',
    category: 'onet_core',
    title: 'คำบุพบท & สำนวนคำคู่ฮิตที่ออกสอบ O-NET บ่อย',
    shortTitle: 'คำคู่ & บุพบทฮิต',
    icon: '🎯',
    badge: 'O-NET 2565–2568',
    summaryFormula:
      '• pay attention to (ตั้งใจ/ใส่ใจ)\n• provide [คน] with [สิ่งของ] (มอบ...ให้)\n• from [วันที่] onward (ตั้งแต่...เป็นต้นไป)\n• stand out (โดดเด่น)\n• came from (มาจาก)',
    memoryTip:
      'เมื่อเจอข้อสอบเติมคำกริยาสั้นๆ หรือบุพบท ให้กวาดตาดู "คำข้างหลังช่องว่าง" เสมอ (เช่นเห็น attention ➔ pay, เห็น with ➔ provide, เห็น out ➔ stand, เห็น onward ➔ from)',
    sections: [
      {
        heading: '1. คำคู่ที่ออกข้อสอบจริง O-NET ปี 2565–2568 (พร้อมตัวอย่างเต็มประโยค)',
        color: 'blue',
        rows: [
          {
            label: 'pay attention to + คำนาม (ให้ความสนใจ / ตั้งใจกับ...)',
            rule: 'คำนาม attention ใช้คู่กับคำกริยา pay เสมอ (O-NET 2565 ข้อ 26)',
            example: 'My parents asked me to pay more attention to my school studies.',
            translation: 'พ่อแม่ขอให้ฉันตั้งใจกับเรื่องการเรียนที่โรงเรียนให้มากขึ้น',
          },
          {
            label: 'provide [someone] with [something] (มอบ...ให้แก่...)',
            rule: 'สังเกตคำว่า "with" ด้านหลัง เพื่อจับคู่กับกริยา provide (O-NET 2567 ข้อ 24)',
            example: 'The goal of this program is to provide students with a safe space to practice English.',
            translation: 'เป้าหมายของโครงการนี้คือเพื่อมอบพื้นที่ปลอดภัยให้นักเรียนได้ฝึกภาษาอังกฤษ',
          },
          {
            label: 'from [time] onward (ตั้งแต่...เป็นต้นไป)',
            rule: 'คำว่า onward คู่กับ from ด้านหน้าเพื่อบอกจุดเริ่มต้นเวลา (O-NET 2567 ข้อ 26)',
            example: 'Interested students can register from November 1st onward by calling the club.',
            translation: 'นักเรียนที่สนใจสามารถลงทะเบียนได้ตั้งแต่วันที่ 1 พฤศจิกายนเป็นต้นไป',
          },
          {
            label: 'stand out (โดดเด่นสะดุดตา)  |  come from (มาจาก)',
            rule: '• stand out among... = โดดเด่นท่ามกลาง... (O-NET 2567 ข้อ 31)\n• came from... = มาจาก... (O-NET 2568 ข้อ 27)',
            example: 'The largest increases in 2016 came from people aged forty-five to fifty-four.',
            translation: 'การเพิ่มขึ้นครั้งใหญ่ที่สุดในปี 2016 มาจากกลุ่มคนอายุ 45 ถึง 54 ปี',
          },
          {
            label: 'the portrayal of [A] as [B] (การถ่ายทอดบทบาทของ A ในฐานะ B)',
            rule: 'ใช้คำว่า as เพื่อบอกว่าแสดงบทบาท "ในฐานะ / เป็น" ตัวละครแบบไหน (O-NET 2565 ข้อ 32)',
            example: 'The actor\'s portrayal of Bruce Wayne as a troubled character has never felt more real.',
            translation: 'การถ่ายทอดบทบาทของบรูซ เวย์น ในฐานะตัวละครที่มีปมปัญหาไม่เคยดูสมจริงเท่านี้มาก่อน',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ They asked me to take more attention to my studies.',
        right: '✅ They asked me to pay more attention to my studies.',
        why: 'คำนาม attention ต้องใช้คู่กับคำกริยา pay เสมอ (pay attention to) ห้ามใช้ take หรือ put',
      },
    ],
  },
  // ═════════════════════════════════════════════════════════════════════════
  // หมวดที่ 4: ต่อยอดระดับสูง B1+ → B2 (CEFR B2 ADVANCED)
  // ═════════════════════════════════════════════════════════════════════════
  {
    id: 'conditionals-advanced',
    category: 'b2_advanced',
    title: 'Conditionals ครบทุกแบบ (If-Clause Type 0, 1, 2, 3 • Unless • Mixed • Wish & Inversion)',
    shortTitle: 'If-Clause ครบ 4 แบบ & Wish',
    icon: '🔀',
    badge: 'ม.ต้น O-NET → ม.ปลาย B2',
    summaryFormula:
      '• Type 0 (ความจริง): If + V.1, V.1  |  Type 1 (เป็นไปได้จริง): If + V.1, will + V.inf\n• Type 2 (สมมติปัจจุบัน): If + V.2 (ใช้ were ทุกประธาน), would + V.inf\n• Type 3 (สมมติอดีต): If + had + V.3, would have + V.3  |  Mixed: If + had + V.3, would + V.inf (now)\n• Unless = If ... not (ท่อน Unless ห้ามใส่ not ซ้ำ!)',
    memoryTip: 'จับคู่สูตรซ้าย-ขวาให้เป๊ะ: V.1 ↔ will | V.2 ↔ would | had V.3 ↔ would have V.3 (และห้ามใส่ will / would ในท่อน If เด็ดขาด!)',
    relatedUnitNumber: 204,
    sections: [
      {
        heading: '1. If-Clause พื้นฐานออกสอบ ม.ต้น & O-NET (Type 0, 1, 2 และ Unless)',
        color: 'blue',
        rows: [
          {
            label: 'Type 0 (ความจริงทางวิทยาศาสตร์ / กฎธรรมชาติ 100%)',
            rule: 'If + Present Simple (V.1), Present Simple (V.1)',
            example: 'If you heat ice to 0 degrees Celsius, it melts into water.',
            translation: 'ถ้าคุณให้ความร้อนแก่น้ำแข็งถึง 0 องศาเซลเซียส มันจะละลายเป็นน้ำ',
          },
          {
            label: 'Type 1 (เงื่อนไขที่เป็นไปได้จริงในอนาคต)',
            rule: 'If + Present Simple (V.1), S + will / can / may / should + V.inf',
            example: 'If you practice grammar every day, you will pass the O-NET exam easily.',
            translation: 'ถ้าคุณฝึกแกรมม่าทุกวัน คุณจะสอบผ่าน O-NET ได้อย่างง่ายดาย',
          },
          {
            label: 'Type 2 (สมมติตรงข้ามความจริงในปัจจุบัน / เรื่องเพ้อฝัน)',
            rule: 'If + Past Simple (V.2 — Verb to be ใช้ were กับทุกประธาน!), S + would / could / might + V.inf',
            example: 'If I were you, I would review the 12 Tenses table before the test.',
            translation: 'ถ้าฉันเป็นคุณ (ความจริงไม่ใช่) ฉันจะทบทวนตาราง 12 Tenses ก่อนสอบ',
          },
          {
            label: 'Unless (= If ... not / เว้นแต่ว่า / ถ้าไม่...)',
            rule: 'Unless + ประโยคบอกเล่า (ห้ามใส่ don’t/doesn’t/didn’t หลัง unless!)',
            example: 'You will miss the school bus unless you leave the house right now.',
            translation: 'คุณจะตกรถโรงเรียนถ้าคุณไม่ออกจากบ้านเดี๋ยวนี้ (= if you do not leave)',
          },
        ],
      },
      {
        heading: '2. โครงสร้างเงื่อนไขระดับ ม.ปลาย / B2 (Type 3 • Mixed • Wish & Inversion)',
        color: 'purple',
        rows: [
          {
            label: 'Type 3 (สมมติตรงข้ามอดีตที่ผ่านไปแล้วแก้ไขไม่ได้)',
            rule: 'If + S + had + V.3, S + would / could / might + have + V.3',
            example: 'If she had left earlier, she would not have missed the flight.',
            translation: 'ถ้าเธอออกเร็วกว่านี้ เธอคงไม่ตกเครื่องบิน (ความจริงคือออกสายเลยตกเครื่อง)',
          },
          {
            label: 'Mixed Conditional (อดีตที่ทำพลาด ➔ ส่งผลถึงปัจจุบัน now / today)',
            rule: 'If + S + had + V.3, S + would + V.inf + (now / today)',
            example: 'If I had taken that scholarship, I would be living in Tokyo now.',
            translation: 'ถ้าตอนนั้นฉันรับทุนนั้น ป่านนี้ฉันคงกำลังอยู่ที่โตเกียวแล้ว',
          },
          {
            label: 'Wish / If only (ความปรารถนา/เสียดาย) & Conditional Inversion (ละ If)',
            rule: '• เสียดายปัจจุบัน: wish + S + V.2 / were  |  เสียดายอดีต: wish + S + had + V.3\n• ละ If แบบทางการ (Inversion): Should you need help... (Type 1) | Were I you... (Type 2) | Had I known... (Type 3)',
            example: 'Had I studied harder, I would not wish I had another chance today.',
            translation: 'หากฉันตั้งใจเรียนมากกว่านี้ ฉันคงไม่ต้องมานั่งเสียดายอยากได้โอกาสอีกครั้งในวันนี้',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ If I would have known, I would have helped you.',
        right: '✅ If I had known, I would have helped you.',
        why: 'ห้ามใส่ would ในท่อน If เด็ดขาด — ท่อน If ของ Type 3 ต้องใช้ had + V.3 เท่านั้น',
      },
      {
        wrong: '❌ Unless you don’t hurry, we will be late for class.',
        right: '✅ Unless you hurry, we will be late for class.',
        why: 'unless แปลว่า "ถ้าไม่" มีความหมายปฏิเสธในตัวอยู่แล้ว ห้ามใส่ don’t ซ้อนลงไปอีก',
      },
    ],
  },
  {
    id: 'past-modals-deduction',
    category: 'b2_advanced',
    title: 'Past Modals of Deduction & Regret (must / might / can’t / should have + V.3)',
    shortTitle: 'Past Modals (B2)',
    icon: '🕵️',
    badge: 'CEFR B2 • Unit 205',
    summaryFormula:
      '• แน่ใจว่าเกิดในอดีต: must have + V.3  |  แน่ใจว่าไม่เกิด: can’t have + V.3\n• อาจเกิดในอดีต: might/may/could have + V.3\n• เสียดาย/ตำหนิอดีต: should (not) have + V.3',
    memoryTip: 'Modal + have + V.3 คือการ "คาดเดาหรือวิจารณ์เหตุการณ์ในอดีต" — จำคู่ตรงข้าม must have ↔ can’t have (ห้ามใช้ mustn’t have!)',
    relatedUnitNumber: 205,
    sections: [
      {
        heading: 'แยกความหมาย 4 กลุ่ม Past Modals ระดับ B2',
        color: 'blue',
        rows: [
          {
            label: 'must have + V.3 (ต้อง...แน่ๆ)',
            rule: 'สรุปจากหลักฐานชัดเจนว่าเกิดขึ้นในอดีตเกือบ 100%',
            example: 'The streets are soaking wet; it must have rained heavily last night.',
            translation: 'ถนนเปียกโชกไปหมด เมื่อคืนฝนต้องตกหนักมากแน่ๆ',
          },
          {
            label: 'can’t / couldn’t have + V.3 (เป็นไปไม่ได้ที่จะ...)',
            rule: 'หลักฐานชี้ว่าไม่มีทางเกิดขึ้นในอดีต (ไม่ใช้ mustn’t have)',
            example: 'He can’t have stolen the laptop because he was abroad all week.',
            translation: 'เขาไม่มีทางขโมยโน้ตบุ๊กได้เพราะเขาอยู่ต่างประเทศทั้งสัปดาห์',
          },
          {
            label: 'should (not) have + V.3 (น่าจะ/ไม่น่าจะ...เลย)',
            rule: 'แสดงความเสียดายหรือคำวิจารณ์สิ่งที่ทำ/ไม่ทำในอดีต',
            example: 'You should have backed up your thesis before the hard drive crashed.',
            translation: 'คุณน่าจะสำรองข้อมูลวิทยานิพนธ์ไว้ก่อนฮาร์ดดิสก์พังนะ',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ She mustn’t have seen my message.',
        right: '✅ She can’t have seen my message.',
        why: 'การคาดเดาเชิงปฏิเสธว่า "ไม่น่าจะใช่แน่ๆ" ต้องใช้ can’t have + V.3 ไม่ใช่ mustn’t have',
      },
    ],
  },
  {
    id: 'participle-clauses-inversion',
    category: 'b2_advanced',
    title: 'Participle Clauses, Non-defining Relative & Introductory Inversion (B2)',
    shortTitle: 'Participle & Inversion (B2)',
    icon: '⚡',
    badge: 'CEFR B2 • Unit 207–208',
    summaryFormula:
      '• Participle Clause: [V.ing (ทำเอง) / V.3 (ถูกทำ)], S + V (ประธานต้องเป็นตัวเดียวกัน!)\n• Inversion เน้นย้ำ: Not only / Never / Rarely / Seldom + กริยาช่วย + ประธาน + กริยาแท้',
    memoryTip: 'หลังคอมมาของ Participle Clause ต้องเป็น "ประธานตัวเดียวกับที่ทำ/ถูกทำ" เสมอ • เจอ Not only / Never ขึ้นต้นประโยค ต้องสลับเอา V.ช่วยมาหน้าประธาน!',
    relatedUnitNumber: 208,
    sections: [
      {
        heading: 'โครงสร้างประโยคซับซ้อนและการเน้นย้ำระดับ B2',
        color: 'amber',
        rows: [
          {
            label: 'Present / Past Participle Clause',
            rule: 'ย่อประโยคเหตุ–ผลหรือเวลา: V.ing (ทำเอง) / V.3 (ถูกกระทำ)',
            example: 'Built in 1890, the bridge remains a landmark. / Feeling exhausted, she went to bed.',
            translation: 'ถูกสร้างในปี 1890 สะพานยังคงเป็นแลนด์มาร์ก / ด้วยความเหนื่อยล้า เธอจึงเข้านอน',
          },
          {
            label: 'Non-defining Relative (, which / , who ...)',
            rule: 'ส่วนขยายเพิ่มเติมในคอมมา — ห้ามใช้ that แทน which/who หลังเครื่องหมายคอมมา!',
            example: 'Bangkok, which is famous for street food, attracts millions of tourists.',
            translation: 'กรุงเทพฯ ซึ่งขึ้นชื่อเรื่องสตรีทฟู้ด ดึงดูดนักท่องเที่ยวหลายล้านคน',
          },
          {
            label: 'Negative Inversion (เน้นความสำคัญ)',
            rule: 'Not only / Never / Seldom / Little + Aux (do/did/have/can) + S + V',
            example: 'Not only did she win the gold medal, but she also broke the record.',
            translation: 'เธอไม่เพียงแค่คว้าเหรียญทอง แต่ยังทำลายสถิติอีกด้วย',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ Not only she won the award, but she also received a grant.',
        right: '✅ Not only did she win the award, but she also received a grant.',
        why: 'เมื่อขึ้นต้นประโยคด้วย Not only ต้องกลับรูปประโยค (Inversion) โดยวาง did หน้าประธาน',
      },
    ],
  },
  {
    id: 'academic-hedging-essay',
    category: 'b2_advanced',
    title: 'B2 Essay Structure, Academic Hedging & Formal Discourse Markers',
    shortTitle: 'Essay & Hedging (B2)',
    icon: '📝',
    badge: 'CEFR B2 • Unit 210',
    summaryFormula:
      '• Essay 4 ย่อหน้า: Intro (Hook + Thesis) → Body 1–2 (PEEL: Point–Evidence–Explain–Link) → Counter & Refute → Conclusion\n• Hedging (ลดความฟันธงเกินจริง): tends to / appears to / may contribute to / is likely to',
    memoryTip: 'งานเขียนระดับ B2 ห้ามใช้ภาษาพูด (kids, gonna, a lot of, I think เยอะเกิน) และควรใช้ Hedging แทนคำสุดโต่งอย่าง always / prove 100%',
    relatedUnitNumber: 210,
    sections: [
      {
        heading: 'เครื่องมือเขียนเรียงความและรายงานระดับ B2',
        color: 'emerald',
        rows: [
          {
            label: 'Formal Discourse Markers',
            rule: 'เสริม: Furthermore, Moreover • แย้ง: Nonetheless, Conversely • ผล: Consequently',
            example: 'Consequently, urban schools need sustained investment in digital literacy.',
            translation: 'ด้วยเหตุนี้ โรงเรียนในเมืองจึงต้องการการลงทุนด้านทักษะดิจิทัลอย่างต่อเนื่อง',
          },
          {
            label: 'Academic Hedging (ความระมัดระวังเชิงวิชาการ)',
            rule: 'ใช้ tend to, appear to, is likely to, arguably แทนการเหมารวม',
            example: 'Excessive screen time tends to disrupt teenagers’ sleep patterns.',
            translation: 'เวลาหน้าจอที่มากเกินไปมีแนวโน้มจะรบกวนรูปแบบการนอนของวัยรุ่น',
          },
          {
            label: 'Conceding & Countering (ยอมรับอีกฝั่งแล้วหักล้าง)',
            rule: 'Admittedly / While it is true that [A], [B] remains more convincing.',
            example: 'Admittedly, online courses offer flexibility; however, face-to-face mentoring remains vital.',
            translation: 'แม้ว่าคอร์สออนไลน์จะยืดหยุ่น แต่การแนะแนวแบบพบหน้ายังคงมีความสำคัญอย่างยิ่ง',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ Social media always destroys all students’ concentration.',
        right: '✅ Excessive social media use can negatively affect students’ concentration.',
        why: 'ในงานเขียนเชิงวิชาการระดับ B2 ควรเลี่ยงคำเหมารวมสุดโต่ง (always/all) และใช้ Hedging (can/tends to)',
      },
    ],
  },
  {
    id: 'reported-speech',
    category: 'b2_advanced',
    title: 'Reported Speech ครบทุกรูปแบบ (Backshift • คำถาม • คำสั่ง & B2 Reporting Verbs)',
    shortTitle: 'Reported Speech (เล่าคำพูด)',
    icon: '💬',
    badge: 'ม.3 O-NET → ม.ปลาย B2',
    summaryFormula:
      '• กฎ Backshift (เมื่อกริยานำเป็นอดีต said / told / asked): ถอย Tense 1 ขั้นเสมอ (V.1 ➔ V.2 | V.2/have V.3 ➔ had V.3 | will ➔ would | can ➔ could)\n• ประโยคคำถามอ้อม (Reported Question): ห้ามสลับกริยาช่วยมาหน้าประธาน! เรียงเป็น [if/whether/WH + S + V]\n• ประโยคคำสั่ง/ขอร้อง: told / asked / ordered + คน + (not) to + V.inf',
    memoryTip:
      'จำความต่าง say vs tell: say (to + คน) that... | tell + คน + that... (ห้ามเขียน tell to me!) และในคำถามทางอ้อมให้เรียงแบบประโยคบอกเล่าเสมอ (He asked me where I lived)',
    relatedUnitNumber: 315,
    sections: [
      {
        heading: '1. ตารางถอย Tense (Backshift) & เปลี่ยนคำบอกเวลา/สถานที่',
        color: 'blue',
        rows: [
          {
            label: 'ตารางถอย Tense 1 ขั้น (เมื่อกริยานำเป็น said / told / asked)',
            rule: '• Present Simple (V.1) ➔ Past Simple (V.2)\n• Present Continuous (is/am/are V-ing) ➔ Past Continuous (was/were V-ing)\n• Present Perfect (have/has V.3) / Past Simple (V.2) ➔ Past Perfect (had + V.3)\n• will ➔ would  |  can ➔ could  |  may ➔ might  |  must ➔ had to\n• ข้อยกเว้นไม่ถอย Tense: ความจริงนิรันดร์ (The teacher said that the sun rises in the east)',
            example: '“I have finished my homework,” Tom said. ➔ Tom said that he had finished his homework.',
            translation: 'ทอมพูดว่าเขาทำการบ้านเสร็จแล้ว (have finished ถอยเป็น had finished)',
          },
          {
            label: 'ตารางเปลี่ยนคำบอกเวลาและสถานที่ (Time & Place Shifts)',
            rule: '• now ➔ then  |  today ➔ that day  |  tonight ➔ that night\n• yesterday ➔ the day before / the previous day\n• tomorrow ➔ the next day / the following day\n• last week ➔ the previous week  |  next week ➔ the following week\n• here ➔ there  |  this ➔ that  |  these ➔ those',
            example: '“We will meet here tomorrow,” she told me. ➔ She told me that we would meet there the next day.',
            translation: 'เธอบอกฉันว่าพวกเราจะเจอกันที่นั่นในวันรุ่งขึ้น',
          },
        ],
      },
      {
        heading: '2. ประโยคคำถาม (Yes/No & WH-Questions) และประโยคคำสั่ง/ขอร้อง',
        color: 'emerald',
        rows: [
          {
            label: 'Reported Yes/No Questions (ใช้ if / whether + S + V — ไม่ใส่ ?)',
            rule: 'โครงสร้าง: S + asked (+ คน) + if / whether + ประธาน + กริยาถอย Tense (ห้ามใส่ do/does/did มาช่วย!)',
            example: '“Do you like English?” she asked me. ➔ She asked me if I liked English.',
            translation: 'เธอถามฉันว่าฉันชอบภาษาอังกฤษไหม (เรียง I liked ห้ามใช้ did I like)',
          },
          {
            label: 'Reported WH-Questions (ใช้ WH + S + V — ห้ามสลับ V มาหน้า S!)',
            rule: 'โครงสร้าง: S + asked (+ คน) + who/what/where/when/why/how + ประธาน + กริยาถอย Tense',
            example: '“Where does Nida live?” he asked. ➔ He asked where Nida lived.',
            translation: 'เขาถามว่านิดาอาศัยอยู่ที่ไหน (เรียง where Nida lived ห้ามใช้ where did Nida live)',
          },
          {
            label: 'Reported Commands & Requests (คำสั่ง / ขอร้อง / เตือน)',
            rule: '• สั่งให้ทำ: S + told / asked / ordered / advised + กรรม(คน) + to + V.inf\n• สั่งห้ามทำ: S + told / warned + กรรม(คน) + not to + V.inf',
            example: '“Don’t forget your ID card,” the teacher warned us. ➔ The teacher warned us not to forget our ID cards.',
            translation: 'คุณครูเตือนพวกเราว่าอย่าลืมบัตรประจำตัว (warned us not to forget)',
          },
        ],
      },
      {
        heading: '3. กริยารายงานคำพูดระดับ B2 / A-Level (Reporting Verbs Patterns)',
        color: 'purple',
        rows: [
          {
            label: 'กลุ่ม + to V.inf vs กลุ่ม + V-ing vs กลุ่ม + Prep + V-ing',
            rule: '• Verb + to V.inf: agree, offer, promise, refuse, threaten (She refused to sign)\n• Verb + คน + to V.inf: advise, encourage, invite, persuade, remind, warn\n• Verb + V-ing: admit, deny, recommend, suggest (He denied stealing the phone — ห้าม deny to steal!)\n• Verb + Prep + V-ing: apologize for, insist on, accuse (sb) of, blame (sb) for, congratulate (sb) on',
            example: 'He apologized for arriving late and promised to submit the report on time.',
            translation: 'เขาขอโทษที่มาสาย (apologized for + V-ing) และสัญญาว่าจะส่งรายงานตรงเวลา (promised + to V.inf)',
          },
        ],
      },
    ],
    examTraps: [
      {
        wrong: '❌ She asked me where did I buy my dictionary.',
        right: '✅ She asked me where I had bought my dictionary.',
        why: 'ใน Reported Question (คำถามทางอ้อม) ต้องเรียงแบบประโยคบอกเล่า (WH + S + V) ห้ามเอา did/do/does มาวางหน้าประธาน',
      },
      {
        wrong: '❌ He told to me that he was busy. / She suggested me to study harder.',
        right: '✅ He told me that he was busy. / She suggested that I (should) study harder.',
        why: 'tell ตามด้วยกรรมคนทันทีไม่มี to และ suggest ห้ามใช้โครงสร้าง suggest + คน + to V.1',
      },
    ],
  },
  ...C1_MASTERY_BIBLE_SHEETS,
  C2_PROFICIENCY_BIBLE_SHEET,
];

function deabbreviateCheatSheet(sheet: QuickGrammarCheatSheet): QuickGrammarCheatSheet {
  return {
    ...sheet,
    title: expandGrammarAbbreviations(sheet.title),
    shortTitle: expandGrammarAbbreviations(sheet.shortTitle),
    summaryFormula: expandGrammarAbbreviations(sheet.summaryFormula),
    memoryTip: expandGrammarAbbreviations(sheet.memoryTip),
    plainThaiIntro: sheet.plainThaiIntro ? expandGrammarAbbreviations(sheet.plainThaiIntro) : undefined,
    sections: sheet.sections.map((sec) => ({
      ...sec,
      heading: expandGrammarAbbreviations(sec.heading),
      description: sec.description ? expandGrammarAbbreviations(sec.description) : undefined,
      rows: sec.rows.map((row) => ({
        ...row,
        label: expandGrammarAbbreviations(row.label),
        rule: expandGrammarAbbreviations(row.rule),
        translation: row.translation ? expandGrammarAbbreviations(row.translation) : undefined,
      })),
    })),
    examTraps: sheet.examTraps.map((t) => ({
      ...t,
      why: expandGrammarAbbreviations(t.why),
    })),
  };
}

export const QUICK_GRAMMAR_CHEAT_SHEETS: QuickGrammarCheatSheet[] = RAW_GRAMMAR_CHEAT_SHEETS.map(
  (sheet) => deabbreviateCheatSheet(applyGrammarBibleEnrichment(sheet)),
);
