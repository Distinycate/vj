-- ============================================================================
-- Migration: 20261220220000_curriculum40_config_and_artifacts.sql
-- Additive & backward-compatible. DO NOT run automatically on production.
-- Purpose:
--   1. Persist per-grade (M1/M2/M3) lesson open/close & O-NET extra toggles
--      for the 10-chapter / 40-lesson grammar curriculum (G01.1–G10.4).
--   2. Persist student/teacher "My Artifact" drafts per grade & lesson.
--   3. Strict RLS deny-all for browser roles (service_role only).
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.curriculum40_room_configs (
  grade_level text NOT NULL CHECK (grade_level IN ('M1', 'M2', 'M3')),
  lesson_code text NOT NULL CHECK (lesson_code ~ '^G(0[1-9]|10)\.[1-6]$'),
  is_open boolean NOT NULL DEFAULT true,
  onet_extra boolean NOT NULL DEFAULT true,
  updated_by uuid NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (grade_level, lesson_code)
);

ALTER TABLE public.curriculum40_room_configs ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.curriculum40_room_configs FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.curriculum40_room_configs TO service_role;

CREATE TABLE IF NOT EXISTS public.curriculum40_artifacts (
  owner_subject_id uuid NOT NULL,
  grade_level text NOT NULL CHECK (grade_level IN ('M1', 'M2', 'M3')),
  lesson_code text NOT NULL CHECK (lesson_code ~ '^G(0[1-9]|10)\.[1-6]$'),
  content text NOT NULL DEFAULT '' CHECK (char_length(content) <= 2000),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (owner_subject_id, grade_level, lesson_code)
);

CREATE INDEX IF NOT EXISTS idx_curriculum40_artifacts_owner_grade
  ON public.curriculum40_artifacts (owner_subject_id, grade_level, updated_at DESC);

ALTER TABLE public.curriculum40_artifacts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.curriculum40_artifacts FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.curriculum40_artifacts TO service_role;

-- Rollback note (manual only if needed):
--   DROP TABLE IF EXISTS public.curriculum40_artifacts;
--   DROP TABLE IF EXISTS public.curriculum40_room_configs;
