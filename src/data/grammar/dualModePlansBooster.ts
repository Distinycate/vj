import type { DualModeLessonPlan, UnitEnrichmentEntry } from './types.ts';

const BUDGET_2W3P = {
  warmUpMinutes: 5,
  presentMinutes: 12,
  practiceMinutes: 13,
  productionMinutes: 15,
  wrapUpMinutes: 5,
};

const BUDGET_TBL = {
  preTaskMinutes: 10,
  taskMinutes: 12,
  planningMinutes: 7,
  reportMinutes: 6,
  analysisMinutes: 8,
  practiceMinutes: 7,
};

function buildPastExamDualModePlan(opts: {
  year: number;
  pdfPages: string;
  primaryWorksheetId: string;
  part1Topic: string;
  part2Topic: string;
  specialHint: string;
}): DualModeLessonPlan {
  const { year, pdfPages, primaryWorksheetId, part1Topic, part2Topic, specialHint } = opts;
  const onetWebAvailable = year >= 2566;
  return {
    defaultMode: 'tbl',
    recommendedCheatSheetId: 'connectors',
    twoW3P: {
      timeBudget: BUDGET_2W3P,
      warmUp: {
        hookPrompt: `สแกนหน้าตาข้อสอบจริง O-NET ปี ${year} (ข้อ 24–32): ชี้ให้ดู 2 บทอ่าน (${part1Topic} และ ${part2Topic}) เพื่อคาดเดาโครงสร้างที่ออก`,
        quickCheckQuestions: [
          'ข้อ 24–27 และ 28–32 ใน Part Writing มักวัดเรื่องอะไรบ้าง?',
          specialHint,
        ],
        activityNote: 'ตั้งเป้าเวลาทำจริงเฉลี่ยข้อละ 1 นาที ก่อนตรวจวิเคราะห์',
      },
      present: {
        focusSlideHint: `ปูภาพรวมเนื้อเรื่อง 2 บทอ่าน (Slide 1–2) ของปี ${year} เพื่อเข้าใจบริบทก่อนเจาะทีละช่องว่าง`,
        notebookSummaryTarget: `จดแผนผังข้อ 24–32 ของปี ${year} (ระบุหมวดไวยากรณ์ประจำข้อ: Tense / Connector / Passive / POS / Order)`,
      },
      practice: {
        guidedModeTip: 'เปิดข้อ 24–32 ทีละข้อ ใช้ระบบ 4 มิติ (จุดสังเกต → วิธีมองโจทย์ → กฎที่ต้องรู้ → ศัพท์จำเป็น) พานักเรียนตัดช้อยส์ 2 ตัวก่อนเฉลย',
        channels: {
          system: {
            title: `ฝึกทำข้อสอบ O-NET ปี ${year} บน /challenge/grammar`,
            steps: [`เปิดชุดข้อสอบปี ${year} ใน /challenge/grammar`, 'กดตรวจคำตอบและอ่าน Key Takeaway ทั้ง 9 ข้อ'],
            resourceRef: '/challenge/grammar',
            deliverable: `คะแนนชุดข้อสอบปี ${year} ครบ 9 ข้อ`,
          },
          paper: {
            title: `ทำชุดข้อสอบจริง onet-exam.pdf (${pdfPages})`,
            steps: [`เปิดเอกสาร onet-exam.pdf ${pdfPages} แจกนักเรียนทำจริง`, 'วงจุดสังเกตและขีดฆ่า 2 ช้อยส์ผิดในกระดาษ'],
            resourceRef: `/pdfs/onet-exam.pdf`,
            deliverable: `กระดาษข้อสอบปี ${year} พร้อมรอยวิเคราะห์ 9 ข้อ`,
          },
          notebook: {
            title: `บันทึก Exam Clue Log ปี ${year} ลงสมุด`,
            steps: ['เขียนตารางข้อ 24–32: คำตอบ | Clue หน้า–หลังช่องว่าง | กฎที่ใช้', 'จดศัพท์สำคัญจากข้อที่ทำผิดไว้ทวน'],
            deliverable: `Exam Clue Log 9 ข้อปี ${year}`,
          },
        },
      },
      production: {
        productionGoal: `ทำข้อสอบจำลอง/ใบงานคู่ขนานปี ${year} และอธิบายเหตุผลการตัดช้อยส์ด้วยตนเองได้`,
        peerCheckPrompt: 'จับคู่แลกเปลี่ยนตรวจ Clue Log ว่าข้อใดที่ทำผิดเพราะพลาดกับดักจุดไหน',
        channels: {
          system: {
            title: onetWebAvailable
              ? `สอบจำลองชุดเต็ม 32 ข้อ ปี ${year} (/challenge/onet)`
              : `ทำใบงานเสริม ${primaryWorksheetId} ในระบบ`,
            steps: onetWebAvailable
              ? [`เข้า /challenge/onet/${year} ทำข้อสอบจับเวลา`, 'ดูสรุปคะแนนเทียบค่าเฉลี่ยระดับชาติ']
              : [`เข้า /challenge/worksheets/${primaryWorksheetId}`, 'ทำแบบฝึกคำศัพท์และบริบทเสริม O-NET'],
            resourceRef: onetWebAvailable ? `/challenge/onet/${year}` : `/challenge/worksheets/${primaryWorksheetId}`,
            deliverable: onetWebAvailable ? `ผลสอบจำลองปี ${year}` : `คะแนนใบงาน ${primaryWorksheetId}`,
          },
          paper: {
            title: `วิเคราะห์และแก้ไขข้อผิดพลาด (Error Reflection Sheet)`,
            steps: [`เทียบคำตอบกับ เฉลยครู (เฉพาะครูผู้สอน) สำหรับปี ${year}`, 'เลือก 2 ข้อที่ยากที่สุดมาเขียนอธิบายวิธีหลบกับดักด้วยภาษาของตัวเอง'],
            resourceRef: '/api/admin/onet-key?type=pdf',
            deliverable: 'บันทึกถอดบทเรียน 2 ข้อในกระดาษ',
          },
          notebook: {
            title: `สรุป "3 กับดักประจำปี ${year}" ลงสมุด`,
            steps: ['คัดเลือก 3 ข้อที่พลาดหรือลังเลที่สุดของปีนี้', 'เขียนกฎสั้นๆ + ตัวอย่างประโยคใหม่ 1 ข้อต่อกับดัก'],
            deliverable: `บันทึก 3 กับดักปี ${year} ในสมุด`,
          },
        },
      },
      wrapUp: {
        exitTicketPrompt: `เขียนตอบ 1 บรรทัด: "ในข้อสอบ O-NET ปี ${year} ข้อไหนที่มั่นใจที่สุดและใช้สูตรอะไรตัดสิน?"`,
        summaryTakeaway: `ข้อสอบ O-NET ปี ${year} วัด 5 แกนเดิม (Connectors, Comparisons, Passive, POS, Word Order) — มองรอบช่องว่างก่อนแปล`,
      },
    },
    tbl: {
      taskType: 'problem_solving',
      focusType: 'focused',
      realWorldContext: `ทีมสืบสวนข้อสอบจริง O-NET ปี ${year} ภายใต้เวลาจำกัด (Timed Exam Detective Squad)`,
      timeBudget: BUDGET_TBL,
      preTask: {
        hookPrompt: `โชว์บทอ่านทั้ง 2 เรื่องของปี ${year} (${part1Topic} และ ${part2Topic}) แล้วถามว่าถ้ามีเวลาทำแค่ 12 นาที จะสแกนจุดไหนก่อน?`,
        schemaQuestions: [
          'ข้อไหนในชุด 24–32 ที่ดูจากจุด Full stop / Comma หรือคำข้างๆ แล้วตอบได้ใน 10 วินาที?',
          specialHint,
        ],
        usefulLanguage: [
          { phrase: 'Clue before/after the blank', meaning: 'คำใบ้หน้า–หลังช่องว่าง' },
          { phrase: 'Eliminate 2 wrong choices', meaning: 'ตัด 2 ตัวเลือกที่ผิดโครงสร้างออกก่อน' },
          { phrase: 'Active vs Passive / S-V / Time Signal', meaning: '3 ด่านหลักเช็กกริยาและโครงสร้าง' },
        ],
        taskFraming: `ภารกิจ: นักเรียนลองทำข้อสอบจริงปี ${year} ทั้ง 9 ข้อด้วยตัวเองในเวลา 12 นาที พร้อมเขียนเหตุผลสั้นๆ กำกับก่อนร่วมถกในกลุ่ม`,
      },
      taskCycle: {
        taskGoal: `แก้ข้อสอบจริง O-NET ปี ${year} ทั้ง 9 ข้อภายใต้เวลาจำกัดและอธิบายหลักฐานที่ใช้อ้างอิงได้`,
        communicationGap: 'สมาชิกแต่ละคนอาจเลือกคำตอบต่างกันในข้อที่มีตัวลวง ต้องใช้หลักฐานไวยากรณ์/ความหมายมาโน้มน้าวกันในกลุ่ม',
        outcome: `ตารางคำตอบฉันทามติของทีม 9 ข้อ + Clue ประจำข้อ`,
        channels: {
          system: {
            title: onetWebAvailable
              ? `ทำข้อสอบจริงปี ${year} บน /challenge/onet/${year}`
              : `ทำใบงาน ${primaryWorksheetId} และควิซปี ${year} ใน /challenge/grammar`,
            steps: onetWebAvailable
              ? [`เข้า /challenge/onet/${year} ทำพาร์ท Writing`, 'นำข้อที่ลังเลมาถกกับเพื่อนในกลุ่ม']
              : [`ทำชุดฝึกปี ${year} ใน /challenge/grammar`, `ต่อด้วยใบงาน ${primaryWorksheetId}`],
            resourceRef: onetWebAvailable ? `/challenge/onet/${year}` : '/challenge/grammar',
            deliverable: `บันทึกผลในระบบปี ${year}`,
          },
          paper: {
            title: `จับเวลาทำ onet-exam.pdf (${pdfPages})`,
            steps: [`จับเวลา 12 นาทีทำข้อ 24–32 ใน onet-exam.pdf (${pdfPages})`, 'เขียน Clue และขีดตัด 2 ช้อยส์บนกระดาษข้อสอบ'],
            resourceRef: '/pdfs/onet-exam.pdf',
            deliverable: `ข้อสอบปี ${year} ที่ทำครบ 9 ข้อ`,
          },
          notebook: {
            title: `สมุด Detective Log ปี ${year}`,
            steps: ['เขียนข้อ 24–32 ลงสมุด: คำตอบแรก (ทำเอง) | คำตอบกลุ่ม | เหตุผลหลักฐาน', 'เว้นบรรทัดสรุปสิ่งที่เพิ่งรู้หลังครูเฉลย'],
            deliverable: `Detective Log ปี ${year} ในสมุด`,
          },
        },
        planningChecklist: ['เตรียมคำอธิบายข้อที่กลุ่มเถียงกันหนักที่สุด 2 ข้อไว้หรือยัง', 'เช็กเหตุผลตัดช้อยส์ผิดทั้ง 2 ตัวครบหรือยัง'],
        reportFormat: 'สุ่ม 3 กลุ่มรายงานคำตอบและเหตุผลข้อที่เถียงกันมากที่สุดหน้าชั้นก่อนครูเปิดเฉลย 4 มิติ',
        teacherFeedbackFocus: 'ย้ำเหตุผลที่เพื่อนในห้องยังลังเล เปิดวิเคราะห์ 4 มิติและเทียบใบสรุปแกรมม่าข้างกายทีละจุด',
      },
      languageFocus: {
        noticingPrompts: [
          `ข้อไหนของปี ${year} ที่สามารถตอบได้จากจุดสังเกตทางโครงสร้างโดยไม่ต้องแปลศัพท์ทุกคำ?`,
          'ข้อไหนที่ตัวลวงหลอกเก่งที่สุดและต้องระวังในห้องสอบจริง?',
        ],
        cheatSheetId: 'connectors',
        followUpHomework: onetWebAvailable
          ? `ทบทวนชุดเต็ม 32 ข้อของปี ${year} ใน /challenge/onet/${year} และทำใบงาน ${primaryWorksheetId}`
          : `ทำใบงาน ${primaryWorksheetId} ในระบบและทวน Clue Log ปี ${year}`,
      },
    },
  };
}

export const DUAL_MODE_BOOSTER: Record<number, UnitEnrichmentEntry> = {
  101: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'connectors',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'เขียน ". _____, " บนกระดาน แล้วถามว่าเห็นเครื่องหมายจุด + คอมมาแบบนี้ 90% ใน O-NET ตอบคำกลุ่มไหนได้บ้าง?',
          quickCheckQuestions: ['because กับ because of ต่างกันที่คำด้านหลังอย่างไร?', 'Although it rained, but we went — ผิดตรงไหน?'],
          activityNote: 'กระตุ้นความจำเรื่อง Connectors ภายใน 5 นาทีแรก',
        },
        present: {
          focusSlideHint: 'สอนไล่ 5 สไลด์: ประโยคสมบูรณ์ vs กลุ่มคำนาม → 4 กลุ่มความสัมพันธ์ → จุดหลอก 3 ข้อ → ตัวอย่างจริง → 4 ขั้นสแกนโจทย์ (เปิด onet-content.pdf หน้า 1 เทียบได้)',
          notebookSummaryTarget: 'จดตาราง 2 ช่อง (ตามด้วย S+V vs ตามด้วยกลุ่มนาม) + สูตรเครื่องหมาย . ____, (However / Therefore)',
        },
        practice: {
          guidedModeTip: 'ทำ TRY IT 5 ข้อคู่กับ onet-content.pdf หน้า 2 เปิดเฉลย 4 มิติทีละข้อ',
          channels: {
            system: {
              title: 'ทบทวน Booster 1 บน /challenge/grammar',
              steps: ['เปิด Booster 1 ใน /challenge/grammar', 'ทำ TRY IT 5 ข้อและอ่าน Key Takeaway'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน TRY IT Booster 1 (5/5)',
            },
            paper: {
              title: 'ทำ TRY IT หน้า 2 ใน onet-content.pdf',
              steps: ['เปิด onet-content.pdf หน้า 1–2', 'วงเครื่องหมายวรรคตอน (. ,) และกริยาหลังช่องว่างทั้ง 5 ข้อ'],
              resourceRef: '/pdfs/onet-content.pdf#page=2',
              deliverable: 'ใบความรู้หน้า 2 ที่มีรอยวงหลักฐานครบ 5 ข้อ',
            },
            notebook: {
              title: 'จดคำวิเคราะห์ 5 ข้อ TRY IT ลงสมุด',
              steps: ['ระบุข้อ 1–5: ความสัมพันธ์ (เหตุ/ผล/ขัดแย้ง/เงื่อนไข) + โครงสร้างหลังช่องว่าง', 'จดคำแปลคำเชื่อมที่ยังสับสน'],
              deliverable: 'บันทึก 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เลือกและแต่งประโยคเชื่อมเหตุผล ผลลัพธ์ ความขัดแย้ง และเงื่อนไขได้ถูกต้องตามเครื่องหมายและโครงสร้างหลังช่องว่าง',
          peerCheckPrompt: 'ตรวจคู่ว่าไม่มี although...but คู่กัน, despite ไม่มี of, และหน้า However/Therefore มีจุด (.) และหลังมีลูกน้ำ (,)',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U1 (Missing Verbs & Context)',
              steps: ['เข้า /challenge/worksheets/M3-U1', 'ทำแบบฝึกบริบทระดับ ม.3 ให้ผ่าน 2–3 ดาว'],
              resourceRef: '/challenge/worksheets/M3-U1',
              deliverable: 'คะแนนใบงาน M3-U1',
            },
            paper: {
              title: 'ใบภารกิจ Sentence Doctor (แก้ 4 ประโยคพัง)',
              steps: ['แก้ประโยคที่ผิดซ้ำซ้อน (because + กลุ่มนาม, although...but, in spite ลอยๆ)', 'เขียนประโยคเชื่อม 2 คู่ใหม่ให้ถูกต้อง'],
              deliverable: 'ใบงานแก้ประโยค 1 แผ่น',
            },
            notebook: {
              title: 'แต่ง 4 ประโยคจากเรื่องใกล้ตัวด้วย 4 กลุ่มคำเชื่อม',
              steps: ['แต่ง 1 ข้อบอกเหตุด้วย because of + กลุ่มนาม และ 1 ข้อใช้ . Therefore,', 'แต่ง 1 ข้อขัดแย้งด้วย . However, และ 1 ข้อเงื่อนไขด้วย unless'],
              deliverable: 'ประโยค 4 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "ถ้าหลังช่องว่างเป็น the heavy storm ไม่มีกริยาเลย ใช้ because หรือ because of?"',
          summaryTakeaway: 'มีกริยาใช้ because/although • ไม่มีกริยาใช้ because of/despite • เห็น . ____, เลือก However/Therefore',
        },
      },
      tbl: {
        taskType: 'problem_solving',
        focusType: 'focused',
        realWorldContext: 'การตรวจแก้และประกอบข้อความประกาศ/ข่าวที่คำเชื่อมหายไปและเขียนผิดหลัก (Sentence Doctor)',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'โชว์ 3 ประโยคคนไทยเขียนผิดบ่อย: "Although it rained, but we went", "because the storm", ". Although, he passed" — ถามว่าสื่อสารแล้วติดตรงไหน?',
          schemaQuestions: ['ทำไมคำว่า is/was ถึงนับเป็นกริยาแท้ที่ช่วยแยกประโยคออกจากกลุ่มคำนาม?', 'คำว่า unless แปลในใจเร็วๆ ว่าอย่างไร?'],
          usefulLanguage: [
            { phrase: 'because / although / while + S+V', meaning: 'ตามด้วยประโยคสมบูรณ์ (มีคนทำ + กริยา)' },
            { phrase: 'because of / despite / in spite of + Noun', meaning: 'ตามด้วยกลุ่มคำนาม (ไม่มีกริยา)' },
            { phrase: '. However, / . Therefore,', meaning: 'ขึ้นประโยคใหม่หลังจุด มีคอมมาตาม' },
            { phrase: 'unless (= if ... not)', meaning: 'เว้นแต่ว่า (ถ้าไม่...)' },
          ],
          taskFraming: 'ภารกิจ: คู่นักแก้ประโยคลงมือทำ TRY IT 5 ข้อในกระดาษ/ระบบ พร้อมอธิบายเหตุผล 2 ขั้น (ความหมาย + โครงสร้างหลังช่องว่าง) ก่อนเปิดสไลด์เฉลย',
        },
        taskCycle: {
          taskGoal: 'วินิจฉัยความสัมพันธ์ 2 ฝั่งและโครงสร้างหลังช่องว่างเพื่อเลือกคำเชื่อมที่ถูกต้องใน 5 สถานการณ์และซ่อมประโยคผิด',
          communicationGap: 'สมาชิกต้องพิสูจน์ว่าหลังช่องว่างมี "กริยาแท้" หรือไม่ เพื่อคัดเลือกคำเชื่อมที่ลงล็อกทั้งความหมายและไวยากรณ์',
          outcome: 'คำตอบ TRY IT 5 ข้อพร้อมหลักฐานขีดเส้นใต้ + ข้อซ่อมประโยคผิด',
          channels: {
            system: {
              title: 'ทำ TRY IT บนเว็บแล้วต่อด้วย M3-U1',
              steps: ['ลองตอบ 5 ข้อ Booster 1 ใน /challenge/grammar', 'ทำใบงาน M3-U1 เสริมบริบท'],
              resourceRef: '/challenge/worksheets/M3-U1',
              deliverable: 'คะแนน Booster 1 และ M3-U1',
            },
            paper: {
              title: 'ทำ onet-content.pdf หน้า 2 (TRY IT 5 ข้อ)',
              steps: ['ปิดหน้าเนื้อหาไว้ก่อนแล้วลองทำ TRY IT หน้า 2 เป็นคู่', 'ขีดเส้นใต้กริยาหรือกลุ่มนามหลังช่องว่างทุกข้อ'],
              resourceRef: '/pdfs/onet-content.pdf#page=2',
              deliverable: 'ใบ TRY IT หน้า 2',
            },
            notebook: {
              title: 'สมุดวิเคราะห์ 2 ขั้น (ความหมาย + หลังช่องว่าง)',
              steps: ['เขียนความหมาย 2 ฝั่ง (ทางเดียวกัน / สวนทาง) สำหรับข้อ 1–5', 'ระบุว่าหลังช่องว่างเป็น S+V หรือ กลุ่มคำนาม'],
              deliverable: 'บันทึกวิเคราะห์ 5 ข้อในสมุด',
            },
          },
          planningChecklist: ['เช็กเครื่องหมายจุด (.) และลูกน้ำ (,) หน้า–หลังช่องว่างแล้วหรือยัง', 'เช็กแล้วว่าไม่มี although คู่กับ but'],
          reportFormat: 'สุ่ม 3 คู่อ่านเหตุผลข้อ 1–5 หน้าชั้น แล้วเทียบกับสไลด์ Language Focus 1–5',
          teacherFeedbackFocus: 'สรุปกฎ 5 สไลด์เชื่อมโยงกับข้อผิดพลาดที่นักเรียนเจอระหว่างทำภารกิจ',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำว่า "the sudden electrical blackout" — ทำไมยาวตั้ง 4 คำแต่ยังเป็นแค่กลุ่มคำนาม?', 'ทำไม . ____, ใช้ although ไม่ได้?'],
          cheatSheetId: 'connectors',
          followUpHomework: 'ทำใบงาน M3-U12 และ M3-U14 ในระบบ',
        },
      },
    },
    slideExtras: {
      0: { teacherScript: 'เริ่มจากให้นักเรียนสังเกตแค่จุดเดียวก่อนครับ: หลังช่องว่างมี "คำกริยา" (รวม is/am/are/was/were) หรือเปล่า? ถ้ามีแม้แต่ตัวเดียว = ประโยคสมบูรณ์ แต่ถ้าไม่มีเลยแม้จะยาว 4–5 คำ = กลุ่มคำนามครับ' },
      1: { teacherScript: 'ต่อมาให้อ่านความหมายซ้าย–ขวาเป็นภาษาไทย: เหตุ→ผล หรือ ขัดแย้งกัน? แล้วเช็กคู่ของมัน เช่น because vs because of, although vs despite, และ . However, / . Therefore,' },
      2: { teacherScript: 'ชี้ 3 กับดักที่ O-NET ออกซ้ำทุกปี: (1) because vs because of (2) although ห้ามใส่ but ซ้ำ (3) เห็นจุดหน้า + คอมมาหลัง (. ____, ) 90% คือ However, หรือ Therefore,' },
      3: { teacherScript: 'ชวนนักเรียนดูประโยคตัวอย่างจริงทั้ง 4 แบบในสไลด์นี้ โดยขีดเส้นใต้ตัวกริยาและเครื่องหมายวรรคตอนให้เห็นกับตา ก่อนไปลองทำจริงครับ' },
      4: { teacherScript: 'สรุป 4 ขั้นตอนสแกนโจทย์ Connectors ก่อนลงมือทำ TRY IT 5 ข้อ: ดูจุด-คอมมา → เช็กกริยาหลังช่องว่าง → อ่านความหมายซ้ายขวา → ตัดช้อยส์ผิดรูป' },
    },
  },
  102: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'comparisons',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'โชว์ประโยค O-NET ปี 68: "The younger..., the ___ likely..." แล้วถามว่าเห็น The..., the... แบบนี้ควรเลือกคำแบบไหน?',
          quickCheckQuestions: ['เห็น than หน้าหรือหลังช่องว่างต้องนึกถึงคำลงท้ายอะไร?', 'ขั้นกว่าของ good และ bad คือคำว่าอะไร (ห้ามเติม -er)?'],
          activityNote: 'ทดสอบการสแกนคำคู่หู than / as...as / the...the ภายใน 5 นาที',
        },
        present: {
          focusSlideHint: 'สอน 5 สไลด์: นับจังหวะคำ (-er/more) → คำเปลี่ยนรูป 4 ตัว (good/bad/far/much-many) → 4 โครงสร้างเปรียบเทียบ (as...as / -er than / the -est / The..., the...) → จุดหลอกซ้ำซ้อน → สูตรสแกน 3 วินาที',
          notebookSummaryTarget: 'จดคำเปลี่ยนรูป 4 ตัว + 4 โครงสร้างเปรียบเทียบ + ข้อห้าม (ห้าม more + -er ซ้อนกัน)',
        },
        practice: {
          guidedModeTip: 'ทำ TRY IT 5 ข้อคู่กับ onet-content.pdf หน้า 4 ให้วงคำสัญญาณ (than / as / the / among) ก่อนเลือกคำตอบ',
          channels: {
            system: {
              title: 'ทำ TRY IT Booster 2 บน /challenge/grammar',
              steps: ['เปิด Booster 2 ใน /challenge/grammar', 'เช็กวิเคราะห์ 4 มิติครบ 5 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน TRY IT Booster 2 (5/5)',
            },
            paper: {
              title: 'ทำ TRY IT หน้า 4 ใน onet-content.pdf',
              steps: ['เปิด onet-content.pdf หน้า 3–4', 'วงคำคู่หู than / the / as / much หน้าช่องว่างทั้ง 5 ข้อ'],
              resourceRef: '/pdfs/onet-content.pdf#page=4',
              deliverable: 'ใบความรู้หน้า 4 ที่วงหลักฐานครบ 5 ข้อ',
            },
            notebook: {
              title: 'จดรหัสวิเคราะห์ 5 ข้อ TRY IT ลงสมุด',
              steps: ['เขียนข้อ 1–5: คำสัญญาณ → ระดับเปรียบเทียบ (เท่ากัน/กว่า/สุด/ยิ่ง...ยิ่ง...) → คำตอบ', 'จดคำขยายขั้นกว่า (much/far/even + ขั้นกว่า)'],
              deliverable: 'บันทึก 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เปรียบเทียบสิ่งของ สถานที่ และสร้างประโยคคู่ขนาน (The..., the...) ได้ถูกต้องโดยไม่ซ้อน -er กับ more',
          peerCheckPrompt: 'ตรวจสมุดเพื่อนว่าไม่มี more better / more faster และใช้ขั้นปกติใน as ___ as',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U3 (Adjectives 1) หรือ M3-U4',
              steps: ['เข้า /challenge/worksheets/M3-U3', 'ฝึกคำคุณศัพท์ในบริบทระดับ ม.3'],
              resourceRef: '/challenge/worksheets/M3-U3',
              deliverable: 'คะแนนใบงาน M3-U3',
            },
            paper: {
              title: 'ใบภารกิจ Product Comparison Battle',
              steps: ['เทียบมือถือ/การเรียน 2 แบบลงในตารางด้วย as...as, -er than, the -est และ The more..., the...', 'แก้ประโยคผิด 2 ข้อ (more better / the goodest)'],
              deliverable: 'ใบเปรียบเทียบ 1 แผ่น',
            },
            notebook: {
              title: 'เขียนเปรียบเทียบ 4 ระดับในสมุด',
              steps: ['แต่ง 1 ข้อเท่ากัน (as...as) และ 1 ข้อขั้นกว่า (better/worse than)', 'แต่ง 1 ข้อขั้นสูงสุด (the best/most...) และ 1 ข้อคู่ขนาน (The more..., the...)'],
              deliverable: 'ประโยค 4 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "หลังคำว่า much ในประโยคเปรียบเทียบ ใช้ขั้นปกติหรือขั้นกว่า (much good หรือ much better)?"',
          summaryTakeaway: 'as + ปกติ + as • ขั้นกว่า + than • the + ขั้นสุด • The + กว่า..., the + กว่า... • ห้ามใช้ more ซ้อน -er',
        },
      },
      tbl: {
        taskType: 'comparing',
        focusType: 'focused',
        realWorldContext: 'การรีวิวเปรียบเทียบสินค้า/แอปพลิเคชัน/วิธีเตรียมสอบเพื่อเลือกตัวเลือกที่ดีที่สุด',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'โชว์สเปกอุปกรณ์การเรียน 2 ชิ้น (ราคา ความเร็ว น้ำหนัก คะแนนรีวิว) แล้วถามว่าถ้าต้องเลือกซื้อ 1 ชิ้นจะพูดเปรียบเทียบอย่างไร',
          schemaQuestions: ['อยากบอกว่า "ดีกว่ามาก" ใช้ more better หรือ much better?', 'อยากบอกว่า "ยิ่งซ้อมมากเท่าไหร่ ยิ่งเก่งขึ้นเท่านั้น" พูดเป็นภาษาอังกฤษยังไง?'],
          usefulLanguage: [
            { phrase: 'as + Adj + as', meaning: '...เท่ากันกับ...' },
            { phrase: 'much / far + ขั้นกว่า (-er / more ...) + than', meaning: '...กว่ามาก' },
            { phrase: 'the + -est / the most ... of all', meaning: '...ที่สุดในทั้งหมด' },
            { phrase: 'The + ขั้นกว่า ..., the + ขั้นกว่า ...', meaning: 'ยิ่ง...ก็ยิ่ง...' },
          ],
          taskFraming: 'ภารกิจ: ทีมผู้รีวิวแก้โจทย์ TRY IT 5 ข้อใน onet-content.pdf หน้า 4 และเขียนรีวิวเปรียบเทียบสินค้า 2 ชิ้นเพื่อสรุปคำแนะนำ',
        },
        taskCycle: {
          taskGoal: 'วิเคราะห์ข้อมูลเปรียบเทียบและเลือกโครงสร้าง Comparison ทั้ง 4 แบบมาตัดสินใจและรายงานผลอย่างถูกต้อง',
          communicationGap: 'สมาชิกดูจุดเด่นของตัวเลือกคนละด้าน ต้องนำมาเปรียบเทียบทั้งเท่ากัน ขั้นกว่า และขั้นสูงสุดเพื่อโหวตตัวเลือกที่ดีที่สุด',
          outcome: 'ตารางเปรียบเทียบ + คำตอบ TRY IT 5 ข้อพร้อมคำอธิบาย',
          channels: {
            system: {
              title: 'ทำ TRY IT Booster 2 + ใบงาน M3-U3',
              steps: ['ทำ TRY IT 5 ข้อใน /challenge/grammar', 'ฝึกเพิ่มที่ /challenge/worksheets/M3-U3'],
              resourceRef: '/challenge/worksheets/M3-U3',
              deliverable: 'คะแนน Booster 2 และ M3-U3',
            },
            paper: {
              title: 'ทำ TRY IT หน้า 4 + การ์ด Product Comparison',
              steps: ['ทำ TRY IT ใน onet-content.pdf หน้า 4', 'เขียนสรุปรีวิวเทียบ 2 ตัวเลือก 3 ประโยค'],
              resourceRef: '/pdfs/onet-content.pdf#page=4',
              deliverable: 'ใบ TRY IT หน้า 4 + รีวิว',
            },
            notebook: {
              title: 'ตารางเปรียบเทียบและคำตอบ TRY IT ในสมุด',
              steps: ['จดคำใบ้ 5 ข้อใน TRY IT ลงสมุด', 'เขียนรีวิวเปรียบเทียบ 3 ประโยค (ขั้นปกติ/กว่า/สุด/คู่ขนาน)'],
              deliverable: 'บันทึกในสมุด',
            },
          },
          planningChecklist: ['เช็กคำเปลี่ยนรูป (good→better→best, bad→worse→worst) ถูกหรือยัง', 'ไม่มีการใช้ more ซ้อนกับ -er แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 ทีมสรุปผลการเปรียบเทียบและเฉลยข้อ TRY IT ที่ชอบที่สุด 1 ข้อ',
          teacherFeedbackFocus: 'เจาะโครงสร้าง The + ขั้นกว่า ..., the + ขั้นกว่า ... ที่ออกใน O-NET ปี 2568 ข้อ 25',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำว่า much better — ทำไมใช้ much ขยาย better ได้ แต่ใช้ very better ไม่ได้?', 'ทำไม as ... as ถึงต้องใช้รูปปกติห้ามเติม -er?'],
          cheatSheetId: 'comparisons',
          followUpHomework: 'ทำใบงาน M3-U4 และ M3-U10 ในระบบ',
        },
      },
    },
    slideExtras: {
      0: { teacherScript: 'ให้ดูวิธีนับพยางค์ง่ายๆ ครับ: คำสั้น 1 พยางค์เติม -er / -est แต่ถ้าคำยาว 2–3 พยางค์ขึ้นไปให้ใช้ more / the most ข้างหน้าแทนครับ' },
      1: { teacherScript: 'สไลด์นี้ห้ามพลาด! คำพิเศษ 4 ตัว (good/bad/far/much-many) เปลี่ยนรูปยกแผงในข้อสอบ O-NET ห้ามเติม -er เช่น gooder หรือ badder เด็ดขาดครับ' },
      2: { teacherScript: 'จำคำคู่หูให้แม่นใน 3 วินาที: เห็น as ___ as ใส่รูปปกติ, เห็น than ใส่ขั้นกว่า, เห็น the/in the world ใส่ขั้นสุด, เห็น The..., the... ใส่ขั้นกว่าทั้ง 2 ข้างครับ' },
      3: { teacherScript: 'ดูจุดหลอกเทียบถูก vs ผิด: ห้ามใส่ more ซ้อนกับ -er (more faster) และเวลาขยายขั้นกว่าให้เน้นใช้ much/far better ห้ามใช้ very better ครับ' },
      4: { teacherScript: 'ทวนสูตรสแกน 3 วินาทีหน้านี้ให้คล่อง แล้วพาทำ TRY IT 5 ข้อในหน้าถัดไปโดยให้นักเรียนชี้คำคู่หูก่อนเลือกคำตอบครับ' },
    },
  },
  103: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'passive-voice',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'ถามเร็ว 2 วินาที: "The movie, The car, The rules, The room" สิ่งของพวกนี้ทำกริยาเอง (เช่น ขับตัวเอง/ทำความสะอาดตัวเอง) ได้ไหม?',
          quickCheckQuestions: ['ถ้าประธานถูกกระทำ โครงสร้างบังคับต้องมี 2 อย่างอะไรคู่กัน?', 'Passive Voice มี Tense อะไรบ้าง (ปัจจุบัน/อดีต/หลัง Modal)?'],
          activityNote: 'ฝึกถามคำถามสำคัญ: "ประธานทำเองได้ไหม?" ก่อนเปิดสไลด์',
        },
        present: {
          focusSlideHint: 'สอน 5 สไลด์: ทำเอง vs ถูกกระทำ → หน้าตา V.3 → 4 รูปแบบ Passive ที่ออกสอบ (is/are V.3, was/were V.3, modal+be V.3, has/have been V.3) → จุดหลอก 3 ข้อ → 4 ขั้นเช็กคำตอบ',
          notebookSummaryTarget: 'จดสูตรเหล็ก [be + V.3] ทั้ง 4 Tense + จุดหลอกลืม be (is/was/been)',
        },
        practice: {
          guidedModeTip: 'ทำ TRY IT 5 ข้อคู่กับ onet-content.pdf หน้า 6 โดยให้นักเรียนเช็ก 2 ขั้น: (1) ทำเองหรือถูกทำ (2) อดีตหรือปัจจุบัน/มี Modal ไหม',
          channels: {
            system: {
              title: 'ทำ TRY IT Booster 3 บน /challenge/grammar',
              steps: ['เปิด Booster 3 ใน /challenge/grammar', 'เช็กวิเคราะห์ 4 มิติครบ 5 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน TRY IT Booster 3 (5/5)',
            },
            paper: {
              title: 'ทำ TRY IT หน้า 6 ใน onet-content.pdf',
              steps: ['เปิด onet-content.pdf หน้า 5–6', 'วงประธาน (คน/สิ่งของ) และคำบอกเวลา (yesterday/every day/must) ทั้ง 5 ข้อ'],
              resourceRef: '/pdfs/onet-content.pdf#page=6',
              deliverable: 'ใบความรู้หน้า 6 พร้อมสัญลักษณ์ครบ 5 ข้อ',
            },
            notebook: {
              title: 'จดคำตัดสิน 2 ขั้นสำหรับ TRY IT 5 ข้อลงสมุด',
              steps: ['เขียนข้อ 1–5: ประธาน (ทำเอง/ถูกทำ) + Tense → รูป [be + V.3]', 'จด V.3 เปลี่ยนรูปที่เจอในข้อสอบ'],
              deliverable: 'บันทึก 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'แยก Active กับ Passive และเขียนประโยคอธิบายกฎ/ข่าว/กระบวนการด้วยโครงสร้าง [be + V.3] ได้ครบทั้ง 4 รูปแบบ',
          peerCheckPrompt: 'ตรวจคู่ว่าไม่มีประโยค Passive ที่ขาด Verb to be (เช่น The car washed yesterday — ผิด!)',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U2 (Missing Verbs MC) หรือ M3-U1',
              steps: ['เข้า /challenge/worksheets/M3-U2', 'ฝึกเลือกกริยา Active/Passive ในประโยคจริง'],
              resourceRef: '/challenge/worksheets/M3-U2',
              deliverable: 'คะแนนใบงาน M3-U2',
            },
            paper: {
              title: 'ใบภารกิจ School News & Process Reporter',
              steps: ['เปลี่ยนประโยคข่าว Active 3 ข้อให้เป็น Passive Voice', 'เขียนอธิบายกฎ/รางวัล (was nominated / must be followed) 2 ข้อ'],
              deliverable: 'ใบข่าว Passive 1 แผ่น',
            },
            notebook: {
              title: 'เขียน 4 ประโยค Passive 4 เวลาในสมุด',
              steps: ['แต่ง 1 ข้อปัจจุบัน (is/are + V.3) และ 1 ข้ออดีต (was/were + V.3)', 'แต่ง 1 ข้อหลัง Modal (must/should be + V.3) และ 1 ข้อ Present Perfect (has/have been + V.3)'],
              deliverable: 'ประโยค 4 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "The movie ___ (nominate) for an award last year ใช้คำว่าอะไร?"',
          summaryTakeaway: 'สิ่งของทำเองไม่ได้ → ต้องมีครบคู่ [be + V.3] • หลัง modal ใช้ be + V.3 • มี since/for ใช้ have/has been + V.3',
        },
      },
      tbl: {
        taskType: 'problem_solving',
        focusType: 'focused',
        realWorldContext: 'การเขียนข่าวรางวัลภาพยนตร์และคู่มือกระบวนการ/กฎความปลอดภัยของโรงเรียน',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'โชว์หัวข้อข่าว: "The film ___ (nominate) for 3 Oscars" และ "Mobile phones must ___ (turn off)" — ถามว่าจะใส่กริยายังไงให้รู้ว่า "ถูกกระทำ"',
          schemaQuestions: ['หนังเสนอชื่อตัวเองเข้าชิงรางวัลได้ไหม?', 'ถ้ามีคำว่า must หรือ should อยู่หน้าช่องว่าง Passive ต้องแปลง be เป็นตัวไหน?'],
          usefulLanguage: [
            { phrase: 'is / are + V.3 (ทำเป็นประจำ)', meaning: 'ถูกกระทำในปัจจุบัน' },
            { phrase: 'was / were + V.3 (อดีต)', meaning: 'ถูกกระทำในอดีต' },
            { phrase: 'must / can / should + be + V.3', meaning: 'ต้อง/สามารถ/ควรถูก...' },
            { phrase: 'has / have + been + V.3', meaning: 'ถูกกระทำมาตั้งแต่...' },
          ],
          taskFraming: 'ภารกิจ: ทีมข่าวโรงเรียนทำ TRY IT 5 ข้อใน onet-content.pdf หน้า 6 แล้วแปลงข้อมูลดิบเป็นพาดหัวข่าวและกฎโรงเรียน 3 ข้อ',
        },
        taskCycle: {
          taskGoal: 'ตัดสินใจเลือก Active vs Passive ให้ตรงประธานและ Tense แล้วผลิตข้อความข่าว/กฎโรงเรียนที่ถูกต้องครบคู่ [be + V.3]',
          communicationGap: 'ข้อมูลดิบให้เฉพาะ "ผู้รับผล + การกระทำ + เวลา" ทีมต้องเลือก Tense และรูป Passive ให้ตรง',
          outcome: 'คำตอบ TRY IT 5 ข้อ + พาดหัวข่าว/กฎ Passive 3 ข้อ',
          channels: {
            system: {
              title: 'ทำ TRY IT Booster 3 + ใบงาน M3-U2',
              steps: ['ทำ TRY IT 5 ข้อใน /challenge/grammar', 'ฝึกต่อใน /challenge/worksheets/M3-U2'],
              resourceRef: '/challenge/worksheets/M3-U2',
              deliverable: 'คะแนน Booster 3 และ M3-U2',
            },
            paper: {
              title: 'ทำ TRY IT หน้า 6 + ใบข่าว Passive',
              steps: ['ทำ TRY IT หน้า 6 ใน onet-content.pdf', 'เขียนข่าวรางวัลและกฎห้องเรียน 3 ข้อด้วย Passive'],
              resourceRef: '/pdfs/onet-content.pdf#page=6',
              deliverable: 'ใบ TRY IT หน้า 6 + ข่าว 3 ข้อ',
            },
            notebook: {
              title: 'สมุดวิเคราะห์ 2 ขั้น (ทำเอง vs ถูกทำ)',
              steps: ['บันทึกคำตอบ TRY IT 5 ข้อพร้อมระบุ Time Clue', 'เขียนพาดหัวข่าว Passive 3 ข้อลงสมุด'],
              deliverable: 'บันทึกในสมุด',
            },
          },
          planningChecklist: ['มีครบทั้ง Verb to be และ V.3 (ไม่ขาดตัวใดตัวหนึ่ง) แล้วหรือยัง', 'หลัง must/will/should ใช้ be + V.3 (ไม่ใช่ is/was) แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 ทีมอ่านข่าว/กฎหน้าชั้นแล้วให้เพื่อนตรวจโครงสร้าง [be + V.3]',
          teacherFeedbackFocus: 'ย้ำกับดัก has/have + V.3 (ทำเอง) กับ has/have + been + V.3 (ถูกทำ) และลืม be หลัง Modal',
        },
        languageFocus: {
          noticingPrompts: ['ดูประโยค The rules must be followed — ทำไมต้องใช้ be ไม่ใช่ is/are?', 'เวลาเห็นคำว่า by ... ตามหลัง มักช่วยยืนยันว่าเป็นรูปไหน?'],
          cheatSheetId: 'passive-voice',
          followUpHomework: 'ทำใบงาน M3-U1 และ M3-U7 ในระบบ',
        },
      },
    },
    slideExtras: {
      0: { teacherScript: 'ถามเด็กคำถามเดียวครับ: "ประธานตัวหน้าทำกริยานั้นเองได้ไหม?" เช่น ถนนสร้างตัวเองไม่ได้ หนังฉายตัวเองไม่ได้ ถ้าทำเองไม่ได้เมื่อไร ต้องใช้ [be + V.3] ทันทีครับ' },
      1: { teacherScript: 'พามาดูหน้าตาของ V.3 ที่ออกบ่อยใน O-NET ทั้งแบบเติม -ed และแบบเปลี่ยนรูป (written, spoken, built, nominated, viewed) เพื่อไม่ให้พลาดในช้อยส์ครับ' },
      2: { teacherScript: 'นี่คือ 4 สูตร Passive ที่ออกสอบจริง: ปัจจุบัน (is/are V.3), อดีต (was/were V.3), หลัง Modal (will/must be V.3), และต่อเนื่องจากอดีต (has/have been V.3) ครับ' },
      3: { teacherScript: 'ชี้ 3 กับดักสำคัญ: ช้อยส์หลอกมักแกล้งทำ "be หาย" (เช่น The car washed) หรือ "ลืมเติม been หลัง has/have" ให้เด็กตัดช้อยส์ไม่ครบคู่ทิ้งก่อนเลย' },
      4: { teacherScript: 'ทวน 4 ขั้นเช็กคำตอบหน้านี้ให้แม่น แล้วลุย TRY IT 5 ข้อคู่กับหน้า 6 ของเอกสารใบความรู้ได้เลยครับ' },
    },
  },
  104: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'parts-of-speech',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'โชว์คำแปลกๆ ที่อาจไม่รู้ความหมาย: "A ___ful thing happened ___ly" — ถามว่าแม้ไม่รู้จักคำศัพท์ แต่เดาจากหางคำ (-ful / -ly) ได้ไหมว่าอยู่ตรงไหน?',
          quickCheckQuestions: ['-tion / -ment / -ness / -ity เป็นคำชนิดใด?', '-ed กับ -ing (excited vs exciting) ต่างกันตรงไหน?'],
          activityNote: 'ให้เด็กเห็นพลังของการดู Suffix หางคำแม้แปลศัพท์ไม่ออก',
        },
        present: {
          focusSlideHint: 'สอน 5 สไลด์: 4 ชนิดคำหลัก → กฎ -ed (คนรู้สึก) vs -ing (สิ่งเร้าน่า...) → ตาราง Suffix แยกชนิดคำ → จุดหลอกประจำข้อสอบ → สูตรดูรอบช่องว่าง 4 ขั้น',
          notebookSummaryTarget: 'จดตาราง Suffix 4 กลุ่ม (N / V / Adj / Adv) + สูตร -ed vs -ing + ตำแหน่งหน้า-หลังช่องว่าง',
        },
        practice: {
          guidedModeTip: 'ทำ TRY IT 5 ข้อคู่กับ onet-content.pdf หน้า 8 ให้วงคำหน้า–หลังช่องว่างและขีดเส้นใต้หางคำ (Suffix) ก่อนเลือกคำตอบ',
          channels: {
            system: {
              title: 'ทำ TRY IT Booster 4 บน /challenge/grammar',
              steps: ['เปิด Booster 4 ใน /challenge/grammar', 'เช็กวิเคราะห์ 4 มิติครบ 5 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน TRY IT Booster 4 (5/5)',
            },
            paper: {
              title: 'ทำ TRY IT หน้า 8 ใน onet-content.pdf',
              steps: ['เปิด onet-content.pdf หน้า 7–8', 'เขียน N / V / Adj / Adv เหนือช่องว่างทั้ง 5 ข้อแล้ววง Suffix ในช้อยส์'],
              resourceRef: '/pdfs/onet-content.pdf#page=8',
              deliverable: 'ใบความรู้หน้า 8 พร้อมรหัส POS 5 ข้อ',
            },
            notebook: {
              title: 'จดการแยกตำแหน่งคำ 5 ข้อ TRY IT ลงสมุด',
              steps: ['บันทึกคำหน้า–หลังช่องว่าง + Suffix ที่เลือกในข้อ 1–5', 'จดคู่คำคุณศัพท์ -ed/-ing 3 คู่ (excited/exciting, bored/boring, interested/interesting)'],
              deliverable: 'บันทึก 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'ระบุชนิดคำจากตำแหน่งและ Suffix เพื่อเลือกคำตอบและแต่งประโยคได้อย่างแม่นยำ',
          peerCheckPrompt: 'ตรวจสมุดคู่หูว่าใช้ -ed กับความรู้สึกของคน และวาง Adverb (-ly) ขยายกริยา/คุณศัพท์ถูกตำแหน่ง',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U4 (Missing Adjectives 2) หรือ M3-U6 (Adverbs)',
              steps: ['เข้า /challenge/worksheets/M3-U4', 'ทำแบบฝึกคำคุณศัพท์และบริบท ม.3'],
              resourceRef: '/challenge/worksheets/M3-U4',
              deliverable: 'คะแนนใบงาน M3-U4',
            },
            paper: {
              title: 'ใบภารกิจ Suffix & -ed/-ing Decoder',
              steps: ['แยกคำ 12 คำลงกล่อง N / V / Adj / Adv จาก Suffix อย่างเดียว', 'เติม -ed หรือ -ing ลงในรีวิวหนัง/ทริป 4 ช่อง'],
              deliverable: 'ใบภารกิจ Decoder 1 แผ่น',
            },
            notebook: {
              title: 'แต่ง 4 ประโยคด้วย Word Family และ -ed/-ing',
              steps: ['แต่ง 1 คู่ประโยคด้วย excited vs exciting (หรือ bored vs boring)', 'แต่ง 2 ประโยคโดยวาง คำนาม (-tion/-ment) และ กริยาวิเศษณ์ (-ly) ถูกตำแหน่ง'],
              deliverable: 'ประโยค 4 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "The students were very ___ (excited / exciting) about the trip เพราะอะไร?"',
          summaryTakeaway: '-tion/-ment/-ness = Noun • -ful/-able/-ous = Adj • -ly = Adv • คนรู้สึกใช้ -ed / สิ่งของน่า...ใช้ -ing',
        },
      },
      tbl: {
        taskType: 'listing_sorting',
        focusType: 'focused',
        realWorldContext: 'การถอดรหัสชนิดคำและเขียนรีวิวภาพยนตร์/ทริปทัศนศึกษาด้วยคำที่ถูกตำแหน่ง',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'โชว์รีวิวหนัง O-NET ที่มีช่องว่าง: "The film was dark, gritty, and ___ (interest)" — ถามว่าจะเติมรูปคำแบบไหนให้เข้าชุดกัน',
          schemaQuestions: ['ถ้าหน้าช่องว่างมี dark, gritty, and ___ (Adjective ทั้งคู่) ช่องว่างต้องเป็นคำชนิดไหน?', 'คำลงท้ายแบบไหนที่เห็นปุ๊บรู้เลยว่าคือคำนามหรือกริยาวิเศษณ์?'],
          usefulLanguage: [
            { phrase: 'Nouns: -tion, -ment, -ness, -ity', meaning: 'หางคำนาม (หลัง a/the/my หรือตำแหน่งประธาน/กรรม)' },
            { phrase: 'Adjectives: -ful, -less, -able, -ous, -ic', meaning: 'หางคุณศัพท์ (หน้าคำนาม หรือ หลัง be/feel)' },
            { phrase: 'Adverbs: -ly', meaning: 'หางกริยาวิเศษณ์ (ขยายกริยาแท้ หรือ ขยาย Adj)' },
            { phrase: '-ed (รู้สึก) vs -ing (น่า...)', meaning: 'excited (รู้สึกตื่นเต้น) vs exciting (น่าตื่นเต้น)' },
          ],
          taskFraming: 'ภารกิจ: คู่นักถอดรหัสลองทำ TRY IT 5 ข้อใน onet-content.pdf หน้า 8 โดยห้ามเปิดดิก และใช้ Suffix + ตำแหน่งคำตัดสินให้ครบทุกข้อ',
        },
        taskCycle: {
          taskGoal: 'แยกชนิดคำจาก Suffix และตำแหน่งรอบช่องว่างได้แม่นยำแม้เจอคำศัพท์ไม่คุ้นเคย',
          communicationGap: 'ต่างฝ่ายวิเคราะห์ตำแหน่งช่องว่างกับหางคำ แล้วมาเทียบเหตุผลกันก่อนสรุปคำตอบกลุ่ม',
          outcome: 'คำตอบ TRY IT 5 ข้อพร้อมตาราง Suffix และรีวิวสั้น 2 ประโยค',
          channels: {
            system: {
              title: 'ทำ TRY IT Booster 4 + ใบงาน M3-U4',
              steps: ['ทำ TRY IT 5 ข้อใน /challenge/grammar', 'ฝึกเพิ่มใน /challenge/worksheets/M3-U4'],
              resourceRef: '/challenge/worksheets/M3-U4',
              deliverable: 'คะแนน Booster 4 และ M3-U4',
            },
            paper: {
              title: 'ทำ TRY IT หน้า 8 + ตาราง Suffix Decoder',
              steps: ['ทำ TRY IT หน้า 8 ใน onet-content.pdf', 'เขียนระบุ POS หน้า–หลังช่องว่างและวง Suffix ทุกข้อ'],
              resourceRef: '/pdfs/onet-content.pdf#page=8',
              deliverable: 'ใบ TRY IT หน้า 8',
            },
            notebook: {
              title: 'จดรหัส POS 5 ข้อ + รีวิวหนัง 2 ประโยคในสมุด',
              steps: ['จดการวิเคราะห์ตำแหน่งคำ 5 ข้อในสมุด', 'เขียนรีวิวหนังที่ชอบ 2 ประโยค (ใช้ -ed 1 ข้อ และ -ing 1 ข้อ)'],
              deliverable: 'บันทึกและรีวิวในสมุด',
            },
          },
          planningChecklist: ['เช็กคำหลัง is/was/felt กับคนหรือสิ่งของแล้วหรือยัง (-ed vs -ing)', 'เช็กโครงสร้างคู่ขนานหน้าหลัง and (เช่น Adj, Adj, and Adj) แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 คู่อธิบายวิธีดู "หางคำ + คำข้างเคียง" ของข้อ TRY IT หน้าชั้น',
          teacherFeedbackFocus: 'ชี้ตัวลวง Adverb (-ly) ที่แอบมาอยู่หลัง Linking Verb หรือหน้าคำนาม',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำว่า "The movie is boring" vs "I am bored" — ถ้าสลับเป็น "I am boring" ความหมายเพี้ยนยังไง?', 'คำลงท้าย -ly เป็น Adverb เสมอ แต่ถ้าคำลงท้าย -ly ที่มาจาก Noun เช่น friendly เป็นคำชนิดไหน?'],
          cheatSheetId: 'parts-of-speech',
          followUpHomework: 'ทำใบงาน M3-U5 และ M3-U6 ในระบบ',
        },
      },
    },
    slideExtras: {
      0: { teacherScript: 'ปูภาพใหญ่ให้เด็กเห็นก่อนครับว่าในประโยคภาษาอังกฤษมีพระเอก 4 ตัว: Noun (คน/สิ่งของ), Verb (การกระทำ), Adj (ขยายนาม), Adv (ขยายกริยา) แค่รู้ว่าช่องว่างขาดตัวไหนก็ตัดช้อยส์ได้ครึ่งหนึ่งแล้ว' },
      1: { teacherScript: 'กฎ -ed กับ -ing ออกสอบเกือบทุกปี! จำง่ายๆ ว่า "คนรู้สึกใช้ -ed (I am bored/excited)" แต่ "สิ่งของ/หนัง/ทริปที่ทำให้เรารู้สึกใช้ -ing (The movie is boring/exciting)" ครับ' },
      2: { teacherScript: 'ตาราง Suffix นี้คืออาวุธลับสำหรับคำที่ไม่เคยเห็นในห้องสอบครับ แค่ดู 3–4 ตัวอักษรท้ายก็รู้ทันทีว่าคำนั้นเป็น Noun, Adj หรือ Adv แม้จะแปลไม่ออกก็ตาม' },
      3: { teacherScript: 'ระวังจุดหลอก 2 จุดในสไลด์นี้: หลัง Verb to be/feel ใช้ Adj (ห้ามใส่ -ly) และเวลาขยายกริยาแท้ต้องใช้ Adv (-ly) ไม่ใช่ Adj ครับ' },
      4: { teacherScript: 'ใช้สูตรดูรอบช่องว่าง 4 ขั้นนี้ก่อนเปิดทำ TRY IT หน้า 8 — ย้ำให้นักเรียนดูคำหน้า-หลังช่องว่างก่อนอ่านตัวเลือกเสมอครับ' },
    },
  },
  105: {
    dualModePlan: {
      defaultMode: '2w3p',
      recommendedCheatSheetId: 'adjective-order',
      twoW3P: {
        timeBudget: BUDGET_2W3P,
        warmUp: {
          hookPrompt: 'เขียนภาษาไทยเทียบอังกฤษ: "เสื้อยืดสีขาวตัวใหม่" → ภาษาอังกฤษต้องวางคำว่า "เสื้อยืด (T-shirt)" ไว้หน้าสุดหรือท้ายสุด?',
          quickCheckQuestions: ['กลุ่มคำนามภาษาอังกฤษ คำหลัก (Head Noun) อยู่ตำแหน่งไหน?', 'ท้ายประโยคระหว่าง "สถานที่" กับ "เวลา" อะไรมาก่อน?'],
          activityNote: 'หักล้างนิสัยแปลเรียงคำจากซ้ายไปขวาแบบภาษาไทยภายใน 5 นาที',
        },
        present: {
          focusSlideHint: 'สอน 5 สไลด์: คำหลักอยู่ท้ายสุด (Head Noun + OSASCOMP) → ท้ายประโยค "สถานที่ก่อนเวลา (Place before Time)" → ตำแหน่ง Adverb ความถี่ (always→never) → จุดหลอก → เช็กลิสต์ 4 ข้อ',
          notebookSummaryTarget: 'จด 3 กฎทองการจัดลำดับ: (1) คำหลักท้ายสุด + OSASCOMP (2) S+V+O+Place+Time (3) Adv ความถี่: หลัง Be หน้าแท้',
        },
        practice: {
          guidedModeTip: 'ทำ TRY IT 5 ข้อคู่กับ onet-content.pdf หน้า 10 ให้วง "คำนามหลัก" ตัวท้ายสุดและเช็ก Place→Time ก่อนเลือกคำตอบ',
          channels: {
            system: {
              title: 'ทำ TRY IT Booster 5 บน /challenge/grammar',
              steps: ['เปิด Booster 5 ใน /challenge/grammar', 'เช็กวิเคราะห์ 4 มิติครบ 5 ข้อ'],
              resourceRef: '/challenge/grammar',
              deliverable: 'คะแนน TRY IT Booster 5 (5/5)',
            },
            paper: {
              title: 'ทำ TRY IT หน้า 10 ใน onet-content.pdf',
              steps: ['เปิด onet-content.pdf หน้า 9–10', 'วง Head Noun ตัวท้าย และขีดเส้นใต้ Place ก่อน Time ทั้ง 5 ข้อ'],
              resourceRef: '/pdfs/onet-content.pdf#page=10',
              deliverable: 'ใบความรู้หน้า 10 พร้อมเครื่องหมายครบ 5 ข้อ',
            },
            notebook: {
              title: 'จดคำแยกโครงสร้าง 5 ข้อ TRY IT ลงสมุด',
              steps: ['เขียนผังลำดับคำตอบข้อ 1–5 (Opinion→Type→Noun หรือ Place→Time)', 'เตือนตำแหน่ง Adverb ความถี่ (หลัง Be หน้าแท้)'],
              deliverable: 'บันทึก 5 ข้อในสมุด',
            },
          },
        },
        production: {
          productionGoal: 'เรียงลำดับ Adjective, องค์ประกอบประโยค (S+V+O+Place+Time) และคำบอกความถี่ได้ถูกต้องตามธรรมชาติภาษาอังกฤษ',
          peerCheckPrompt: 'ตรวจสมุดเพื่อนว่าวางคำนามหลักไว้ท้ายสุดของกลุ่มคำ และวางสถานที่ก่อนเวลาเสมอ',
          channels: {
            system: {
              title: 'ทำใบงาน M3-U9 (Indefinite Pronouns) หรือ M3-U8',
              steps: ['เข้า /challenge/worksheets/M3-U9', 'ฝึกการจัดวางคำและสรรพนามในประโยค ม.3'],
              resourceRef: '/challenge/worksheets/M3-U9',
              deliverable: 'คะแนนใบงาน M3-U9',
            },
            paper: {
              title: 'ใบภารกิจ Sentence Order Unscrambler',
              steps: ['เรียงคำที่สลับมา 4 ชุด (2 กลุ่มคำนาม + 2 ประโยคยาว S+V+O+Place+Time+Adv)', 'วงคำนามหลักตัวท้ายสุดในทุกกลุ่มคำ'],
              deliverable: 'ใบเรียงคำ 4 ข้อ',
            },
            notebook: {
              title: 'แต่ง 3 ประโยคยาวครบองค์ประกอบลงสมุด',
              steps: ['1 ข้อใช้กลุ่มคำนามที่มี Adj 3 ตัว (Opinion + Age/Size + Type + Noun)', '2 ข้อใช้ Adv ความถี่ (หลัง Be / หน้ากริยาแท้) และปิดท้ายด้วย Place + Time'],
              deliverable: 'ประโยค 3 ข้อในสมุด',
            },
          },
        },
        wrapUp: {
          exitTicketPrompt: 'เขียนตอบ 1 บรรทัด: "at school กับ yesterday อะไรวางก่อนท้ายประโยค? และ latest all-in-one models คำไหนคือคำนามหลัก?"',
          summaryTakeaway: 'คำนามหลักอยู่ท้ายสุด • ท้ายประโยคเรียง สถานที่ → เวลา • ความถี่: หลัง Be หน้าแท้',
        },
      },
      tbl: {
        taskType: 'listing_sorting',
        focusType: 'focused',
        realWorldContext: 'การประกอบคำโฆษณา/รีวิวสินค้าและจัดตารางกิจกรรมโรงเรียนให้ถูกต้องตามลำดับภาษาอังกฤษ',
        timeBudget: BUDGET_TBL,
        preTask: {
          hookPrompt: 'โชว์กลุ่มคำที่สลับแบบภาษาไทย: "scenes action tense" / "models all-in-one latest" / "yesterday at school studied" — ถามว่าจะเรียงใหม่ยังไงให้ฝรั่งเข้าใจทันที?',
          schemaQuestions: ['ภาษาไทยเอาคำหลักไว้หน้า (ฉากแอ็กชันตึงเครียด) แต่ภาษาอังกฤษเอาคำไหนไว้ท้าย?', 'ถ้าจะบอกทั้ง "ที่สยาม" และ "เมื่อวานนี้" ท้ายประโยค อะไรมาก่อน?'],
          usefulLanguage: [
            { phrase: 'Opinion → Age/Size → Type + HEAD NOUN', meaning: 'สูตรเรียงคำคุณศัพท์หน้าคำนามหลัก' },
            { phrase: 'Subject + Verb + Object + Place + Time', meaning: 'ลำดับประโยค (สถานที่มาก่อนเวลา)' },
            { phrase: 'be + always/never / always/never + V.แท้', meaning: 'ตำแหน่งคำบอกความถี่' },
          ],
          taskFraming: 'ภารกิจ: ทีมครีเอทีฟทำ TRY IT 5 ข้อใน onet-content.pdf หน้า 10 และเรียงประโยคโฆษณา/ตารางนัดหมาย 3 ข้อให้ถูกต้องก่อนส่งตรวจ',
        },
        taskCycle: {
          taskGoal: 'จัดลำดับองค์ประกอบของกลุ่มคำนามและประโยคภาษาอังกฤษให้ถูกต้องตามกฎ Head Noun, Place-Time และ Frequency Placement',
          communicationGap: 'ชุดคำถูกตัดแยกเป็นชิ้นส่วน คู่ต้องช่วยกันวางตามสูตรเรียงลำดับและตรวจสอบความผิดเพี้ยนจากภาษาไทย',
          outcome: 'คำตอบ TRY IT 5 ข้อ + ข้อความเรียงสมบูรณ์ 3 ประโยค',
          channels: {
            system: {
              title: 'ทำ TRY IT Booster 5 + ใบงาน M3-U9',
              steps: ['ทำ TRY IT 5 ข้อใน /challenge/grammar', 'ฝึกต่อใน /challenge/worksheets/M3-U9'],
              resourceRef: '/challenge/worksheets/M3-U9',
              deliverable: 'คะแนน Booster 5 และ M3-U9',
            },
            paper: {
              title: 'ทำ TRY IT หน้า 10 + ใบเรียงคำโฆษณา',
              steps: ['ทำ TRY IT หน้า 10 ใน onet-content.pdf', 'วงคำนามหลักและเรียง Place ก่อน Time ในโจทย์เสริม'],
              resourceRef: '/pdfs/onet-content.pdf#page=10',
              deliverable: 'ใบ TRY IT หน้า 10',
            },
            notebook: {
              title: 'สมุดเรียงโครงสร้าง 5 ข้อ TRY IT + 3 ประโยคใหม่',
              steps: ['จดคำหลักและเหตุผลข้อ 1–5 ในสมุด', 'เขียนประโยคโฆษณา/รีวิวของตัวเอง 3 ข้อตามลำดับมาตรฐาน'],
              deliverable: 'บันทึกในสมุด',
            },
          },
          planningChecklist: ['คำนามหลักวางอยู่ท้ายสุดของกลุ่มคำหรือยัง', 'สถานที่วางอยู่หน้าเวลา (เช่น at the cinema last night) แล้วใช่ไหม'],
          reportFormat: 'สุ่ม 3 คู่อ่านประโยคที่เรียงใหม่หน้าชั้น แล้วชี้คำนามหลักกับ Place/Time',
          teacherFeedbackFocus: 'ชี้ให้เห็นว่าคนไทยชอบวางเวลาไว้หน้าสถานที่และเอาคำนามไว้หน้าสุด ซึ่งเป็นตัวลวงหลักใน O-NET',
        },
        languageFocus: {
          noticingPrompts: ['ดูคำว่า "tense action scenes" (O-NET 2568) — ทำไม scenes อยู่ท้ายสุดและ action อยู่ติด scenes?', 'ทำไม sometimes/usually ถึงวางหน้ากริยาแท้ แต่วางหลัง is/am/are?'],
          cheatSheetId: 'adjective-order',
          followUpHomework: 'พร้อมเข้าสู่คาบตะลุยข้อสอบจริง O-NET ปี 2565–2568 (`Unit 106–109`) และทำใบงาน M3-U8',
        },
      },
    },
    slideExtras: {
      0: { teacherScript: 'กฎทองข้อแรกที่ต้องฝังหัวเลยคือ "ภาษาอังกฤษกลับด้านกับภาษาไทย" — คำนามหลัก (สิ่งที่พูดถึงจริงๆ) ต้องไปอยู่ท้ายสุดเสมอ ส่วนคำขยาย/ความเห็นให้วางไว้ด้านหน้าครับ' },
      1: { teacherScript: 'เวลาลงท้ายประโยคที่มีทั้ง "สถานที่" และ "เวลา" จำสั้นๆ ว่า "P มาก่อน T" (Place ก่อน Time) เช่น at school yesterday ห้ามสลับเป็น yesterday at school ท้ายประโยคครับ' },
      2: { teacherScript: 'จำตำแหน่งคำบอกความถี่ (always → never) ด้วยสูตร 4 พยางค์: "หลัง Be หน้าแท้" ถ้ามีกริยาช่วยอย่าง will/can ให้แทรกตรงกลางหลังคำแรกครับ' },
      3: { teacherScript: 'ดูจุดหลอกเทียบถูก vs ผิดในสไลด์นี้ เด็กไทยมักแปลตรงตัวจากไทย เช่น movie exciting หรือ yesterday at the mall ให้ชี้จุดที่สลับกันให้ชัดเจนครับ' },
      4: { teacherScript: 'เช็กลิสต์ 4 ข้อนี้คือด่านสุดท้ายก่อนลุย TRY IT หน้า 10 และพร้อมตะลุยข้อสอบจริง O-NET รายปี 2565–2568 ในคาบถัดไปครับ!' },
    },
  },
  106: {
    dualModePlan: buildPastExamDualModePlan({
      year: 2565,
      pdfPages: 'หน้า 1–2',
      primaryWorksheetId: 'M3-U15',
      part1Topic: 'Dear Diary (ข้อ 24–27)',
      part2Topic: 'Movie Review — The Batman (ข้อ 28–32)',
      specialHint: 'สังเกตคำเชื่อมความขัดแย้ง, Passive Voice ในรีวิวหนัง และรูปประโยคไดอารี่อดีต',
    }),
  },
  107: {
    dualModePlan: buildPastExamDualModePlan({
      year: 2566,
      pdfPages: 'หน้า 3–4',
      primaryWorksheetId: 'M3-U13',
      part1Topic: 'Dear Diary — My New School (ข้อ 24–27)',
      part2Topic: 'Movie Review — The Batman (ข้อ 28–32)',
      specialHint: 'ระวังข้อ 29 (Parallelism: dark, gritty and interesting) และข้อ 25 (latest all-in-one models)',
    }),
  },
  108: {
    dualModePlan: buildPastExamDualModePlan({
      year: 2567,
      pdfPages: 'หน้า 5–6',
      primaryWorksheetId: 'M3-U16',
      part1Topic: 'Official Announcement — English Club (ข้อ 24–27)',
      part2Topic: 'Movie Review — The Quiet Girl (ข้อ 28–32)',
      specialHint: 'ระวัง Passive Voice ข้อ 32 (was nominated) และคำศัพท์ในประกาศรับสมัครชมรม',
    }),
  },
  109: {
    dualModePlan: buildPastExamDualModePlan({
      year: 2568,
      pdfPages: 'หน้า 7–8',
      primaryWorksheetId: 'M3-U10',
      part1Topic: 'Cloze Passage with Chart (ข้อ 24–27)',
      part2Topic: 'Movie Review — Mission Impossible (ข้อ 28–32)',
      specialHint: 'ปี 2568 มีกราฟแท่งใน Part 1 (ข้อ 24–27) และวัดครบทั้ง 5 Boosters ในข้อ 25, 26, 31, 32!',
    }),
  },
};
