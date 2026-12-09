-- ==============================================================================
-- Forward-only migration: Atomic per-student O-NET live_progress upsert
-- Prevents lost updates when multiple students answer simultaneously or when
-- teachers update open_years while students are taking the exam.
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.upsert_onet_live_progress(
    p_year text,
    p_student_id uuid,
    p_entry jsonb,
    p_allow_overwrite_submitted boolean DEFAULT false
) RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
    v_settings jsonb;
    v_existing_status text;
BEGIN
    SELECT COALESCE(settings, '{}'::jsonb)
    INTO v_settings
    FROM public.events
    WHERE slug = 'onet-challenge'
    FOR UPDATE;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('updated', false, 'reason', 'event_not_found');
    END IF;

    v_existing_status := v_settings #>> ARRAY['live_progress', p_year, p_student_id::text, 'status'];
    IF NOT p_allow_overwrite_submitted AND v_existing_status = 'submitted' THEN
        RETURN jsonb_build_object('updated', false, 'already_submitted', true);
    END IF;

    IF NOT (v_settings ? 'live_progress') THEN
        v_settings := jsonb_set(v_settings, ARRAY['live_progress'], '{}'::jsonb, true);
    END IF;

    IF NOT ((v_settings -> 'live_progress') ? p_year) THEN
        v_settings := jsonb_set(v_settings, ARRAY['live_progress', p_year], '{}'::jsonb, true);
    END IF;

    v_settings := jsonb_set(
        v_settings,
        ARRAY['live_progress', p_year, p_student_id::text],
        p_entry,
        true
    );

    UPDATE public.events
    SET settings = v_settings,
        updated_at = now()
    WHERE slug = 'onet-challenge';

    RETURN jsonb_build_object('updated', true);
END;
$$;

REVOKE ALL ON FUNCTION public.upsert_onet_live_progress(text, uuid, jsonb, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.upsert_onet_live_progress(text, uuid, jsonb, boolean) TO service_role;
