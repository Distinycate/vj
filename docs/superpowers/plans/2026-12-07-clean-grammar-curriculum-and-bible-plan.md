# Clean Grammar Teaching System, Ordered Class Tracks & Comprehensive Grammar Bible Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign `/admin/teach` into a clean, clutter-free Grammar Teaching & Exam-Cracking system with strictly ordered Easy → Hard class tracks (ม.1, ม.2, ม.3 + O-NET, ม.ปลาย/B2), remove all unused EngUp / Ep.8 recording studio chrome, separate supplemental practice into a secondary tab, and upgrade the Grammar Bible (especially Parts of Speech & 12 Tenses) into a thorough, easy-to-understand reference manual for both teachers and students.

**Architecture:** Introduce a single source of truth for ordered class tracks (`teachingCurriculumTracks.ts`) that sequences existing units in strict Easy → Hard pedagogical order with explicit prerequisite/next-lesson links and shared foundational core topics across grades. Split the bloated Grammar Bible data into focused reference modules (`grammarBiblePartsOfSpeech.ts`, `grammarBibleTenses.ts`, plus enriched core chapters in `quickGrammarCheatSheets.ts`) powering both the side-by-side drawer and a dedicated full-page review portal (`/challenge/grammar-bible`). Declutter `GrammarPresentationDeck.tsx` by removing the EngUp / Ep.8 studio rail and soundboard, collapsing the Home Hub into 3 clean pillars (`งานสอนหลัก` | `คัมภีร์แกรมม่า` | `แบบฝึกเสริม`), and wiring Next/Prev unit navigation strictly to the active Class Track.

**Tech Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS, Lucide Icons, Node.js native test runner (`node --test`).

**Spec:** User requirements captured directly in conversation on 2026-12-07 (declutter teaching UI, remove EngUp/studio tools, prioritize core grammar teaching & exam-cracking techniques, strictly sequence Easy → Hard per grade with shared foundations and clear topic links, separate supplemental practice, and build a detailed Grammar Bible especially for Parts of Speech and 12 Tenses).

## Global Constraints

- Preserve all 60 existing teaching units (`GRAMMAR_TEACHING_UNITS: 25`, `ONET_WRITING_BOOSTER_UNITS: 9`, `CEFR_EXTENDED_UNITS: 10`, `SINGLE_TOPIC_MASTERY_UNITS: 16`), 57 worksheets, 4-Skill CEFR Labs, 10 Mini-Projects, and all existing tests (`329+ tests`).
- Completely remove unused EngUp / Ep.8 recording studio elements (`ep8-badge.png`, `engup-logo.png`, `zoomSafeZone`, right 285px studio rail, `TeachingEffectsOverlay` soundboard/confetti chrome) from `GrammarPresentationDeck.tsx`.
- Keep genuine classroom teaching tools (Pen/Highlight, Random Student Wheel, Timer, Print 1-Page A4 Handout, Clickable Dictionary, Grammar Bible Drawer) accessible via a tidy compact popover/button without cluttering the teaching canvas.
- All relative imports inside `src/data/grammar/*.ts` MUST use explicit `.ts` extensions so `node --test` runs cleanly under Node 24 native type stripping.
- No fake scores or fabricated student progress anywhere; keep all existing auth/CSRF/Supabase boundaries untouched.
- Do not touch unrelated pre-existing uncommitted files (`src/lib/server/session.ts`, `src/proxy.ts`).

## Review Focus

1. **Sequential Track Navigation:** Clicking Next/Prev lesson from any unit inside a selected Class Track (`M1`, `M2`, `M3_ONET`, `HIGH_SCHOOL_B2`) MUST advance to the exact next/previous ordered lesson in that track — never jumping to an unrelated unit number from another grade.
2. **Valid Unit & Grammar Bible Links:** Every `unitNumber` referenced in all 4 Class Tracks MUST exist in `ALL_TEACHING_UNITS`, every `grammarBibleIds` entry MUST exist in `QUICK_GRAMMAR_CHEAT_SHEETS`, and difficulty MUST progress monotonically (non-decreasing phases 1 → 4) within each track.
3. **Zero EngUp / Studio Clutter Regression:** `GrammarPresentationDeck.tsx` MUST contain zero references to `engup-logo`, `ep8-badge`, `zoomSafeZone`, or `TeachingEffectsOverlay`, and must render full-width cleanly on desktop and mobile.
4. **Grammar Bible Completeness:** `parts-of-speech` MUST cover all 8 Parts of Speech with sub-types, sentence positions, suffix tables, and exam traps; `tenses` MUST cover all 12 Tenses (affirmative/negative/question + usage + signal words + examples) plus contrastive comparison pairs.
5. **Dual Access (Teacher + Student):** Students must be able to open and search the full Grammar Bible (`/challenge/grammar-bible`) cleanly without hitting any admin-only auth wall, and hear pronunciation audio via Web Speech with clean unmount cancellation.

---

## File Structure Map

| Action | File | Responsibility |
| --- | --- | --- |
| Create | `src/data/grammar/teachingCurriculumTracks.ts` | 4 ordered Classroom Tracks (`M1`, `M2`, `M3_ONET`, `HIGH_SCHOOL_B2`) with Easy → Hard difficulty phases, shared core flags, prerequisite/next connection notes, and sequential navigation helpers |
| Create | `src/data/grammar/grammarBiblePartsOfSpeech.ts` | Comprehensive textbook-grade Parts of Speech reference (all 8 word classes, all sub-types, sentence positions, suffix guide, 5-second exam slot map, exam traps) |
| Create | `src/data/grammar/grammarBibleTenses.ts` | Comprehensive 12 Tenses Master Reference (3×4 matrix logic, all 12 Tenses with Aff/Neg/Q + usages + signals + EN/TH examples, 6 high-frequency exam comparison pairs, 3-step scan trick, traps) |
| Modify | `src/data/grammar/quickGrammarCheatSheets.ts` | Integrate `PARTS_OF_SPEECH_BIBLE_SHEET` & `TENSES_12_BIBLE_SHEET` and deepen remaining chapters (Nouns/Articles, Pronouns, Modals/SVA, Passive, If-Clauses, Connectors, Relative/Participle, Comparisons, Gerund/Infinitive, Reported Speech, Prepositions, Subjunctive/Inversion) |
| Create | `src/components/grammar/GrammarBibleView.tsx` | Reusable full-screen / embedded Grammar Bible reader (search, 4-category filter, collapsible sections, audio playback, A4 chapter print, jump-to-practice) |
| Create | `src/app/challenge/grammar-bible/page.tsx` | Dedicated Student & Teacher Full-Page Grammar Bible route (`/challenge/grammar-bible`) |
| Create | `src/components/admin/TeachingHomeCleanView.tsx` | Decluttered 3-Pillar Teacher Home (`1. งานสอนหลักตามห้องเรียน` | `2. คัมภีร์แกรมม่า` | `3. แบบฝึกเสริม & กิจกรรม`) |
| Modify | `src/components/admin/GrammarPresentationDeck.tsx` | Remove EngUp / Ep.8 rail & soundboard clutter; integrate `TeachingHomeCleanView`, track-aware Next/Prev progression, bridge/connection banner, and clean 5-step teaching bar + compact tools menu |
| Modify | `src/components/Dashboard.tsx` & `src/app/challenge/grammar/page.tsx` | Add prominent student shortcut to `/challenge/grammar-bible` ("คัมภีร์แกรมม่าฉบับเต็ม: Parts of Speech & 12 Tenses") |
| Create | `src/lib/teachingCurriculumAndBible.test.ts` | Automated verification suite pinning all 5 Review Focus areas |

---

## Detailed Curriculum Ladder Design (Shared Foundations + Easy → Hard Progression)

> **หลักการออกแบบ:** พื้นฐานเด็กไทยแต่ละชั้นใกล้เคียงกัน จึงมี **Shared Core Foundation (บทฐานร่วม)** ที่จัดวางไว้ช่วงต้นเพื่อปรับพื้นฐานให้แน่นก่อนแยกความลึกตามระดับชั้น และเรียงความยากง่าย **Phase 1 (รากฐานคำ/ประโยค) → Phase 2 (Tenses ตามลำดับเวลา) → Phase 3 (โครงสร้างแกรมม่าหลัก) → Phase 4 (เทคนิคพิชิตข้อสอบ/ขั้นสูง)**

### Track 1: 📘 ม.1 — ปูรากฐานแน่น (12 บทเรียงลำดับ)
1. **[Phase 1 • รากฐาน ★]** `Unit 202` — โครงสร้างบังคับ S+V, แก้ละ Verb to be & Adj + Noun *(Shared Core)*
2. **[Phase 1 • รากฐาน ★]** `Unit 1` — โครงสร้างประโยค S+V+O, กริยาช่วย Be/Do/Have & WH-Questions *(Shared Core)*
3. **[Phase 1 • รากฐาน ★]** `Unit 2` — ชนิดของคำ (Parts of Speech 8 ชนิด) & ตำแหน่งคำในประโยค *(Shared Core)*
4. **[Phase 1 • รากฐาน ★]** `Unit 11` — คำนามนับได้/ไม่ได้, Articles (`a/an/the`), พหูพจน์ & `There is/are`
5. **[Phase 1 • รากฐาน ★]** `Unit 12` — คำสรรพนามครบ 5 ชนิด (Subject, Object, Possessive, Reflexive)
6. **[Phase 1 • รากฐาน ★]** `Unit 301` — ตัวเลข เวลา วันที่ บุพบท `in/on/at` & กิจวัตรประจำวัน
7. **[Phase 1 • รากฐาน ★★]** `Unit 21` — นามนับไม่ได้ขั้นเน้น, Possessive `'s` & ลำดับคำคุณศัพท์ (`OSASCOMP`)
8. **[Phase 2 • Tenses ★★]** `Unit 304` — Present Simple Tense เดี่ยว (กิจวัตร/ความจริง + เติม `-s/-es` + `do/does`) *(Shared Core)*
9. **[Phase 2 • Tenses ★★]** `Unit 305` — Present Continuous Tense เดี่ยว (กำลังทำตอนนี้ + เทียบ Present Simple) *(Shared Core)*
10. **[Phase 2 • Tenses ★★]** `Unit 306` — Past Simple Tense เดี่ยว + กริยา 3 ช่อง (เล่าอดีต `V.2` & `did`) *(Shared Core)*
11. **[Phase 3 • โครงสร้าง ★★]** `Unit 22` — Adverbs of Frequency/Manner & Subject-Verb Agreement พื้นฐาน
12. **[Phase 3 • สื่อสาร ★★]** `Unit 13` — บุพบทสถานที่/บอกทาง (`in/on/at/between/opposite`) & ประโยคคำสั่ง

### Track 2: 📗 ม.2 — ต่อยอด Tenses & โครงสร้างประโยค (13 บทเรียงลำดับ)
1. **[Phase 1 • ทวนฐาน ★]** `Unit 2` — ทบทวน Parts of Speech & Word Forms *(Shared Core)*
2. **[Phase 1 • ทวนฐาน ★★]** `Unit 304` — ทวน Present Simple & Subject-Verb Agreement *(Shared Core)*
3. **[Phase 2 • Tenses ★★]** `Unit 305` — Present Continuous vs Present Simple & Stative Verbs *(Shared Core)*
4. **[Phase 2 • Tenses ★★]** `Unit 306` — Past Simple & กริยา 3 ช่อง (`V.2` & `did`) *(Shared Core)*
5. **[Phase 2 • Tenses ★★]** `Unit 14` — Past Continuous (`when / while` อดีตแทรกกัน) & `used to + V.1`
6. **[Phase 2 • Tenses ★★]** `Unit 308` — Future Forms ครบชุด (`will` vs `be going to` vs Present Continuous)
7. **[Phase 2 • Tenses ★★★]** `Unit 309` — Present Perfect vs Past Simple (`since / for / already / yet / ever / never`) *(Shared Core)*
8. **[Phase 3 • โครงสร้าง ★★★]** `Unit 310` — Modal Verbs ครบระบบ (`can/could/may/must/have to/should/mustn't`) *(Shared Core)*
9. **[Phase 3 • โครงสร้าง ★★★]** `Unit 102` — Comparisons การเปรียบเทียบ 3 ขั้น (ขั้นธรรมดา / ขั้นกว่า / ขั้นสูงสุด) *(Shared Core)*
10. **[Phase 3 • โครงสร้าง ★★★]** `Unit 5` — Gerund (`V-ing`), Infinitive (`to + V.1`), Participles (`-ed/-ing`) & Phrasal Verbs
11. **[Phase 3 • โครงสร้าง ★★★]** `Unit 311` — Passive Voice เดี่ยว ครบทุก Tense หลัก (`be + V.3`) *(Shared Core)*
12. **[Phase 3 • โครงสร้าง ★★★]** `Unit 23` — Result Clauses (`too / enough / so...that / such...that`) & Past Perfect
13. **[Phase 4 • คำศัพท์/อ่าน ★★★]** `Unit 18` — การเดาคำศัพท์จากบริบท & Prefixes/Suffixes

### Track 3: 📙 ม.3 + ติวพิชิต O-NET — แกรมม่าหลัก + 5 หัวใจ + ข้อสอบจริง (15 บทเรียงลำดับ)
1. **[Phase 1 • ปรับฐาน ★★]** `Unit 104` — Booster 4: Parts of Speech & ตำแหน่งคำออกสอบ O-NET *(Shared Core)*
2. **[Phase 1 • ปรับฐาน ★★]** `Unit 105` — Booster 5: Sentence Organization & ลำดับคำคุณศัพท์
3. **[Phase 2 • Tenses ★★]** `Unit 3` — สรุป Time Signals 3 Tenses หลัก (Present Simple / Cont. / Past Simple) *(Shared Core)*
4. **[Phase 2 • Tenses ★★★]** `Unit 309` — Present Perfect vs Past Simple (`since / for / yet / already`) *(Shared Core)*
5. **[Phase 2 • Tenses ★★★]** `Unit 310` — Modal Verbs & Subject-Verb Agreement ออกสอบบ่อย *(Shared Core)*
6. **[Phase 3 • โครงสร้างหลัก ★★★]** `Unit 102` — Booster 2: Comparisons การเปรียบเทียบ 3 ขั้น *(Shared Core)*
7. **[Phase 3 • โครงสร้างหลัก ★★★]** `Unit 103` — Booster 3: Passive Voice (`be + V.3`) ฉบับพิชิตข้อสอบ *(Shared Core)*
8. **[Phase 3 • โครงสร้างหลัก ★★★]** `Unit 312` — Conditional Sentences (If-Clause Type 0, 1, 2 & `Unless`)
9. **[Phase 3 • โครงสร้างหลัก ★★★]** `Unit 101` — Booster 1: Connectors คำเชื่อมบอกความสัมพันธ์
10. **[Phase 3 • โครงสร้างหลัก ★★★]** `Unit 7` — Relative Clauses (`who / which / whose / where / that`)
11. **[Phase 3 • โครงสร้างหลัก ★★★]** `Unit 24` — Reported Speech & `Unit 15` (Question Tags / Indirect Questions) *(จัดเป็น 2 บทต่อเนื่อง: 24 → 15)*
12. **[Phase 4 • กลยุทธ์ข้อสอบ ★★★★]** `Unit 8` — พิชิตพาร์ท Conversation & 15 สำนวนออกสอบบ่อย
13. **[Phase 4 • กลยุทธ์ข้อสอบ ★★★★]** `Unit 9` — Reading Quick Wins (ป้ายประกาศ ตาราง กราฟ Main Idea & Reference)
14. **[Phase 4 • ตะลุยข้อสอบจริง ★★★★]** `Unit 109` — ข้อสอบจริง O-NET ม.3 ปีล่าสุด 2568 (ข้อ 24–32)
15. **[Phase 4 • ตะลุยข้อสอบจริง ★★★★]** `Unit 108` — ข้อสอบจริง O-NET ม.3 ปี 2567 (พร้อมเชื่อมต่อไปปี 2566/2565)

### Track 4: 🎓 ม.ปลาย / ต่อยอด B2 (TGAT • A-Level • B2) (12 บทเรียงลำดับ)
1. **[Phase 1 • รากฐานสูง ★★★]** `Unit 104` — Word Classes, Suffixes & Academic Word Forms *(Shared Core)*
2. **[Phase 2 • 12 Tenses ★★★]** `Unit 203` — Narrative Tenses ครบระบบ (Past Simple / Cont. / Perfect & `would`)
3. **[Phase 2 • 12 Tenses ★★★★]** `Unit 313` — 12 Tenses Complete Map (Past Perf. Cont., Future Cont. & Future Perfect)
4. **[Phase 3 • โครงสร้าง B2 ★★★★]** `Unit 204` — Third & Mixed Conditionals และ `Wish / If only`
5. **[Phase 3 • โครงสร้าง B2 ★★★★]** `Unit 205` — Past Modals of Deduction & Regret (`must/might/can't/should have + V.3`)
6. **[Phase 3 • โครงสร้าง B2 ★★★★]** `Unit 206` — Advanced Passive, Reporting Passive & Causative (`have sth done`)
7. **[Phase 3 • โครงสร้าง B2 ★★★★]** `Unit 314` — Subjunctive Mood & Formal Recommendations (`suggest/insist/essential that + V.inf`)
8. **[Phase 3 • โครงสร้าง B2 ★★★★]** `Unit 315` — Reported Speech ครบทุกรูปแบบ & B2 Reporting Verbs
9. **[Phase 3 • โครงสร้าง B2 ★★★★]** `Unit 207` — Non-defining Relative Clauses & Participle Clauses (Reduced Clauses)
10. **[Phase 3 • โครงสร้าง B2 ★★★★]** `Unit 208` — Emphasis Structures: Negative Inversion & Cleft Sentences
11. **[Phase 4 • อ่าน-เขียน B2 ★★★★]** `Unit 316` — Advanced Connectors, Concession & Discourse Markers (`Despite/Whereas/Nevertheless`)
12. **[Phase 4 • อ่าน-เขียน B2 ★★★★]** `Unit 209` → `Unit 210` — Critical Reading (Stance/Bias/Synthesis) & Academic Essay (PEEL & Hedging)

---

## Execution Tasks

### Task 1: Master Ordered Class Tracks & Sequential Navigation Engine

**Files:**
- Create: `src/data/grammar/teachingCurriculumTracks.ts`
- Modify: `src/data/grammar/grammarPresentationData.ts` (re-export track helpers & constants)
- Test: `src/lib/teachingCurriculumAndBible.test.ts`

**Interfaces:**
- Consumes: `ALL_TEACHING_UNITS`, `GrammarTeachingUnit` from `./grammarPresentationData.ts` (via unitNumber references so zero circular runtime dependencies)
- Produces:
  - `type ClassroomTrackId = 'M1' | 'M2' | 'M3_ONET' | 'HIGH_SCHOOL_B2'`
  - `interface OrderedTrackLesson { order: number; phaseNumber: 1 | 2 | 3 | 4; phaseTitle: string; difficulty: 1 | 2 | 3 | 4; unitNumber: number; isSharedCore: boolean; prerequisiteNote: string; nextLinkNote: string; grammarBibleIds: string[] }`
  - `interface ClassroomTeachingTrack { id: ClassroomTrackId; label: string; shortLabel: string; cefrRange: string; description: string; targetGoal: string; accentColor: 'sky' | 'emerald' | 'amber' | 'violet'; lessons: OrderedTrackLesson[] }`
  - `export const CLASSROOM_TEACHING_TRACKS: ClassroomTeachingTrack[]`
  - `export function getClassroomTrack(id: ClassroomTrackId): ClassroomTeachingTrack`
  - `export function getTrackStepNeighbors(trackId: ClassroomTrackId, unitNumber: number): { currentIndex: number; current: OrderedTrackLesson | null; prev: OrderedTrackLesson | null; next: OrderedTrackLesson | null; total: number }`

- [ ] **Step 1: Write failing tests in `src/lib/teachingCurriculumAndBible.test.ts`**
  Assert: all 4 tracks exist; every `unitNumber` exists in `ALL_TEACHING_UNITS`; no duplicate `unitNumber` within a single track; `phaseNumber` is monotonically non-decreasing (`1 → 4`); every `grammarBibleIds` entry exists in `QUICK_GRAMMAR_CHEAT_SHEETS`; `getTrackStepNeighbors('M1', 304)` returns exact `prev` (`21`) and `next` (`305`).
- [ ] **Step 2: Run test to verify failure**
  Run: `node --test src/lib/teachingCurriculumAndBible.test.ts`
  Expected: FAIL (`Cannot find module './teachingCurriculumTracks.ts'`).
- [ ] **Step 3: Implement `src/data/grammar/teachingCurriculumTracks.ts`**
  Define all 4 tracks following the exact Easy → Hard ladder above, with clear Thai `prerequisiteNote` and `nextLinkNote` on every single lesson so teachers can explain why today's topic connects to yesterday's and tomorrow's.
- [ ] **Step 4: Re-export track types/helpers in `src/data/grammar/grammarPresentationData.ts`**
- [ ] **Step 5: Run test to verify Task 1 passes**
  Run: `node --test src/lib/teachingCurriculumAndBible.test.ts`
  Expected: PASS for track tests.

---

### Task 2: Comprehensive Grammar Bible — Parts of Speech (8 ชนิดละเอียดทุกกลุ่ม)

**Files:**
- Create: `src/data/grammar/grammarBiblePartsOfSpeech.ts`
- Modify: `src/data/grammar/quickGrammarCheatSheets.ts` (replace brief `parts-of-speech` entry with `PARTS_OF_SPEECH_BIBLE_SHEET`)
- Test: `src/lib/teachingCurriculumAndBible.test.ts`

**Interfaces:**
- Consumes: `QuickGrammarCheatSheet` from `./quickGrammarCheatSheets.ts` (or shared type in `./types.ts` to avoid circular import)
- Produces: `export const PARTS_OF_SPEECH_BIBLE_SHEET: QuickGrammarCheatSheet` with `id: 'parts-of-speech'`, `category: 'foundation'`, containing 9 structured sections (1 dedicated section for each of the 8 Parts of Speech + Section 9: 5-Second Exam Word-Class Slot & Suffix Scanner) and at least 6 exam traps.

- [ ] **Step 1: Add failing test assertions in `src/lib/teachingCurriculumAndBible.test.ts`**
  Assert `parts-of-speech` sheet has `sections.length >= 9`, covers all 8 word classes (`Noun`, `Pronoun`, `Verb`, `Adjective`, `Adverb`, `Preposition`, `Conjunction`, `Interjection`), lists sub-types (`Countable`, `Uncountable`, `Linking Verb`, `Transitive`, `FANBOYS`, `Subordinating`, `OSASCOMP`, `Manner`, `Frequency`), includes suffix guide (`-tion`, `-ment`, `-ful`, `-ous`, `-ly`), and has `examTraps.length >= 5`.
- [ ] **Step 2: Run test to verify failure**
  Expected: FAIL (`sections.length` is currently 2).
- [ ] **Step 3: Implement `src/data/grammar/grammarBiblePartsOfSpeech.ts`**
  Write clear, vertical, easy-to-scan Thai explanations with sub-group counts ("มีกี่กลุ่ม/กี่ชนิด"), sentence positions, suffixes, everyday + exam EN examples with Thai translations, and common Thai-learner traps.
- [ ] **Step 4: Wire `PARTS_OF_SPEECH_BIBLE_SHEET` into `src/data/grammar/quickGrammarCheatSheets.ts`**
- [ ] **Step 5: Run test to verify Task 2 passes**

---

### Task 3: Comprehensive Grammar Bible — 12 Tenses Master Reference

**Files:**
- Create: `src/data/grammar/grammarBibleTenses.ts`
- Modify: `src/data/grammar/quickGrammarCheatSheets.ts` (replace brief `tenses` entry with `TENSES_12_BIBLE_SHEET`)
- Test: `src/lib/teachingCurriculumAndBible.test.ts`

**Interfaces:**
- Produces: `export const TENSES_12_BIBLE_SHEET: QuickGrammarCheatSheet` with `id: 'tenses'`, `category: 'verbs_tenses'`, containing:
  - Section 1: ผังตรรกะ 12 Tenses (3 เวลา × 4 ลักษณะ: Simple / Continuous / Perfect / Perfect Continuous)
  - Section 2: Present Group (4 Tenses — ครบ บอกเล่า/ปฏิเสธ/คำถาม + หลักการใช้ทุกข้อ + กฎเติม `-s/-es/-ing` + Stative Verbs + Signal Words + ตัวอย่าง EN/TH)
  - Section 3: Past Group (4 Tenses — ครบทุกโครงสร้าง + `when/while` + `before/after/by the time` + Signal Words + ตัวอย่าง EN/TH)
  - Section 4: Future Group (4 Tenses — ครบทุกโครงสร้าง + `will` vs `be going to` vs `be+V-ing` + กฎห้าม `will` หลัง `when/if/by the time` + ตัวอย่าง EN/TH)
  - Section 5: 6 ตารางเปรียบเทียบคู่ Tense ออกสอบบ่อยที่สุด (Contrastive Exam Matrix)
  - `examTraps` ≥ 6 กับดักข้อสอบจริง

- [ ] **Step 1: Add failing test assertions in `src/lib/teachingCurriculumAndBible.test.ts`**
  Assert `tenses` sheet has `sections.length >= 5`, contains all 12 numbered Tense names, includes affirmative/negative/question formulas for all 12, includes `Stative`, `when / while`, `since / for`, `by the time`, `be going to`, and has `examTraps.length >= 6`.
- [ ] **Step 2: Run test to verify failure**
- [ ] **Step 3: Implement `src/data/grammar/grammarBibleTenses.ts` and wire into `quickGrammarCheatSheets.ts`**
- [ ] **Step 4: Run test to verify Task 3 passes**

---

### Task 4: Deepen Remaining Grammar Bible Chapters & Build Full-Page Grammar Bible (`/challenge/grammar-bible`)

**Files:**
- Modify: `src/data/grammar/quickGrammarCheatSheets.ts` (enrich `modals-sva`, `passive-voice`, `connectors`, `relative-pronouns`, `conditionals-advanced`, `comparisons`, `gerund-infinitive`, `prepositions-collocations`, plus add dedicated `reported-speech` chapter so total = 19 comprehensive chapters)
- Create: `src/components/grammar/GrammarBibleView.tsx`
- Create: `src/app/challenge/grammar-bible/page.tsx`
- Modify: `src/components/admin/GrammarCheatSheetDrawer.tsx` (add "เปิดเต็มจอ / พิมพ์ A4" button linking to `/challenge/grammar-bible?topic=<id>`)

**Interfaces:**
- Produces:
  - `GrammarBibleView({ initialSheetId?: string; onGoToUnit?: (unitNumber: number) => void; embedded?: boolean })` — searchable, categorized, audio-enabled full Grammar Bible with 1-click A4 Print of the current chapter (with safe HTML escaping) and direct practice unit link.
  - Route `/challenge/grammar-bible` accessible cleanly to both students and teachers (with `?topic=<sheetId>` deep-linking).

- [ ] **Step 1: Add failing test asserting all 19 Grammar Bible chapters exist (including `reported-speech`, enriched `modals-sva` with S-V Agreement exceptions, enriched `passive-voice` with 8 tenses + `happen/occur` rule, and `/challenge/grammar-bible/page.tsx` exists)**
- [ ] **Step 2: Enrich the core chapters in `src/data/grammar/quickGrammarCheatSheets.ts`**
- [ ] **Step 3: Create `src/components/grammar/GrammarBibleView.tsx` and `src/app/challenge/grammar-bible/page.tsx`**
- [ ] **Step 4: Update `GrammarCheatSheetDrawer.tsx` with full-screen & print shortcut**
- [ ] **Step 5: Run `npm run typecheck` and `node --test src/lib/teachingCurriculumAndBible.test.ts`**

---

### Task 5: Declutter `/admin/teach` — Remove EngUp/Studio Clutter, Build Clean 3-Pillar Teacher Home & Sequential Track Deck

**Files:**
- Create: `src/components/admin/TeachingHomeCleanView.tsx`
- Modify: `src/components/admin/GrammarPresentationDeck.tsx`

**Interfaces:**
- Consumes: `CLASSROOM_TEACHING_TRACKS`, `getClassroomTrack`, `getTrackStepNeighbors`, `ALL_TEACHING_UNITS`, `GrammarBibleView`
- Produces:
  - Clean 3-Pillar Home View inside `/admin/teach`:
    1. **📘 งานสอนหลักตามห้องเรียน (Default):** 4 Grade Track pills (`ม.1`, `ม.2`, `ม.3 + ติว O-NET`, `ม.ปลาย / B2`) → displays ordered vertical/card roadmap grouped by Phase 1 → Phase 4 with difficulty stars, shared-core badge, `เชื่อมจากบทก่อน → บทถัดไป` indicator, direct Grammar Bible tag, and single primary button **`▶ เริ่มสอนบทนี้`**.
    2. **📖 คัมภีร์แกรมม่าฉบับสมบูรณ์:** Embedded `GrammarBibleView` right inside the teacher deck for full-screen explanation or printing.
    3. **🧩 แบบฝึกเสริม & กิจกรรม:** Neatly categorized secondary hub (ท่องกริยา 3 ช่องเปิดคาบ, ใบงานคำศัพท์ 57 ชุด, 4 ทักษะ CEFR, Mini-Projects, ข้อสอบเก่า O-NET 2568–2565, ค้นหาทุกบท 60 บท).
  - Clean Full-Width Teaching Screen in `GrammarPresentationDeck.tsx`:
    - **Removed:** `zoomSafeZone`, right EngUp/Ep.8 studio rail (`ep8-badge.png`, `engup-logo.png`), `TeachingEffectsOverlay` soundboard/confetti chrome, `ซ่อนแถบบน`, `Safe Zone` toggles.
    - **Simplified Top Bar:** `← หน้าเลือกบทเรียน` + Active Track context badge (`ม.2 • บทที่ 4/13`) + 5 crisp teaching stages (`🔥 กริยา 3 ช่อง` | `1. สอนเนื้อหา` | `2. ฝึกทำ & เทคนิค` | `3. ข้อสอบประยุกต์` | `4. ชิ้นงาน & สรุป`) + 2 clean controls (`📖 คัมภีร์แกรมม่า` + `🧰 เครื่องมือสอน` dropdown for Pen, Wheel, Timer, Print A4, Dual-Mode Plan).
    - **Track-Aware Sequential Progression:** `บทก่อนหน้า` / `บทถัดไป` strictly follow `getTrackStepNeighbors(activeTrackId, unitNumber)` and show a subtle connection footer bar (`ก่อนหน้า: ... | ถัดไป: ...`).

- [ ] **Step 1: Add failing regression tests in `src/lib/teachingCurriculumAndBible.test.ts`**
  Assert `GrammarPresentationDeck.tsx` does NOT contain `engup-logo`, `ep8-badge`, `zoomSafeZone`, or `TeachingEffectsOverlay`, and DOES use `getTrackStepNeighbors` and `TeachingHomeCleanView`.
- [ ] **Step 2: Create `src/components/admin/TeachingHomeCleanView.tsx`**
- [ ] **Step 3: Refactor `src/components/admin/GrammarPresentationDeck.tsx`** to remove all EngUp / studio clutter, wire `activeTrackId` state, integrate `TeachingHomeCleanView`, simplify the teaching top bar, and route Next/Prev unit navigation through `getTrackStepNeighbors`.
- [ ] **Step 4: Run `npm run lint && npm run typecheck && node --test src/lib/teachingCurriculumAndBible.test.ts`**

---

### Task 6: Student Review Portal Integration & Final Verification

**Files:**
- Modify: `src/components/Dashboard.tsx` (link to `/challenge/grammar-bible` cleanly inside Quick Study Links)
- Modify: `src/app/challenge/grammar/page.tsx` (add prominent link/tab to `/challenge/grammar-bible` so students can jump straight between Grammar Bible and practice questions)
- Verify: `npm run check && npm run build`

- [ ] **Step 1: Add `/challenge/grammar-bible` quick access link in `src/components/Dashboard.tsx` and `src/app/challenge/grammar/page.tsx`**
- [ ] **Step 2: Run full test & lint & typecheck suite**
  Run: `npm run check`
  Expected: `eslint` 0 errors, `tsc --noEmit` 0 errors, all `335+` unit tests PASS (0 fail).
- [ ] **Step 3: Run full production build**
  Run: `npm run build`
  Expected: Compiled cleanly, all routes including `/challenge/grammar-bible` and `/admin/teach` generated with 0 errors.
- [ ] **Step 4: Live SSR smoke check on `/admin/teach` and `/challenge/grammar-bible`** confirming zero EngUp markup, ordered tracks rendered, and Parts of Speech + 12 Tenses Bible rendered cleanly.
