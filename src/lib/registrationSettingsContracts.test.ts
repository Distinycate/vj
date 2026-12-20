import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const settingsSource = readFileSync('src/components/admin/SettingsTab.tsx', 'utf8');
const adminSystemApi = readFileSync('src/app/api/admin/system/route.ts', 'utf8');
const homeSource = readFileSync('src/app/page.tsx', 'utf8');
const adminSource = readFileSync('src/app/admin/page.tsx', 'utf8');
const migrationSource = readFileSync('supabase/legacy/MIGRATION_REGISTRATION_SETTINGS_FIX.sql', 'utf8');

test('registration toggle routes through authenticated admin API and calls custom teacher RPC with session subjectId', () => {
  assert.match(settingsSource, /\/api\/admin\/system/);
  assert.doesNotMatch(settingsSource, /\.rpc\(/);
  assert.match(adminSystemApi, /requireInternalTeacherRole\(\['ADMIN', 'TEACHER'\]\)/);
  assert.match(adminSystemApi, /teacher_set_registration_open/);
  assert.match(adminSystemApi, /p_teacher_id:\s*session\.subjectId/);
  assert.match(migrationSource, /SECURITY DEFINER/);
  assert.match(migrationSource, /role IN \('ADMIN', 'TEACHER'\)/);
});

test('student registration re-checks the latest database setting before insert', () => {
  assert.match(homeSource, /fetchRegistrationOpen/);
  assert.match(homeSource, /\.maybeSingle\(\)/);
  assert.match(homeSource, /latestRegistrationOpen/);
  assert.match(homeSource, /ระบบปิดรับลงทะเบียนชั่วคราว/);
});

test('student admin tab renders room and id organization even when analytics metrics are missing', () => {
  assert.match(adminSource, /activeTab === 'students'/);
  assert.doesNotMatch(adminSource, /activeTab === 'students' && classroomMetrics/);
  assert.match(adminSource, /รายชื่อนักเรียน \/ ไอดี แยกตามห้อง/);
  assert.match(adminSource, /value=\{selectedClassroom\} onChange=\{e => setSelectedClassroom/);
  assert.match(adminSource, />รหัสนักเรียน</);
  assert.match(adminSource, />Username</);
  assert.match(adminSource, /ยังไม่มีนักเรียนในห้องนี้/);
});
