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
