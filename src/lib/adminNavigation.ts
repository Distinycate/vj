export type AdminSection =
  | 'school-overview'
  | 'overview'
  | 'students'
  | 'weak-words'
  | 'risks'
  | 'onet'
  | 'pre-post'
  | 'teams'
  | 'events'
  | 'term-archive'
  | 'settings';

export const ADMIN_SECTIONS: readonly AdminSection[] = [
  'school-overview',
  'students',
  'overview',
  'weak-words',
  'risks',
  'onet',
  'pre-post',
  'term-archive',
  'events',
  'teams',
  'settings',
] as const;

export const ADMIN_SECTION_LABELS: Record<AdminSection, string> = {
  'school-overview': 'ภาพรวมโรงเรียน',
  students: 'รายชื่อนักเรียน',
  overview: 'สถิติห้องเรียน',
  'weak-words': 'คำศัพท์ที่ตอบผิด',
  risks: 'นักเรียนที่ต้องติดตาม',
  onet: 'วิเคราะห์ผล O-NET',
  'pre-post': 'คะแนนก่อน–หลังเรียน',
  'term-archive': 'ผลย้อนหลังและ ปพ.5',
  events: 'กิจกรรมและแก้ 0/ร',
  teams: 'Team Battle',
  settings: 'ตั้งค่าระบบ',
};

const ADMIN_SECTION_SET = new Set<string>(ADMIN_SECTIONS);

export function isAdminSection(value: string | null | undefined): value is AdminSection {
  return typeof value === 'string' && ADMIN_SECTION_SET.has(value);
}

export function getAdminSectionLabel(section: AdminSection): string {
  return ADMIN_SECTION_LABELS[section] ?? '';
}

export function buildAdminHref(
  section: AdminSection = 'school-overview',
  classroomId?: string | null,
): string {
  const params = new URLSearchParams();
  if (section !== 'school-overview') {
    params.set('section', section);
  }
  const trimmedClassroom = classroomId?.trim();
  if (trimmedClassroom) {
    params.set('classroom', trimmedClassroom);
  }
  const query = params.toString();
  return query ? `/admin?${query}` : '/admin';
}

export function buildAdminSubpageHref(
  href: string,
  fromSection?: AdminSection | null,
  classroomId?: string | null,
): string {
  const [pathname, existingQuery = ''] = href.split('?');
  const params = new URLSearchParams(existingQuery);
  if (fromSection && isAdminSection(fromSection)) {
    params.set('from', fromSection);
  }
  const trimmedClassroom = classroomId?.trim();
  if (trimmedClassroom && !params.has('classroom')) {
    params.set('classroom', trimmedClassroom);
  }
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

export function resolveAdminReturnTarget(
  search: string,
  fallbackSection: AdminSection = 'school-overview',
): { href: string; section: AdminSection; label: string; classroomId: string | null } {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const rawFrom = params.get('from');
  const section: AdminSection = isAdminSection(rawFrom) ? rawFrom : fallbackSection;
  const classroomId = params.get('classroom')?.trim() || null;
  return {
    href: buildAdminHref(section, classroomId),
    section,
    label: getAdminSectionLabel(section),
    classroomId,
  };
}

export function parseAdminLocationState(search: string): {
  section: AdminSection;
  classroomId: string | null;
} {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const rawSection = params.get('section');
  return {
    section: isAdminSection(rawSection) ? rawSection : 'school-overview',
    classroomId: params.get('classroom')?.trim() || null,
  };
}
