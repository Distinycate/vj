-- ==============================================================================
-- Forward-only migration: Restrict all 31 SECURITY DEFINER RPCs to service_role
-- and pin immutable search_path on functions flagged by Supabase Security Advisor.
--
-- IMPORTANT DEPLOYMENT ORDER:
--   Deploy the application release that routes all card, quest, verification,
--   and admin system actions through authenticated /api/* endpoints BEFORE
--   applying this migration so live users experience zero interruption.
-- ==============================================================================

BEGIN;

-- 1. Fix mutable search_path warnings (function_search_path_mutable)
DO $$
DECLARE
  v_sig text;
  v_search_path_targets text[] := ARRAY[
    'public.teacher_reset_all_students(uuid)',
    'public.teacher_reset_student(uuid, uuid)',
    'public.ssp_set_updated_at()'
  ];
BEGIN
  FOREACH v_sig IN ARRAY v_search_path_targets LOOP
    IF to_regprocedure(v_sig) IS NOT NULL THEN
      EXECUTE format('ALTER FUNCTION %s SET search_path = public, pg_temp;', v_sig);
    END IF;
  END LOOP;
END $$;

-- 2. Revoke EXECUTE from PUBLIC, anon, authenticated on all 31 SECURITY DEFINER RPCs
--    and grant EXECUTE strictly to service_role (server-side /api/* routes only).
DO $$
DECLARE
  v_sig text;
  v_server_only_rpcs text[] := ARRAY[
    'public.announce_card_action(uuid, uuid, integer)',
    'public.award_free_pull_tickets(uuid, uuid[], integer, text)',
    'public.claim_mock_quest_reward(uuid, text, integer, integer)',
    'public.complete_stage_transaction(uuid, uuid, integer, integer, integer, numeric, boolean, integer, numeric, integer, uuid[], uuid[])',
    'public.counter_card_action(uuid, uuid, uuid)',
    'public.create_card_action(uuid, uuid, uuid)',
    'public.create_card_action(uuid, uuid, uuid, jsonb)',
    'public.execute_bomb_card(uuid, uuid, uuid)',
    'public.execute_master_thief(uuid, uuid, uuid, uuid)',
    'public.execute_ninja_card(uuid, uuid, uuid, uuid, uuid)',
    'public.execute_random_thief(uuid, uuid)',
    'public.grant_student_reward(uuid, text, text, integer, integer, integer, jsonb)',
    'public.pull_gacha_card(uuid, integer)',
    'public.purchase_shop_item(uuid, uuid, uuid)',
    'public.record_word_attempts_batch_v2(uuid, uuid, jsonb, timestamp with time zone)',
    'public.register_card_teacher(text, text, text)',
    'public.resolve_card_action(uuid, uuid, boolean, text)',
    'public.student_verify_account(uuid)',
    'public.teacher_adjust_free_pull_tickets(uuid, uuid, integer, text)',
    'public.teacher_adjust_student_coins(uuid, uuid, integer, text, text)',
    'public.teacher_adjust_student_tickets(uuid, uuid, integer, text, text)',
    'public.teacher_delete_student_account(uuid, uuid)',
    'public.teacher_mark_card_executed(uuid, uuid)',
    'public.teacher_purge_unverified(uuid, uuid)',
    'public.teacher_remove_student_card(uuid, uuid, uuid, integer)',
    'public.teacher_remove_student_card(uuid, uuid, uuid, integer, text)',
    'public.teacher_remove_student_card_categorized(uuid, uuid, uuid, integer, text, text)',
    'public.teacher_reset_all_students(uuid)',
    'public.teacher_reset_student(uuid, uuid)',
    'public.teacher_set_registration_open(uuid, boolean)',
    'public.trigger_card_decay(uuid)'
  ];
BEGIN
  FOREACH v_sig IN ARRAY v_server_only_rpcs LOOP
    IF to_regprocedure(v_sig) IS NOT NULL THEN
      EXECUTE format('REVOKE ALL ON FUNCTION %s FROM PUBLIC, anon, authenticated;', v_sig);
      EXECUTE format('GRANT EXECUTE ON FUNCTION %s TO service_role;', v_sig);
    END IF;
  END LOOP;
END $$;

COMMIT;
