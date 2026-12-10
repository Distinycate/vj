-- ==============================================================================
-- Monthly Classroom Team Battle Automation
--
-- Policy:
--   - School-level Team Battle (scope = 'school'):
--       Closed manually by Admin once per semester. Never touched by monthly cron.
--   - Classroom-level Team Battle (scope = 'classroom'):
--       Automatically rotates at the end of every month (00:05 Asia/Bangkok on
--       the 1st of the new month):
--         1. Close active classroom season & distribute Top 3 rewards / Bottom 3
--            penalties via close_team_season_v3.
--         2. Shuffle ONLY class teams (team_type = 'class') in that classroom
--            (never touching school-level teams or memberships).
--         3. Open the new month's classroom season covering [month_start, next_month_start)
--            in Asia/Bangkok timezone.
-- ==============================================================================

BEGIN;

CREATE OR REPLACE FUNCTION public.shuffle_classroom_teams_v1(p_classroom_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_class_name text;
  v_grade_level text;
  v_team_ids uuid[];
  v_team_count int;
  v_student record;
  v_idx int := 0;
  v_target_team_id uuid;
BEGIN
  IF p_classroom_id IS NULL THEN
    RAISE EXCEPTION 'INVALID_CLASSROOM';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtext('classroom-team-shuffle:' || p_classroom_id::text));

  SELECT class_name INTO v_class_name
  FROM public.classrooms
  WHERE id = p_classroom_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVALID_CLASSROOM';
  END IF;

  v_grade_level := coalesce(substring(v_class_name from 'ม\.[1-6]'), 'ไม่ระบุ');

  -- Ensure the 4 class teams exist and are active for this classroom
  INSERT INTO public.teams (
    team_name, team_icon, team_color, team_type, classroom_id, grade_level, is_active
  )
  VALUES
    ('Lion', '🦁', '#fbbf24', 'class', p_classroom_id, v_grade_level, true),
    ('Eagle', '🦅', '#38bdf8', 'class', p_classroom_id, v_grade_level, true),
    ('Dragon', '🐉', '#ef4444', 'class', p_classroom_id, v_grade_level, true),
    ('Tiger', '🐯', '#f97316', 'class', p_classroom_id, v_grade_level, true)
  ON CONFLICT (classroom_id, team_name) WHERE team_type = 'class'
  DO UPDATE SET is_active = true;

  SELECT array_agg(id ORDER BY id) INTO v_team_ids
  FROM public.teams
  WHERE team_type = 'class'
    AND classroom_id = p_classroom_id
    AND is_active = true;

  v_team_count := coalesce(array_length(v_team_ids, 1), 0);
  IF v_team_count = 0 THEN
    RAISE EXCEPTION 'NO_ACTIVE_CLASS_TEAMS';
  END IF;

  -- Deactivate ONLY class-team memberships for this classroom (never school teams)
  UPDATE public.team_members tm
  SET is_active = false
  FROM public.teams t
  WHERE tm.team_id = t.id
    AND tm.is_active = true
    AND t.team_type = 'class'
    AND t.classroom_id = p_classroom_id;

  -- Randomly shuffle active INTERNAL students in this classroom across the 4 class teams
  FOR v_student IN
    SELECT s.id
    FROM public.students s
    WHERE s.classroom_id = p_classroom_id
      AND s.is_active = true
      AND coalesce(s.user_type, 'INTERNAL') = 'INTERNAL'
    ORDER BY random()
  LOOP
    v_target_team_id := v_team_ids[(v_idx % v_team_count) + 1];
    INSERT INTO public.team_members (team_id, user_id, assignment_type, is_active, assigned_at)
    VALUES (v_target_team_id, v_student.id, 'auto', true, now())
    ON CONFLICT (team_id, user_id)
    DO UPDATE SET is_active = true, assignment_type = 'auto', assigned_at = now();
    v_idx := v_idx + 1;
  END LOOP;

  RETURN jsonb_build_object(
    'success', true,
    'classroom_id', p_classroom_id,
    'reassigned_count', v_idx,
    'team_count', v_team_count
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rotate_monthly_classroom_seasons_v1(
  p_actor_id uuid DEFAULT NULL,
  p_force boolean DEFAULT false
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_bkk_now timestamp := now() AT TIME ZONE 'Asia/Bangkok';
  v_month_start timestamptz := (date_trunc('month', v_bkk_now)) AT TIME ZONE 'Asia/Bangkok';
  v_month_end timestamptz := (date_trunc('month', v_bkk_now) + interval '1 month') AT TIME ZONE 'Asia/Bangkok';
  v_thai_months text[] := ARRAY[
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];
  v_month_label text :=
    v_thai_months[extract(month FROM v_bkk_now)::int] || ' ' || (extract(year FROM v_bkk_now)::int + 543)::text;
  v_actor_id uuid := p_actor_id;
  v_room record;
  v_active public.team_battle_seasons%ROWTYPE;
  v_preview jsonb;
  v_closed jsonb;
  v_shuffled jsonb;
  v_new_season public.team_battle_seasons%ROWTYPE;
  v_results jsonb := '[]'::jsonb;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtext('monthly-classroom-team-rotation'));

  IF v_actor_id IS NULL THEN
    SELECT id INTO v_actor_id
    FROM public.teachers
    WHERE role = 'ADMIN' AND is_active = true
    ORDER BY created_at ASC
    LIMIT 1;
  END IF;

  IF v_actor_id IS NULL THEN
    RAISE EXCEPTION 'ADMIN_ACTOR_NOT_FOUND';
  END IF;

  FOR v_room IN
    SELECT id, class_name
    FROM public.classrooms
    WHERE class_name ~ 'ม\.[1-6]'
      AND class_name NOT LIKE '%ทดลอง%'
    ORDER BY class_name ASC
  LOOP
    SELECT * INTO v_active
    FROM public.team_battle_seasons
    WHERE scope = 'classroom'
      AND classroom_id = v_room.id
      AND is_active = true
      AND status = 'ACTIVE'
    ORDER BY start_at DESC, id
    LIMIT 1;

    IF FOUND THEN
      -- Skip if current classroom season has not ended yet (unless forced)
      IF NOT p_force AND v_active.end_at > now() THEN
        v_results := v_results || jsonb_build_array(jsonb_build_object(
          'classroom_id', v_room.id,
          'class_name', v_room.class_name,
          'action', 'skipped_active',
          'season_id', v_active.id,
          'season_name', v_active.season_name,
          'end_at', v_active.end_at
        ));
        CONTINUE;
      END IF;

      -- 1. Preview & close active classroom season with atomic rewards/penalties
      v_preview := public.team_reward_preview_v1(v_active.id);
      IF coalesce((v_preview->>'alreadyClosed')::boolean, false) = false THEN
        v_closed := public.close_team_season_v3(v_active.id, v_actor_id, v_preview->>'revision');
      ELSE
        v_closed := jsonb_build_object('alreadyClosed', true);
      END IF;

      -- 2. Shuffle ONLY class teams in this classroom
      v_shuffled := public.shuffle_classroom_teams_v1(v_room.id);

      -- 3. Open the new month's classroom season
      INSERT INTO public.team_battle_seasons (
        season_name, scope, classroom_id, status, is_active, start_at, end_at
      )
      VALUES (
        v_month_label, 'classroom', v_room.id, 'ACTIVE', true, v_month_start, v_month_end
      )
      RETURNING * INTO v_new_season;

      v_results := v_results || jsonb_build_array(jsonb_build_object(
        'classroom_id', v_room.id,
        'class_name', v_room.class_name,
        'action', 'rotated',
        'closed_season_id', v_active.id,
        'closed_result', v_closed,
        'shuffled', v_shuffled,
        'new_season_id', v_new_season.id,
        'new_season_name', v_new_season.season_name
      ));
    ELSE
      -- Bootstrap: no active classroom season yet -> open for the current month
      INSERT INTO public.team_battle_seasons (
        season_name, scope, classroom_id, status, is_active, start_at, end_at
      )
      VALUES (
        v_month_label, 'classroom', v_room.id, 'ACTIVE', true, v_month_start, v_month_end
      )
      RETURNING * INTO v_new_season;

      v_results := v_results || jsonb_build_array(jsonb_build_object(
        'classroom_id', v_room.id,
        'class_name', v_room.class_name,
        'action', 'opened_initial',
        'new_season_id', v_new_season.id,
        'new_season_name', v_new_season.season_name
      ));
    END IF;
  END LOOP;

  RETURN jsonb_build_object(
    'success', true,
    'month_label', v_month_label,
    'month_start', v_month_start,
    'month_end', v_month_end,
    'classrooms', v_results
  );
END;
$$;

-- Lock down new SECURITY DEFINER RPCs to service_role only
REVOKE ALL ON FUNCTION public.shuffle_classroom_teams_v1(uuid), public.rotate_monthly_classroom_seasons_v1(uuid, boolean)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.shuffle_classroom_teams_v1(uuid), public.rotate_monthly_classroom_seasons_v1(uuid, boolean)
  TO service_role;

-- Extend active school-level season so it stays open for the full semester (until Admin closes manually)
UPDATE public.team_battle_seasons
SET end_at = greatest(end_at, start_at + interval '180 days')
WHERE scope = 'school'
  AND is_active = true
  AND status = 'ACTIVE';

-- Bootstrap current month's classroom seasons for ม.1, ม.2, ม.3 immediately
SELECT public.rotate_monthly_classroom_seasons_v1();

-- Re-link existing current-month class-team score events recorded on the school season
-- into their matching active classroom season so December class leaderboards display them
UPDATE public.team_score_events e
SET season_id = cs.id
FROM public.teams t,
     public.team_battle_seasons ss,
     public.team_battle_seasons cs
WHERE e.team_id = t.id
  AND t.team_type = 'class'
  AND e.season_id = ss.id
  AND ss.scope = 'school'
  AND ss.is_active = true
  AND cs.scope = 'classroom'
  AND cs.classroom_id = t.classroom_id
  AND cs.is_active = true
  AND cs.status = 'ACTIVE'
  AND e.created_at >= cs.start_at
  AND e.created_at < cs.end_at;

COMMIT;
