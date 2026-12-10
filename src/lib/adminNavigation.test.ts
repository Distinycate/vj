import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  buildAdminHref,
  buildAdminSubpageHref,
  parseAdminLocationState,
  resolveAdminReturnTarget,
} from './adminNavigation.ts';

test('buildAdminHref encodes section and classroom cleanly', () => {
  assert.equal(buildAdminHref('school-overview'), '/admin');
  assert.equal(buildAdminHref('students'), '/admin?section=students');
  assert.equal(
    buildAdminHref('students', 'room-1'),
    '/admin?section=students&classroom=room-1',
  );
  assert.equal(
    buildAdminHref('school-overview', 'room-1'),
    '/admin?classroom=room-1',
  );
});

test('buildAdminSubpageHref preserves existing query params and attaches origin context', () => {
  assert.equal(
    buildAdminSubpageHref('/admin/cards', 'students', 'room-1'),
    '/admin/cards?from=students&classroom=room-1',
  );
  assert.equal(
    buildAdminSubpageHref('/admin/onet/tv?year=2568', 'onet'),
    '/admin/onet/tv?year=2568&from=onet',
  );
});

test('resolveAdminReturnTarget restores originating section and falls back safely', () => {
  const fromStudents = resolveAdminReturnTarget('?from=students&classroom=room-2');
  assert.equal(fromStudents.section, 'students');
  assert.equal(fromStudents.href, '/admin?section=students&classroom=room-2');
  assert.equal(fromStudents.label, 'รายชื่อนักเรียน');

  const invalid = resolveAdminReturnTarget('?from=unknown-tab', 'onet');
  assert.equal(invalid.section, 'onet');
  assert.equal(invalid.href, '/admin?section=onet');
  assert.equal(invalid.label, 'วิเคราะห์ผล O-NET');
});

test('parseAdminLocationState parses valid section and defaults invalid input', () => {
  assert.deepEqual(parseAdminLocationState('?section=settings&classroom=c1'), {
    section: 'settings',
    classroomId: 'c1',
  });
  assert.deepEqual(parseAdminLocationState('?section=bogus'), {
    section: 'school-overview',
    classroomId: null,
  });
});

test('every admin sub-page and modal provides connected back navigation', () => {
  const adminPage = readFileSync('src/app/admin/page.tsx', 'utf8');
  assert.match(adminPage, /window\.history\.pushState/);
  assert.match(adminPage, /addEventListener\('popstate'/);
  assert.match(adminPage, /handleAdminBack/);

  for (const subpage of [
    'src/app/admin/cards/page.tsx',
    'src/app/admin/worksheets/page.tsx',
    'src/app/admin/external-network/page.tsx',
    'src/app/admin/audit/page.tsx',
  ]) {
    const src = readFileSync(subpage, 'utf8');
    assert.match(src, /<AdminSubpageShell\b/, `${subpage} should use AdminSubpageShell`);
    assert.doesNotMatch(
      src,
      /window\.location\.href\s*=\s*'\/admin'/,
      `${subpage} should not force full page reload to /admin`,
    );
  }

  const teachPage = readFileSync('src/app/admin/teach/page.tsx', 'utf8');
  assert.match(teachPage, /resolveAdminReturnTarget/);
  const deck = readFileSync('src/components/admin/GrammarPresentationDeck.tsx', 'utf8');
  assert.match(deck, /ย้อนกลับหน้าเลือกบท/);
  assert.match(deck, /addEventListener\('popstate'/);

  const onetTv = readFileSync('src/app/admin/onet/tv/page.tsx', 'utf8');
  assert.match(onetTv, /resolveAdminReturnTarget\([^)]*'onet'\)/);

  const profileModal = readFileSync('src/components/admin/IndividualStudentProfile.tsx', 'utf8');
  const editModal = readFileSync('src/components/admin/EditStudentModal.tsx', 'utf8');
  assert.match(profileModal, /ย้อนกลับ/);
  assert.match(editModal, /ย้อนกลับ/);
});
