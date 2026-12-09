import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const importScript = readFileSync('scripts/import_new_students_2567.cjs', 'utf8');
const loginRoute = readFileSync('src/app/api/auth/login/route.ts', 'utf8');
const changePasswordRoute = readFileSync('src/app/api/auth/change-password/route.ts', 'utf8');
const sessionLib = readFileSync('src/lib/server/session.ts', 'utf8');
const securityLib = readFileSync('src/lib/server/security.ts', 'utf8');
const adminOnetRoute = readFileSync('src/app/api/admin/onet/route.ts', 'utf8');
const adminWorksheetsRoute = readFileSync('src/app/api/admin/worksheets/route.ts', 'utf8');
const adminStudentsRoute = readFileSync('src/app/api/admin/students/route.ts', 'utf8');
const adminActions = readFileSync('src/app/admin/actions.ts', 'utf8');
const studentProfileRoute = readFileSync('src/app/api/student/profile/route.ts', 'utf8');
const verbActions = readFileSync('src/app/events/verb-master/actions.ts', 'utf8');
const christmasActions = readFileSync('src/app/events/christmas/actions.ts', 'utf8');
const serviceWorker = readFileSync('public/sw.js', 'utf8');
const appStore = readFileSync('src/store/useAppStore.ts', 'utf8');
const loginPage = readFileSync('src/app/page.tsx', 'utf8');
const loginRpcMigration = readFileSync(
  'supabase/migrations/20261209120000_remove_login_rpc_backdoors.sql',
  'utf8'
);

test('S1: import_new_students_2567.cjs has no embedded JWT or service_role fallback and exits on missing env', () => {
  assert.doesNotMatch(importScript, /eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/);
  assert.match(importScript, /if \(!url \|\| !key\)/);
  assert.match(importScript, /process\.exit\(1\)/);
});

test('S2: main login route has zero emergency backdoors and enforces real password check', () => {
  assert.doesNotMatch(loginRoute, /usedEmergencyBackdoor/);
  assert.doesNotMatch(loginRoute, /p === '1234'/);
  assert.doesNotMatch(loginRoute, /p === '123456'/);
  assert.match(loginRoute, /if \(!passwordValid\)/);
  assert.match(sessionLib, /PASSWORD_CHANGE_REQUIRED/);
  assert.match(changePasswordRoute, /revokeAllUserSessions/);
  assert.match(changePasswordRoute, /currentPassword/);
  assert.doesNotMatch(loginRpcMigration, /'1234'/);
  assert.doesNotMatch(loginRpcMigration, /'123456'/);
  assert.match(loginRpcMigration, /REVOKE ALL ON FUNCTION public\.login_student/);
  assert.match(loginRpcMigration, /REVOKE ALL ON FUNCTION public\.login_teacher/);
});

test('S3: internal admin APIs and Server Actions enforce requireInternalTeacherRole and cross-school boundaries', () => {
  assert.match(adminOnetRoute, /requireInternalTeacherRole\(\['ADMIN', 'TEACHER'\]\)/);
  assert.doesNotMatch(adminOnetRoute, /await requireRole\(/);

  assert.match(adminWorksheetsRoute, /requireInternalTeacherRole\(\['ADMIN', 'TEACHER'\]\)/);
  assert.doesNotMatch(adminWorksheetsRoute, /await requireRole\(/);

  assert.match(adminStudentsRoute, /ALLOWED_STUDENT_PATCH_FIELDS/);
  assert.match(adminStudentsRoute, /requireInternalTeacherRole\(\['ADMIN'\]\)/);

  assert.doesNotMatch(adminActions, /await requireSession\(\)/);
  assert.match(adminActions, /export async function getAdminInitialData\(\)/);
  assert.doesNotMatch(adminActions, /Fallback for prototype/);

  assert.match(studentProfileRoute, /session\.teacherType === 'NETWORK'/);
  assert.match(studentProfileRoute, /cls\?\.teacher_id !== session\.subjectId/);
});

test('S4: legacy Verb Master and Christmas server actions bind ownership to session and guard admin setup', () => {
  assert.match(verbActions, /requireRole\(\['STUDENT'\]\)/);
  assert.match(verbActions, /assertVerbAttemptOwner/);
  assert.match(verbActions, /requireInternalTeacherRole\(\['ADMIN'\]\)/);

  assert.match(christmasActions, /requireRole\(\['STUDENT'\]\)/);
  assert.match(christmasActions, /assertChristmasAttemptOwner/);
});

test('S5/R6: service worker uses static allowlist v4, origin validation is strict in prod, logout awaits confirmation, and student IDs are not persisted', () => {
  assert.match(serviceWorker, /vocab-journey-cache-v4/);
  assert.match(serviceWorker, /STATIC_CACHE_ALLOWLIST/);
  assert.match(serviceWorker, /no-store/);

  assert.match(securityLib, /process\.env\.NODE_ENV !== 'production'/);

  assert.match(appStore, /logout: async \(\) =>/);
  assert.match(appStore, /if \(!res\.ok\)/);

  assert.match(loginPage, /role === 'student'/);
  assert.match(loginPage, /loginRole !== 'student'/);
});

test('S6: RLS hardening migration locks all server-only tables including gameplay inventory/review tables to Tier 1 and removes direct browser queries', () => {
  const rlsMigration = readFileSync(
    'supabase/migrations/20261209123000_enable_rls_public_tables.sql',
    'utf8'
  );
  const mustCover = [
    'teams', 'team_members', 'team_score_events', 'team_battle_seasons',
    'assignment_progress', 'assignments', 'boss_stages', 'goals',
    'intervention_alerts', 'reflections', 'spaced_repetition',
    'vocabulary_categories', 'wrong_words',
    'vocabulary', 'items', 'classrooms',
    'student_inventory', 'item_usage_logs', 'user_review_words',
  ];
  for (const tbl of mustCover) {
    assert.match(rlsMigration, new RegExp(`'${tbl}'|public\\.${tbl}`));
  }
  assert.match(rlsMigration, /REVOKE ALL ON public\.%I FROM PUBLIC, anon, authenticated;/);
  assert.match(rlsMigration, /GRANT ALL ON public\.%I TO service_role;/);

  // Tier 3 permissive anon/authenticated grants must be completely removed
  assert.doesNotMatch(rlsMigration, /GRANT\s+.*ON\s+public\.student_inventory\s+TO\s+anon/);
  assert.doesNotMatch(rlsMigration, /GRANT\s+.*ON\s+public\.item_usage_logs\s+TO\s+anon/);
  assert.doesNotMatch(rlsMigration, /GRANT\s+.*ON\s+public\.user_review_words\s+TO\s+anon/);
  assert.doesNotMatch(rlsMigration, /CREATE POLICY.*student_inventory/);
  assert.doesNotMatch(rlsMigration, /CREATE POLICY.*item_usage_logs/);
  assert.doesNotMatch(rlsMigration, /CREATE POLICY.*user_review_words/);

  // New student API routes enforce session auth and same-origin on writes
  const inventoryApi = readFileSync('src/app/api/student/inventory/route.ts', 'utf8');
  const reviewWordsApi = readFileSync('src/app/api/student/review-words/route.ts', 'utf8');
  assert.match(inventoryApi, /requireRole\(\['STUDENT'\]\)/);
  assert.match(inventoryApi, /assertSameOrigin\(request\)/);
  assert.match(reviewWordsApi, /requireRole\(\['STUDENT'\]\)/);
  assert.match(reviewWordsApi, /assertSameOrigin\(request\)/);

  // Browser client files must not query student_inventory, item_usage_logs, or user_review_words directly
  const browserFiles = [
    'src/components/ShopModal.tsx',
    'src/components/Dashboard.tsx',
    'src/hooks/useGameEngine.ts',
    'src/utils/adaptiveEngine.ts',
    'src/services/gameService.ts',
    'src/services/studentService.ts',
  ];
  for (const file of browserFiles) {
    const src = readFileSync(file, 'utf8');
    assert.doesNotMatch(src, /\.from\(['"](student_inventory|item_usage_logs|user_review_words)['"]\)/, `${file} must use authenticated /api/student/* instead of direct Supabase table queries`);
  }
});

test('S7: all 31 SECURITY DEFINER RPCs are locked to service_role and routed through authenticated APIs', () => {
  const rpcMigration = readFileSync(
    'supabase/migrations/20261209150000_revoke_anon_security_definer_rpcs.sql',
    'utf8'
  );
  assert.match(rpcMigration, /REVOKE ALL ON FUNCTION %s FROM PUBLIC, anon, authenticated;/);
  assert.match(rpcMigration, /GRANT EXECUTE ON FUNCTION %s TO service_role;/);
  assert.match(rpcMigration, /SET search_path = public, pg_temp;/);

  const lockedRpcs = [
    'announce_card_action',
    'award_free_pull_tickets',
    'claim_mock_quest_reward',
    'complete_stage_transaction',
    'counter_card_action',
    'create_card_action',
    'execute_bomb_card',
    'execute_master_thief',
    'execute_ninja_card',
    'execute_random_thief',
    'grant_student_reward',
    'pull_gacha_card',
    'purchase_shop_item',
    'record_word_attempts_batch_v2',
    'register_card_teacher',
    'resolve_card_action',
    'student_verify_account',
    'teacher_adjust_free_pull_tickets',
    'teacher_adjust_student_coins',
    'teacher_adjust_student_tickets',
    'teacher_delete_student_account',
    'teacher_mark_card_executed',
    'teacher_purge_unverified',
    'teacher_remove_student_card',
    'teacher_remove_student_card_categorized',
    'teacher_reset_all_students',
    'teacher_reset_student',
    'teacher_set_registration_open',
    'trigger_card_decay',
  ];
  for (const fn of lockedRpcs) {
    assert.match(rpcMigration, new RegExp(`public\\.${fn}\\(`), `Missing RPC lock for ${fn}`);
  }

  // Browser files must not call locked RPCs or login_teacher directly
  const clientFiles = [
    'src/utils/cardBattle.ts',
    'src/components/Dashboard.tsx',
    'src/components/StudentVerificationModal.tsx',
    'src/app/admin/page.tsx',
    'src/components/admin/SettingsTab.tsx',
    'src/app/executive/page.tsx',
  ];
  for (const file of clientFiles) {
    const src = readFileSync(file, 'utf8');
    assert.doesNotMatch(src, /supabase\.rpc\(/, `${file} must not invoke Supabase RPCs directly from the browser`);
  }

  // New API routes enforce same-origin + role checks
  const studentCardApi = readFileSync('src/app/api/student/card-actions/route.ts', 'utf8');
  const adminCardApi = readFileSync('src/app/api/admin/card-actions/route.ts', 'utf8');
  const studentAccountApi = readFileSync('src/app/api/student/account-actions/route.ts', 'utf8');
  const adminSystemApi = readFileSync('src/app/api/admin/system/route.ts', 'utf8');
  const registerCardTeacherApi = readFileSync('src/app/api/auth/register-card-teacher/route.ts', 'utf8');

  assert.match(studentCardApi, /requireRole\(\['STUDENT'\]\)/);
  assert.match(studentCardApi, /assertSameOrigin\(request\)/);
  assert.match(studentCardApi, /userType === 'EXTERNAL'/);

  assert.match(adminCardApi, /requireInternalTeacherRole\(\['TEACHER', 'ADMIN', 'CARD_TEACHER'\]\)/);
  assert.match(adminCardApi, /assertSameOrigin\(request\)/);

  assert.match(studentAccountApi, /requireRole\(\['STUDENT'\]\)/);
  assert.match(studentAccountApi, /assertSameOrigin\(request\)/);
  assert.match(studentAccountApi, /BUILTIN_QUEST_REWARDS/);

  assert.match(adminSystemApi, /requireInternalTeacherRole\(\['ADMIN'\]\)/);
  assert.match(adminSystemApi, /assertSameOrigin\(request\)/);

  assert.match(registerCardTeacherApi, /bcrypt\.hash/);
  assert.match(registerCardTeacherApi, /requireInternalTeacherRole\(\['ADMIN'\]\)/);
  assert.doesNotMatch(registerCardTeacherApi, /createSession\(/);
  assert.match(registerCardTeacherApi, /assertSameOrigin\(request\)/);
});

test('S8: CARD_TEACHER creation is strictly ADMIN-only and public self-registration UI is removed', () => {
  const registerCardTeacherApi = readFileSync('src/app/api/auth/register-card-teacher/route.ts', 'utf8');
  const cardTeacherPage = readFileSync('src/app/card-teacher/page.tsx', 'utf8');
  const settingsTab = readFileSync('src/components/admin/SettingsTab.tsx', 'utf8');

  assert.match(registerCardTeacherApi, /requireInternalTeacherRole\(\['ADMIN'\]\)/);
  assert.match(registerCardTeacherApi, /revokeAllUserSessions/);
  assert.doesNotMatch(registerCardTeacherApi, /createSession\(/);

  assert.doesNotMatch(cardTeacherPage, /registerCardTeacher/);
  assert.doesNotMatch(cardTeacherPage, /สมัครครูใหม่/);

  assert.match(settingsTab, /registerCardTeacher/);
  assert.match(settingsTab, /teacher\?\.role === 'ADMIN'/);
});

test('S9: remaining public tables (including events) are locked to Tier 1, security headers and translate rate-limit are active', () => {
  const hardeningMigration = readFileSync(
    'supabase/migrations/20261209220000_harden_remaining_public_tables_and_cleanup_policies.sql',
    'utf8'
  );
  const nextConfig = readFileSync('next.config.ts', 'utf8');
  const translateApi = readFileSync('src/app/api/translate/route.ts', 'utf8');
  const adminEventsApi = readFileSync('src/app/api/admin/events/route.ts', 'utf8');
  const eventAnalyticsTab = readFileSync('src/components/admin/EventAnalyticsTab.tsx', 'utf8');
  const studyCamp = readFileSync('src/components/StudyCamp.tsx', 'utf8');
  const eventsPage = readFileSync('src/app/events/page.tsx', 'utf8');

  assert.match(hardeningMigration, /REVOKE ALL ON public\.%I FROM PUBLIC, anon, authenticated;/);
  assert.match(hardeningMigration, /DROP INDEX IF EXISTS public\.idx_ssp_stage_map;/);
  assert.match(hardeningMigration, /DROP INDEX IF EXISTS public\.review_words_due_idx;/);

  assert.match(nextConfig, /X-Content-Type-Options/);
  assert.match(nextConfig, /X-Frame-Options/);
  assert.match(nextConfig, /Strict-Transport-Security/);

  assert.match(translateApi, /checkRateLimit/);
  assert.match(adminEventsApi, /requireInternalTeacherRole\(\['ADMIN', 'TEACHER'\]\)/);
  assert.match(adminEventsApi, /assertSameOrigin\(request\)/);

  assert.doesNotMatch(eventAnalyticsTab, /\.from\(['"](events|event_attempts)['"]\)/);
  assert.doesNotMatch(studyCamp, /\.from\(['"]student_buffs['"]\)/);
  assert.doesNotMatch(eventsPage, /\.from\(['"]events['"]\)/);
});
