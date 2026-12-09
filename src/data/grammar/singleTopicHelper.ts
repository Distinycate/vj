import type {
  DualModeLessonPlan,
  EssentialVocabItem,
  TblTaskType,
  TeachingQuestionSlide,
} from './types.ts';

export interface CompactQuestionInput {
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
  keyTakeaway: string;
}

export function makeSingleTopicQuestion(input: CompactQuestionInput): TeachingQuestionSlide {
  const eliminatedIndices = ([0, 1, 2, 3] as const).filter(
    (idx) => idx !== input.correctIndex,
  );
  const choiceBreakdowns = input.choices.map((c, idx) =>
    idx === input.correctIndex
      ? `✅ ${c} — ถูกต้องตามโครงสร้างและบริบท (${input.mustKnowRule})`
      : `❌ ${c} — ไม่ตรงกฎหรือบริบทของประโยคนี้`,
  ) as [string, string, string, string];

  return {
    id: input.id,
    questionNumber: input.questionNumber,
    sourceTag: input.sourceTag,
    prompt: input.prompt,
    promptTranslation: input.promptTranslation,
    choices: input.choices,
    correctIndex: input.correctIndex,
    clueText: input.clueText,
    howToApproach: input.howToApproach,
    mustKnowRule: input.mustKnowRule,
    essentialVocab: input.essentialVocab,
    eliminatedIndices,
    eliminationReason: `ตัดตัวเลือกที่ไม่สอดคล้องกับจุดสังเกต “${input.clueText}” และใช้กฎ ${input.mustKnowRule}`,
    explanation: input.explanation,
    keyTakeaway: input.keyTakeaway,
    choiceBreakdowns,
    teacherScript: `ชี้ให้นักเรียนดูจุดสังเกต “${input.clueText}” ก่อน แล้วไล่ตัดช้อยส์ทีละข้อตามกฎ ${input.mustKnowRule}`,
  };
}

export interface CompactPlanInput {
  recommendedCheatSheetId: string;
  warmUpHook: string;
  warmUpChecks: string[];
  presentTarget: string;
  practiceSystemRef: string;
  practiceTaskTitle: string;
  practiceSteps: string[];
  productionGoal: string;
  productionSteps: string[];
  productionDeliverable: string;
  exitTicketPrompt: string;
  summaryTakeaway: string;
  tblTaskType: TblTaskType;
  realWorldContext: string;
  usefulLanguage: Array<{ phrase: string; meaning: string }>;
  projectRef?: string;
}

export function makeSingleTopicPlan(p: CompactPlanInput): DualModeLessonPlan {
  const projLink = p.projectRef ?? '/challenge/projects';
  return {
    defaultMode: '2w3p',
    recommendedCheatSheetId: p.recommendedCheatSheetId,
    twoW3P: {
      timeBudget: {
        warmUpMinutes: 5,
        presentMinutes: 12,
        practiceMinutes: 13,
        productionMinutes: 15,
        wrapUpMinutes: 5,
      },
      warmUp: {
        hookPrompt: p.warmUpHook,
        quickCheckQuestions: p.warmUpChecks,
        activityNote: 'เริ่มคาบด้วยกริยา 3 ช่อง 5 คำ (3 นาที) แล้วต่อด้วยคำถามเปิดประเด็นสั้นๆ บนจอ',
      },
      present: {
        focusSlideHint: 'อธิบายสไลด์ 1 (โครงสร้าง + คำบอกใบ้) และสไลด์ 2 (เทียบถูก/ผิด + สูตรสแกนโจทย์) พร้อมกดฟังเสียงตัวอย่าง',
        notebookSummaryTarget: p.presentTarget,
      },
      practice: {
        guidedModeTip: 'พาทำโจทย์ข้อ 1–2 ร่วมกันทั้งห้องแบบเปิดทีละขั้น แล้วให้นักเรียนทำข้อ 3–5 ด้วยตัวเองก่อนเฉลย',
        channels: {
          system: {
            title: p.practiceTaskTitle,
            steps: p.practiceSteps,
            resourceRef: p.practiceSystemRef,
            deliverable: 'ทำแบบฝึกหัดในระบบและตรวจจุดผิดทันที',
          },
          paper: {
            title: `ใบงานฝึกทักษะ (A4): ${p.practiceTaskTitle}`,
            steps: [
              'กดปุ่มพิมพ์ใบงาน A4 จากหน้าสอนแจกนักเรียน',
              'ขีดเส้นใต้จุดสังเกต (Clue) ทุกข้อก่อนเลือกคำตอบ',
              'แลกใบงานกับเพื่อนข้างๆ ตรวจตามเฉลยบนจอ',
            ],
            resourceRef: 'ปุ่มพิมพ์ใบงาน 1 หน้า A4 ในหน้าสอน',
            deliverable: 'ใบงานที่ขีดเส้นใต้จุดสังเกตและตรวจครบทุกข้อ',
          },
          notebook: {
            title: `ทำลงสมุด: ${p.practiceTaskTitle}`,
            steps: [
              'จดสูตรลัดประจำบทลงกลางหน้าสมุดและล้อมกรอบ',
              'เขียนคำตอบโจทย์ข้อ 1–5 พร้อมวงเล็บคำบอกใบ้ที่ทำให้เลือกข้อนั้น',
              'แก้ข้อที่ผิดด้วยปากกาสีแดงใต้บรรทัด',
            ],
            deliverable: 'สรุปสูตรลัด + เฉลยแบบมีเหตุผล 5 ข้อในสมุด',
          },
        },
      },
      production: {
        productionGoal: p.productionGoal,
        peerCheckPrompt: 'แลกชิ้นงานกับคู่ ตรวจเช็กความถูกต้องตามสูตรของบทนี้แล้วให้ดาว/คำชม 1 จุด + ข้อเสนอแนะ 1 จุด',
        channels: {
          system: {
            title: `สร้างชิ้นงาน/ฝึกผลิตภาษาบนระบบ: ${p.productionGoal}`,
            steps: p.productionSteps,
            resourceRef: projLink,
            deliverable: p.productionDeliverable,
          },
          paper: {
            title: `ใบงานสร้างองค์ความรู้/Mini-Project (กระดาษ A4)`,
            steps: p.productionSteps,
            resourceRef: projLink,
            deliverable: p.productionDeliverable,
          },
          notebook: {
            title: `สร้างองค์ความรู้ลงสมุด (Student Creation)`,
            steps: p.productionSteps,
            deliverable: p.productionDeliverable,
          },
        },
      },
      wrapUp: {
        exitTicketPrompt: p.exitTicketPrompt,
        summaryTakeaway: p.summaryTakeaway,
      },
    },
    tbl: {
      taskType: p.tblTaskType,
      focusType: 'focused',
      realWorldContext: p.realWorldContext,
      timeBudget: {
        preTaskMinutes: 8,
        taskMinutes: 15,
        planningMinutes: 7,
        reportMinutes: 8,
        analysisMinutes: 7,
        practiceMinutes: 5,
      },
      preTask: {
        hookPrompt: p.warmUpHook,
        schemaQuestions: p.warmUpChecks,
        usefulLanguage: p.usefulLanguage,
        taskFraming: `ภารกิจคาบนี้: ${p.productionGoal}`,
      },
      taskCycle: {
        taskGoal: p.productionGoal,
        communicationGap: 'แต่ละคู่/กลุ่มต้องสร้างคำตอบของตนเองแล้วนำมาเปรียบเทียบความแตกต่างกับเพื่อนกลุ่มอื่น',
        outcome: p.productionDeliverable,
        channels: {
          system: {
            title: `ทำภารกิจ TBL ผ่านระบบ VJ`,
            steps: p.productionSteps,
            resourceRef: projLink,
            deliverable: p.productionDeliverable,
          },
          paper: {
            title: `ทำภารกิจ TBL บนใบงาน A4`,
            steps: p.productionSteps,
            resourceRef: projLink,
            deliverable: p.productionDeliverable,
          },
          notebook: {
            title: `ทำภารกิจ TBL ลงสมุดคู่หู`,
            steps: p.productionSteps,
            deliverable: p.productionDeliverable,
          },
        },
        planningChecklist: [
          'ตรวจสอบโครงสร้างประโยคหลักของบทเรียนให้ครบทุกข้อ',
          'ซ้อมอ่านออกเสียงก่อนนำเสนอหน้าชั้นหรือแลกกลุ่ม',
        ],
        reportFormat: 'สุ่ม 2–3 กลุ่มนำเสนอหน้าชั้นด้วยวงล้อสุ่มชื่อ กลุ่มละ 1–2 นาที',
        teacherFeedbackFocus: 'ชื่นชมการสื่อสารที่ได้ใจความก่อน แล้วเก็บจุดผิดไวยากรณ์ซ้ำๆ ขึ้นกระดานตอน Language Focus',
      },
      languageFocus: {
        noticingPrompts: [
          'ประโยคใดของเพื่อนที่ใช้โครงสร้างบทนี้ได้ถูกต้องและชัดเจนที่สุด?',
          'จุดผิดที่พบบ่อยในห้องวันนี้คืออะไร และแก้ตามสูตรลัดอย่างไร?',
        ],
        cheatSheetId: p.recommendedCheatSheetId,
        followUpHomework: `ทบทวนและทำแบบฝึกหัดต่อที่ ${p.practiceSystemRef}`,
      },
    },
  };
}
