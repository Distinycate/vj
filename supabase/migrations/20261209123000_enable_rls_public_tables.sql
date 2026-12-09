-- ==============================================================================
-- Forward-only migration: Enable Row-Level Security (RLS) on public tables
-- Fixes Supabase Security Advisor CRITICAL alert: rls_disabled_in_public
--
-- Scope:
--   1. Enables RLS and revokes direct browser (PUBLIC/anon/authenticated) access
--      on Team Battle tables (teams, team_members, team_score_events,
--      team_battle_seasons) which are consumed exclusively via session-checked
--      server API routes (/api/team-battle/*) using service_role.
--   2. Re-verifies RLS + least-privilege grants on sensitive server-only tables
--      (students, teachers, user_sessions, learning_paths, economy/card/attempt
--      tables, campaign archive/reset tables, live_game_*, remedial_*).
--   3. Preserves all existing student scores, progress, balances, and history.
-- ==============================================================================

BEGIN;

-- 1. Lock down Team Battle tables (previously created without ENABLE ROW LEVEL SECURITY)
ALTER TABLE IF EXISTS public.teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.team_score_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.team_battle_seasons ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Temp read-only teams for legacy main" ON public.teams;
DROP POLICY IF EXISTS "Temp read-only team_members for legacy main" ON public.team_members;
DROP POLICY IF EXISTS "Temp read-only team_score_events for legacy main" ON public.team_score_events;
DROP POLICY IF EXISTS "Temp read-only team_battle_seasons for legacy main" ON public.team_battle_seasons;

DO $$
DECLARE
  v_server_only_tables text[] := ARRAY[
    'teams',
    'team_members',
    'team_score_events',
    'team_battle_seasons',
    'students',
    'teachers',
    'user_sessions',
    'learning_paths',
    'analytics_summary',
    'card_inventory',
    'card_admin_actions',
    'card_logs',
    'card_notifications',
    'card_transactions',
    'gacha_pulls',
    'economy_transactions',
    'coins_transactions',
    'shop_purchases',
    'stage_attempts',
    'attempts',
    'attempt_hint_events',
    'student_stage_progress',
    'stage_results',
    'pre_tests',
    'post_tests',
    'live_game_answers',
    'live_game_powerups',
    'remedial_stage_submissions',
    'event_runs',
    'season_reward_distributions',
    'learning_campaign_archives',
    'learning_campaign_resets',
    'semester_campaign_archives',
    'semester_campaign_resets',
    'audit_logs'
  ];
  v_table text;
BEGIN
  FOREACH v_table IN ARRAY v_server_only_tables LOOP
    IF EXISTS (
      SELECT 1
      FROM information_schema.tables
      WHERE table_schema = 'public'
        AND table_name = v_table
        AND table_type = 'BASE TABLE'
    ) THEN
      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', v_table);
      EXECUTE format('REVOKE ALL ON public.%I FROM PUBLIC, anon, authenticated;', v_table);
      EXECUTE format('GRANT ALL ON public.%I TO service_role;', v_table);
    END IF;
  END LOOP;
END $$;

COMMIT;
