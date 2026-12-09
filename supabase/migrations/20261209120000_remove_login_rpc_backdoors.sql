-- ==============================================================================
-- Forward-only migration: Remove emergency password backdoors from legacy
-- login_student / login_teacher RPCs and restrict execution to service_role.
-- Owner must review and apply on staging before production.
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE OR REPLACE FUNCTION public.login_student(
    p_username text,
    p_password text
) RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
    v_student public.students%ROWTYPE;
    v_normalized_hash text;
    v_matches boolean := false;
BEGIN
    SELECT * INTO v_student
    FROM public.students
    WHERE lower(trim(username)) = lower(trim(p_username))
    LIMIT 1;

    IF NOT FOUND OR v_student.is_active IS FALSE THEN
        RETURN NULL;
    END IF;

    IF v_student.password LIKE '$2%' THEN
        BEGIN
            v_normalized_hash := replace(v_student.password, '$2b$', '$2a$');
            v_matches := (crypt(p_password, v_normalized_hash) = v_normalized_hash);
        EXCEPTION WHEN OTHERS THEN
            v_matches := false;
        END;
    ELSIF v_student.password IS NOT NULL AND v_student.password = p_password THEN
        v_matches := true;
    END IF;

    IF NOT v_matches THEN
        RETURN NULL;
    END IF;

    RETURN jsonb_build_object(
        'id', v_student.id,
        'student_id', v_student.student_id,
        'username', v_student.username,
        'student_name', v_student.student_name,
        'classroom_id', v_student.classroom_id,
        'academic_year', v_student.academic_year,
        'is_active', v_student.is_active,
        'user_type', v_student.user_type,
        'school_name', v_student.school_name
    );
END;
$$;

CREATE OR REPLACE FUNCTION public.login_teacher(
    p_username text,
    p_password text
) RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions, pg_temp
AS $$
DECLARE
    v_teacher public.teachers%ROWTYPE;
    v_normalized_hash text;
    v_matches boolean := false;
BEGIN
    SELECT * INTO v_teacher
    FROM public.teachers
    WHERE lower(trim(username)) = lower(trim(p_username))
    LIMIT 1;

    IF NOT FOUND OR v_teacher.is_active IS FALSE THEN
        RETURN NULL;
    END IF;

    IF v_teacher.password LIKE '$2%' THEN
        BEGIN
            v_normalized_hash := replace(v_teacher.password, '$2b$', '$2a$');
            v_matches := (crypt(p_password, v_normalized_hash) = v_normalized_hash);
        EXCEPTION WHEN OTHERS THEN
            v_matches := false;
        END;
    ELSIF v_teacher.password IS NOT NULL AND v_teacher.password = p_password THEN
        v_matches := true;
    END IF;

    IF NOT v_matches THEN
        RETURN NULL;
    END IF;

    RETURN jsonb_build_object(
        'id', v_teacher.id,
        'username', v_teacher.username,
        'name', v_teacher.name,
        'role', v_teacher.role,
        'teacher_type', v_teacher.teacher_type,
        'is_active', v_teacher.is_active
    );
END;
$$;

REVOKE ALL ON FUNCTION public.login_student(text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.login_teacher(text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.login_student(text, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.login_teacher(text, text) TO service_role;
