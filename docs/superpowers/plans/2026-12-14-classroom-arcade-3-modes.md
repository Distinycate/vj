# Classroom Arcade Expansion Plan (Boss Raid • Bomb Pass • Survival Knockout)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan **one phase at a time** (Phase 1 -> Phase 2 -> Phase 3), verifying tests and `next build` after each phase.

**Goal:** Expand Vocab Journey's existing Zero-DB **Live Battle** system into a unified 4-mode **Classroom Arcade** where teachers launch any mode from `/admin/battle/*` and 30–40 students join on their mobile phones through **one single QR / `/battle` URL** to play **🐉 Boss Raid (Co-op)**, **💣 Bomb Pass (Hot Potato)**, and **❤️ Survival Knockout (Squid Game)**.

**Architecture:** Host-authoritative, Zero-DB real-time design over Supabase Realtime Broadcast (`live-battle:<roomCode>`), reusing VJ's existing authenticated mixed-stage vocabulary API (`GET /api/battle/questions`), local QR generator (`qrcode`), fierce Web Audio SFX engine (`src/lib/battle/battleAudio.ts`), 2D anime sprites, and Gemini Ultimate videos. Each mode has its own pure, deterministic, unit-tested engine module (`src/lib/arcade/*Engine.ts`), its own focused teacher host page (`src/app/admin/battle/<mode>/page.tsx`), and its own focused mobile controller component mounted dynamically inside `/battle/page.tsx` based on `gameMode` returned in `host_ack`.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, `framer-motion`, `@supabase/supabase-js` Realtime Broadcast, `qrcode`, `lucide-react`, `sonner`, existing `battleAudio.ts` & `quizUtils.ts`, Node `node:test`.

## Global Constraints

- **Zero DB writes & Zero new SQL migrations:** All 3 modes are ephemeral classroom fun modes; end-of-game screens display full rankings, hits, and accuracy `%` with zero database persistence.
- **Single Student Entry URL (`/battle`):** Students NEVER need different URLs per mode. Scanning any mode's QR opens `/battle?room=XXXXXX`, which auto-detects `gameMode` from `host_ack` and renders the matching mobile controller.
- **Security boundary:** Answer keys (`correctIndex`) stay strictly on the teacher's authenticated host browser (`GET /api/battle/questions` requires `ADMIN` or `TEACHER`). Phones only ever receive `PublicBattleQuestion` (no `correctIndex`).
- **Clock-skew safety:** All countdowns (`timeRemainingMs`, `shieldRemainingMs`, `bombRemainingMs`, `roundRemainingMs`, `stunRemainingMs`) MUST be broadcast as **host-computed relative durations**, never raw `Date.now()` timestamps.
- **Keep Live Battle (`1v1–10v10`) 100% intact:** Existing `/admin/battle` and all 16 existing Battle tests MUST continue passing with zero regressions.
- **No browser `alert`/`confirm`/`prompt`:** Use `sonner` toasts or inline UI states.

## Review Focus (Classroom Scale: 30–40 Phones)

1. **40-Phone Broadcast Storm (Boss Raid):** Sending full 40-player snapshots on every single answer would flood Supabase Realtime. -> **Pin:** Host sends a tiny single-player `raid_answer_ack` (`{ playerId, nextQuestion, isCorrect, damage, stunRemainingMs }`) immediately, and throttles shared `raid_hud_sync` (boss HP, shield HP, top-5 leaderboard, timer) to **250ms (4 Hz)**.
2. **Disconnected Bomb Holder (Bomb Pass):** A student holding the bomb locks their phone or closes the tab. -> **Pin:** Host owns the authoritative bomb countdown; on expiry, host eliminates the holder and spawns a fresh bomb on an active survivor automatically, plus provides a teacher "โยนต่อทันที (Force Pass)" button.
3. **Finalist Wipeout Tie (Survival Knockout):** On a fast 5-second Sudden Death question, all remaining finalists miss simultaneously. -> **Pin:** Engine detects `nextAliveCount === 0` and triggers **Sudden Death Revive** (all finalists from that round survive with 1 heart for a tie-breaker question) so a match NEVER ends with zero winners.
4. **Network Latency at Round Cutoff (Survival Knockout):** A student taps at `0.1s` left and the packet arrives `150ms` after host clock hits `0`. -> **Pin:** Host waits a **300ms grace window** before locking answers & revealing results, and enforces 1 answer per player per round.
5. **Phone Button Soft-Lock on Packet Loss (All 3 Modes):** A single dropped WebSocket packet leaves choice buttons disabled. -> **Pin:** Every mobile controller resets `pendingLock` on phase/round/freeze change AND has a **2.5s safety auto-unlock timer**.

---

## Unified File Map

### Shared Arcade Navigation & Protocol (Phase 0 — Small Seam)
| File | Responsibility |
|---|---|
| `src/lib/arcade/arcadeTypes.ts` | Shared `ArcadeGameMode = 'battle' \| 'boss-raid' \| 'bomb-pass' \| 'survival'`, room hello/mode-discovery wire envelope |
| `src/components/battle/ArcadeModeBar.tsx` | Clean 4-tab mode launcher bar (`⚔️ Live Battle`, `🐉 Boss Raid`, `💣 Bomb Pass`, `❤️ Survival`) placed at the top of `/admin/battle/*` lobby pages |

### Phase 1: 🐉 Boss Raid (Co-op 30–40 Players vs Giant Boss)
| File | Responsibility |
|---|---|
| `src/lib/arcade/bossRaidEngine.ts` | Pure state machine: dynamic Boss HP (`1500 * playerCount`, min `6000`), 180s timer, Phase 2 Enrage (<50% HP), Shield Phase every 25s (10s window -> Shield Break = 2x damage stun!), Team Ultimate gauge (`15 * max(1, ceil(playerCount/3))` hits), Top-3 Hero & full accuracy summary |
| `src/lib/arcade/bossRaidEngine.test.ts` | Unit tests covering HP scaling, Shield Break 2x damage, Phase 2 Enrage, timer defeat, boss K.O. victory, Top-3 MVP sorting, and clock-skew relative timers |
| `src/components/arcade/BossRaidStage.tsx` | Dramatic anime Boss Arena (giant animated Boss visual with HP bar, Shield aura bar, Phase 2 crimson enrage glow, floating multi-player hit sparks + damage ticker, 3-min countdown) |
| `src/components/arcade/BossRaidMobile.tsx` | Mobile controller: Boss HP & Shield Break alert banner + personal question + 2x2 Kahoot buttons + personal damage/accuracy tracker |
| `src/app/admin/battle/boss-raid/page.tsx` | Teacher Host Lobby (QR + player chips up to 40) + Live Boss Raid Arena (250ms throttled HUD sync) + Top-3 Hero Podium overlay |

### Phase 2: 💣 Bomb Pass (Hot Potato Time-Bomb Survival)
| File | Responsibility |
|---|---|
| `src/lib/arcade/bombPassEngine.ts` | Pure state machine: random initial bomb assignment, escalating fuse duration (`10s -> 8s -> 6s` as rounds advance), correct answer passes bomb to another random alive player (never self!), wrong answer shaves `-1.5s` off fuse (instant tension!), timeout explodes holder -> eliminates player -> spawns next bomb until 1 survivor remains |
| `src/lib/arcade/bombPassEngine.test.ts` | Unit tests covering never-pass-to-self, wrong-answer fuse penalty, timeout elimination, auto-next-bomb, Force Pass, and Last Survivor win detection |
| `src/components/arcade/BombPassStage.tsx` | Projector arena showing all alive players as animated avatar ring/grid, giant ticking 💣 Bomb spotlighting the current holder with accelerating heartbeat pulse, explosion FX, and eliminated graveyard |
| `src/components/arcade/BombPassMobile.tsx` | Mobile controller: **Holder state** = flashing crimson emergency screen + accelerating haptic vibration + 1 urgent 4-choice question to throw bomb; **Safe state** = calm radar showing who holds the bomb; **Eliminated state** = spectator mode |
| `src/app/admin/battle/bomb-pass/page.tsx` | Teacher Host Lobby + Live Bomb Pass projector with ticking SFX + Force Pass button + Last Survivor Victory screen |

### Phase 3: ❤️ Survival Knockout (Squid Game 3-Heart Sync Quiz)
| File | Responsibility |
|---|---|
| `src/lib/arcade/survivalEngine.ts` | Pure synchronized round state machine: everyone starts with `3` hearts (`❤️❤️❤️`), synced question per round with shrinking timer (`10s` rounds 1–3 -> `7s` rounds 4–6 -> `5s` rounds 7+ Sudden Death), 300ms grace window, reveal phase showing correct answer + eliminated count, Sudden Death Revive if all finalists miss simultaneously, Last Survivor / Champion detection |
| `src/lib/arcade/survivalEngine.test.ts` | Unit tests covering 3-heart deduction on wrong/timeout, shrinking timer tiers, duplicate answer guard, Sudden Death all-miss revive, spectator lock for eliminated players, and Champion ranking |
| `src/components/arcade/SurvivalStage.tsx` | Projector arena: Squid-Game-inspired survivor counter (`เหลือรอด 18 / 36 คน`), giant central synced question + 4 choices + countdown ring, live "answered X/Y" progress, and animated heart-break reveal after each round |
| `src/components/arcade/SurvivalMobile.tsx` | Mobile controller: 3 glowing hearts header + synced countdown + 2x2 Kahoot answer buttons (locks after 1 tap until round reveal) + green/red reveal card + Spectator screen if 0 hearts |
| `src/app/admin/battle/survival/page.tsx` | Teacher Host Lobby + Live Survival Knockout projector (auto-advance or teacher "ข้อถัดไป" toggle) + Champion Podium screen |

---

## Phased Delivery Schedule (One Complete Deployable Mode per Phase)

### Phase 1 Tasks: Shared Arcade Bar + 🐉 Boss Raid (Co-op)
- [ ] **Task 1.1:** Create `src/lib/arcade/arcadeTypes.ts` and `src/components/battle/ArcadeModeBar.tsx`; add mode bar to `/admin/battle/page.tsx`.
- [ ] **Task 1.2 (TDD):** Write `bossRaidEngine.test.ts` -> implement `bossRaidEngine.ts` (dynamic HP, 3-min timer, Shield Break 2x, Enrage <50%, Team Ultimate, Top-3 summary).
- [ ] **Task 1.3:** Add Boss SFX (`playBossRoarSfx`, `playShieldBreakSfx`) to `src/lib/battle/battleAudio.ts` + Boss artwork/component `src/components/arcade/BossRaidStage.tsx`.
- [ ] **Task 1.4:** Build teacher host page `src/app/admin/battle/boss-raid/page.tsx` (with 250ms HUD throttle & Team Ultimate video trigger).
- [ ] **Task 1.5:** Build `src/components/arcade/BossRaidMobile.tsx` and wire mode auto-detection (`gameMode === 'boss-raid'`) inside `src/app/battle/page.tsx` so students scan the same `/battle` QR!
- [ ] **Task 1.6:** Run `npm run typecheck`, `npm test`, `eslint`, and `npm run build` -> Commit & Deploy Phase 1.

### Phase 2 Tasks: 💣 Bomb Pass (Hot Potato)
- [ ] **Task 2.1 (TDD):** Write `bombPassEngine.test.ts` -> implement `bombPassEngine.ts` (never-self pass, fuse escalation, wrong-answer `-1.5s` penalty, timeout boom, Force Pass, Last Survivor).
- [ ] **Task 2.2:** Add Bomb SFX (`playBombTickSfx(urgency)`, `playBombThrowSfx`, `playBombExplodeSfx`) to `src/lib/battle/battleAudio.ts`.
- [ ] **Task 2.3:** Build `src/components/arcade/BombPassStage.tsx` and teacher host page `src/app/admin/battle/bomb-pass/page.tsx`.
- [ ] **Task 2.4:** Build `src/components/arcade/BombPassMobile.tsx` (flashing crimson panic UI + accelerating haptics for holder, radar for safe players) and wire into `src/app/battle/page.tsx`.
- [ ] **Task 2.5:** Run `npm run typecheck`, `npm test`, `eslint`, and `npm run build` -> Commit & Deploy Phase 2.

### Phase 3 Tasks: ❤️ Survival Knockout (Squid Game 3-Heart Sync)
- [ ] **Task 3.1 (TDD):** Write `survivalEngine.test.ts` -> implement `survivalEngine.ts` (3 hearts, `10s -> 7s -> 5s` timer tiers, 300ms grace cutoff, Sudden Death all-miss revive, Champion ranking).
- [ ] **Task 3.2:** Add Survival SFX (`playHeartbeatTickSfx`, `playHeartBreakSfx`, `playRoundRevealSfx`) to `src/lib/battle/battleAudio.ts`.
- [ ] **Task 3.3:** Build `src/components/arcade/SurvivalStage.tsx` and teacher host page `src/app/admin/battle/survival/page.tsx`.
- [ ] **Task 3.4:** Build `src/components/arcade/SurvivalMobile.tsx` and wire into `src/app/battle/page.tsx`.
- [ ] **Task 3.5:** Run full verification (`npm run typecheck`, `npm test`, `eslint`, `npm run build`) -> Commit & Deploy Phase 3.

---

## Self-Review Checklist
- **Spec coverage:** Covers all 3 selected modes (Boss Raid #1, Bomb Pass #3, Survival Knockout #4) plus seamless integration with existing Live Battle (`1v1–10v10`) under one unified Classroom Arcade.
- **Classroom scalability:** Explicitly addresses 40-phone broadcast throttling (250ms HUD sync + targeted acks), disconnected bomb holders, clock skew (relative durations only), Sudden Death tie-breaker revive, and 2.5s Wi-Fi drop auto-unlock.
- **Zero regressions:** Existing `/admin/battle` engine, tests, and Gemini Ultimate videos stay intact; new engines live cleanly in `src/lib/arcade/` with focused components in `src/components/arcade/`.
