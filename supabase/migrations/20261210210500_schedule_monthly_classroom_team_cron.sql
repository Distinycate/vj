-- Schedule daily idempotent check at 00:05 Asia/Bangkok (17:05 UTC).
-- On days 2-31, rotate_monthly_classroom_seasons_v1() skips active seasons cleanly.
-- On the 1st of every month (00:05 ICT), each classroom season whose end_at <= now()
-- is atomically closed & rewarded, its class teams are shuffled (leaving school teams
-- untouched), and the new month's classroom season is opened automatically.

CREATE EXTENSION IF NOT EXISTS pg_cron;

DO $$
DECLARE
  v_job_id bigint;
BEGIN
  SELECT jobid INTO v_job_id
  FROM cron.job
  WHERE jobname = 'vj_monthly_classroom_team_rotation';

  IF v_job_id IS NOT NULL THEN
    PERFORM cron.unschedule(v_job_id);
  END IF;

  PERFORM cron.schedule(
    'vj_monthly_classroom_team_rotation',
    '5 17 * * *',
    'SELECT public.rotate_monthly_classroom_seasons_v1();'
  );
END;
$$;
