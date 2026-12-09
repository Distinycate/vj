'use server';

import {
  startAttempt,
  getNextQuestion,
  submitAnswer,
  finishAttempt,
} from '../../../services/verbEventService';
import { supabaseAdmin } from '@/lib/server/supabaseAdmin';
import { requireInternalTeacherRole, requireRole } from '@/lib/server/session';
import verbData from '../../../data/verb-master-words.json';

async function getActiveVerbEventId() {
  const { data } = await supabaseAdmin
    .from('events')
    .select('id, status')
    .eq('slug', 'verb-master')
    .maybeSingle();
  if (!data || data.status !== 'active') {
    throw new Error('กิจกรรมยังไม่เปิดให้เล่น');
  }
  return data.id;
}

async function requireAuthenticatedInternalStudent() {
  const session = await requireRole(['STUDENT']);
  if (session.user.userType === 'EXTERNAL') {
    throw new Error('บัญชีเครือข่ายไม่สามารถเข้ากิจกรรมนี้ได้');
  }
  return session.subjectId;
}

async function assertVerbAttemptOwner(attemptId: string, studentId: string, eventId: string) {
  if (!attemptId) throw new Error('ไม่พบรหัสรอบการเล่น');
  const { data } = await supabaseAdmin
    .from('event_attempts')
    .select('id, user_id, event_id')
    .eq('id', attemptId)
    .maybeSingle();
  if (!data || data.user_id !== studentId || data.event_id !== eventId) {
    throw new Error('ไม่มีสิทธิ์เข้าถึงรอบการเล่นนี้');
  }
}

export async function actionStartAttempt(_studentId?: string) {
  try {
    const userId = await requireAuthenticatedInternalStudent();
    const eventId = await getActiveVerbEventId();
    const attemptId = await startAttempt(eventId, userId);
    return { success: true, attemptId };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function actionGetNextQuestion(_studentId?: string) {
  try {
    const userId = await requireAuthenticatedInternalStudent();
    const eventId = await getActiveVerbEventId();
    const q = await getNextQuestion(eventId, userId);
    return { success: true, question: q };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function actionSubmitAnswer(
  attemptId: string,
  verbId: string,
  questionType: string,
  studentAnswer: string,
  attemptNo: number,
  currentHearts: number,
  _studentId?: string,
) {
  try {
    const userId = await requireAuthenticatedInternalStudent();
    const eventId = await getActiveVerbEventId();
    await assertVerbAttemptOwner(attemptId, userId, eventId);
    const res = await submitAnswer(
      attemptId,
      eventId,
      userId,
      verbId,
      questionType,
      studentAnswer,
      attemptNo,
      currentHearts
    );
    return { success: true, result: res };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function actionFinishAttempt(attemptId: string, _studentId?: string) {
  try {
    const userId = await requireAuthenticatedInternalStudent();
    const eventId = await getActiveVerbEventId();
    await assertVerbAttemptOwner(attemptId, userId, eventId);
    const res = await finishAttempt(attemptId, eventId, userId);
    return { success: true, result: res };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

export async function actionSetupVerbMasterEvent() {
  try {
    await requireInternalTeacherRole(['ADMIN']);

    const { data: existingEvent } = await supabaseAdmin
      .from('events')
      .select('id, status')
      .eq('slug', 'verb-master')
      .maybeSingle();

    const { data: event, error: eventError } = await supabaseAdmin
      .from('events')
      .upsert(
        {
          ...(existingEvent?.id ? { id: existingEvent.id } : {}),
          slug: 'verb-master',
          title: 'Verb Master Challenge',
          description: 'ท้าทายความจำ พิมพ์กริยา 3 ช่องให้ถูกต้องเพื่อปลดล็อกเข็มกลัดแห่งกาลเวลา!',
          event_type: 'verb',
          theme: 'Castle of Time',
          status: existingEvent?.status || 'upcoming',
        },
        { onConflict: 'slug' }
      )
      .select('id')
      .single();

    if (eventError) throw eventError;

    const formattedVerbs = verbData.map((v: any) => ({
      event_id: event.id,
      order_no: v.order_no,
      base_form: v.base_form,
      past_simple: v.past_simple,
      past_participle: v.past_participle,
      meaning_th: v.meaning_th,
      category: v.category || 'irregular_verbs',
      is_active: true,
    }));

    const { error: verbsError } = await supabaseAdmin
      .from('event_verbs')
      .upsert(formattedVerbs, { onConflict: 'event_id,base_form' });

    if (verbsError) throw verbsError;
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}
