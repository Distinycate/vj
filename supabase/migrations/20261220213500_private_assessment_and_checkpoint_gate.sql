-- ============================================================================
-- Migration: 20261220213500_private_assessment_and_checkpoint_gate.sql
-- Additive & backward-compatible. DO NOT run automatically on production.
-- Purpose:
--   1. Server-authoritative (private-v1) Pre-Test & Checkpoint Post-Test sessions
--   2. Separate locked first_score (research) vs best_score (unlock gate)
--   3. Mandatory 1-round wrong-word review flag before checkpoint retry
--   4. Strict RLS deny-all for browser roles (service_role only)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.private_assessment_sessions (
  id uuid PRIMARY KEY,
  student_id uuid NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  epoch uuid NOT NULL,
  type text NOT NULL CHECK (type IN ('PRE_TEST', 'POST_TEST')),
  stage_checkpoint integer NULL CHECK (
    stage_checkpoint IS NULL OR (stage_checkpoint >= 10 AND stage_checkpoint <= 100 AND stage_checkpoint % 10 = 0)
  ),
  question_ledger jsonb NOT NULL,
  submitted_answers jsonb NULL,
  total_questions integer NOT NULL CHECK (total_questions > 0 AND total_questions <= 500),
  score integer NULL CHECK (score IS NULL OR (score >= 0 AND score <= total_questions)),
  accuracy numeric(5,2) NULL,
  passed boolean NULL,
  wrong_words jsonb NULL,
  review_completed_at timestamptz NULL,
  status text NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'COMPLETED', 'EXPIRED')),
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz NULL
);

CREATE INDEX IF NOT EXISTS idx_private_assessment_student_epoch
  ON public.private_assessment_sessions (student_id, epoch, type, stage_checkpoint, created_at DESC);

ALTER TABLE public.private_assessment_sessions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.private_assessment_sessions FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.private_assessment_sessions TO service_role;

-- Additive research columns on pre_tests & post_tests (never drop/overwrite existing data)
ALTER TABLE public.pre_tests
  ADD COLUMN IF NOT EXISTS first_score integer NULL;

ALTER TABLE public.post_tests
  ADD COLUMN IF NOT EXISTS first_score integer NULL,
  ADD COLUMN IF NOT EXISTS best_score integer NULL,
  ADD COLUMN IF NOT EXISTS passed boolean NULL;

-- Track passed checkpoint gates per student+epoch (single source of truth for world unlock)
CREATE INDEX IF NOT EXISTS idx_post_tests_student_checkpoint_passed
  ON public.post_tests (student_id, stage_checkpoint, passed)
  WHERE stage_checkpoint IS NOT NULL;

-- Rollback note (manual only if ever needed before data is written):
--   DROP TABLE IF EXISTS public.private_assessment_sessions;
--   ALTER TABLE public.pre_tests DROP COLUMN IF EXISTS first_score;
--   ALTER TABLE public.post_tests DROP COLUMN IF EXISTS first_score, DROP COLUMN IF EXISTS best_score, DROP COLUMN IF EXISTS passed;
