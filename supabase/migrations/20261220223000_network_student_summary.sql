-- ============================================================================
-- Migration: 20261220223000_network_student_summary.sql
-- Additive & backward-compatible. DO NOT run automatically on production.
-- Purpose:
--   Lightweight Network Mode B summary table (1 row per anonymized student code).
--   Stores NO real names, NO emails, NO phone numbers, NO per-word logs.
--   Strict RLS deny-all for browser roles (service_role only).
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.network_student_summary (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  teacher_id uuid NOT NULL,
  school_code text NOT NULL CHECK (school_code ~ '^[A-Z0-9]{2,12}$'),
  student_code text NOT NULL CHECK (student_code ~ '^[A-Z0-9]{2,12}-M[1-3]-[0-9]{2,3}$'),
  grade_level text NOT NULL CHECK (grade_level IN ('M1', 'M2', 'M3')),
  academic_year text NOT NULL DEFAULT '2569' CHECK (academic_year ~ '^[0-9]{4}$'),
  pre_test_score integer NULL CHECK (pre_test_score IS NULL OR (pre_test_score >= 0 AND pre_test_score <= 100)),
  current_stage integer NOT NULL DEFAULT 1 CHECK (current_stage >= 1 AND current_stage <= 100),
  checkpoint_scores jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (teacher_id, student_code, academic_year)
);

CREATE INDEX IF NOT EXISTS idx_network_student_summary_teacher_year
  ON public.network_student_summary (teacher_id, academic_year, grade_level, student_code);

ALTER TABLE public.network_student_summary ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.network_student_summary FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.network_student_summary TO service_role;

-- Rollback note (manual only if needed):
--   DROP TABLE IF EXISTS public.network_student_summary;
