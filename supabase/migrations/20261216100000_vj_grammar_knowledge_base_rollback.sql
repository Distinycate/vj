-- Rollback script for VJ English Grammar Knowledge Base additive migration
-- Safe to run if reverting grammar KB tables; does NOT touch any existing VJ tables.

DROP TABLE IF EXISTS public.grammar_mastery;
DROP TABLE IF EXISTS public.grammar_attempts;
DROP TABLE IF EXISTS public.grammar_lessons_custom;
