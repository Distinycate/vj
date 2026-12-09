# Vocab Journey 4-Skill CEFR (Pre-A1 → B2) Development & Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** พัฒนาระบบ **Vocab Journey** ให้เป็นแพลตฟอร์มการสอนและการฝึกภาษาอังกฤษครบทั้ง **4 ทักษะ (Listening, Speaking, Reading, Writing)** ตั้งแต่ **Pre-A1 ถึง B2** สอดคล้องกับ **หลักสูตรแกนกลางฯ ไทย พ.ศ. 2551 (ต 1.1–ต 4.2)**, **CEFR Companion Volume (2020) / FRELE-TH** และแก้จุดอ่อน **Thai L1 Interference** โดย **ต่อยอดสิ่งที่มีอยู่แล้ว** และ **สร้างเฉพาะโมดูลที่ยังขาด**

**Architecture:** ยึดหลัก **Reuse-First (`ponytail`)**: ต่อยอด `src/utils/audio.ts`, `src/data/grammar/*`, `src/components/admin/GrammarPresentationDeck.tsx`, `src/components/Dashboard.tsx`, และ `src/utils/pp5Evaluation.ts` ที่มีอยู่แล้ว แล้วเพิ่มโมดูลเฉพาะทาง 4 ทักษะแยกเป็น data + route ที่ชัดเจน (`/challenge/listening`, `/challenge/speaking`, `/challenge/reading`, `/challenge/writing`) พร้อม deterministic client/server validators และตัวตรวจ Thai L1 Error แบบไม่ต้องพึ่งพา AI ตลอดเวลา (มี graceful enhancement ร่วมกับ `/api/ai-insight` ที่มีอยู่แล้ว)

**Tech Stack:** Next.js App Router (16.2.9), React 19, TypeScript, Tailwind CSS, Web Speech Synthesis & Recognition APIs (with fallback), Supabase/PostgreSQL (optional progress persistence), Node native test runner (`node --test 'src/lib/**/*.test.ts'`).

**Spec:** [thai-core-curriculum-cefr-pre-a1-to-b2.md](../../research/thai-core-curriculum-cefr-pre-a1-to-b2.md)

---

## 0. Audit Matrix: อะไรมีอยู่แล้ว (Enhance) vs อะไรยังไม่มี (Add)

| โมดูล / ทักษะ | ✅ มีอยู่แล้วใน Vocab Journey (พัฒนาต่อ) | ➕ ยังไม่มี (สร้างเพิ่มใหม่) |
| :--- | :--- | :--- |
| **กรอบหลักสูตร & CEFR** | • 34 หน่วยสอน (`Unit 1–25` ม.1–ม.3 + `Unit 101–109` O-NET) พร้อม Dual-Mode `2W3P/TBL`<br>• `COURSE_TRACKS` 3 ชั้น (ม.1/ม.2/ม.3+ติว)<br>• `ADAPTIVE_RANK_CONFIG` 5 Rank / 10 Worlds<br>• `QUICK_GRAMMAR_CHEAT_SHEETS` 14 เรื่อง | • CEFR Tag (`Pre-A1..B2`), รหัสมาตรฐานไทย (`ต 1.1–ต 4.2`), และ `l1InterferenceTags` ในทุกหน่วย<br>• หน่วยปูพื้น **Pre-A1/A1 Bridge** (`Unit 0A–0B`: Phonics, Final Sounds, Copula `be`, Head Noun)<br>• หน่วยต่อยอด **B1+ → B2** (`Unit 26–33`: 8 เรื่องระดับ ม.ปลาย–ป.ตรี) + Cheat Sheets B2 (4 เรื่อง) |
| **1. Listening** | • `src/utils/audio.ts` (Web Speech + Youdao TTS คำเดี่ยว)<br>• `listening_mc` ในเกมคำศัพท์หลัก & `/api/game/audio` | • **Audio Dialogue Engine** ใน `audio.ts` (ปรับความเร็ว `0.75x–1.15x`, สลับสำเนียง US/UK, เล่นบทสนทนา 2 เสียงต่อเนื่อง)<br>• **Listening Lab (`/challenge/listening`)** Pre-A1 → B2: Minimal Pairs, Connected Speech, Distractors, Gist/Detail/Inference + Transcript Toggle |
| **2. Speaking** | • กิจกรรม Role-Play/Report ใน `DualModeLessonPanel`<br>• `RandomStudentWheelModal` ในห้องเรียน<br>• `speakWithWebSpeech` เป็นเสียงต้นแบบ | • **Speaking & Pronunciation Lab (`/challenge/speaking`)** Pre-A1 → B2:<br>  – Minimal Pairs & Final `-s/-ed` Shadowing Lab (SpeechRecognition + บันทึกเสียงเทียบตัวเอง fallback)<br>  – Guided Role-Play & Turn-taking Prompt Cards<br>  – CEFR Speaking Self/Teacher Rubric |
| **3. Reading** | • `Unit 9` Reading Quick Wins + `Unit 18` Context Clues<br>• คลังข้อสอบ `/challenge/onet` (2566–2568)<br>• `ClickableWordText` + `dictionaryLookup.ts` | • **Graded Reading Studio (`/challenge/reading`)** Pre-A1 → B2:<br>  – บทอ่านไล่ระดับ 5 ขั้น (Signs/Menus → News/Graphs → B2 Editorials & Dual-Passage Synthesis)<br>  – **Syntactic Parsing Highlighter** (แยกสี Subject / Main Verb / Modifier Clause แก้ปัญหาแปลทีละคำ) |
| **4. Writing** | • `Unit 10` Paragraph Org + `Unit 101–105` Writing Booster<br>• 57 ใบงานออนไลน์ (`/challenge/worksheets`)<br>• `PrintAndLineSummaryModal` พิมพ์ใบกิจกรรม A4 | • **Guided Writing Studio (`/challenge/writing`)** Pre-A1 → B2:<br>  – **Thai L1 Error Checker** (`src/lib/writing/thaiL1Checker.ts`: ตรวจตก `be`, `a+uncountable`, `although...but`, Run-on, Missing Capital/Period)<br>  – Sentence Builder (Pre-A1–A2) → Paragraph Builder (B1) → PEEL Essay & Hedging Studio (B2) |
| **วัดผล & แดชบอร์ด** | • `pp5Evaluation.ts`, `IndividualStudentProfile.tsx`, `SchoolLevelDashboard.tsx`, `OnetAnalyticsManager.tsx` | • **4-Skill CEFR Readiness Tracker** (แยก ฟัง–พูด–อ่าน–เขียน จากหลักฐานการฝึกจริง ห้ามเมคตัวเลข)<br>• การ์ดเข้าถึง 4 ทักษะใน `Dashboard.tsx` และตัวกรอง CEFR / รหัส ต ใน `GrammarPresentationDeck.tsx` |

---

## Global Constraints

- **ห้ามทำลายระบบเดิม:** รักษา 34 หน่วยเดิม (`Unit 1–25`, `Unit 101–109`), 57 ใบงาน (`M1/M2/M3`), เกมคำศัพท์ 100 ด่าน, O-NET, และ Authentication/RLS boundary เดิมให้ผ่าน 100% (`npm run check` ต้องผ่านทุก test เดิม 315+ ข้อ)
- **Authentic Data Only:** ตามกฎ `authentic-student-assessment` และ `adminProfileContracts.test.ts` — ห้ามสร้างคะแนนปลอม/hardcoded ตัวเลข CEFR ให้ผู้เรียน; ถ้ายังไม่เคยทำกิจกรรมทักษะใด ให้แสดงสถานะ `"ยังไม่มีข้อมูลฝึก"` ชัดเจน
- **Zero-Cost & Offline-Friendly Fallback:** ระบบเสียง/พูดต้องทำงานได้บนเบราว์เซอร์มาตรฐานโดยใช้ Web Speech API + MediaRecorder fallback (ไม่บังคับจ่าย API เสียงภายนอก และไม่พังบน Safari/iOS ที่ไม่รองรับ `SpeechRecognition`)
- **Dual-Mode 2W3P/TBL Compatibility:** ทุกหน่วยสอนใหม่ (`Unit 0A–0B`, `Unit 26–33`) ต้องมี `dualModePlan` (งบเวลา 50 นาทีทั้ง 2W3P และ TBL + 3 ช่องทางปฏิบัติ `system / paper / notebook`) และ 4-Dimension Question Analysis ครบทุกข้อ
- **Thai Classroom Ready:** ทุกทักษะต้องรองรับทั้งการเรียนผ่านเว็บในห้องคอมพ์/มือถือ และการพิมพ์/จดลงสมุด

## Review Focus

- **Safari / iOS SpeechRecognition ไม่รองรับ:** หน้า `/challenge/speaking` ต้องตรวจ `window.SpeechRecognition || window.webkitSpeechRecognition` อย่างปลอดภัย และสลับเป็นโหมด **ฟังต้นแบบ → กดอัดเสียงฟังเทียบเอง / ประเมินตาม Rubric** ได้โดยไม่ error
- **จำนวนหน่วยเดิมใน Contract Test:** `grammarPresentation.test.ts` ปัจจุบันตรวจ `GRAMMAR_TEACHING_UNITS.length === 25` — การเพิ่มหน่วย Pre-A1 (`0A–0B`) และ B2 (`26–33`) ต้องออกแบบชุด export ชัดเจน (`EXTENDED_CEFR_UNITS` หรืออัปเดต contract อย่างตั้งใจ) เพื่อไม่ให้กระทบหน้ากรอง ม.1–ม.3 เดิมโดยไม่ได้ตั้งใจ
- **ความเร็วและขนาด Bundle:** แยกข้อมูล `listeningUnits.ts`, `readingPassages.ts`, `speakingMissions.ts`, `writingTasks.ts` ตาม route ของแต่ละทักษะ ไม่โหลดทั้งหมดเข้าหน้าแรก `/`
- **Thai L1 Checker False Positives:** กฎตรวจข้อผิดพลาดภาษาเขียนใน `thaiL1Checker.ts` ต้องทดสอบด้วยเคสประโยคที่ถูกไวยากรณ์ (เช่น `"I am happy."`, `"Although it rained, we went."`) เพื่อให้แน่ใจว่าไม่แจ้งเตือนผิด
- **Security & Auth Boundary:** ห้ามเปิดข้อมูลนักเรียนใน `public/` หรือรับคะแนนจาก client โดยไม่ตรวจสอบรูปแบบหากมีการบันทึกลง DB

---

## File Structure

### Phase 1: Curriculum Backbone & Audio Engine (Enhance)
- Modify: `src/data/grammar/types.ts` — เพิ่ม `CefrBand`, `ThaiCurriculumStandardCode`, `LanguageSkill`, `L1InterferenceTag`
- Create: `src/data/grammar/cefrMetadataMap.ts` — แผนที่ CEFR (`Pre-A1..B2`), รหัสมาตรฐาน `ต 1.1–ต 4.2`, `targetSkills`, และ `l1InterferenceTags` สำหรับทุกหน่วยเดิม 34 หน่วย + หน่วยใหม่
- Create: `src/data/grammar/cefrExtendedUnits.ts` — หน่วยปูพื้น **Pre-A1/A1 Bridge** (`Unit 201–202`) และหน่วยต่อยอด **B1+ → B2** (`Unit 203–210` รวม 8 หน่วย) พร้อม Dual-Mode 2W3P/TBL และ 4D Analysis
- Modify: `src/data/grammar/quickGrammarCheatSheets.ts` — เพิ่ม Cheat Sheets ระดับ B2 จำนวน 4 เรื่อง (`conditionals-advanced`, `past-modals-deduction`, `participle-clauses-inversion`, `academic-hedging-essay`)
- Modify: `src/data/grammar/grammarPresentationData.ts` — รวม `CEFR_EXTENDED_UNITS`, metadata mapping, และ filter helpers (`getUnitsByCefr`, `getUnitsBySkill`)
- Modify: `src/utils/audio.ts` — เพิ่ม `speakSequence()` (บทสนทนา 2 เสียง + เว้นจังหวะ), `accent: 'en-US' | 'en-GB'`, และ `rate` presets (`0.75 | 0.9 | 1.0 | 1.15`)

### Phase 2: Receptive Skills Labs (Add Listening + Reading)
- Create: `src/data/skills/types.ts` — Type contracts สำหรับ 4-Skill Labs (`ListeningExercise`, `ReadingPassageItem`, `SpeakingMission`, `WritingStudioTask`)
- Create: `src/data/skills/listeningUnits.ts` — คลังแบบฝึกการฟัง Pre-A1 → B2 (Minimal Pairs, Connected Speech, Announcements, Dialogues, Short Lectures)
- Create: `src/app/challenge/listening/page.tsx` — หน้า **Listening Lab** (เลือก CEFR Band, ปรับความเร็ว/สำเนียง, ปุ่มซ่อน-เปิด Transcript, ตัวชี้ Distractor, ตรวจคำตอบ + อธิบายจุดเชื่อมต่อเสียง)
- Create: `src/data/skills/readingPassages.ts` — คลังบทอ่านไล่ระดับ Pre-A1 → B2 (Signs/Menus → News/Graphs → Critical Reading & Dual-Passage Synthesis) พร้อม `syntaxSegments`
- Create: `src/app/challenge/reading/page.tsx` — หน้า **Graded Reading Studio** (โหมดสลับสี **Syntactic Parsing** ประธาน/กริยาแท้/ส่วนขยาย, คลิกแปลคำด้วย `ClickableWordText`, คำถาม Gist/Detail/Reference/Inference/Stance)

### Phase 3: Productive Skills Labs (Add Speaking + Writing)
- Create: `src/data/skills/speakingMissions.ts` — คลังภารกิจฝึกพูด Pre-A1 → B2 (Minimal Pairs & `-s/-ed` Shadowing, Role-Play Cards, B1–B2 Opinion/Debate Prompts + CEFR Rubric)
- Create: `src/app/challenge/speaking/page.tsx` — หน้า **Speaking & Pronunciation Lab** (ฟังต้นแบบ → Shadowing → SpeechRecognition หรือ Record & Playback fallback + Self-Check Rubric)
- Create: `src/lib/writing/thaiL1Checker.ts` — ตัวตรวจโครงสร้างและ Thai L1 Interference แบบ Deterministic (ตรวจ `S+V`, ตก `be`, `a + uncountable`, `although...but`, `despite of`, Run-on, Word count, PEEL/Connector usage)
- Create: `src/data/skills/writingTasks.ts` — คลังโจทย์ฝึกเขียน Pre-A1 → B2 (Sentence Builder → Email/Diary → Guided Paragraph → B2 PEEL Essay & Paraphrasing)
- Create: `src/app/challenge/writing/page.tsx` — หน้า **Guided Writing Studio** (แม่แบบโครงสร้างทีละขั้น + ตรวจ L1 Errors ทันที + ปุ่มขอคำแนะนำเสริม / พิมพ์ส่งครู)

### Phase 4: Integration, Teacher Deck & 4-Skill Analytics (Enhance)
- Modify: `src/components/Dashboard.tsx` — เพิ่ม **4-Skill CEFR Learning Hub** (ลิงก์เข้า `/challenge/listening`, `/challenge/speaking`, `/challenge/reading`, `/challenge/writing` คู่กับ `/challenge/worksheets`, `/challenge/grammar`, `/challenge/onet`)
- Modify: `src/components/admin/GrammarPresentationDeck.tsx` — เพิ่มแท็บ **🎓 หลักสูตร CEFR (Pre-A1 & B2)**, ตัวกรองระดับ CEFR (`Pre-A1 | A1 | A2 | B1 | B2`), แสดงป้ายมาตรฐาน `ต 1.1–ต 4.2`, และปุ่มลัดเข้า 4-Skill Labs
- Create: `src/lib/skills/cefrProgress.ts` — Pure calculation helpers สำหรับสรุปความพร้อม 4 ทักษะ (อิงผลจริงจาก session/local/API โดยไม่เมคตัวเลข)
- Create: `src/lib/cefrFourSkills.test.ts` — ชุดทดสอบครบทุกโมดูล (CEFR metadata, extended units 50m Dual-Mode, listening/reading/speaking/writing data contracts, `thaiL1Checker` accuracy, `cefrProgress` zero-fabrication checks)

---

## Phase 1: Curriculum Backbone & Multi-Speed Audio Engine (Enhance)

### Task 1: เพิ่ม CEFR Band, มาตรฐาน ต 1.1–ต 4.2 และ L1 Interference Tags ให้ทั้ง 34 หน่วยเดิม

**Files:**
- Modify: `src/data/grammar/types.ts`
- Create: `src/data/grammar/cefrMetadataMap.ts`
- Modify: `src/data/grammar/grammarPresentationData.ts`
- Create: `src/lib/cefrFourSkills.test.ts`

**Interfaces:**
- Produces in `src/data/grammar/types.ts`:
  - `export type CefrBand = 'Pre-A1' | 'A1' | 'A2' | 'B1' | 'B2';`
  - `export type ThaiStandardCode = 'ต 1.1' | 'ต 1.2' | 'ต 1.3' | 'ต 2.1' | 'ต 2.2' | 'ต 3.1' | 'ต 4.1' | 'ต 4.2';`
  - `export type LanguageSkill = 'listening' | 'speaking' | 'reading' | 'writing';`
  - Optional metadata fields on `GrammarTeachingUnit`: `cefrBand?: CefrBand`, `thaiStandards?: ThaiStandardCode[]`, `targetSkills?: LanguageSkill[]`, `l1InterferenceFocus?: string[]`
- Produces in `src/data/grammar/grammarPresentationData.ts`:
  - `export function getUnitsByCefr(band: 'ALL' | CefrBand): GrammarTeachingUnit[]`
  - `export function getUnitsBySkill(skill: 'ALL' | LanguageSkill): GrammarTeachingUnit[]`

- [ ] **Step 1: Write failing contract test in `src/lib/cefrFourSkills.test.ts`**
  ตรวจว่าทั้ง 34 หน่วยใน `ALL_TEACHING_UNITS` มี `cefrBand`, `thaiStandards.length >= 1`, `targetSkills.length >= 1`, และ `getUnitsByCefr` / `getUnitsBySkill` กรองได้ถูกต้อง
- [ ] **Step 2: Run test to verify failure** (`node --test src/lib/cefrFourSkills.test.ts`)
- [ ] **Step 3: Extend `types.ts`, create `cefrMetadataMap.ts`, and merge in `grammarPresentationData.ts`**
- [ ] **Step 4: Run tests & typecheck** (`node --test src/lib/cefrFourSkills.test.ts src/lib/grammarPresentation.test.ts && npm run typecheck`)
- [ ] **Step 5: Commit** (`feat(cefr): tag all 34 teaching units with CEFR bands, Thai standards, and L1 focus`)

---

### Task 2: เพิ่มหน่วยปูพื้น Pre-A1/A1 Bridge (`Unit 201–202`) และหน่วยต่อยอด B1+ → B2 (`Unit 203–210`) + 4 Cheat Sheets B2

**Files:**
- Create: `src/data/grammar/cefrExtendedUnits.ts`
- Modify: `src/data/grammar/quickGrammarCheatSheets.ts`
- Modify: `src/data/grammar/grammarPresentationData.ts`
- Test: `src/lib/cefrFourSkills.test.ts`

**หัวข้อหน่วยใหม่ 10 หน่วย (ครบช่องว่าง Pre-A1 → B2 จาก Research):**
1. **Unit 201 `[Pre-A1]`:** Phonics, เสียงที่ไม่มีในภาษาไทย (`/θ, ð, v, ʃ, r/l/`) & เสียงท้ายคำ (`-s, -ed`)
2. **Unit 202 `[A1]`:** โครงสร้างประโยคบังคับ `S + V`, การใช้ `Verb to be` (แก้เด็กไทยละ `be`) & ลำดับ `Adj + Noun`
3. **Unit 203 `[B1+]`:** Narrative Tenses ครบระบบ (`Past Simple / Cont / Perfect` & `used to / would`)
4. **Unit 204 `[B2]`:** Third & Mixed Conditionals + `Wish / If only` (เงื่อนไขสมมติอดีตและข้ามเวลา)
5. **Unit 205 `[B2]`:** Past Modals of Deduction & Regret (`must have / might have / can't have / should have`)
6. **Unit 206 `[B2]`:** Advanced Passive, Reporting Passive (`It is believed that...`) & Causative (`have sth done`)
7. **Unit 207 `[B2]`:** Non-defining Relative Clauses & Participle Clauses (ลดรูปขยายความระดับสูง)
8. **Unit 208 `[B2]`:** Emphasis Structures — Introductory Inversion (`Not only did...`, `Never have...`) & Cleft Sentences
9. **Unit 209 `[B2]`:** Critical Reading — Writer's Stance, Implicit Meaning & Multi-Text Synthesis
10. **Unit 210 `[B2]`:** Academic Writing — Essay Architecture (Thesis & PEEL), Hedging & Paraphrasing

**Cheat Sheets B2 ที่เพิ่มใน `quickGrammarCheatSheets.ts` (4 แผ่น → รวม 18 แผ่น):**
- `conditionals-advanced` (Type 0–3, Mixed & Wish)
- `past-modals-deduction` (must/might/can't/should have + V.3)
- `participle-clauses-inversion` (Participle Clauses, Non-defining Relative & Inversion)
- `academic-hedging-essay` (Essay Structure, Formal Connectors & Hedging)

- [ ] **Step 1: Write failing tests in `src/lib/cefrFourSkills.test.ts`**
  ตรวจ `CEFR_EXTENDED_UNITS.length === 10`, ทุกหน่วยมี `dualModePlan` 50 นาที (2W3P + TBL), 4D Question Analysis, `teacherScript` ไม่ว่าง, และ `QUICK_GRAMMAR_CHEAT_SHEETS.length >= 18`
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement `cefrExtendedUnits.ts`, add 4 B2 cheat sheets, and export `CEFR_EXTENDED_UNITS` + `ALL_CEFR_TEACHING_UNITS` in `grammarPresentationData.ts`** (รักษา `GRAMMAR_TEACHING_UNITS.length === 25` และ `ONET_WRITING_BOOSTER_UNITS.length === 9` ไว้เหมือนเดิม)
- [ ] **Step 4: Run tests & typecheck**
- [ ] **Step 5: Commit** (`feat(cefr): add Pre-A1/A1 bridge units, 8 B1+-B2 units, and 4 B2 cheat sheets`)

---

### Task 3: ยกระดับ `src/utils/audio.ts` เป็น Multi-Speed, US/UK Accent & Dialogue Sequence Engine

**Files:**
- Modify: `src/utils/audio.ts`
- Test: `src/lib/cefrFourSkills.test.ts` (pure helper tests สำหรับ queue/voice selection)

**Interfaces:**
- Produces in `src/utils/audio.ts`:
  - `export type EnglishAccent = 'en-US' | 'en-GB';`
  - `export interface DialogueLine { speaker: string; text: string; accent?: EnglishAccent; pitch?: number; pauseMs?: number; }`
  - `export function speakWithOptions(text: string, opts?: { rate?: number; accent?: EnglishAccent; pitch?: number; onEnd?: () => void }): boolean`
  - `export function speakDialogueSequence(lines: DialogueLine[], opts?: { rate?: number; onLineChange?: (index: number) => void; onComplete?: () => void }): () => void` (คืนฟังก์ชัน `stop()`)

- [ ] **Step 1: Write failing unit tests for voice-selection & dialogue queue formatting helpers**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Upgrade `src/utils/audio.ts` (preserve existing `speakWithWebSpeech`, `playWordAudio`, `cancelAudio` signatures 100%)**
- [ ] **Step 4: Run tests & typecheck**
- [ ] **Step 5: Commit** (`feat(audio): support speed presets, US/UK accents, and multi-speaker dialogue playback`)

---

## Phase 2: Receptive Skills Labs — Listening & Graded Reading (Add)

### Task 4: สร้าง Listening Lab (`/challenge/listening`) ครบ Pre-A1 → B2

**Files:**
- Create: `src/data/skills/types.ts`
- Create: `src/data/skills/listeningUnits.ts`
- Create: `src/app/challenge/listening/page.tsx`
- Test: `src/lib/cefrFourSkills.test.ts`

**โครงสร้างข้อมูลใน `listeningUnits.ts` (10 ชุดครอบคลุม Pre-A1 ถึง B2, ระดับละ 2 ชุด):**
- **Pre-A1 (2 ชุด):** Minimal Pairs (`ship/sheep`, `cat/cut`, `thin/tin`) + Classroom Commands (TPR)
- **A1 (2 ชุด):** Specific Details (ตัวเลข/ราคา/เวลา/สะกดชื่อ) + `can` vs `can't` & Final `-s`
- **A2 (2 ชุด):** Public Announcements (สนามบิน/โรงเรียน) + Connected Speech & Distractors (เปลี่ยนใจกลางประโยค)
- **B1 (2 ชุด):** Everyday Podcast/Interview (Gist + Detail) + Intonation & Speaker Attitude
- **B2 (2 ชุด):** Mini-Lecture & Note-Taking + Debate/Implicit Meaning & Hedging

**ฟีเจอร์หน้า `/challenge/listening`:**
- เลือกกรองระดับ `Pre-A1 | A1 | A2 | B1 | B2`
- ปุ่มเล่นเสียง 2 โหมด: `ช้า (0.75x)` / `ปกติ (0.95x)` / `ธรรมชาติ (1.1x)` + สลับ `US / UK`
- ปุ่มซ่อน/เฉลย **Transcript + Highlight จุดเชื่อมเสียง (Connected Speech) & Distractors** หลังตอบ
- แสดงรหัสมาตรฐาน `ต 1.1` และคำอธิบาย L1 Listening Tip ประจำข้อ

- [ ] **Step 1: Write failing data contract tests for `LISTENING_UNITS` (5 CEFR levels, valid answer indices, dialogue lines, Thai L1 tips)**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Create `src/data/skills/types.ts`, `src/data/skills/listeningUnits.ts`, and `src/app/challenge/listening/page.tsx`**
- [ ] **Step 4: Run tests, lint & typecheck**
- [ ] **Step 5: Commit** (`feat(listening): add Pre-A1 to B2 Listening Lab with multi-speed audio and distractor breakdown`)

---

### Task 5: สร้าง Graded Reading Studio (`/challenge/reading`) ครบ Pre-A1 → B2 พร้อม Syntactic Parsing

**Files:**
- Create: `src/data/skills/readingPassages.ts`
- Create: `src/app/challenge/reading/page.tsx`
- Test: `src/lib/cefrFourSkills.test.ts`

**โครงสร้างข้อมูลใน `readingPassages.ts` (10 บทอ่านครอบคลุม Pre-A1 → B2, ระดับละ 2 ชุด):**
- **Pre-A1 (2 ชุด):** Phonics/Signs (`STOP/EXIT/PUSH`) + Visual Menu/Schedule
- **A1 (2 ชุด):** Postcard/Chat Message + Short Personal Story
- **A2 (2 ชุด):** Public Notice/Ad + Chart/Timetable & Pronoun Reference
- **B1 (2 ชุด):** Feature Article (Syntactic Parsing: แยก S / V / Relative & Participle Modifiers) + Fact vs Opinion & Tone
- **B2 (2 ชุด):** Editorial & Stance/Bias Analysis + **Dual-Passage Synthesis** (อ่านเทียบ 2 บทความ)

**ฟีเจอร์หน้า `/challenge/reading`:**
- **โหมด Syntactic Parsing Highlighter (ปุ่มเปิด/ปิด):** ไฮไลต์แยกสี ประธาน (ฟ้า) / กริยาแท้ (เหลือง) / ส่วนขยาย (ม่วง) แก้ปัญหาเด็กไทยแปลทีละคำ
- คลิกแปลคำศัพท์ทันทีด้วย `ClickableWordText` + `lookupWordLocally` ที่มีอยู่แล้ว
- ชุดคำถามแยกทักษะย่อย: `Gist`, `Detail`, `Reference`, `Vocabulary in Context`, `Inference`, `Stance/Synthesis`

- [ ] **Step 1: Write failing data contract tests for `READING_PASSAGES` (5 CEFR levels, valid question answers, syntax highlights on B1–B2)**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Create `src/data/skills/readingPassages.ts` and `src/app/challenge/reading/page.tsx`**
- [ ] **Step 4: Run tests, lint & typecheck**
- [ ] **Step 5: Commit** (`feat(reading): add Pre-A1 to B2 Graded Reading Studio with syntactic parsing mode`)

---

## Phase 3: Productive Skills Labs — Speaking & Writing Studio (Add)

### Task 6: สร้าง Speaking & Pronunciation Lab (`/challenge/speaking`) ครบ Pre-A1 → B2

**Files:**
- Create: `src/data/skills/speakingMissions.ts`
- Create: `src/app/challenge/speaking/page.tsx`
- Test: `src/lib/cefrFourSkills.test.ts`

**โครงสร้างข้อมูลใน `speakingMissions.ts` (10 ภารกิจพูด Pre-A1 → B2):**
- **Pre-A1 (2 ชุด):** Phonics & Minimal Pairs (`/θ/ vs /t/`, `/v/ vs /w/`, `ship/sheep`) + Classroom Formulaic Chunks
- **A1 (2 ชุด):** Self-Introduction & Personal Q&A + Final Consonants Drill (`-s, -t, -d`)
- **A2 (2 ชุด):** Real-Life Role-Play (ร้านอาหาร/คลินิก/ถามทาง) + `-ed` 3 เสียง (`/t/, /d/, /ɪd/`) & Repair Strategies
- **B1 (2 ชุด):** Unprepared Opinion & Storytelling (Turn-taking + Fillers) + 3-Minute Mini-Presentation
- **B2 (2 ชุด):** Structured Debate (Conceding & Countering + Hedging) + Mock Interview / Academic Q&A

**ฟีเจอร์หน้า `/challenge/speaking`:**
- **Pronunciation Shadowing:** กดฟังต้นแบบ (`0.75x / 1.0x`) → กดพูดตาม
- **Dual Capture (Graceful Fallback):**
  - ถ้าเบราว์เซอร์รองรับ `SpeechRecognition`: แปลงเสียงเป็นข้อความเทียบคำสำคัญ (`wordMatchScore`)
  - ทุกเบราว์เซอร์ (รวม Safari/iOS): รองรับ **MediaRecorder อัดเสียงแล้วกดฟังเสียงตัวเองเทียบกับต้นแบบ** + **CEFR Self/Teacher Rubric Checklist** (Intelligibility, Final Sounds, Fluency, Task Completion)

- [ ] **Step 1: Write failing contract tests for `SPEAKING_MISSIONS` (5 CEFR levels, target phonemes/chunks, rubric criteria >= 3)**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Create `src/data/skills/speakingMissions.ts` and `src/app/challenge/speaking/page.tsx`**
- [ ] **Step 4: Run tests, lint & typecheck**
- [ ] **Step 5: Commit** (`feat(speaking): add Pre-A1 to B2 Speaking and Pronunciation Lab with graceful mic fallback`)

---

### Task 7: สร้าง Guided Writing Studio (`/challenge/writing`) + Deterministic Thai L1 Error Checker

**Files:**
- Create: `src/lib/writing/thaiL1Checker.ts`
- Create: `src/data/skills/writingTasks.ts`
- Create: `src/app/challenge/writing/page.tsx`
- Test: `src/lib/cefrFourSkills.test.ts`

**Interfaces:**
- Produces in `src/lib/writing/thaiL1Checker.ts`:
  - `export interface WritingCheckIssue { code: string; severity: 'error' | 'tip'; messageTh: string; matchedText?: string; fixHintTh: string }`
  - `export interface WritingEvaluationResult { wordCount: number; sentenceCount: number; connectorHits: string[]; hedgingHits: string[]; issues: WritingCheckIssue[]; passedMinWords: boolean }`
  - `export function analyzeThaiLearnerWriting(text: string, opts: { minWords: number; expectedConnectors?: string[]; checkHedging?: boolean }): WritingEvaluationResult`

**กฎตรวจ Thai L1 Interference ใน `thaiL1Checker.ts` (Deterministic + Zero False Positive on Valid Samples):**
1. `MISSING_CAPITAL_OR_PERIOD`: ประโยคไม่ขึ้นต้นตัวพิมพ์ใหญ่หรือไม่มีจุดจบ `.` / `?` / `!`
2. `MISSING_COPULA_BE`: รูปแบบเด็กไทยละ Verb to be เช่น `/\b(I|He|She|It|We|They)\s+(very\s+)?(happy|sad|tired|hungry|tall|short|good|busy|beautiful|ready|late)\b/i`
3. `DOUBLE_CONJUNCTION`: ใช้ `although ... but` หรือ `because ... so` ซ้อนในประโยคเดียวกัน
4. `DESPITE_OF`: พิมพ์ `despite of` (ต้องเป็น `despite` หรือ `in spite of`)
5. `UNCOUNTABLE_PLURAL_OR_A`: พิมพ์ `advices`, `informations`, `furnitures`, `luggages`, `a news`, `an advice`, `an information`
6. `RUN_ON_RISK`: ประโยคยาวเกิน 35 คำโดยไม่มีเครื่องหมายวรรคตอนหรือคำเชื่อม

**โครงสร้างโจทย์ใน `writingTasks.ts` (10 โจทย์ Pre-A1 → B2):**
- **Pre-A1–A1 (4 ชุด):** Word/Form Completion, Postcard, Personal Profile (3–5 sentences)
- **A2 (2 ชุด):** Personal Email (Invite/Thank) + Past Diary with Connectors (`First/Next/Then/Finally`)
- **B1 (2 ชุด):** Standard Opinion Paragraph (`Topic → Supporting → Concluding`) + Semi-formal Request Email
- **B2 (2 ชุด):** For-and-Against / Problem-Solution Essay (`Intro+Thesis → PEEL Body + Counter-argument → Conclusion`, 220–300 คำ) + Paraphrasing & Hedging Rewrite

- [ ] **Step 1: Write failing tests for `analyzeThaiLearnerWriting` (both positive error detection AND zero false positives on clean English) and `WRITING_TASKS` contract**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement `src/lib/writing/thaiL1Checker.ts`, `src/data/skills/writingTasks.ts`, and `src/app/challenge/writing/page.tsx`**
- [ ] **Step 4: Run tests, lint & typecheck**
- [ ] **Step 5: Commit** (`feat(writing): add Pre-A1 to B2 Guided Writing Studio and Thai L1 error checker`)

---

## Phase 4: Student Hub, Teacher Deck Integration & 4-Skill CEFR Readiness (Enhance)

### Task 8: เชื่อม 4-Skill Hub เข้าหน้า Dashboard นักเรียน, หน้าสอนครู (`/admin/teach`) และตัวสรุป CEFR 4 ทักษะ

**Files:**
- Create: `src/lib/skills/cefrProgress.ts`
- Modify: `src/components/Dashboard.tsx`
- Modify: `src/components/admin/GrammarPresentationDeck.tsx`
- Test: `src/lib/cefrFourSkills.test.ts`

**การปรับปรุง:**
1. **`Dashboard.tsx`:** เพิ่มแถบ/การ์ด **🎯 ศูนย์ฝึกครบ 4 ทักษะ (CEFR Pre-A1 → B2)** เชื่อมตรงไปยัง `/challenge/listening`, `/challenge/speaking`, `/challenge/reading`, `/challenge/writing` คู่กับปุ่มเดิม (`/challenge/worksheets`, `/challenge/grammar`, `/challenge/onet`)
2. **`GrammarPresentationDeck.tsx`:**
   - เพิ่มแท็บ **`🎓 หลักสูตรขยาย CEFR (Pre-A1 & B2)`** บนหน้าแรกเพื่อเปิดสอน `Unit 201–210` ได้ทันทีด้วยโหมด Dual-Mode `2W3P/TBL`
   - แสดงป้ายระดับ **CEFR (`A1..B2`)** และ **มาตรฐานหลักสูตร (`ต 1.1–ต 4.2`)** บนหัวบทเรียนและการ์ด
   - เพิ่มปุ่มลัดเปิด 4-Skill Labs สำหรับเปิดฉายฝึกฟัง/อ่าน/พูด/เขียนหน้าห้องเรียน
3. **`cefrProgress.ts`:** Pure helper คำนวณสถานะความพร้อม 4 ทักษะต่อระดับ CEFR จากบันทึกการทำจริง (คืน `null` / `"ยังไม่มีข้อมูล"` เมื่อยังไม่มีหลักฐาน ห้ามเมคคะแนน)

- [ ] **Step 1: Write failing tests for `cefrProgress.ts` (empty history returns no fabricated score; genuine completions compute highest verified band per skill)**
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement `cefrProgress.ts` and update `Dashboard.tsx` + `GrammarPresentationDeck.tsx`**
- [ ] **Step 4: Run tests, lint & typecheck**
- [ ] **Step 5: Commit** (`feat(hub): integrate 4-skill CEFR labs and Pre-A1/B2 deck into student and teacher dashboards`)

---

### Task 9: Final Verification Gate (`npm run check`, `npm run build` & Smoke Verification)

**Files:**
- Modify: `src/lib/cefrFourSkills.test.ts` (final end-to-end assertions)

- [ ] **Step 1: Run full automated suite**
  Run: `npm run check`
  Expected: ESLint 0 errors, `tsc --noEmit` 0 errors, all unit tests (เดิม 315 ข้อ + ชุดใหม่ `cefrFourSkills.test.ts`) PASS 100%
- [ ] **Step 2: Run production build**
  Run: `npm run build`
  Expected: Compiled & static/dynamic routes built cleanly including `/challenge/listening`, `/challenge/speaking`, `/challenge/reading`, `/challenge/writing`, `/admin/teach`, `/challenge/grammar`
- [ ] **Step 3: Visual & Interactive Smoke Verification (Desktop + Mobile)**
  ตรวจสอบหน้า `/admin/teach` (แท็บ CEFR + Dual-Mode 2W3P/TBL) และ 4 หน้าใหม่ `/challenge/{listening,speaking,reading,writing}` ว่าไม่มี overflow, audio fallback ทำงานได้, และ L1 checker ทำงานแม่นยำ

---

## แนวทางการแบ่งลงมือทำ (Execution Strategy)

เนื่องจากแผนนี้มี **4 Phase (9 Tasks)** แนะนำให้ดำเนินการทีละ Phase เพื่อทดสอบและใช้งานจริงได้ทันทีในแต่ละรอบ:
1. **รอบที่ 1 (Phase 1 — Tasks 1–3):** ติดป้าย CEFR/ต 1.1–ต 4.2 + เพิ่ม 10 หน่วย (Pre-A1 & B2) + 4 Cheat Sheets B2 + อัปเกรด `audio.ts`
2. **รอบที่ 2 (Phase 2 — Tasks 4–5):** เปิดใช้งาน **Listening Lab** + **Graded Reading Studio**
3. **รอบที่ 3 (Phase 3 — Tasks 6–7):** เปิดใช้งาน **Speaking Lab** + **Guided Writing Studio (Thai L1 Checker)**
4. **รอบที่ 4 (Phase 4 — Tasks 8–9):** เชื่อมเข้า Dashboard นักเรียน–หน้าครู + ตรวจ `npm run check` & `npm run build`
