import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const migration = readFileSync(new URL('../../supabase/legacy/MIGRATION_TEAM_BATTLE_FIX.sql', import.meta.url), 'utf8');

test('team repair seeds school teams and one active season', () => {
  for (const team of ['Phoenix', 'Ocean', 'Thunder', 'Forest', 'Guardian', 'Rocket']) {
    assert.match(migration, new RegExp(`\\('${team}'`));
  }
  assert.match(migration, /one_active_school_season/);
  assert.match(migration, /WHERE NOT EXISTS \(\s*SELECT 1[\s\S]*scope = 'school' AND is_active = true/);
});

test('team assignment and scoring are atomic database functions', () => {
  assert.match(migration, /FUNCTION public\.ensure_student_team_memberships\(/);
  assert.match(migration, /pg_advisory_xact_lock/);
  assert.match(migration, /FUNCTION public\.record_team_score_event\(/);
  assert.match(migration, /PERFORM public\.ensure_student_team_memberships\(p_student_id\)/);
});

test('score events require a currently active season', () => {
  assert.match(migration, /start_at <= now\(\)/);
  assert.match(migration, /end_at > now\(\)/);
  assert.match(migration, /RAISE EXCEPTION 'NO_ACTIVE_TEAM_SEASON'/);
});

test('starting a season closes the previous season in one transaction', () => {
  assert.match(migration, /FUNCTION public\.start_school_team_season\(/);
  assert.match(migration, /UPDATE public\.team_battle_seasons\s+SET is_active = false/);
});

test('team season migration only writes statuses allowed by the database constraint', () => {
  assert.doesNotMatch(migration, /INACTIVE/);
  assert.match(migration, /'ACTIVE'/);
  assert.match(migration, /'CLOSED'/);
  assert.match(migration, /'REWARDED'/);
});

test('team points move into the completion transaction and the browser cannot score', () => {
  const gameCompleteRoute = readFileSync(new URL('../app/api/game/complete/route.ts', import.meta.url), 'utf8');
  const sql = readFileSync(new URL('../../supabase/migrations/20261124130000_team_season_standings.sql', import.meta.url), 'utf8');
  assert.doesNotMatch(gameCompleteRoute, /record_team_score_event/);
  assert.match(sql, /AFTER UPDATE OF status ON public\.stage_attempts/);
  assert.match(sql, /user_type = 'INTERNAL'/);
  assert.match(sql, /ON CONFLICT \(campaign_attempt_id, season_id, team_id, event_type\)/);
});

test('class leaderboard uses the viewer’s session classroom and reward confirmation uses a revision', () => {
  const leaderboard = readFileSync(new URL('../app/api/team-battle/leaderboard/route.ts', import.meta.url), 'utf8');
  const seasons = readFileSync(new URL('../app/api/admin/seasons/route.ts', import.meta.url), 'utf8');
  assert.match(leaderboard, /session\.user\.classroomId !== scope\.classroomId/);
  assert.match(leaderboard, /session\.user\.userType !== 'INTERNAL'/);
  assert.match(seasons, /requireInternalTeacherRole\(\['ADMIN'\]\)/);
  assert.match(seasons, /p_revision: action\.revision/);
});

test('monthly classroom team rotation closes, rewards, shuffles only class teams, and preserves school seasons', () => {
  const rotationSql = readFileSync(
    new URL('../../supabase/migrations/20261210210000_monthly_classroom_team_rotation.sql', import.meta.url),
    'utf8',
  );
  const cronSql = readFileSync(
    new URL('../../supabase/migrations/20261210210500_schedule_monthly_classroom_team_cron.sql', import.meta.url),
    'utf8',
  );
  assert.match(rotationSql, /FUNCTION public\.shuffle_classroom_teams_v1\(/);
  assert.match(rotationSql, /t\.team_type = 'class'/);
  assert.match(rotationSql, /FUNCTION public\.rotate_monthly_classroom_seasons_v1\(/);
  assert.match(rotationSql, /close_team_season_v3/);
  assert.match(rotationSql, /REVOKE ALL ON FUNCTION public\.shuffle_classroom_teams_v1/);
  assert.match(cronSql, /vj_monthly_classroom_team_rotation/);
  assert.match(cronSql, /rotate_monthly_classroom_seasons_v1/);
});

