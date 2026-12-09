-- ==============================================================================
-- Forward-only migration: Persistent DB-backed Rate Limiting for Serverless APIs
-- Replaces per-instance in-memory Map counters so brute-force limits persist
-- across Vercel Lambda cold starts and concurrent instances.
-- ==============================================================================

BEGIN;

CREATE TABLE IF NOT EXISTS public.api_rate_limits (
  key text PRIMARY KEY,
  count integer NOT NULL DEFAULT 1,
  reset_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_api_rate_limits_reset_at
  ON public.api_rate_limits (reset_at);

ALTER TABLE public.api_rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.api_rate_limits FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.api_rate_limits TO service_role;

CREATE OR REPLACE FUNCTION public.check_rate_limit(
  p_key text,
  p_max_requests integer DEFAULT 20,
  p_window_ms integer DEFAULT 60000
) RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_now timestamptz := now();
  v_window interval := make_interval(secs => GREATEST(p_window_ms, 1000) / 1000.0);
  v_count integer;
BEGIN
  IF p_key IS NULL OR length(trim(p_key)) = 0 THEN
    RETURN false;
  END IF;

  -- Lightweight probabilistic cleanup of stale windows (~2% of calls)
  IF random() < 0.02 THEN
    DELETE FROM public.api_rate_limits
    WHERE reset_at < v_now - interval '10 minutes';
  END IF;

  INSERT INTO public.api_rate_limits (key, count, reset_at, updated_at)
  VALUES (p_key, 1, v_now + v_window, v_now)
  ON CONFLICT (key) DO UPDATE
  SET
    count = CASE
      WHEN public.api_rate_limits.reset_at <= v_now THEN 1
      ELSE public.api_rate_limits.count + 1
    END,
    reset_at = CASE
      WHEN public.api_rate_limits.reset_at <= v_now THEN v_now + v_window
      ELSE public.api_rate_limits.reset_at
    END,
    updated_at = v_now
  RETURNING count INTO v_count;

  RETURN v_count <= GREATEST(p_max_requests, 1);
END;
$$;

REVOKE ALL ON FUNCTION public.check_rate_limit(text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_rate_limit(text, integer, integer) TO service_role;

COMMIT;
