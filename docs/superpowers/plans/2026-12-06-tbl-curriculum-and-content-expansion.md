# Dual-Mode (2W3P + TBL) Curriculum & Content Expansion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** ยกระดับเนื้อหาการสอนทั้ง 34 หน่วยในระบบ Vocab Journey (`Unit 1–25` และ `O-NET Booster/Past Exams Unit 101–109`) ให้รองรับการสอนแบบ **Dual-Mode (สลับสอนได้ทั้ง 2W3P และ TBL ในหน้าเดียว)** สำหรับ **1 คาบ = 1 เรื่อง (50 นาที, ห้องละ 3 คาบ/สัปดาห์ สำหรับ ม.1 / ม.2 / ม.3+ติว O-NET)** พร้อมกิจกรรมลงมือปฏิบัติจริงครบ 3 ช่องทาง (**ผ่านระบบ / กระดาษ / ลงสมุด**) และ 4-Dimension Question Analysis ครบทุกข้อ

**Architecture:** ขยาย Type Contract ใน `src/data/grammar/types.ts` เพื่อรองรับ `DualModeLessonPlan` (ประกอบด้วย `twoW3P`: Warm-up → Present → Practice → Production → Wrap-up และ `tbl`: Willis 1996 Pre-task → Task Cycle → Language Focus ตามเกณฑ์ Ellis 2003) แยกข้อมูลแผนสอนและ enrichment รายชั้นออกเป็นโมดูลย่อย (`dualModePlansM1.ts`, `dualModePlansM2.ts`, `dualModePlansM3Onet.ts`, `courseTracks.ts`) แล้วผสานใน `grammarPresentationData.ts` จากนั้นอัปเกรด `GrammarPresentationDeck.tsx`, `TeachingClassroomTools.tsx` และ `/challenge/grammar/page.tsx` ให้ครูและนักเรียนสลับใช้ได้ทั้ง 2W3P และ TBL ในหน้าเดียว

**Tech Stack:** Next.js App Router (16.2.9), React 19, TypeScript, Tailwind CSS, Node native test runner (`node --test 'src/lib/**/*.test.ts'`), ESLint.

---

## กรอบทฤษฎี Dual-Mode (2W3P + TBL) ที่ยึดถือเป็นมาตรฐานกลาง

ทุกหน่วยการสอน (34 Units) มีแผนสอนครบทั้ง 2 รูปแบบใน 1 คาบ (50 นาที) พร้อม `defaultMode` ที่เหมาะสมและสลับได้ทันที:

### โหมด A: 2W3P (Warm-up → Present → Practice → Production → Wrap-up) — 50 นาที
1. **W1 — Warm-up (5 นาที):** กระตุ้นความสนใจและ Schema เดิมด้วยคำทาย/สถานการณ์สั้น + วงล้อสุ่มชื่อ
2. **P1 — Presentation (12 นาที):** สอนโครงสร้าง/จุดสังเกตจาก `conceptSlides` + `spotDifferences` + `examScanSteps` + `QUICK_GRAMMAR_CHEAT_SHEETS` พร้อมจดสูตรลัดลงสมุด
3. **P2 — Practice (13 นาที):** ฝึกแบบมีครูไกด์ผ่าน `practiceQuestions` (5 ข้อ) + `realOnetQuestions` (3 หรือ 9 ข้อ) / PDF / `/challenge/grammar`
4. **P3 — Production (15 นาที):** นักเรียนผลิตผลงาน/แก้โจทย์ด้วยตนเองผ่าน **3 ช่องทาง (`system` / `paper` / `notebook`)**
5. **W2 — Wrap-up (5 นาที):** สุ่มสรุป `keyTakeaway` + ออก Exit Ticket 1 บรรทัด + พิมพ์/ส่งใบสรุปท้ายคาบ

### โหมด B: TBL (Willis 1996 + Ellis 2003) — 50 นาที (Task-First, Form-After)

ทุกหน่วยการสอน (34 Units) ต้องออกแบบตามหลัก **Jane Willis (1996)** และ **Rod Ellis (2003)** ดังนี้:

1. **ลำดับการเรียนรู้แบบ TBL (Task-First, Form-After — ไม่ใช่สอนกฎนำแล้วทำแบบฝึกหัด):**
   - **Phase 1: Pre-task (10 นาที)**
     - *Schema & Topic Activation:* กระตุ้นความรู้เดิมด้วยสถานการณ์จริง/ภาพ/ป้าย/บริบท
     - *Task Framing:* อธิบายภารกิจและผลลัพธ์ปลายทาง (Outcome) ให้ชัด
     - *Lexical Priming:* ปูคำศัพท์/วลีตั้งต้น (`usefulPhrases` + `essentialVocab`) โดยยังไม่เฉลยกฎไวยากรณ์ล่วงหน้า
   - **Phase 2: Task Cycle (25 นาที)**
     - *Task (12 นาที):* กิจกรรมเน้นความหมาย (Meaning-focused) ที่มี **Gap** (Information Gap / Reasoning Gap / Opinion Gap) และมี **Outcome ที่จับต้องได้** โดยระบุกิจกรรมครบ **3 ช่องทางเลือกใช้**:
       1. `system`: ลงมือทำผ่านระบบ VJ (`/challenge/worksheets`, `/challenge/grammar`, `/challenge/puzzle`, `/challenge/onet`)
       2. `paper`: ลงมือทำในกระดาษ (`onet-content.pdf`, `onet-exam.pdf`, หรือใบงาน TBL พิมพ์ 1 หน้าต่อคาบ)
       3. `notebook`: ลงมือทำลงสมุด (Clue-marking, ตารางเปรียบเทียบ, Mini-dialogue/Production, Peer-check)
     - *Planning (7 นาที):* นักเรียนจับคู่/กลุ่มย่อยเตรียมนำเสนอผลลัพธ์ พร้อม Checklist ตรวจความถูกต้อง
     - *Report (6 นาที):* สุ่ม/ตัวแทนนำเสนอผลลัพธ์ (ใช้ร่วมกับ `RandomStudentWheelModal`) ครูทำหน้าที่เป็นผู้ดำเนินรายการและสะท้อนความหมาย
   - **Phase 3: Language Focus (15 นาที)**
     - *Analysis (8 นาที):* ดึงตัวอย่างจากภารกิจมาสังเกตโครงสร้าง (Consciousness-raising) ผ่าน `conceptSlides`, `spotDifferences`, `examScanSteps`, `commonTrap` และ `QUICK_GRAMMAR_CHEAT_SHEETS`
     - *Practice (7 นาที):* ฝึกย้ำความแม่นยำ (Form-focused consolidation) ผ่าน `practiceQuestions` (5 ข้อ), `realOnetQuestions` (3 หรือ 9 ข้อ) และ `recommendedWorksheets`

2. **การจัดประเภท Task ตาม Willis/Ellis (`tblTaskType`):**
   - `listing_sorting` (จัดกลุ่ม/เรียงลำดับ — เช่น Word Classes, Adjective Order, Paragraph Org)
   - `comparing` (เปรียบเทียบ/หาจุดต่าง — เช่น Comparisons, UK vs US, Past Simple vs Perfect)
   - `problem_solving` (แก้ปัญหา/สืบสวนหาความจริง — เช่น Past Continuous Alibi, Error Detective, O-NET Cloze Reasoning)
   - `information_gap` (เติมข้อมูลที่ขาดระหว่างคู่ — เช่น WH-Questions, Directions, Indirect Questions)
   - `sharing_experience` (แลกเปลี่ยนประสบการณ์ — เช่น Adverbs of Frequency, `used to`, Festivals)
   - `creative_task` (สร้างชิ้นงาน/บทสนทนา — เช่น Role-play ร้านอาหาร/หาหมอ, ประกาศสิ่งแวดล้อม)

---

## Global Constraints

- ห้ามแก้ไขหรือทำลายโครงสร้างเดิมของ `conceptSlides`, `practiceQuestions`, `realOnetQuestions` ที่ `/admin/teach` และ `/challenge/grammar` ใช้งานอยู่ (Backward-compatible 100%)
- ทุก Unit ใน `GRAMMAR_TEACHING_UNITS` (`Unit 1–25`) ต้องยังคงมี `practiceQuestions.length === 5` และ `realOnetQuestions.length === 3` ตามสัญญาใน `src/lib/grammarPresentation.test.ts`
- ทุก Unit ใน `ONET_WRITING_BOOSTER_UNITS` (`Unit 101–109`) ต้องยังคงมี `practiceQuestions.length === 5` และ `Unit 106–109` มี `realOnetQuestions.length === 9`
- รหัสใบงานทุกตัวใน `recommendedWorksheets` ต้องมีอยู่จริงใน `ALL_WORKSHEETS` (`M1-U1..M1-U18`, `M2-U1..M2-U19`, `M3-U1..M3-U20`)
- งบเวลาใน `tblPlan.timeBudget` ของทุก Unit ต้องรวมกันได้ **50 นาที** (สำหรับ 1 คาบมาตรฐาน: `preTaskMinutes + taskMinutes + planningMinutes + reportMinutes + analysisMinutes + practiceMinutes === 50`)
- `npm run check` (`npm run lint && npm run typecheck && npm test`) ต้องผ่านทั้งหมดหลังจบงาน

## Review Focus

- **O-NET Booster 1–5 (`teacherScript` ว่าง & ใบงานซ้ำ):** ปัจจุบัน `Unit 101–105` มี `teacherScript: ""` และ `recommendedWorksheets` ซ้ำกันทั้ง 5 บท (`["M3-U1","M3-U4","M3-U8"]`) — ต้องเขียนบทพูดครูให้ครบและจับคู่ใบงานให้ตรงเรื่อง
- **Unit 1–25 ขาด 4-Dimension Analysis:** ปัจจุบันคำถามทั้ง 200 ข้อใน `Unit 1–25` ไม่มี `howToApproach`, `mustKnowRule`, `essentialVocab`, `keyTakeaway` — ต้องเติมให้ครบเหมือน `Unit 101–109`
- **ห้องเรียนที่อุปกรณ์ไม่เท่ากัน:** ถ้าห้องไม่มีมือถือ/คอมพ์ กิจกรรมต้องทำผ่าน `paper` หรือ `notebook` ได้สมบูรณ์โดยไม่พึ่งพาเว็บอย่างเดียว
- **ป้องกันโหมดเดิมพัง:** ครูที่คุ้นเคยกับปุ่ม `1. เนื้อหา / 2. ฝึกทำ / 3. ข้อสอบ O-NET` ต้องยังสลับกลับไปใช้ได้ ไม่โดนบังคับใช้เฉพาะโหมด TBL
- **ความถูกต้องของเลขหน้า PDF & Route:** ปุ่มเปิด PDF และลิงก์ `/challenge/worksheets`, `/challenge/grammar`, `/challenge/puzzle`, `/challenge/onet` ต้องตรงกับไฟล์ที่มีจริงใน `public/` และ `src/app/`

---

## File Structure

- Modify: `src/data/grammar/types.ts` — เพิ่ม interfaces สำหรับ `TblLessonPlan`, `TblTaskType`, `TblDeliveryChannels`, `CourseTrackPlan`
- Create: `src/data/grammar/tblPlansPart1.ts` — แผน TBL ละเอียดสำหรับ `Unit 1–10`
- Create: `src/data/grammar/tblPlansPart2.ts` — แผน TBL ละเอียดสำหรับ `Unit 11–25`
- Create: `src/data/grammar/tblPlansBooster.ts` — แผน TBL ละเอียดสำหรับ `Unit 101–109` (5 Boosters + 4 Past Exams)
- Create: `src/data/grammar/courseTracks.ts` — ตารางกำหนดการสอน **3 คาบ/สัปดาห์** สำหรับ ม.1 (18 คาบ), ม.2 (18 คาบ), ม.3+ติว O-NET (18 คาบ) เชื่อม Unit + ใบงาน + ช่องทางปฏิบัติ
- Modify: `src/data/grammar/grammarUnitsPart1.ts`, `grammarUnitsPart2A.ts`, `grammarUnitsPart2B.ts`, `grammarUnitsPart3.ts`, `grammarUnitsPart4.ts`, `grammarUnitsPart5.ts` — ขยาย Slide (`spotDifferences`, `examScanSteps`) และเติม 4-Dimension Analysis (`howToApproach`, `mustKnowRule`, `essentialVocab`, `keyTakeaway`) ครบทั้ง 25 บท (200 ข้อ)
- Modify: `src/data/grammar/onetWritingBoosterUnits.ts` — เติม `teacherScript` ครบ 25 สไลด์ของ Booster 1–5 และแก้ `recommendedWorksheets` ให้ตรงเรื่อง
- Modify: `src/data/grammar/grammarPresentationData.ts` — ผสาน `tblPlan` เข้า `ALL_TEACHING_UNITS` และ export `COURSE_TRACKS`
- Modify: `src/components/admin/GrammarPresentationDeck.tsx` — เพิ่มโหมดการสอน TBL (`Pre-task → Task Cycle → Language Focus`), แผงกิจกรรม 3 ช่องทาง (`ระบบ / กระดาษ / สมุด`), ตัวจับเวลา Phase, และมุมมองตารางสอน 3 คาบ/สัปดาห์ในหน้าแรก
- Modify: `src/components/admin/TeachingClassroomTools.tsx` — เพิ่มปุ่มพิมพ์ **ใบงานกิจกรรม TBL (1 หน้า/คาบ)** และ **การ์ดโจทย์ลงสมุด** ใน `PrintAndLineSummaryModal`
- Modify: `src/app/challenge/grammar/page.tsx` — แสดงภารกิจ TBL, คำศัพท์ตั้งต้น (`essentialVocab`) และ 4-Dimension Analysis ในฝั่งนักเรียนครบทั้ง 34 หน่วย
- Modify: `src/lib/grammarPresentation.test.ts` — เพิ่ม contract tests ตรวจสอบ TBL schema, time budget 50 นาที, 3 ช่องทางปฏิบัติ, 4-dimension analysis ครบ 34 หน่วย, และความถูกต้องของ `COURSE_TRACKS` และ `recommendedWorksheets`

---

### Task 1: ขยาย Type Contracts สำหรับ TBL และ 50-Minute Lesson Plan

**Files:**
- Modify: `src/data/grammar/types.ts:1-90`
- Test: `src/lib/grammarPresentation.test.ts`

**Interfaces:**
- Produces in `src/data/grammar/types.ts`:
  - `TblTaskType`: `'listing_sorting' | 'comparing' | 'problem_solving' | 'information_gap' | 'sharing_experience' | 'creative_task'`
  - `TblFocusType`: `'focused' | 'unfocused'` (ตาม Ellis 2003)
  - `TblChannelActivity`: `{ title: string; steps: string[]; resourceRef?: string; deliverable: string }`
  - `TblLessonPlan`: `{ taskType: TblTaskType; focusType: TblFocusType; realWorldContext: string; timeBudget: { preTaskMinutes: number; taskMinutes: number; planningMinutes: number; reportMinutes: number; analysisMinutes: number; practiceMinutes: number }; preTask: { hookPrompt: string; schemaQuestions: string[]; usefulLanguage: Array<{ phrase: string; meaning: string }>; taskFraming: string }; taskCycle: { taskGoal: string; communicationGap: string; outcome: string; channels: { system: TblChannelActivity; paper: TblChannelActivity; notebook: TblChannelActivity }; planningChecklist: string[]; reportFormat: string; teacherFeedbackFocus: string }; languageFocus: { noticingPrompts: string[]; cheatSheetId?: string; followUpHomework: string } }`
  - `CourseTrackSession`: `{ week: number; period: 1 | 2 | 3; title: string; unitNumber?: number; primaryWorksheetId: string; backupWorksheetIds?: string[]; deliveryMode: 'system' | 'paper' | 'notebook' | 'hybrid'; activitySummary: string }`

- [ ] **Step 1: Write failing contract test in `src/lib/grammarPresentation.test.ts`**

เพิ่ม test stub ที่ import `TblLessonPlan` และตรวจ helper `getTotalTblMinutes(plan)` (ที่ต้องรวมได้ 50 นาที):

```ts
import { getTotalTblMinutes, type TblLessonPlan } from '../data/grammar/types.ts';

test('getTotalTblMinutes sums 6 TBL sub-phases accurately', () => {
  const sample: TblLessonPlan['timeBudget'] = {
    preTaskMinutes: 10,
    taskMinutes: 12,
    planningMinutes: 7,
    reportMinutes: 6,
    analysisMinutes: 8,
    practiceMinutes: 7,
  };
  assert.equal(getTotalTblMinutes(sample), 50);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test src/lib/grammarPresentation.test.ts`
Expected: FAIL (`SyntaxError` — `getTotalTblMinutes` not exported from `types.ts`).

- [ ] **Step 3: Implement TBL interfaces and `getTotalTblMinutes` in `src/data/grammar/types.ts`**

เพิ่ม `TblTaskType`, `TblFocusType`, `TblChannelActivity`, `TblLessonPlan`, `CourseTrackSession`, `CourseTrackDefinition`, เพิ่ม `tblPlan?: TblLessonPlan;` บน `GrammarTeachingUnit` และ export `getTotalTblMinutes(budget)`.

- [ ] **Step 4: Run tests and typecheck to verify pass**

Run: `node --test src/lib/grammarPresentation.test.ts && npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/grammar/types.ts src/lib/grammarPresentation.test.ts
git commit -m "feat(teach): add Willis/Ellis TBL lesson plan types and 50-min budget helper"
```

---

### Task 2: สร้างแผนกำหนดการสอน 3 คาบ/สัปดาห์ (ม.1 / ม.2 / ม.3+ติว) และแก้ Worksheet Mapping ของ Booster 1–5

**Files:**
- Create: `src/data/grammar/courseTracks.ts`
- Modify: `src/data/grammar/onetWritingBoosterUnits.ts:15-19` (และอีก 4 Boosters)
- Modify: `src/data/grammar/grammarPresentationData.ts`
- Test: `src/lib/grammarPresentation.test.ts`

**Interfaces:**
- Consumes: `CourseTrackDefinition`, `CourseTrackSession` from `src/data/grammar/types.ts`, `ALL_WORKSHEETS` from `src/data/worksheets/index.ts`
- Produces: `COURSE_TRACKS: CourseTrackDefinition[]` (`M1`, `M2`, `M3_ONET`) ใน `src/data/grammar/courseTracks.ts` และ re-export ใน `src/data/grammar/grammarPresentationData.ts`

- [ ] **Step 1: Write failing tests for Booster worksheet alignment and `COURSE_TRACKS`**

```ts
import { ALL_WORKSHEETS } from '../data/worksheets/index.ts';
import { COURSE_TRACKS } from '../data/grammar/grammarPresentationData.ts';

test('Booster 101-105 have distinct topic-aligned recommendedWorksheets and all IDs exist in ALL_WORKSHEETS', () => {
  const validIds = new Set(ALL_WORKSHEETS.map((w) => `${w.grade}-U${w.unitNumber}`));
  const boosters = ONET_WRITING_BOOSTER_UNITS.filter((u) => u.unitNumber <= 105);
  const serializedSets = new Set(boosters.map((u) => JSON.stringify(u.recommendedWorksheets)));
  assert.ok(serializedSets.size >= 4, 'Boosters 1-5 should not share identical copy-pasted worksheet sets');
  for (const u of ALL_TEACHING_UNITS) {
    for (const wsId of u.recommendedWorksheets ?? []) {
      assert.ok(validIds.has(wsId), `Invalid worksheet ID ${wsId} in unit ${u.unitNumber}`);
    }
  }
});

test('COURSE_TRACKS defines M1, M2, and M3_ONET with 18 periods (6 weeks x 3 periods)', () => {
  assert.equal(COURSE_TRACKS.length, 3);
  for (const track of COURSE_TRACKS) {
    assert.equal(track.sessions.length, 18, `${track.id} must have 18 sessions`);
    for (const s of track.sessions) {
      assert.ok([1, 2, 3].includes(s.period));
      assert.ok(s.primaryWorksheetId.length > 0);
    }
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test src/lib/grammarPresentation.test.ts`
Expected: FAIL (`COURSE_TRACKS` not found + Booster worksheet sets identical).

- [ ] **Step 3: Create `src/data/grammar/courseTracks.ts` and update Booster `recommendedWorksheets`**

1. สร้าง `COURSE_TRACKS` ครบ 3 ชั้น (ชั้นละ 6 สัปดาห์ × 3 คาบ = 18 คาบ):
   - **`M1`:** สัปดาห์ 1–3 สอน Unit `1, 11, 12, 21, 3, 13, 22, 16, 19` คู่ใบงาน `M1` → สัปดาห์ 4–6 คาบปฏิบัติการคำศัพท์-โครงสร้างครบ `M1-U1..M1-U18` + Puzzle World 1–2
   - **`M2`:** สัปดาห์ 1–3 สอน Unit `2, 14, 4, 5, 23, 17, 18` + ปฏิบัติการ `M2` → สัปดาห์ 4–6 ครบ `M2-U1..M2-U19` + ปู `Unit 8, 9`
   - **`M3_ONET`:** สัปดาห์ 1–2 สอน Unit `6, 7, 15, 24, 20, 25` → สัปดาห์ 3 สอน `Unit 8, 9, 10` → สัปดาห์ 4–6 ติวเข้ม `Unit 101–105` (Booster 1–5) + `Unit 106–109` (O-NET 2565–2568) + `/challenge/onet`
2. ปรับ `recommendedWorksheets` ของ `Unit 101–105` ใน `onetWritingBoosterUnits.ts`:
   - `101 (Connectors)`: `['M3-U1', 'M3-U12', 'M3-U14']`
   - `102 (Comparisons)`: `['M3-U3', 'M3-U4', 'M3-U10']`
   - `103 (Passive Voice)`: `['M3-U1', 'M3-U2', 'M3-U7']`
   - `104 (Parts of Speech)`: `['M3-U3', 'M3-U4', 'M3-U6']`
   - `105 (Sentence Org)`: `['M3-U8', 'M3-U9', 'M3-U13']`

- [ ] **Step 4: Run test to verify pass**

Run: `node --test src/lib/grammarPresentation.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/grammar/courseTracks.ts src/data/grammar/onetWritingBoosterUnits.ts src/data/grammar/grammarPresentationData.ts src/lib/grammarPresentation.test.ts
git commit -m "feat(teach): add 3-period/week TBL course tracks and align Booster worksheets"
```

---

### Task 3: เพิ่มเนื้อหาละเอียด + แผน TBL สำหรับ ม.1 (Unit 1, 3, 11, 12, 13, 16, 19, 21, 22 — 9 หน่วย)

**Files:**
- Create: `src/data/grammar/tblPlansPart1.ts` (สร้างแผน TBL ของ Unit `1, 3`)
- Create: `src/data/grammar/tblPlansPart2.ts` (สร้างไฟล์รองรับ Unit `11, 12, 13, 16, 19, 21, 22`)
- Modify: `src/data/grammar/grammarUnitsPart1.ts` (Unit `1, 3`)
- Modify: `src/data/grammar/grammarUnitsPart3.ts` (Unit `11, 12, 13`)
- Modify: `src/data/grammar/grammarUnitsPart4.ts` (Unit `16, 19`)
- Modify: `src/data/grammar/grammarUnitsPart5.ts` (Unit `21, 22`)
- Modify: `src/data/grammar/grammarPresentationData.ts` (attach `tblPlan` lookup)
- Test: `src/lib/grammarPresentation.test.ts`

**รายละเอียดเชิงเนื้อหา & TBL ของ ม.1 ที่ต้องใส่ให้ครบทั้ง 9 หน่วย:**
- เติม `spotDifferences` (อย่างน้อย 2 คู่ ถูก ✓ vs ผิด ✗) และ `examScanSteps` (3–4 ขั้นตอนสแกนโจทย์) ใน `conceptSlides` ของทุกหน่วย ม.1
- เติม 4-Dimension Analysis (`howToApproach` ≥ 2 ขั้น, `mustKnowRule`, `essentialVocab` ≥ 2 คำ, `keyTakeaway`) ให้ครบทั้ง `9 × 8 = 72` ข้อ
- ออกแบบ `TblLessonPlan` ประจำแต่ละบท (งบเวลา 50 นาที):
  - **Unit 1 (S+V+O & WH):** *Information Gap* — "Student Profile Detective" จับคู่ถาม-ตอบข้อมูลเพื่อนที่หายไป 4 ช่อง แล้วรายงานหน้าชั้น
  - **Unit 3 (Time Signals):** *Comparing / Sorting* — "Yesterday vs Every Day Diary" แยกการ์ดกิจวัตรประจำวันกับเมื่อวานแล้วเล่าตารางเวลาเพื่อน
  - **Unit 11 (Articles & There is/are):** *Information Gap* — "Spot the Room Difference" อธิบายสิ่งของในห้องสองภาพที่ต่างกันด้วย `a/an/the` และ `There is/are`
  - **Unit 12 (Pronouns 5 ชนิด):** *Problem-Solving* — "Fix the Ambiguous Story" แก้เรื่องสั้นที่เขียนชื่อซ้ำๆ ให้เป็นสรรพนามและ `-self` ที่ถูกต้อง
  - **Unit 13 (Prepositions & Imperatives):** *Information Gap* — "School Treasure Map" บอกทางเพื่อนจากหน้าโรงเรียนไปห้องสมุด/โรงอาหารตามเวลาเปิด-ปิด
  - **Unit 16 (Daily Conversation 1):** *Creative Task* — "Phone Call Rescue" จำลองสายโทรศัพท์นัดหมาย/ถามสารทุกข์สุกดิบ 4 บรรทัด
  - **Unit 19 (Jobs & Digital Tech):** *Problem-Solving* — "Career & App Matchmaker" จับคู่ปัญหาของคนทำงานกับอาชีพและเครื่องมือดิจิทัลที่ช่วยแก้ได้
  - **Unit 21 (Uncountables, ’s & OSASCOMP):** *Listing & Sorting* — "Lost & Found Counter" เขียนป้ายบรรยายของหาย (ระบุจำนวน+เจ้าของ+ลำดับ Adj) เพื่อประกาศหาเจ้าของ
  - **Unit 22 (Adverbs & S-V Agreement):** *Sharing Experience* — "Class Habit Poll" สำรวจความถี่กิจกรรมเพื่อน 3 คน แล้วสรุปผลเป็นประโยคที่กริยาตรงกับประธาน

- [ ] **Step 1: Write failing test for M1 Units (72 questions 4D analysis + `tblPlan` 50m + 3 channels)**

```ts
const M1_UNIT_NUMBERS = [1, 3, 11, 12, 13, 16, 19, 21, 22];

test('All 9 M1 units have complete TBL plans (50 min) and 4-dimension question analysis', () => {
  for (const num of M1_UNIT_NUMBERS) {
    const u = GRAMMAR_TEACHING_UNITS.find((x) => x.unitNumber === num)!;
    assert.ok(u.tblPlan, `Unit ${num} missing tblPlan`);
    assert.equal(getTotalTblMinutes(u.tblPlan.timeBudget), 50);
    assert.ok(u.tblPlan.taskCycle.channels.system.steps.length >= 2);
    assert.ok(u.tblPlan.taskCycle.channels.paper.steps.length >= 2);
    assert.ok(u.tblPlan.taskCycle.channels.notebook.steps.length >= 2);
    for (const q of [...u.practiceQuestions, ...u.realOnetQuestions]) {
      assert.ok((q.howToApproach?.length ?? 0) >= 2, `Missing howToApproach in ${q.id}`);
      assert.ok(q.mustKnowRule?.trim(), `Missing mustKnowRule in ${q.id}`);
      assert.ok((q.essentialVocab?.length ?? 0) >= 2, `Missing essentialVocab in ${q.id}`);
      assert.ok(q.keyTakeaway?.trim(), `Missing keyTakeaway in ${q.id}`);
    }
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test src/lib/grammarPresentation.test.ts`
Expected: FAIL (`Unit 1 missing tblPlan`).

- [ ] **Step 3: Implement M1 TBL plans and enrich M1 concept slides & 72 questions**

เขียน `tblPlansPart1.ts` (Unit 1, 3) และ `tblPlansPart2.ts` (Unit 11, 12, 13, 16, 19, 21, 22) อัปเดต `grammarUnitsPart1/3/4/5.ts` และเชื่อมต่อใน `grammarPresentationData.ts`.

- [ ] **Step 4: Run test & typecheck to verify pass**

Run: `node --test src/lib/grammarPresentation.test.ts && npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/grammar/tblPlansPart1.ts src/data/grammar/tblPlansPart2.ts src/data/grammar/grammarUnitsPart1.ts src/data/grammar/grammarUnitsPart3.ts src/data/grammar/grammarUnitsPart4.ts src/data/grammar/grammarUnitsPart5.ts src/data/grammar/grammarPresentationData.ts src/lib/grammarPresentation.test.ts
git commit -m "feat(teach): enrich M1 units (9 units) with Willis/Ellis TBL plans and 4D analysis"
```

---

### Task 4: เพิ่มเนื้อหาละเอียด + แผน TBL สำหรับ ม.2 (Unit 2, 4, 5, 14, 17, 18, 23 — 7 หน่วย)

**Files:**
- Modify: `src/data/grammar/tblPlansPart1.ts` (เพิ่ม Unit `2, 4, 5`)
- Modify: `src/data/grammar/tblPlansPart2.ts` (เพิ่ม Unit `14, 17, 18, 23`)
- Modify: `src/data/grammar/grammarUnitsPart1.ts` (Unit `2, 4, 5`)
- Modify: `src/data/grammar/grammarUnitsPart3.ts` (Unit `14`)
- Modify: `src/data/grammar/grammarUnitsPart4.ts` (Unit `17, 18`)
- Modify: `src/data/grammar/grammarUnitsPart5.ts` (Unit `23`)
- Test: `src/lib/grammarPresentation.test.ts`

**รายละเอียดเชิงเนื้อหา & TBL ของ ม.2 ที่ต้องใส่ให้ครบทั้ง 7 หน่วย:**
- เติม `spotDifferences` + `examScanSteps` ใน `conceptSlides` และเติม 4-Dimension Analysis ให้ครบทั้ง `7 × 8 = 56` ข้อ
- ออกแบบ `TblLessonPlan` (50 นาที, `focused` tasks ตาม Ellis 2003):
  - **Unit 2 (Word Classes & Word Forms):** *Listing & Sorting* — "Blank Slot Surgeon" วิเคราะห์ข้อความข่าวสั้นที่ถูกลบคำ 6 จุด แล้วคาดเดาชนิดคำจากคำข้างหน้า–ข้างหลังก่อนดูช้อยส์
  - **Unit 4 (Future, Present Perfect & Modals):** *Decision-Making* — "School Camp Checklist" วางแผนค่าย 1 วัน ระบุสิ่งที่ทำเสร็จแล้ว (`already/just`), สิ่งที่จะทำ (`will/going to`) และกฎค่าย (`must/should`)
  - **Unit 5 (Gerund, Infinitive & Phrasal Verbs):** *Sharing Experience* — "Habit & Dream Swap" สัมภาษณ์เพื่อนเรื่องกิจกรรมที่ชอบ (`enjoy V.ing`), สิ่งที่ตั้งใจจะทำ (`decide to V.1`) และกิจวัตรด้วย Phrasal Verbs
  - **Unit 14 (Past Continuous & used to):** *Problem-Solving* — "Classroom Alibi Investigation" จับคู่สืบสวนเหตุการณ์เมื่อคืนเวลา 20.00 น. (`While I was..., X happened`) เทียบกับนิสัยในอดีต (`used to`)
  - **Unit 17 (Shopping, Restaurant, Doctor):** *Creative Task / Information Gap* — "Real-Life Counter Role-Play" จับคู่ลูกค้า–พนักงาน/แพทย์แก้ปัญหาสถานการณ์จำลอง (สั่งอาหารแพ้ถั่ว, เปลี่ยนไซส์เสื้อ, อธิบายอาการป่วย)
  - **Unit 18 (Prefixes & Context Clues):** *Problem-Solving* — "Alien Word Decoder" อ่านย่อหน้าที่มีคำศัพท์ยาก 4 คำ แล้วใช้ Prefixes/คำข้างเคียงถอดรหัสความหมายโดยห้ามเปิดพจนานุกรม
  - **Unit 23 (Result Clauses & Past Perfect):** *Comparing & Problem-Solving* — "Why Did We Miss the Bus?" เรียงลำดับเหตุการณ์ 2 ช่วงในอดีต (`had + V.3` เกิดก่อน) พร้อมสรุปสาเหตุด้วย `too...to / so...that`

- [ ] **Step 1: Write failing test for M2 Units (56 questions 4D analysis + `tblPlan` 50m)**
- [ ] **Step 2: Run test to verify it fails** (`node --test src/lib/grammarPresentation.test.ts`)
- [ ] **Step 3: Implement M2 TBL plans in `tblPlansPart1/2.ts` and enrich M2 units in `grammarUnitsPart1/3/4/5.ts`**
- [ ] **Step 4: Run test & typecheck to verify pass**
- [ ] **Step 5: Commit**

```bash
git add src/data/grammar/tblPlansPart1.ts src/data/grammar/tblPlansPart2.ts src/data/grammar/grammarUnitsPart1.ts src/data/grammar/grammarUnitsPart3.ts src/data/grammar/grammarUnitsPart4.ts src/data/grammar/grammarUnitsPart5.ts src/lib/grammarPresentation.test.ts
git commit -m "feat(teach): enrich M2 units (7 units) with Willis/Ellis TBL plans and 4D analysis"
```

---

### Task 5: เพิ่มเนื้อหาละเอียด + แผน TBL สำหรับ ม.3 และกลยุทธ์ O-NET (Unit 6, 7, 8, 9, 10, 15, 20, 24, 25 — 9 หน่วย)

**Files:**
- Modify: `src/data/grammar/tblPlansPart1.ts` (เพิ่ม Unit `6, 7, 8, 9, 10`)
- Modify: `src/data/grammar/tblPlansPart2.ts` (เพิ่ม Unit `15, 20, 24, 25`)
- Modify: `src/data/grammar/grammarUnitsPart2A.ts` (Unit `6, 7, 8`)
- Modify: `src/data/grammar/grammarUnitsPart2B.ts` (Unit `9, 10`)
- Modify: `src/data/grammar/grammarUnitsPart3.ts` (Unit `15`)
- Modify: `src/data/grammar/grammarUnitsPart4.ts` (Unit `20`)
- Modify: `src/data/grammar/grammarUnitsPart5.ts` (Unit `24, 25`)
- Test: `src/lib/grammarPresentation.test.ts`

**รายละเอียดเชิงเนื้อหา & TBL ของ ม.3 + กลยุทธ์ O-NET ที่ต้องใส่ให้ครบทั้ง 9 หน่วย:**
- เติม `spotDifferences` + `examScanSteps` และเติม 4-Dimension Analysis ให้ครบทั้ง `9 × 8 = 72` ข้อ
- ออกแบบ `TblLessonPlan` (50 นาที):
  - **Unit 6 (Comparisons, Passive & If-Clause):** *Problem-Solving* — "School Green Rule Proposal" เทียบ 2 ทางเลือก (Comparisons), อธิบายกระบวนการรีไซเคิล (Passive) และผลกระทบ (`If we..., we will/would...`)
  - **Unit 7 (Connectors & Relative Clauses):** *Comparing / Problem-Solving* — "Combine the News Report" รวมประโยคข่าวสั้น 4 คู่ให้สละสลวยด้วย Relative Pronouns และ Connectors
  - **Unit 8 (O-NET Conversation & 15 Idioms):** *Information Gap* — "Tone & Idiom Match" จับคู่สถานการณ์กับสำนวน 15 คำที่เหมาะกับน้ำเสียง (ยินดี/เห็นใจ/ปฏิเสธสุภาพ)
  - **Unit 9 (O-NET Reading Quick Wins):** *Problem-Solving* — "30-Second Sign & Graph Hunt" แข่งสแกนหาข้อเท็จจริงจากป้ายประกาศ/กราฟ 3 ชิ้นโดยอ่านคำถามก่อน
  - **Unit 10 (O-NET Writing & Paragraph Org):** *Listing & Sorting* — "Jumbled Paragraph Rebuilder" เรียงประโยคที่สลับลำดับ 5 แผ่นให้เป็นย่อหน้าที่สมบูรณ์พร้อมระบุคำเชื่อมตัวชี้
  - **Unit 15 (Question Tags & Indirect Questions):** *Information Gap* — "Polite Tourist Survey" เปลี่ยนคำถามตรงเป็น Indirect Questions เพื่อถามข้อมูลอาคันตุกะ + ยืนยันด้วย Question Tags
  - **Unit 20 (Environment & Disasters):** *Problem-Solving / Decision-Making* — "Disaster Emergency Kit" จัดอันดับสิ่งของและแผนรับมือภัยพิบัติ 3 แบบเป็นภาษาอังกฤษ
  - **Unit 24 (Reported Speech):** *Information Gap* — "Telephone Message Relay" ฟังคำพูด/คำสั่ง/คำถามจากฝ่าย A แล้วส่งต่อเป็นคำพูดทางอ้อมให้ฝ่าย B บันทึก
  - **Unit 25 (Culture, Festivals & UK vs US):** *Comparing* — "Cross-Cultural Etiquette Guide" เทียบมารยาทและคำศัพท์ UK vs US ที่นักท่องเที่ยวไทยมักเข้าใจผิด

- [ ] **Step 1: Write failing test for M3 & ONET Strategy Units (72 questions 4D analysis + `tblPlan` 50m)**
- [ ] **Step 2: Run test to verify it fails**
- [ ] **Step 3: Implement M3/ONET TBL plans in `tblPlansPart1/2.ts` and enrich `grammarUnitsPart2A/2B/3/4/5.ts`**
- [ ] **Step 4: Run test & typecheck to verify pass**
- [ ] **Step 5: Commit**

```bash
git add src/data/grammar/tblPlansPart1.ts src/data/grammar/tblPlansPart2.ts src/data/grammar/grammarUnitsPart2A.ts src/data/grammar/grammarUnitsPart2B.ts src/data/grammar/grammarUnitsPart3.ts src/data/grammar/grammarUnitsPart4.ts src/data/grammar/grammarUnitsPart5.ts src/lib/grammarPresentation.test.ts
git commit -m "feat(teach): enrich M3 and ONET strategy units (9 units) with TBL plans and 4D analysis"
```

---

### Task 6: เติม Teacher Scripts และ TBL Missions ให้ O-NET Writing Booster & ข้อสอบจริง 2565–2568 (`Unit 101–109`)

**Files:**
- Create: `src/data/grammar/tblPlansBooster.ts` (แผน TBL ของ `Unit 101–109`)
- Modify: `src/data/grammar/onetWritingBoosterUnits.ts` (เติม `teacherScript` 25 สไลด์ใน `Unit 101–105`)
- Modify: `src/data/grammar/grammarPresentationData.ts` (ผสาน `tblPlansBooster` เข้า `ONET_WRITING_BOOSTER_UNITS`)
- Test: `src/lib/grammarPresentation.test.ts`

**รายละเอียดเชิงเนื้อหา & TBL สำหรับติว O-NET (Unit 101–109):**
- เติม `teacherScript` ภาษาไทยที่นำไปพูดสอนหน้าชั้นได้ทันทีครบทุก `conceptSlides` ของ `Unit 101–105` (25 สไลด์)
- ออกแบบ `TblLessonPlan` (50 นาที) สำหรับโค้งสุดท้าย ม.3:
  - **Unit 101–105 (Boosters 1–5):** ใช้รูปแบบ **Exam-Authentic Reasoning Task** — Pre-task ทายประโยคสั้น/จุดผิด → Task ทำ `TRY IT` แบบจับคู่ให้เหตุผลลงสมุด/กระดาษ (`onet-content.pdf` หน้า 1–10) โดยยังไม่เปิดเฉลย → Planning/Report ตัวแทนอธิบายวิธีตัดช้อยส์ → Language Focus วิเคราะห์จุดหลอก 3 ข้อ + ฝึกใบงาน `M3` ในระบบ
  - **Unit 106–109 (Past Exams 2565–2568):** ใช้รูปแบบ **Timed Exam Detective Squad** — Pre-task สแกนหัวข้อที่ออกปีนั้นๆ → Task จับเวลาทำจริง 9 ข้อ (`onet-exam.pdf` หน้า 1–8) + เขียน Clue Log ลงสมุด → Planning/Report เทียบคำตอบและโต้แย้งเหตุผลในกลุ่มย่อย → Language Focus เจาะลึกข้อต่อข้อด้วย 4-Dimension Analysis + ทำชุดเต็ม 32 ข้อผ่าน `/challenge/onet`

- [ ] **Step 1: Write failing test ensuring `Unit 101–109` have non-empty `teacherScript` on every concept slide and complete `tblPlan`**
- [ ] **Step 2: Run test to verify it fails**
- [ ] **Step 3: Create `tblPlansBooster.ts`, populate `teacherScript` in `onetWritingBoosterUnits.ts`, wire in `grammarPresentationData.ts`**
- [ ] **Step 4: Run test & typecheck to verify pass**
- [ ] **Step 5: Commit**

```bash
git add src/data/grammar/tblPlansBooster.ts src/data/grammar/onetWritingBoosterUnits.ts src/data/grammar/grammarPresentationData.ts src/lib/grammarPresentation.test.ts
git commit -m "feat(teach): add TBL missions and teacher scripts for ONET Boosters and 2565-2568 exams"
```

---

### Task 7: อัปเกรดหน้าสอนครู (`GrammarPresentationDeck.tsx` & `TeachingClassroomTools.tsx`) รองรับโหมด TBL + 3 ช่องทาง + ปริ้นท์ใบงาน TBL

**Files:**
- Modify: `src/components/admin/GrammarPresentationDeck.tsx`
- Modify: `src/components/admin/TeachingClassroomTools.tsx`
- Test: `src/lib/grammarPresentation.test.ts` (render/data contract checks)

**พฤติกรรม UI ที่ต้องเพิ่ม (ไม่กระทบโหมดเดิม):**
1. **มุมมองกำหนดการสอน 3 คาบ/สัปดาห์ (Course Track Bar) บนหน้าแรก (`showTopicHub`):**
   - แท็บสลับดูตารางสอนของ **ม.1 (18 คาบ)** / **ม.2 (18 คาบ)** / **ม.3 + ติว O-NET (18 คาบ)** กดคลิกคาบใดก็ได้เพื่อเปิดบทเรียนนั้นทันที พร้อมป้ายบอกใบงานหลักและช่องทางกิจกรรม
2. **โหมดการสอน TBL Stage (`tbl`) คู่กับโหมดเดิม:**
   - ใน Header Stage Switcher: เพิ่มปุ่ม **`🎯 แผนสอน TBL (50 นาที)`** (แสดงเฉพาะเมื่อ `currentUnit.tblPlan` มีข้อมูล) ที่จัดเรียง 3 Phase ตามทฤษฎี Willis:
     - **Step 1: Pre-task (10 น.)** — แสดง Hook, คำถามกระตุ้น Schema, คลังวลีตั้งต้น (`usefulLanguage` คลิกแปล/ฟังเสียงได้) และคำสั่งภารกิจ
     - **Step 2: Task Cycle (25 น.)** — แสดงเป้าหมาย/Gap/Outcome พร้อมปุ่มสลับ **3 ช่องทางปฏิบัติ (`💻 ผ่านระบบ` | `📄 กระดาษ` | `📓 ลงสมุด`)** + **Planning Checklist** + **Report Format** (มีปุ่มกดเปิดวงล้อสุ่มชื่อ `RandomStudentWheelModal` และปุ่มเริ่มจับเวลา Phase 10/12/7/6 นาที)
     - **Step 3: Language Focus (15 น.)** — แสดง `noticingPrompts`, ปุ่มลัดเปิด **`📖 ใบสรุปแกรมม่าข้างกาย`** ตรงกับ `cheatSheetId`, และปุ่มกระโดดไป **`2. ฝึกทำ`** / **`3. ข้อสอบ O-NET`** เพื่อทำ Form-focused Practice
3. **Printable TBL Task Sheet ใน `TeachingClassroomTools.tsx` (`PrintAndLineSummaryModal`):**
   - เพิ่มแท็บ/โหมด **"พิมพ์ใบงาน TBL ประจำคาบ (1 หน้า)"** สำหรับแจกกระดาษ และ **"ข้อความโจทย์ลงสมุด"** สำหรับขึ้นจอให้นักเรียนลอกเฉพาะหัวข้อสั้นๆ (ไม่ต้องปริ้นท์ทั้งชุด)

- [ ] **Step 1: Write unit/helper tests for TBL phase formatting & time-budget helper in `src/lib/grammarPresentation.test.ts`**
- [ ] **Step 2: Update `TeachingClassroomTools.tsx` to add printable TBL Task Sheet & Notebook Prompt view inside `PrintAndLineSummaryModal`**
- [ ] **Step 3: Update `GrammarPresentationDeck.tsx` with `tbl` teaching stage, 3-channel switcher, phase timer, and `COURSE_TRACKS` selector on the home hub**
- [ ] **Step 4: Run `npm run lint && npm run typecheck && npm test` to verify clean build**
- [ ] **Step 5: Commit**

```bash
git add src/components/admin/GrammarPresentationDeck.tsx src/components/admin/TeachingClassroomTools.tsx src/lib/grammarPresentation.test.ts
git commit -m "feat(teach): add TBL classroom mode, 3-channel task switcher, and course track hub"
```

---

### Task 8: อัปเกรดฝั่งนักเรียน (`/challenge/grammar/page.tsx`) ให้ดูภารกิจ TBL และวิเคราะห์โจทย์ 4 มิติได้ครบ 34 หน่วย

**Files:**
- Modify: `src/app/challenge/grammar/page.tsx`

**พฤติกรรมฝั่งนักเรียน:**
1. แสดงการ์ด **"🎯 ภารกิจฝึกทักษะ (TBL Mission)"** บนแท็บสรุปของนักเรียน พร้อมตัวเลือกวิธีส่งงานของห้อง (**ทำในระบบ / ทำในกระดาษ / ทำลงสมุด**) และปุ่มลิงก์ตรงไปยังใบงานหลักของหน่วยนั้น (`/challenge/worksheets/[unitId]`)
2. แสดง **4-Dimension Deep Analysis (`จุดสังเกต` / `วิธีมองโจทย์` / `กฎที่ต้องรู้` / `ศัพท์สำคัญ`)** และ `keyTakeaway` หลังนักเรียนกดตรวจคำตอบ ให้ครบทั้ง `Unit 1–25` และ `Unit 101–109` (ไม่ใช่แค่ Booster 101–109 เหมือนเดิม)

- [ ] **Step 1: Update `src/app/challenge/grammar/page.tsx` to render `tblPlan` mission summary, direct worksheet link, and 4D analysis for all 34 units**
- [ ] **Step 2: Run `npm run lint && npm run typecheck && npm test`**
- [ ] **Step 3: Commit**

```bash
git add src/app/challenge/grammar/page.tsx
git commit -m "feat(student): surface TBL missions and 4-dimension feedback across all 34 grammar units"
```

---

### Task 9: Final Verification Gate (Automated Contracts + Visual/Browser Smoke Check)

**Files:**
- Modify: `src/lib/grammarPresentation.test.ts` (tighten final assertions across all 34 units)

- [ ] **Step 1: Enforce strict global contract across all 34 units in `src/lib/grammarPresentation.test.ts`**
  - ตรวจ `ALL_TEACHING_UNITS.length === 34`
  - ตรวจทุกหน่วยมี `tblPlan` ครบ, `getTotalTblMinutes(u.tblPlan.timeBudget) === 50`, มีทั้ง 3 ช่องทาง (`system`, `paper`, `notebook`), มี `conceptSlides` ที่ `teacherScript` ไม่ว่าง, และคำถามทุกข้อมี 4-Dimension Analysis + `keyTakeaway`
  - ตรวจ `COURSE_TRACKS` ทุกคาบเชื่อมกับ `unitNumber` หรือ `primaryWorksheetId` ที่มีอยู่จริง
- [ ] **Step 2: Run full quality check**

Run: `npm run check`
Expected: `eslint`, `tsc --noEmit`, และ `node --test 'src/lib/**/*.test.ts'` ผ่านทั้งหมด 0 errors.

- [ ] **Step 3: Run production build & manual UI check on `/admin/teach` and `/challenge/grammar`**

Run: `npm run build`
Expected: Next.js production build ผ่านโดยไม่มี Type/SSR/Client error.

- [ ] **Step 4: Final commit**

```bash
git add src/lib/grammarPresentation.test.ts
git commit -m "test(teach): enforce full TBL and 4-dimension curriculum contracts across all 34 units"
```
