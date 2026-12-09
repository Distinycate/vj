export const GACHA_COIN_COST = 200;

export type CardEffectType = 'ATTACK' | 'DEFENSE' | 'REFLECT' | 'BUFF' | 'DUD';
export type CardLogStatus = 'PENDING' | 'COUNTER_PHASE' | 'RESOLVED' | 'REJECTED';
export type BehaviorCategory =
  | 'POSITIVE_BEHAVIOR'
  | 'RESPONSIBILITY'
  | 'VOLUNTEER'
  | 'DISCIPLINE'
  | 'RULE_VIOLATION'
  | 'OTHER';

export interface BattleCard {
  id: string;
  card_code: string;
  name: string;
  description: string | null;
  rarity: 'N' | 'R' | 'SR' | 'SSR' | 'UR';
  effect_type: CardEffectType;
  image_url: string | null;
}

export function getRpcErrorMessage(message?: string) {
  if (!message) return 'เกิดข้อผิดพลาด กรุณาลองใหม่';
  const known: Record<string, string> = {
    INSUFFICIENT_BALANCE: 'เหรียญหรือตั๋วสุ่มฟรีไม่เพียงพอ',
    CARD_NOT_AVAILABLE: 'การ์ดใบนี้ถูกใช้หรืออยู่ระหว่างรอครูอนุมัติ',
    COUNTER_CARD_NOT_AVAILABLE: 'ไม่มีการ์ดสวนกลับที่พร้อมใช้งาน',
    COUNTER_DEADLINE_EXPIRED: 'หมดเวลาสวนกลับแล้ว',
    COUNTER_PHASE_CLOSED: 'รายการนี้ไม่ได้อยู่ในช่วงสวนกลับ',
    TARGET_REQUIRED: 'กรุณาเลือกผู้รับการ์ด',
    SELF_TARGET_NOT_ALLOWED: 'ไม่สามารถใช้การ์ดโจมตีกับตัวเองได้',
    COUNTER_CARD_CANNOT_START_ACTION: 'การ์ดนี้ใช้ได้เฉพาะตอนสวนกลับ',
    DEFENSE_MUST_TARGET_SELF: 'การ์ดกันแบนใช้เป็นสิทธิ์ของตนเอง หรือใช้ตอนสวนกลับเท่านั้น',
    LOG_ALREADY_FINAL: 'รายการนี้ได้รับการตัดสินแล้ว',
    ACTION_NOT_ANNOUNCED: 'ต้องประกาศรายการก่อนจึงจะอนุมัติผลได้',
    REASON_REQUIRED: 'กรุณาระบุเหตุผล',
    INSUFFICIENT_TICKETS: 'ตั๋วของนักเรียนไม่เพียงพอ',
    INSUFFICIENT_AVAILABLE_CARDS: 'การ์ดพร้อมใช้ไม่เพียงพอ บางใบอาจถูกจองในคำขอ',
    CARD_NOT_FOUND_IN_INVENTORY: 'ไม่พบการ์ดนี้ในคลังของนักเรียน',
    INSUFFICIENT_COINS: 'เหรียญของนักเรียนไม่เพียงพอ',
    USERNAME_ALREADY_EXISTS: 'ชื่อผู้ใช้นี้ถูกใช้แล้ว',
    SEASON_ALREADY_REWARDED: 'ฤดูกาลนี้แจกรางวัลแล้ว',
    NO_ELIGIBLE_TEAM: 'ไม่พบทีมที่เข้าเกณฑ์ในฤดูกาลนี้',
    NO_ELIGIBLE_TARGETS: 'ไม่มีเป้าหมายที่สามารถขโมยได้ในขณะนี้',
    RANDOM_THIEF_DISABLED: 'โรงเรียนปิดการใช้งานการ์ดขโมยแบบสุ่ม',
    MASTER_THIEF_DISABLED: 'โรงเรียนปิดการใช้งานการ์ดขโมยมืออาชีพ',
    TARGET_ON_COOLDOWN: 'เป้าหมายนี้ถูกขโมยไปเมื่อไม่นานมานี้ (คูลดาวน์ 7 วัน)',
    COOLDOWN_ACTIVE: 'คุณเพิ่งใช้การ์ดขโมยมืออาชีพไป (คูลดาวน์ 24 ชั่วโมง)',
    TARGET_IS_PROTECTED: 'เป้าหมายอยู่ระหว่างการคุ้มครอง (โล่ป้องกัน)',
    TARGET_DAILY_LIMIT_REACHED: 'เป้าหมายถูกขโมยครบโควต้าต่อวันแล้ว',
    CARD_NOT_STEALABLE: 'การ์ดนี้ไม่สามารถขโมยได้',
    TARGET_HAS_ONLY_ONE_CARD: 'ไม่สามารถขโมยได้เนื่องจากเป้าหมายเหลือการ์ดเพียงใบเดียว',
    TARGET_DOES_NOT_HAVE_CARD: 'เป้าหมายไม่มีการ์ดใบนี้',
  };
  const key = Object.keys(known).find((code) => message.includes(code));
  return key ? known[key] : message;
}

async function assertInternalCardUser(studentId: string) {
  try {
    const res = await fetch(`/api/student/profile${studentId ? `?studentId=${studentId}` : ''}`);
    if (res.ok) {
      const json = await res.json();
      if ((json?.student?.user_type || 'INTERNAL') === 'EXTERNAL') {
        throw new Error('บัญชีโรงเรียนเครือข่ายไม่สามารถใช้ระบบการ์ดหรือกาชาของโรงเรียนภายในได้');
      }
    }
  } catch (err: any) {
    if (err?.message?.includes('บัญชีโรงเรียนเครือข่าย')) throw err;
    // pre-migration databases have no user_type column
  }
}

async function postCardApi(url: string, body: Record<string, unknown>) {
  const res = await fetch(url, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.success) {
    throw new Error(getRpcErrorMessage(json.error));
  }
  return json.data;
}

export async function pullGachaCard(studentId: string) {
  await assertInternalCardUser(studentId);
  return postCardApi('/api/student/card-actions', { action: 'pull_gacha' });
}

export async function createCardAction(
  attackerId: string,
  cardId: string,
  targetId?: string | null,
  metadata?: any
) {
  await assertInternalCardUser(attackerId);
  return postCardApi('/api/student/card-actions', {
    action: 'create_action',
    cardId,
    targetId: targetId || null,
    metadata: metadata || {},
  });
}

export async function counterCardAction(logId: string, _targetId: string, cardId: string) {
  return postCardApi('/api/student/card-actions', {
    action: 'counter_action',
    logId,
    cardId,
  });
}

export async function announceCardAction(logId: string, _teacherId: string) {
  return postCardApi('/api/admin/card-actions', {
    action: 'announce',
    logId,
    counterSeconds: 1800,
  });
}

export async function resolveCardAction(
  logId: string,
  _teacherId: string,
  approve: boolean,
  resultText: string,
) {
  return postCardApi('/api/admin/card-actions', {
    action: 'resolve',
    logId,
    approve,
    resultText: resultText || null,
  });
}

export async function adjustStudentTickets(
  _teacherId: string,
  studentId: string,
  amount: number,
  reason: string,
  category: BehaviorCategory = amount > 0 ? 'POSITIVE_BEHAVIOR' : 'DISCIPLINE',
) {
  return postCardApi('/api/admin/card-actions', {
    action: 'adjust_tickets',
    studentId,
    amount,
    reason,
    category,
  });
}

export async function removeStudentCard(
  _teacherId: string,
  studentId: string,
  cardId: string,
  amount = 1,
  reason = 'ครูริบการ์ดตามระเบียบ',
  category: BehaviorCategory = 'DISCIPLINE',
) {
  return postCardApi('/api/admin/card-actions', {
    action: 'remove_card',
    studentId,
    cardId,
    amount,
    reason,
    category,
  });
}

export async function adjustStudentCoins(
  _teacherId: string,
  studentId: string,
  amount: number,
  reason: string,
  category: BehaviorCategory,
) {
  return postCardApi('/api/admin/card-actions', {
    action: 'adjust_coins',
    studentId,
    amount,
    reason,
    category,
  });
}

export async function registerCardTeacher(name: string, username: string, password: string) {
  const res = await fetch('/api/auth/register-card-teacher', {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, username, password }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.success) {
    throw new Error(getRpcErrorMessage(json.error));
  }
  return json.teacher;
}

export async function executeRandomThief(attackerId: string, thiefCardId: string) {
  await assertInternalCardUser(attackerId);
  const data = await postCardApi('/api/student/card-actions', {
    action: 'execute_random_thief',
    thiefCardId,
  });
  if (data?.success === false) {
    throw new Error(getRpcErrorMessage(data.reason) || 'ไม่สามารถขโมยได้');
  }
  return data;
}

export async function executeMasterThief(
  attackerId: string,
  targetId: string,
  thiefCardId: string,
  targetCardId: string
) {
  await assertInternalCardUser(attackerId);
  const data = await postCardApi('/api/student/card-actions', {
    action: 'execute_master_thief',
    targetId,
    thiefCardId,
    targetCardId,
  });
  if (data?.success === false) {
    throw new Error(getRpcErrorMessage(data.reason) || 'ไม่สามารถขโมยได้');
  }
  return data;
}

export async function teacherMarkCardExecuted(_teacherId: string, logId: string) {
  return postCardApi('/api/admin/card-actions', {
    action: 'mark_executed',
    logId,
  });
}

export async function executeBombCard(attackerId: string, targetId: string, bombCardId: string) {
  await assertInternalCardUser(attackerId);
  const data = await postCardApi('/api/student/card-actions', {
    action: 'execute_bomb_card',
    targetId,
    bombCardId,
  });
  if (data?.success === false) {
    throw new Error(getRpcErrorMessage(data.reason) || 'ไม่สามารถระเบิดได้');
  }
  return data;
}

export async function executeNinjaCard(
  attackerId: string,
  targetId: string,
  ninjaCardId: string,
  targetCard1Id: string,
  targetCard2Id: string | null
) {
  await assertInternalCardUser(attackerId);
  const data = await postCardApi('/api/student/card-actions', {
    action: 'execute_ninja_card',
    targetId,
    ninjaCardId,
    targetCard1Id,
    targetCard2Id,
  });
  if (data?.success === false) {
    throw new Error(getRpcErrorMessage(data.reason) || 'ไม่สามารถลอบทำลายได้');
  }
  return data;
}
