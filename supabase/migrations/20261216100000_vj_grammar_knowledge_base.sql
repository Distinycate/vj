-- Additive, backward-compatible migration for VJ English Grammar Knowledge Base (Foundation + Advanced)
-- Preserves all existing tables, student records, scores, and progression history.

CREATE TABLE IF NOT EXISTS public.grammar_lessons_custom (
  id TEXT PRIMARY KEY,
  curriculum TEXT NOT NULL CHECK (curriculum IN ('foundation', 'advanced')),
  module_id TEXT NOT NULL,
  lesson_number INTEGER NOT NULL CHECK (lesson_number > 0),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'reviewed', 'published', 'archived')),
  version INTEGER NOT NULL DEFAULT 1,
  payload JSONB NOT NULL,
  updated_by TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_grammar_lessons_custom_module
  ON public.grammar_lessons_custom (curriculum, module_id, status);

CREATE TABLE IF NOT EXISTS public.grammar_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('guided', 'independent', 'assessment', 'game', 'diagnostic')),
  game_type TEXT NULL,
  score_percent INTEGER NOT NULL CHECK (score_percent >= 0 AND score_percent <= 100),
  correct_count INTEGER NOT NULL CHECK (correct_count >= 0),
  total_count INTEGER NOT NULL CHECK (total_count > 0),
  objective_breakdown JSONB NOT NULL DEFAULT '{}'::jsonb,
  incorrect_question_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_grammar_attempts_student_lesson
  ON public.grammar_attempts (student_id, lesson_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.grammar_mastery (
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  best_score_percent INTEGER NOT NULL DEFAULT 0 CHECK (best_score_percent >= 0 AND best_score_percent <= 100),
  latest_score_percent INTEGER NOT NULL DEFAULT 0 CHECK (latest_score_percent >= 0 AND latest_score_percent <= 100),
  attempts_count INTEGER NOT NULL DEFAULT 0 CHECK (attempts_count >= 0),
  is_mastered BOOLEAN NOT NULL DEFAULT FALSE,
  last_attempt_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (student_id, lesson_id)
);

CREATE INDEX IF NOT EXISTS idx_grammar_mastery_student
  ON public.grammar_mastery (student_id, is_mastered);

-- Tier 1 RLS hardening: server-only access via service_role
ALTER TABLE public.grammar_lessons_custom ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grammar_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grammar_mastery ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.grammar_lessons_custom FROM anon, authenticated;
REVOKE ALL ON TABLE public.grammar_attempts FROM anon, authenticated;
REVOKE ALL ON TABLE public.grammar_mastery FROM anon, authenticated;

GRANT ALL ON TABLE public.grammar_lessons_custom TO service_role;
GRANT ALL ON TABLE public.grammar_attempts TO service_role;
GRANT ALL ON TABLE public.grammar_mastery TO service_role;
