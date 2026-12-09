export interface OnetPublicQuestion {
  number: number;
  type: 'single' | 'ordering';
  subLabels?: string[];
  points: number;
}

export interface OnetPublicYearConfig {
  year: number;
  yearAD: number;
  title: string;
  totalQuestions: number;
  totalScore: number;
  pdfCleanUrl: string;
  available: boolean;
  parts: {
    name: string;
    itemsRange: string;
  }[];
  questions: OnetPublicQuestion[];
}

export interface NationalBenchmark {
  year: number;
  academicYearLabel?: string;
  nationalMean: number;
  nationalSd: number;
  nationalMax: number;
  examineesCount?: string;
  source: string;
}

export const NATIONAL_BENCHMARKS: Record<number, NationalBenchmark> = {
  2568: {
    year: 2568,
    academicYearLabel: 'ปีการศึกษา 2567 (สอบ ก.พ. 2568)',
    nationalMean: 30.93,
    nationalSd: 14.5,
    nationalMax: 100.0,
    examineesCount: '~385,000 คน',
    source: 'สทศ. (NIETS)',
  },
  2567: {
    year: 2567,
    academicYearLabel: 'ปีการศึกษา 2566 (สอบ ก.พ. 2567)',
    nationalMean: 31.76,
    nationalSd: 14.47,
    nationalMax: 100.0,
    examineesCount: '395,338 คน',
    source: 'สทศ. (NIETS)',
  },
  2566: {
    year: 2566,
    academicYearLabel: 'ปีการศึกษา 2565 (สอบ ก.พ. 2566)',
    nationalMean: 32.68,
    nationalSd: 14.89,
    nationalMax: 100.0,
    examineesCount: '386,412 คน',
    source: 'สทศ. (NIETS)',
  },
  2565: {
    year: 2565,
    academicYearLabel: 'ปีการศึกษา 2564 (สอบ ก.พ. 2565)',
    nationalMean: 31.11,
    nationalSd: 14.9,
    nationalMax: 100.0,
    examineesCount: '365,229 คน',
    source: 'สทศ. (NIETS)',
  },
  2564: {
    year: 2564,
    academicYearLabel: 'ปีการศึกษา 2563 (สอบ ก.พ. 2564)',
    nationalMean: 34.38,
    nationalSd: 16.2,
    nationalMax: 100.0,
    examineesCount: '372,810 คน',
    source: 'สทศ. (NIETS)',
  },
  2563: {
    year: 2563,
    academicYearLabel: 'ปีการศึกษา 2562 (สอบ ก.พ. 2563)',
    nationalMean: 31.0,
    nationalSd: 15.42,
    nationalMax: 100.0,
    examineesCount: '402,118 คน',
    source: 'สทศ. (NIETS)',
  },
  2562: {
    year: 2562,
    academicYearLabel: 'ปีการศึกษา 2561 (สอบ ก.พ. 2562)',
    nationalMean: 29.45,
    nationalSd: 14.12,
    nationalMax: 100.0,
    examineesCount: '450,210 คน',
    source: 'สทศ. (NIETS)',
  },
  2561: {
    year: 2561,
    academicYearLabel: 'ปีการศึกษา 2560 (สอบ ก.พ. 2561)',
    nationalMean: 30.45,
    nationalSd: 14.8,
    nationalMax: 100.0,
    examineesCount: '468,754 คน',
    source: 'สทศ. (NIETS)',
  },
  2560: {
    year: 2560,
    academicYearLabel: 'ปีการศึกษา 2559 (สอบ ก.พ. 2560)',
    nationalMean: 31.8,
    nationalSd: 15.1,
    nationalMax: 100.0,
    examineesCount: '480,120 คน',
    source: 'สทศ. (NIETS)',
  },
  2559: {
    year: 2559,
    academicYearLabel: 'ปีการศึกษา 2558 (สอบ ก.พ. 2559)',
    nationalMean: 30.62,
    nationalSd: 14.75,
    nationalMax: 100.0,
    examineesCount: '495,200 คน',
    source: 'สทศ. (NIETS)',
  },
};

export const ONET_YEARS_SUMMARY = [
  { year: 2568, title: 'O-NET ภาษาอังกฤษ ม.3 ปีการศึกษา 2568', totalQuestions: 32, available: true, pdfUrl: '/pdf/onet/onet-m3-2568-clean.pdf' },
  { year: 2567, title: 'O-NET ภาษาอังกฤษ ม.3 ปีการศึกษา 2567', totalQuestions: 32, available: true, pdfUrl: '/pdf/onet/onet-m3-2567-clean.pdf' },
  { year: 2566, title: 'O-NET ภาษาอังกฤษ ม.3 ปีการศึกษา 2566', totalQuestions: 32, available: true, pdfUrl: '/pdf/onet/onet-m3-2566-clean.pdf' },
  { year: 2565, title: 'O-NET ภาษาอังกฤษ ม.3 ปีการศึกษา 2565', totalQuestions: 32, available: true, pdfUrl: '/pdf/onet/onet-m3-2565-clean.pdf' },
  { year: 2564, title: 'O-NET ภาษาอังกฤษ ม.3 ปีการศึกษา 2564', totalQuestions: 32, available: true, pdfUrl: '/pdf/onet/onet-m3-2564-clean.pdf' },
  { year: 2563, title: 'O-NET ภาษาอังกฤษ ม.3 ปีการศึกษา 2563', totalQuestions: 40, available: true, pdfUrl: '/pdf/onet/onet-m3-2563-clean.pdf' },
  { year: 2562, title: 'O-NET ภาษาอังกฤษ ม.3 ปีการศึกษา 2562', totalQuestions: 50, available: true, pdfUrl: '/pdf/onet/onet-m3-2562-clean.pdf' },
  { year: 2561, title: 'O-NET ภาษาอังกฤษ ม.3 ปีการศึกษา 2561', totalQuestions: 50, available: true, pdfUrl: '/pdf/onet/onet-m3-2561-clean.pdf' },
  { year: 2560, title: 'O-NET ภาษาอังกฤษ ม.3 ปีการศึกษา 2560', totalQuestions: 50, available: true, pdfUrl: '/pdf/onet/onet-m3-2560-clean.pdf' },
  { year: 2559, title: 'O-NET ภาษาอังกฤษ ม.3 ปีการศึกษา 2559', totalQuestions: 50, available: true, pdfUrl: '/pdf/onet/onet-m3-2559-clean.pdf' },
];

function buildPublicQuestions(total: number, points: number, orderingItem?: number): OnetPublicQuestion[] {
  return Array.from({ length: total }, (_, idx) => {
    const number = idx + 1;
    if (orderingItem && number === orderingItem) {
      return {
        number,
        type: 'ordering',
        subLabels: ['ภาพ (1)', 'ภาพ (2)', 'ภาพ (3)', 'ภาพ (4)', 'ภาพ (5)', 'ภาพ (6)'],
        points,
      };
    }
    return { number, type: 'single', points };
  });
}

const PUBLIC_YEAR_META: Record<number, OnetPublicYearConfig> = {
  2568: {
    year: 2568,
    yearAD: 2025,
    title: 'O-NET ภาษาอังกฤษ ม.3 (ปีการศึกษา 2568)',
    totalQuestions: 32,
    totalScore: 100,
    pdfCleanUrl: '/pdf/onet/onet-m3-2568-clean.pdf',
    available: true,
    parts: [
      { name: 'Part 1: Listening & Speaking', itemsRange: 'ข้อ 1 - 9' },
      { name: 'Part 2: Reading & Ordering', itemsRange: 'ข้อ 10 - 23' },
      { name: 'Part 3: Writing & Language Use', itemsRange: 'ข้อ 24 - 32' },
    ],
    questions: buildPublicQuestions(32, 3.125, 10),
  },
  2567: {
    year: 2567,
    yearAD: 2024,
    title: 'O-NET ภาษาอังกฤษ ม.3 (ปีการศึกษา 2567)',
    totalQuestions: 32,
    totalScore: 100,
    pdfCleanUrl: '/pdf/onet/onet-m3-2567-clean.pdf',
    available: true,
    parts: [
      { name: 'Part 1: Listening & Speaking', itemsRange: 'ข้อ 1 - 9' },
      { name: 'Part 2: Reading & Instructions', itemsRange: 'ข้อ 10 - 23' },
      { name: 'Part 3: Writing & Language Use', itemsRange: 'ข้อ 24 - 32' },
    ],
    questions: buildPublicQuestions(32, 3.125),
  },
  2566: {
    year: 2566,
    yearAD: 2023,
    title: 'O-NET ภาษาอังกฤษ ม.3 (ปีการศึกษา 2566)',
    totalQuestions: 32,
    totalScore: 100,
    pdfCleanUrl: '/pdf/onet/onet-m3-2566-clean.pdf',
    available: true,
    parts: [
      { name: 'Part 1: Listening & Speaking', itemsRange: 'ข้อ 1 - 9' },
      { name: 'Part 2: Reading', itemsRange: 'ข้อ 10 - 23' },
      { name: 'Part 3: Writing & Language Use', itemsRange: 'ข้อ 24 - 32' },
    ],
    questions: buildPublicQuestions(32, 3.125),
  },
  2565: {
    year: 2565,
    yearAD: 2022,
    title: 'O-NET ภาษาอังกฤษ ม.3 (ปีการศึกษา 2565)',
    totalQuestions: 32,
    totalScore: 100,
    pdfCleanUrl: '/pdf/onet/onet-m3-2565-clean.pdf',
    available: true,
    parts: [
      { name: 'Part 1: Listening & Speaking', itemsRange: 'ข้อ 1 - 9' },
      { name: 'Part 2: Reading', itemsRange: 'ข้อ 10 - 23' },
      { name: 'Part 3: Writing & Language Use', itemsRange: 'ข้อ 24 - 32' },
    ],
    questions: buildPublicQuestions(32, 3.125),
  },
  2564: {
    year: 2564,
    yearAD: 2021,
    title: 'O-NET ภาษาอังกฤษ ม.3 (ปีการศึกษา 2564)',
    totalQuestions: 32,
    totalScore: 100,
    pdfCleanUrl: '/pdf/onet/onet-m3-2564-clean.pdf',
    available: true,
    parts: [
      { name: 'Part 1: Listening & Speaking', itemsRange: 'ข้อ 1 - 9' },
      { name: 'Part 2: Reading', itemsRange: 'ข้อ 10 - 23' },
      { name: 'Part 3: Writing & Language Use', itemsRange: 'ข้อ 24 - 32' },
    ],
    questions: buildPublicQuestions(32, 3.125),
  },
  2563: {
    year: 2563,
    yearAD: 2020,
    title: 'O-NET ภาษาอังกฤษ ม.3 (ปีการศึกษา 2563)',
    totalQuestions: 40,
    totalScore: 100,
    pdfCleanUrl: '/pdf/onet/onet-m3-2563-clean.pdf',
    available: true,
    parts: [
      { name: 'Part 1: Listening & Speaking', itemsRange: 'ข้อ 1 - 12' },
      { name: 'Part 2: Reading', itemsRange: 'ข้อ 13 - 28' },
      { name: 'Part 3: Writing & Language Use', itemsRange: 'ข้อ 29 - 40' },
    ],
    questions: buildPublicQuestions(40, 2.5),
  },
  2562: {
    year: 2562,
    yearAD: 2019,
    title: 'O-NET ภาษาอังกฤษ ม.3 (ปีการศึกษา 2562)',
    totalQuestions: 50,
    totalScore: 100,
    pdfCleanUrl: '/pdf/onet/onet-m3-2562-clean.pdf',
    available: true,
    parts: [
      { name: 'Part 1: Listening & Speaking', itemsRange: 'ข้อ 1 - 15' },
      { name: 'Part 2: Reading', itemsRange: 'ข้อ 16 - 35' },
      { name: 'Part 3: Writing & Language Use', itemsRange: 'ข้อ 36 - 50' },
    ],
    questions: buildPublicQuestions(50, 2),
  },
  2561: {
    year: 2561,
    yearAD: 2018,
    title: 'O-NET ภาษาอังกฤษ ม.3 (ปีการศึกษา 2561)',
    totalQuestions: 50,
    totalScore: 100,
    pdfCleanUrl: '/pdf/onet/onet-m3-2561-clean.pdf',
    available: true,
    parts: [
      { name: 'Part 1: Listening & Speaking', itemsRange: 'ข้อ 1 - 15' },
      { name: 'Part 2: Reading', itemsRange: 'ข้อ 16 - 35' },
      { name: 'Part 3: Writing & Language Use', itemsRange: 'ข้อ 36 - 50' },
    ],
    questions: buildPublicQuestions(50, 2),
  },
  2560: {
    year: 2560,
    yearAD: 2017,
    title: 'O-NET ภาษาอังกฤษ ม.3 (ปีการศึกษา 2560)',
    totalQuestions: 50,
    totalScore: 100,
    pdfCleanUrl: '/pdf/onet/onet-m3-2560-clean.pdf',
    available: true,
    parts: [
      { name: 'Part 1: Listening & Speaking', itemsRange: 'ข้อ 1 - 18' },
      { name: 'Part 2: Reading', itemsRange: 'ข้อ 19 - 36' },
      { name: 'Part 3: Writing & Language Use', itemsRange: 'ข้อ 37 - 50' },
    ],
    questions: buildPublicQuestions(50, 2),
  },
  2559: {
    year: 2559,
    yearAD: 2016,
    title: 'O-NET ภาษาอังกฤษ ม.3 (ปีการศึกษา 2559)',
    totalQuestions: 50,
    totalScore: 100,
    pdfCleanUrl: '/pdf/onet/onet-m3-2559-clean.pdf',
    available: true,
    parts: [
      { name: 'Part 1: Listening & Speaking', itemsRange: 'ข้อ 1 - 15' },
      { name: 'Part 2: Writing & Language Use', itemsRange: 'ข้อ 16 - 30' },
      { name: 'Part 3: Reading', itemsRange: 'ข้อ 31 - 50' },
    ],
    questions: buildPublicQuestions(50, 2),
  },
};

export function getOnetPublicYearConfig(year: number | string): OnetPublicYearConfig | null {
  return PUBLIC_YEAR_META[Number(year)] ?? null;
}
