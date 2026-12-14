# Live Battle Mode (MVP 1v1 • Street Fighter Style) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a real-time, Zero-DB classroom **Live Battle Mode (MVP 1v1)** in Vocab Journey where the teacher projects a Street Fighter-style two-sided arena (`/admin/battle`), students join on their mobile phones like Kahoot (`/battle`), answer mixed multiple-choice vocabulary questions from all stages at full speed, trigger character attacks and 10th/20th-hit **Ultimate** strikes, and see final answer counts and accuracy percentages on K.O.

**Architecture:** Host-authoritative, Zero-DB real-time architecture over Supabase Realtime Broadcast (`live-battle:<roomCode>`). The teacher's browser authenticates against `/api/battle/questions` to load mixed questions across all active stages, owns the deterministic `battleEngine` state machine (so phones never receive answer keys and cannot desync HP), renders the Street Fighter arena + Web Audio SFX, and broadcasts sanitized question/state updates to student phones. The engine models `teamSize` (`1 | 2 | 4 | 6 | 8 | 10`) and per-side player maps so scaling beyond `1v1` later requires no engine rewrite.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, `framer-motion` (already installed), `@supabase/supabase-js` Realtime Broadcast (already installed), `lucide-react`, existing Web Audio engine (`src/utils/soundEffects.ts`), existing quiz helpers (`src/lib/quizUtils.ts`), `qrcode` (for offline-safe local QR generation), Node `node:test` + `node:assert/strict`.

**Spec:** Agreed user requirements from conversation (`2026-12-14`):
- Mode name: **Battle** in teacher's game menu (`/admin/battle`) + student mobile join (`/battle`).
- Multi-mode roadmap (`1v1, 2v2, 4v4, 6v6, 8v8, 10v10`), starting with **1v1 MVP**.
- Two-sided questions + 4 multiple-choice options; instant Kahoot-style correct/wrong feedback on phone.
- Character attack animations & HP bars in Street Fighter style; hidden ~20-correct-hit pacing (`MAX_HP = 2400`) with **Ultimate** on the 10th and 20th correct hits, rewarding both speed and accuracy.
- Questions pulled & mixed from **all active stages** in `vocabulary`.
- **Zero-DB / No rewards:** Do not persist match records or grant coins/EXP; show final match summary (`totalAnswered`, `correctCount`, `accuracyPercent`) on K.O.

## Global Constraints

- **Zero DB writes & Zero new SQL migrations:** No inserts/updates to Supabase tables; read-only `GET /api/battle/questions` only.
- **Security boundary:** `/api/battle/questions` MUST enforce `assertSameOrigin(request)` and `requireRole(['ADMIN', 'TEACHER'])`. Answer keys (`correctIndex`) MUST NEVER be broadcast to student phones.
- **Mobile open join:** `/battle` MUST remain outside `src/proxy.ts` `protectedPrefixes` so students can scan QR / enter Room Code on their phones without login friction.
- **Preserve teacher design system:** Do not alter `.teacher-theme`, `src/app/admin/layout.tsx`, or break `src/lib/teacherDesignSystem.test.ts`; scope dark arcade styling strictly inside the Battle arena container.
- **No browser `alert`/`confirm`/`prompt`:** Use `sonner` toast or inline UI states.
- **Reuse existing VJ utilities:** Reuse `getVocabularyField` / `filterDistractors` (`src/lib/quizUtils.ts`) and `playBossHitSound` / `playBossAttackSound` / `playComboSound` / `playBossVictorySound` / `playWrongSound` / `triggerHaptic` (`src/utils/soundEffects.ts`).
- **Accessibility & motion:** Respect `prefers-reduced-motion` and keep phone controller buttons large (`min-h-16`) and readable without scrolling.

## Review Focus

1. **Double-tap & stale-question race condition:** Student taps a button twice in 50ms or sends an answer for a previous `questionIndex` -> Host engine MUST reject any answer where `questionIndex !== side.currentQuestionIndex` or `nowMs < side.stunUntilMs`, leaving HP and accuracy untouched.
2. **Simultaneous K.O. / post-finish packets:** Both players answer within 100ms at low HP -> Once opponent HP hits `0` and `status` becomes `'finished'`, any subsequent `applyAnswer` call MUST be a strict no-op and MUST NOT flip the winner or mutate final stats.
3. **Mid-match phone refresh / reconnect:** Student locks phone or refreshes `/battle` during a match -> Phone restores `{ roomCode, playerId, name, side, fighterId }` from `sessionStorage`, emits `sync_request`, and host replies with `state_sync` containing current question & HP.
4. **Question pool exhaustion on long matches:** Players miss many questions and exceed the initial 80-question batch -> Engine MUST wrap/cycle question index safely (`idx % questions.length`) so `getPublicQuestionForSide` never returns `undefined`.
5. **Invalid / closed room code on phone:** Student types a non-existent 6-char code -> Phone waits at most 5 seconds for `host_ack`, then shows an actionable Thai error message instead of hanging indefinitely.

---

## Visual Design Plan (Street Fighter Arcade Direction)

- **Core Palette:**
  - `#090B16` — Midnight Dojo Stage backdrop
  - `#FACC15` — Classic Arcade HP Gold (health fill & `KO` / `ULTIMATE` banner)
  - `#DC2626` — Damage Trail Crimson (delayed drain bar & P2 accent)
  - `#0EA5E9` — P1 Electric Cyan (Hadouken energy & P1 HUD accent)
  - `#F97316` — Ultimate Flare Orange (10th/20th hit glow & combo flame)
  - `#F8FAFC` — High-contrast Projector Prompt White
- **Typography:** `Mitr` (loaded in `src/app/layout.tsx`) for bold arcade display (`VS`, `K.O.!`, `ULTIMATE!`, damage popups) + `Anuphan` for clean Thai/English question legibility from the back row.
- **Projector Layout (16:9):**
  ```
  +-------------------------------------------------------------------+
  | [P1 Name | =======HP======]  [ VS ]  [======HP======= | P2 Name]  |
  | [10-pip ULT] [COMBO x3]                 [COMBO x2] [10-pip ULT]   |
  +-------------------------------------------------------------------+
  |       (P1 Fighter)  ~~~⚡ Energy Blast~~~>   (P2 Fighter)          |
  |                   DOJO STAGE FLOOR + FX                           |
  +---------------------------------+---------------------------------+
  | P1 Prompt (Word / Meaning)      | P2 Prompt (Word / Meaning)      |
  | [A Red]    [B Blue]             | [A Red]    [B Blue]             |
  | [C Amber]  [D Green]            | [C Amber]  [D Green]            |
  +---------------------------------+---------------------------------+
  ```
- **Mobile Controller Layout (`100dvh`, zero scroll):**
  - Top bar: Side badge + mini HP comparison + sound/haptic status.
  - Center card: Active prompt + Ultimate-ready glow when charged.
  - Bottom 65%: Giant 2x2 Kahoot-style color buttons (`A`, `B`, `C`, `D`) with instant correct/wrong flash & 1.5s stun countdown.

---

## File Map

| File | Responsibility |
|---|---|
| `src/lib/battle/battleTypes.ts` | Shared types, constants (`MAX_HP = 2400`, `BASE_DAMAGE = 100`, `ULTIMATE_HITS = [10, 20]`, `STUN_MS = 1500`), fighter roster, wire protocol discriminated union |
| `src/lib/battle/battleEngine.ts` | Pure host-authoritative state machine (`createRoomCode`, `createInitialMatchState`, `joinPlayer`, `leavePlayer`, `startMatch`, `applyAnswer`, `getPublicQuestionForSide`, `computeMatchSummary`) |
| `src/lib/battle/battleEngine.test.ts` | Unit tests for all battle rules + all 5 Review Focus failure modes |
| `src/lib/battle/questionBuilder.ts` | Pure mixed-stage 4-choice question generator reusing `quizUtils.ts` |
| `src/lib/battle/questionBuilder.test.ts` | Unit tests for question validity, deduplication, and fallback safety |
| `src/app/api/battle/questions/route.ts` | Authenticated `GET` route reading all active `vocabulary` stages (zero DB writes) |
| `src/lib/battle/battleRealtime.ts` | Typed Supabase Realtime Broadcast adapter with room normalization & clean teardown |
| `src/lib/battle/battleRealtime.test.ts` | Adapter unit tests using fake channel stub |
| `src/components/battle/FighterSprite.tsx` | Custom SVG arcade fighters + `framer-motion` attack/projectile/hit/ultimate/KO animations |
| `src/components/battle/BattleHud.tsx` | Street Fighter dual HP bars, damage trail, combo counter, 10-pip Ultimate gauge |
| `src/components/battle/BattleVictoryOverlay.tsx` | K.O. banner + per-player `totalAnswered`, `correctCount`, `accuracyPercent` + rematch controls |
| `src/app/admin/battle/page.tsx` | Teacher host lobby (Room Code + local QR + team size selector) & live Street Fighter projector arena |
| `src/app/battle/page.tsx` | Student mobile Kahoot-style join screen + tactile 4-choice controller + mid-match reconnect |
| `src/components/admin/AdminSidebar.tsx` | Add `Live Battle (1v1)` link under `กิจกรรมและการ์ด` |
| `src/components/admin/TeachingHomeCleanView.tsx` | Add `Live Battle Arena` quick-launch card in Pillar 3 classroom activities |

---

### Task 1: Pure Battle Types & Host State Machine Engine

**Files:**
- Create: `src/lib/battle/battleTypes.ts`
- Create: `src/lib/battle/battleEngine.ts`
- Test: `src/lib/battle/battleEngine.test.ts`

**Interfaces:**
- Produces in `src/lib/battle/battleTypes.ts`:
  - `BATTLE_TEAM_SIZES = [1, 2, 4, 6, 8, 10] as const`, `BattleTeamSize`
  - `BATTLE_CONSTANTS = { MAX_HP: 2400, BASE_DAMAGE: 100, SPEED_BONUS_FAST_MS: 2000, SPEED_BONUS_FAST: 20, SPEED_BONUS_MID_MS: 4000, SPEED_BONUS_MID: 10, ULTIMATE_MULTIPLIER: 3, ULTIMATE_MILESTONES: [10, 20] as const, STUN_MS: 1500 }`
  - `FIGHTER_ROSTER`: 4 fighter presets (`'striker' | 'brawler' | 'ninja' | 'knight'`) with Thai/EN names and theme hexes
  - `BattleSide = 'left' | 'right'`
  - `BattleQuestion = { id: string; prompt: string; promptLabel: string; stageNumber: number; choices: [string, string, string, string]; correctIndex: 0 | 1 | 2 | 3 }`
  - `PublicBattleQuestion = Omit<BattleQuestion, 'correctIndex'> & { questionIndex: number; isUltimateCharge: boolean }`
  - `BattlePlayer`, `BattleSideState`, `BattleAttackEvent`, `BattleMatchState`, `BattleMatchSummary`, `BattleWireEvent`
- Produces in `src/lib/battle/battleEngine.ts`:
  - `normalizeRoomCode(raw: string): string`
  - `createRoomCode(rng?: () => number): string`
  - `createInitialMatchState(params: { roomCode: string; teamSize: BattleTeamSize; questions: BattleQuestion[] }): BattleMatchState`
  - `joinPlayer(state: BattleMatchState, input: { playerId: string; name: string; side: BattleSide; fighterId: FighterId }): { state: BattleMatchState; ok: boolean; error?: string }`
  - `leavePlayer(state: BattleMatchState, playerId: string): BattleMatchState`
  - `startMatch(state: BattleMatchState, nowMs: number): { state: BattleMatchState; ok: boolean; error?: string }`
  - `applyAnswer(state: BattleMatchState, input: { playerId: string; questionIndex: number; choiceIndex: number; nowMs: number }): { state: BattleMatchState; accepted: boolean; isCorrect?: boolean; correctIndex?: 0 | 1 | 2 | 3; stunUntilMs?: number; attackEvent?: BattleAttackEvent }`
  - `getPublicQuestionForSide(state: BattleMatchState, side: BattleSide): PublicBattleQuestion | null`
  - `computeMatchSummary(state: BattleMatchState): BattleMatchSummary`

- [ ] **Step 1: Write the failing unit tests in `src/lib/battle/battleEngine.test.ts`**
  Cover:
  1. `createRoomCode()` returns 6 unambiguous uppercase chars (no `0`, `O`, `1`, `I`).
  2. `joinPlayer()` fills `left`/`right` up to `teamSize`, rejects overflow (`TEAM_FULL`), and is idempotent when the same `playerId` reconnects.
  3. `startMatch()` requires at least 1 player per side and transitions `lobby` -> `playing`.
  4. Normal slow correct answer deals `100` damage; fast answer (`<= 2000ms`) deals `120` damage; mid answer (`<= 4000ms`) deals `110` damage.
  5. **10th correct hit** triggers `isUltimate: true` (`300` base, up to `360` fast), reducing a slow player's opponent from `2400` to `1200` HP (exact 50%).
  6. **20th correct hit** triggers `isUltimate: true` and brings slow player's opponent HP from `300` -> `0`, locking `status: 'finished'` and `winner`.
  7. Wrong answer deals `0` damage, resets `combo` to `0`, sets `stunUntilMs = nowMs + 1500`, advances `currentQuestionIndex`, and rejects answers arriving while `nowMs < stunUntilMs`.
  8. **Review Focus #1 (Double-tap / stale index):** Answering with old `questionIndex` returns `{ accepted: false }` with zero state mutation.
  9. **Review Focus #2 (Post-K.O. packet):** Calling `applyAnswer` after `status === 'finished'` returns `{ accepted: false }` and keeps `winner` and stats immutable.
  10. **Review Focus #4 (Pool wraparound):** Answering more questions than `questions.length` cycles safely via modulo without returning `undefined`.
  11. `getPublicQuestionForSide()` never includes `correctIndex` and marks `isUltimateCharge: true` when `side.correctCount === 9` or `19`.
  12. `computeMatchSummary()` returns exact `totalAnswered`, `correctCount`, and rounded `accuracyPercent` (`0` when `totalAnswered === 0`).

- [ ] **Step 2: Run test to verify it fails**
  Run: `node --test src/lib/battle/battleEngine.test.ts`
  Expected: FAIL (`ERR_MODULE_NOT_FOUND` for `battleEngine.ts`).

- [ ] **Step 3: Implement `src/lib/battle/battleTypes.ts` and `src/lib/battle/battleEngine.ts`**
  Pure immutable state transitions; no React, no DOM, no Supabase imports.

- [ ] **Step 4: Run test to verify it passes**
  Run: `node --test src/lib/battle/battleEngine.test.ts`
  Expected: PASS (all assertions pass).

- [ ] **Step 5: Commit**
  `git add src/lib/battle/battleTypes.ts src/lib/battle/battleEngine.ts src/lib/battle/battleEngine.test.ts`
  `git commit -m "feat(battle): add pure host-authoritative battle engine and types"`

---

### Task 2: Mixed-Stage Question Builder & Authenticated Read-Only API

**Files:**
- Create: `src/lib/battle/questionBuilder.ts`
- Create: `src/app/api/battle/questions/route.ts`
- Test: `src/lib/battle/questionBuilder.test.ts`

**Interfaces:**
- Consumes: `BattleQuestion` (`src/lib/battle/battleTypes.ts`), `getVocabularyField`, `filterDistractors` (`src/lib/quizUtils.ts`), `requireRole` (`src/lib/server/session.ts`), `assertSameOrigin` (`src/lib/server/security.ts`), `supabaseAdmin` (`src/lib/server/supabaseAdmin.ts`).
- Produces:
  - `buildMixedBattleQuestions(rows: RawVocabRow[], limit?: number, rng?: () => number): BattleQuestion[]`
  - `GET /api/battle/questions` -> `{ success: true, questions: BattleQuestion[], totalStagesCovered: number }`

- [ ] **Step 1: Write failing tests in `src/lib/battle/questionBuilder.test.ts`**
  Cover:
  1. Mixes rows across multiple `stage_number` values and produces both EN->TH (`แปลความหมายคำนี้`) and TH->EN (`คำภาษาอังกฤษของความหมายนี้`) multiple-choice prompts.
  2. Every question has exactly 4 distinct non-empty choices, `correctIndex` in `0..3`, and `choices[correctIndex]` matches the target row's answer.
  3. Skips dirty rows missing `word` or `meaning_th`/`meaning` without throwing.
  4. Returns empty array safely if fewer than 4 valid rows exist.
  5. Contract test reading `src/app/api/battle/questions/route.ts`: asserts `assertSameOrigin(request)`, `requireRole(['ADMIN', 'TEACHER'])`, `.eq('is_active', true)`, and ZERO `.insert(`, `.update(`, `.upsert(`, or `.rpc(` calls.

- [ ] **Step 2: Run test to verify it fails**
  Run: `node --test src/lib/battle/questionBuilder.test.ts`
  Expected: FAIL (`ERR_MODULE_NOT_FOUND`).

- [ ] **Step 3: Implement `src/lib/battle/questionBuilder.ts` and `src/app/api/battle/questions/route.ts`**
  - In `route.ts`: query `vocabulary` (`id, word, meaning, meaning_th, stage_number`) where `is_active = true`, `.range(0, 1999)`, pass to `buildMixedBattleQuestions(rows, 80)`.

- [ ] **Step 4: Run test to verify it passes**
  Run: `node --test src/lib/battle/questionBuilder.test.ts`
  Expected: PASS.

- [ ] **Step 5: Commit**
  `git add src/lib/battle/questionBuilder.ts src/app/api/battle/questions/route.ts src/lib/battle/questionBuilder.test.ts`
  `git commit -m "feat(battle): add mixed-stage vocabulary question builder and teacher API"`

---

### Task 3: Supabase Realtime Broadcast Adapter

**Files:**
- Create: `src/lib/battle/battleRealtime.ts`
- Test: `src/lib/battle/battleRealtime.test.ts`

**Interfaces:**
- Consumes: `BattleWireEvent` (`src/lib/battle/battleTypes.ts`), `normalizeRoomCode` (`src/lib/battle/battleEngine.ts`), `supabase` (`src/utils/supabase/client.ts`).
- Produces:
  - `getBattleChannelName(roomCode: string): string` -> `'live-battle:<NORMALIZED_CODE>'`
  - `createBattleChannel(roomCode: string, handlers: { onEvent: (ev: BattleWireEvent) => void; onStatus?: (status: string) => void }, client?: RealtimeClientLike): { send: (ev: BattleWireEvent) => Promise<void>; close: () => Promise<void> }`

- [ ] **Step 1: Write failing tests in `src/lib/battle/battleRealtime.test.ts`**
  Using an injected fake `RealtimeClientLike`:
  1. `getBattleChannelName(' ab12cd ')` returns `'live-battle:AB12CD'`.
  2. `createBattleChannel` subscribes with `{ config: { broadcast: { self: false } } }` and forwards incoming broadcast payloads to `onEvent`.
  3. `send(ev)` sends `{ type: 'broadcast', event: 'battle', payload: ev }`.
  4. `close()` invokes `client.removeChannel(channel)` cleanly so remounts never leak listeners.

- [ ] **Step 2: Run test to verify it fails**
  Run: `node --test src/lib/battle/battleRealtime.test.ts`
  Expected: FAIL (`ERR_MODULE_NOT_FOUND`).

- [ ] **Step 3: Implement `src/lib/battle/battleRealtime.ts`**
  Accept optional `client` parameter (defaults to `supabase` from `@/utils/supabase/client`) for zero-mock unit testability.

- [ ] **Step 4: Run test to verify it passes**
  Run: `node --test src/lib/battle/battleRealtime.test.ts`
  Expected: PASS.

- [ ] **Step 5: Commit**
  `git add src/lib/battle/battleRealtime.ts src/lib/battle/battleRealtime.test.ts`
  `git commit -m "feat(battle): add typed Supabase Realtime broadcast adapter"`

---

### Task 4: Street Fighter Visual Arena Components + Local QR Package

**Files:**
- Modify: `package.json` (add `qrcode` and `@types/qrcode`)
- Create: `src/components/battle/FighterSprite.tsx`
- Create: `src/components/battle/BattleHud.tsx`
- Create: `src/components/battle/BattleVictoryOverlay.tsx`

**Interfaces:**
- Consumes: `BattleMatchState`, `BattleAttackEvent`, `BattleMatchSummary`, `FighterId`, `FIGHTER_ROSTER`, `BATTLE_CONSTANTS` (`src/lib/battle/battleTypes.ts`).
- Produces:
  - `<FighterSprite fighterId side pose isUltimate />` (`pose: 'idle' | 'attack' | 'ultimate' | 'hit' | 'stunned' | 'ko' | 'victory'`)
  - `<BattleHud state />` (outward-draining Street Fighter gold/red HP bars, center `VS`/`KO` badge, combo counter, 10-pip Ultimate gauge)
  - `<BattleVictoryOverlay summary onRematch onBackToLobby />` (arcade K.O. banner + `totalAnswered`, `correctCount`, `accuracyPercent` cards for both sides)

- [ ] **Step 1: Install `qrcode` and `@types/qrcode`**
  Run: `npm install qrcode && npm install -D @types/qrcode`

- [ ] **Step 2: Create `src/components/battle/FighterSprite.tsx`**
  Custom crisp SVG arcade fighters for all 4 `FIGHTER_ROSTER` presets, mirrored for `right` side, animated with `framer-motion` (idle breathing, dash lunge, energy Hadouken projectile + impact flash on attack, full-aura burst on Ultimate, red recoil on hit, dizzy ring on stun, KO tumble).

- [ ] **Step 3: Create `src/components/battle/BattleHud.tsx`**
  Classic Street Fighter HUD: gold HP bar with delayed crimson damage-trail transition draining toward the center `VS`/`KO` shield, combo badge, and 10-pip Ultimate bar (`correctCount % 10`, glowing gold on pip 9 -> `⚡ ULTIMATE READY`).

- [ ] **Step 4: Create `src/components/battle/BattleVictoryOverlay.tsx`**
  Displays `K.O.!` + Winner name, side-by-side stat breakdown (`ตอบทั้งหมด`, `ตอบถูก`, `คิดเป็น %`, `Combo สูงสุด`, `Ultimate`), plus `แข่งรอบใหม่ (สุ่มโจทย์ใหม่)` and `กลับหน้าล็อบบี้` actions.

- [ ] **Step 5: Run typecheck to verify components compile cleanly**
  Run: `npm run typecheck`
  Expected: Exit 0.

- [ ] **Step 6: Commit**
  `git add package.json package-lock.json src/components/battle/FighterSprite.tsx src/components/battle/BattleHud.tsx src/components/battle/BattleVictoryOverlay.tsx`
  `git commit -m "feat(battle): add Street Fighter HUD, animated SVG fighters, and KO summary overlay"`

---

### Task 5: Teacher Host Arena Page (`/admin/battle`) & Admin Navigation

**Files:**
- Create: `src/app/admin/battle/page.tsx`
- Modify: `src/components/admin/AdminSidebar.tsx:56-60`
- Modify: `src/components/admin/TeachingHomeCleanView.tsx:950-975`

**Interfaces:**
- Consumes: `battleEngine.ts`, `battleRealtime.ts`, `GET /api/battle/questions`, `FighterSprite`, `BattleHud`, `BattleVictoryOverlay`, `AdminSubpageShell`, `soundEffects.ts` (`playBossHitSound`, `playBossAttackSound`, `playComboSound`, `playBossVictorySound`, `playWrongSound`), `qrcode` (`toDataURL`).

- [ ] **Step 1: Implement `src/app/admin/battle/page.tsx`**
  - **Lobby view** (inside `AdminSubpageShell` with `activeHref="/admin/battle"` and `pageTitle="Live Battle (1v1)"`):
    - Generates 6-char `roomCode` + local QR code DataURL pointing to `${window.location.origin}/battle?room=${roomCode}` + 1-click Copy Link button.
    - Team size pills: `1v1` active; `2v2`, `4v4`, `6v6`, `8v8`, `10v10` shown as roadmap badges (`เร็วๆ นี้`).
    - Live P1 & P2 join slots (shows fighter avatar + student name as soon as phones join; teacher can kick a slot if someone joined by mistake).
    - Loads mixed questions from `/api/battle/questions` (shows count of loaded questions & stages covered; handles 401/error cleanly).
    - `เริ่มการต่อสู้ (FIGHT!)` button enabled once P1 & P2 have joined and questions are loaded.
  - **Active Arena view** (supports projector fullscreen toggle, sound mute toggle, and emergency End Match button):
    - Uses `useRef` for authoritative `BattleMatchState` alongside React state so rapid Realtime packets never read stale React closures!
    - On `join_request`: runs `joinPlayer`, broadcasts `host_ack` + `state_sync` (or `join_rejected` if slot full).
    - On `sync_request`: broadcasts `state_sync` with that side's current `PublicBattleQuestion`.
    - On `player_answer`: runs `applyAnswer`, triggers Street Fighter attack / projectile / screen-shake / Ultimate flash cut-in + Web Audio SFX, broadcasts `answer_result` + updated `state_sync` (and `match_end` on K.O.).
    - Bottom split panel renders P1 (left) and P2 (right) live questions + 4 color-coded choices (read-only mirror for projector audience).
  - **Finished view:** Renders `BattleVictoryOverlay`; clicking Rematch fetches a fresh shuffled question deck, resets HP while keeping connected P1 & P2 players in the room, and starts round 2!
  - Cleanup: Broadcasts `host_closed` and calls `channel.close()` on unmount.

- [ ] **Step 2: Wire navigation entries in `AdminSidebar.tsx` and `TeachingHomeCleanView.tsx`**
  - Add `{ href: '/admin/battle', label: 'Live Battle (1v1)', icon: Swords }` in `AdminSidebar.tsx` under `กิจกรรมและการ์ด`.
  - Add a clickable card for `/admin/battle` in `TeachingHomeCleanView.tsx` Pillar 3 classroom activities grid.

- [ ] **Step 3: Run typecheck & existing teacher design tests**
  Run: `npm run typecheck && node --test src/lib/teacherDesignSystem.test.ts`
  Expected: Exit 0.

- [ ] **Step 4: Commit**
  `git add src/app/admin/battle/page.tsx src/components/admin/AdminSidebar.tsx src/components/admin/TeachingHomeCleanView.tsx`
  `git commit -m "feat(battle): add teacher host Live Battle arena and admin navigation"`

---

### Task 6: Student Mobile Controller Page (`/battle`)

**Files:**
- Create: `src/app/battle/page.tsx`

**Interfaces:**
- Consumes: `battleTypes.ts`, `normalizeRoomCode` (`battleEngine.ts`), `createBattleChannel` (`battleRealtime.ts`), `FighterSprite`, `triggerHaptic`, `playCorrectSound`, `playWrongSound` (`soundEffects.ts`).

- [ ] **Step 1: Implement `src/app/battle/page.tsx`**
  - Wrap `useSearchParams()` inside a `<Suspense>` boundary (Next.js App Router requirement for static/build safety!).
  - **Join View:**
    - Pre-fills `roomCode` from `?room=` query param if present.
    - Inputs: Room Code (6 chars, uppercase), Student Name (max 20 chars), Fighter picker (4 presets), Side picker (`ฝั่งซ้าย P1` / `ฝั่งขวา P2`).
    - Persists `{ roomCode, playerId, name, side, fighterId }` to `sessionStorage` on `host_ack`.
    - **Review Focus #5:** Starts a 5-second timeout on join; if no `host_ack` arrives, closes channel and displays `"ไม่พบห้อง XXXX — ตรวจสอบรหัสห้องบนจอครูแล้วลองใหม่"`.
  - **Waiting View:** Shows fighter badge, chosen side, and `"เชื่อมต่อสำเร็จ! รอคุณครูกดเริ่มการต่อสู้..."`.
  - **Playing View (`min-h-[100dvh] flex flex-col`, zero scroll):**
    - **Review Focus #3:** On mount, if `sessionStorage` has an active session for the same `roomCode`, automatically reconnects and sends `sync_request`.
    - Top bar: Side badge + mini HP bars for You vs Opponent.
    - Prompt card: Displays `question.promptLabel` + `question.prompt` + golden `⚡ ULTIMATE READY!` banner when `question.isUltimateCharge` is true.
    - 2x2 giant Kahoot-style buttons (`A` Rose, `B` Sky, `C` Amber, `D` Emerald) disabled immediately after tap until `answer_result` / next question arrives (prevents client double-tap in addition to host guard).
    - Instant green/red feedback banner + `triggerHaptic('success' | 'error')` + 1.5s Stun countdown overlay when wrong.
  - **Finished View:** Shows `VICTORY!` / `DEFEAT!` + personal `ตอบทั้งหมด`, `ตอบถูก`, `คิดเป็น %` + waiting indicator if teacher triggers rematch.

- [ ] **Step 2: Run typecheck & lint**
  Run: `npm run typecheck && npx eslint src/app/battle/page.tsx src/app/admin/battle/page.tsx src/components/battle/ src/lib/battle/`
  Expected: Exit 0 with zero errors.

- [ ] **Step 3: Commit**
  `git add src/app/battle/page.tsx`
  `git commit -m "feat(battle): add mobile Kahoot-style student Battle controller"`

---

### Task 7: Final Verification & Build Proof

**Files:**
- Test: `src/lib/battle/*.test.ts` and full repo verification suite.

- [ ] **Step 1: Run all unit tests (new + existing)**
  Run: `npm test`
  Expected: 100% pass, 0 failures.

- [ ] **Step 2: Run typecheck and lint on all touched files**
  Run: `npm run typecheck && npx eslint src/lib/battle src/app/api/battle src/components/battle src/app/admin/battle src/app/battle src/components/admin/AdminSidebar.tsx src/components/admin/TeachingHomeCleanView.tsx`
  Expected: Exit 0.

- [ ] **Step 3: Run production Next.js build**
  Run: `npm run build`
  Expected: Build succeeds cleanly (verifies `<Suspense>` around `useSearchParams`, SSR/RSC boundaries, and route bundling for `/admin/battle`, `/battle`, and `/api/battle/questions`).

---

## Self-Review Checklist (Completed Before Handoff)

- **Spec coverage:** Every requirement is mapped to a task — 1v1 MVP with multi-mode `teamSize` foundation (Task 1 & 5), mixed questions from all stages (Task 2), zero-DB real-time sync (Task 3), Street Fighter HUD/fighter/Ultimate FX (Task 4 & 5), mobile Kahoot controller with instant feedback (Task 6), final count + correct + `%` summary with no DB persistence or rewards (Task 1, 4, 5, 6).
- **Review Focus coverage:** All 5 failure modes (double-tap/stale index, post-KO lingering packets, mid-match phone refresh, question pool wraparound, invalid room timeout) have explicit guards and tests in Tasks 1, 3, and 6.
- **Type & seam consistency:** `BattleMatchState`, `PublicBattleQuestion`, `BattleWireEvent`, `applyAnswer`, and `createBattleChannel` use identical names and signatures across Tasks 1–6; `correctIndex` is omitted from `PublicBattleQuestion` by construction (`Omit<BattleQuestion, 'correctIndex'>`).
- **Next.js / VJ gotchas checked:** `src/proxy.ts` already allows `/battle` without login while guarding `/admin/battle`; `useSearchParams()` in `/battle` is wrapped in `<Suspense>`; host uses `useRef` mirror of `BattleMatchState` to prevent stale closures in Supabase Realtime callbacks; `qrcode` runs locally without external image APIs.
