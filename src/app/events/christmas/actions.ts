'use server';

import {
  startChristmasAttempt,
  getNextChristmasQuestion,
  submitChristmasAnswer,
  finishChristmasAttempt,
} from '../../../services/christmasEventService';
import { requireRole } from '@/lib/server/session';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';

async function requireAuthenticatedInternalStudent() {
  const session = await requireRole(['STUDENT']);
  if (session.user.userType === 'EXTERNAL') {
    throw new Error('บัญชีเครือข่ายไม่สามารถเข้ากิจกรรมนี้ได้');
  }
  return session;
}

async function assertActiveChristmasEvent() {
  const { data } = await supabaseAdmin
    .from('events')
    .select('id, status')
    .eq('slug', 'christmas-word-hunt')
    .maybeSingle();
  if (!data || data.status !== 'active') {
    throw new Error('กิจกรรมยังไม่เปิดให้เล่น');
  }
  return data.id;
}

async function assertChristmasAttemptOwner(attemptId: string, studentId: string, eventId: string) {
  if (!attemptId) throw new Error('ไม่พบรหัสรอบการเล่น');
  const { data } = await supabaseAdmin
    .from('event_vocab_attempts')
    .select('id, user_id, event_id')
    .eq('id', attemptId)
    .maybeSingle();
  if (!data || data.user_id !== studentId || data.event_id !== eventId) {
    throw new Error('ไม่มีสิทธิ์เข้าถึงรอบการเล่นนี้');
  }
}

export async function actionStartChristmasAttempt(_studentId?: string) {
  try {
    const session = await requireAuthenticatedInternalStudent();
    await assertActiveChristmasEvent();
    const attemptId = await startChristmasAttempt(
      session.subjectId,
      session.user.classroomId || undefined
    );
    return { success: true, attemptId };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function actionGetNextChristmasQuestion(_studentId?: string) {
  try {
    const session = await requireAuthenticatedInternalStudent();
    await assertActiveChristmasEvent();
    const question = await getNextChristmasQuestion(session.subjectId);
    return { success: true, question };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function actionSubmitChristmasAnswer(
  attemptId: string,
  vocabId: string,
  qType: string,
  studentAnswer: string,
  attemptNo: number,
  hearts: number,
  _studentId?: string
) {
  try {
    const session = await requireAuthenticatedInternalStudent();
    const eventId = await assertActiveChristmasEvent();
    await assertChristmasAttemptOwner(attemptId, session.subjectId, eventId);
    const result = await submitChristmasAnswer(
      attemptId,
      vocabId,
      qType,
      studentAnswer,
      attemptNo,
      hearts,
      session.subjectId
    );
    return { success: true, result };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function actionFinishChristmasAttempt(attemptId: string, _studentId?: string) {
  try {
    const session = await requireAuthenticatedInternalStudent();
    const eventId = await assertActiveChristmasEvent();
    await assertChristmasAttemptOwner(attemptId, session.subjectId, eventId);
    const result = await finishChristmasAttempt(attemptId, session.subjectId);
    return { success: true, result };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function actionGetChristmasOverview() {
  try {
    const session = await requireAuthenticatedInternalStudent();
    const { data: event } = await supabaseAdmin
      .from('events')
      .select('id, title, description, status')
      .eq('slug', 'christmas-word-hunt')
      .maybeSingle();
    if (!event || event.status !== 'active') {
      return { success: false as const, error: 'กิจกรรมนี้ยังไม่เปิดให้เข้าร่วม' };
    }
    const [{ count: totalWords }, { data: mastery }, { data: rewards }] = await Promise.all([
      supabaseAdmin
        .from('event_vocabulary')
        .select('id', { count: 'exact', head: true })
        .eq('event_id', event.id)
        .eq('is_active', true),
      supabaseAdmin
        .from('event_vocab_mastery')
        .select('mastery_level')
        .eq('event_id', event.id)
        .eq('user_id', session.subjectId),
      supabaseAdmin
        .from('event_rewards')
        .select('reward_name')
        .eq('event_id', event.id)
        .eq('user_id', session.subjectId)
        .eq('reward_type', 'badge'),
    ]);
    return {
      success: true as const,
      event,
      stats: {
        totalWords: totalWords || 60,
        learnedCount: mastery?.length || 0,
        masteredCount: mastery?.filter((m) => m.mastery_level >= 5).length || 0,
        badgesCount: rewards?.length || 0,
      },
    };
  } catch (error: any) {
    if (error?.status === 401 || error?.status === 403) {
      return { success: false as const, unauthorized: true as const, error: 'กรุณาเข้าสู่ระบบนักเรียน' };
    }
    return { success: false as const, error: error?.message || 'โหลดข้อมูลกิจกรรมไม่สำเร็จ' };
  }
}

export async function actionGetChristmasReview() {
  try {
    const session = await requireAuthenticatedInternalStudent();
    const { data: event } = await supabaseAdmin
      .from('events')
      .select('id')
      .eq('slug', 'christmas-word-hunt')
      .maybeSingle();
    if (!event) return { success: false as const, error: 'ไม่พบกิจกรรม' };

    const { data: mastery } = await supabaseAdmin
      .from('event_vocab_mastery')
      .select('wrong_count, vocabulary_id')
      .eq('event_id', event.id)
      .eq('user_id', session.subjectId)
      .gt('wrong_count', 0)
      .order('wrong_count', { ascending: false });

    if (!mastery || mastery.length === 0) {
      return { success: true as const, weakWords: [] };
    }
    const vocabIds = mastery.map((m) => m.vocabulary_id);
    const { data: words } = await supabaseAdmin
      .from('event_vocabulary')
      .select('*')
      .in('id', vocabIds);

    const merged = (words || [])
      .map((w) => ({
        ...w,
        wrong_count: mastery.find((m) => m.vocabulary_id === w.id)?.wrong_count || 0,
      }))
      .sort((a, b) => b.wrong_count - a.wrong_count);

    return { success: true as const, weakWords: merged };
  } catch (error: any) {
    if (error?.status === 401 || error?.status === 403) {
      return { success: false as const, unauthorized: true as const, error: 'กรุณาเข้าสู่ระบบ' };
    }
    return { success: false as const, error: error?.message || 'โหลดข้อมูลไม่สำเร็จ' };
  }
}

export async function actionGetChristmasLeaderboard() {
  try {
    await requireAuthenticatedInternalStudent();
    const { data: event } = await supabaseAdmin
      .from('events')
      .select('id')
      .eq('slug', 'christmas-word-hunt')
      .maybeSingle();
    if (!event) return { success: true as const, leaders: [] };
    const { data } = await supabaseAdmin
      .from('event_vocab_attempts')
      .select('user_id,score,accuracy,students(student_name)')
      .eq('event_id', event.id)
      .eq('status', 'completed')
      .order('score', { ascending: false })
      .limit(50);
    return { success: true as const, leaders: data || [] };
  } catch (error: any) {
    return { success: false as const, error: error?.message || 'โหลดอันดับไม่สำเร็จ' };
  }
}

export async function actionGetChristmasResult(attemptId: string) {
  try {
    const session = await requireAuthenticatedInternalStudent();
    const { data: attemptData } = await supabaseAdmin
      .from('event_vocab_attempts')
      .select('*')
      .eq('id', attemptId)
      .eq('user_id', session.subjectId)
      .maybeSingle();

    if (!attemptData || attemptData.status !== 'completed') {
      return { success: false as const, notFound: true as const };
    }

    const oneMinuteAgo = new Date(Date.now() - 60000).toISOString();
    const { data: badgesData } = await supabaseAdmin
      .from('event_rewards')
      .select('reward_name')
      .eq('event_id', attemptData.event_id)
      .eq('user_id', session.subjectId)
      .eq('reward_type', 'badge')
      .gte('earned_at', oneMinuteAgo);

    return { success: true as const, attempt: attemptData, newBadges: badgesData || [] };
  } catch (error: any) {
    if (error?.status === 401 || error?.status === 403) {
      return { success: false as const, unauthorized: true as const };
    }
    return { success: false as const, error: error?.message || 'โหลดผลลัพธ์ไม่สำเร็จ' };
  }
}

export async function actionGetChristmasStudyCamp() {
  try {
    await requireAuthenticatedInternalStudent();
    const { data: event } = await supabaseAdmin
      .from('events')
      .select('id')
      .eq('slug', 'christmas-word-hunt')
      .maybeSingle();
    if (!event) return { success: true as const, words: [] };
    const { data } = await supabaseAdmin
      .from('event_vocabulary')
      .select('*')
      .eq('event_id', event.id)
      .eq('is_active', true)
      .order('order_no', { ascending: true });
    return { success: true as const, words: data || [] };
  } catch (error: any) {
    if (error?.status === 401 || error?.status === 403) {
      return { success: false as const, unauthorized: true as const };
    }
    return { success: false as const, error: error?.message || 'โหลดคำศัพท์ไม่สำเร็จ' };
  }
}
