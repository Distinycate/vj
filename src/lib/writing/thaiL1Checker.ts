export type WritingIssueCode =
  | 'MISSING_CAPITAL_OR_PERIOD'
  | 'MISSING_COPULA_BE'
  | 'DOUBLE_CONJUNCTION'
  | 'DESPITE_OF'
  | 'UNCOUNTABLE_PLURAL_OR_A'
  | 'INFORMAL_B2_REGISTER'
  | 'RUN_ON_RISK';

export interface WritingCheckIssue {
  code: WritingIssueCode;
  severity: 'error' | 'warning';
  excerpt: string;
  messageTh: string;
  suggestionTh: string;
}

export interface WritingCheckOptions {
  minWords?: number;
  expectedConnectors?: string[];
  checkHedging?: boolean;
}

export interface WritingEvaluationResult {
  wordCount: number;
  sentenceCount: number;
  passedMinWords: boolean;
  connectorHits: string[];
  hedgingHits: string[];
  issues: WritingCheckIssue[];
  estimatedScorePercent: number;
}

const HEDGING_MARKERS = [
  'may',
  'might',
  'could',
  'tend to',
  'tends to',
  'appear to',
  'appears to',
  'seem to',
  'seems to',
  'likely',
  'unlikely',
  'suggests that',
  'suggest that',
  'potentially',
  'partially',
  'in many cases',
  'often',
];

const PREDICATE_ADJECTIVES =
  'happy|sad|tall|short|hungry|thirsty|tired|busy|ready|late|good|bad|excited|interested|bored|afraid|angry|sick|smart|kind|nice|cold|hot|easy|difficult|important|sure|friendly|delicious|beautiful|expensive|cheap';

const MISSING_BE_REGEX = new RegExp(
  `(?:^|[.!?,;]\\s+|\\b(?:because|that|and|but|so|when|if)\\s+)(I|He|She|It|We|They|You)\\s+(?:(?:very|really|so|quite|too)\\s+)?(${PREDICATE_ADJECTIVES})\\b`,
  'gi',
);

const DOUBLE_ALTHOUGH_BUT_REGEX = /\b(?:although|even\s+though|though)\b[^.!?]*\bbut\b/i;
const DOUBLE_BECAUSE_SO_REGEX =
  /\bbecause\b[^.!?]*?(?:,\s*so\b|\bso\s+(?:I|we|he|she|they|it|you|there|this|that|the|my|our|students|people)\b)(?!\s+that\b)/i;

const DESPITE_OF_REGEX = /\bdespite\s+of\b/i;

const UNCOUNTABLE_REGEX =
  /\b(advices|informations|furnitures|luggages|baggages|equipments|homeworks)\b|\b(?:a|an)\s+(?:advice|information|furniture|luggage|baggage|equipment|homework|news)\b/i;

const INFORMAL_B2_REGEX =
  /\b(don't|can't|won't|isn't|aren't|doesn't|didn't|a lot of|lots of|kids|stuff|gonna|wanna|always|never|everyone knows|obviously)\b/i;

export function analyzeThaiLearnerWriting(
  rawText: string,
  options: WritingCheckOptions = {},
): WritingEvaluationResult {
  const text = rawText.trim();
  const minWords = options.minWords ?? 15;
  const expectedConnectors = options.expectedConnectors ?? [];
  const checkHedging = options.checkHedging ?? false;

  if (!text) {
    return {
      wordCount: 0,
      sentenceCount: 0,
      passedMinWords: false,
      connectorHits: [],
      hedgingHits: [],
      issues: [],
      estimatedScorePercent: 0,
    };
  }

  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentences = text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const sentenceCount = Math.max(sentences.length, 1);
  const passedMinWords = wordCount >= minWords;

  const issues: WritingCheckIssue[] = [];

  // 1. Capitalization & ending punctuation
  if (/^[a-z]/.test(text) || !/[.!?]["']?$/.test(text)) {
    issues.push({
      code: 'MISSING_CAPITAL_OR_PERIOD',
      severity: 'error',
      excerpt: text.length > 48 ? `${text.slice(0, 48)}...` : text,
      messageTh: 'ประโยคควรขึ้นต้นด้วยตัวพิมพ์ใหญ่และลงท้ายด้วยเครื่องหมายวรรคตอน (. ? !)',
      suggestionTh: 'ตรวจสอบตัวอักษรแรกของประโยคและเติมจุด full stop (.) ท้ายประโยคสุดท้าย',
    });
  }

  // 2. Missing copula "be" before adjective (Thai L1 zero-copula transfer)
  const missingBeMatches = Array.from(text.matchAll(MISSING_BE_REGEX));
  if (missingBeMatches.length > 0) {
    const first = missingBeMatches[0][0].trim();
    issues.push({
      code: 'MISSING_COPULA_BE',
      severity: 'error',
      excerpt: first,
      messageTh: 'พบโครงสร้างที่อาจลืมกริยา Verb to be (am/is/are/was/were) หน้าคำคุณศัพท์',
      suggestionTh:
        'ภาษาอังกฤษต้องมี Verb to be คั่นก่อนคำคุณศัพท์ เช่น "I am very happy" หรือ "She is busy"',
    });
  }

  // 3. Double Conjunctions (Although...but / Because...so)
  for (const sentence of sentences) {
    const althoughBut = sentence.match(DOUBLE_ALTHOUGH_BUT_REGEX);
    if (althoughBut) {
      issues.push({
        code: 'DOUBLE_CONJUNCTION',
        severity: 'error',
        excerpt: althoughBut[0].slice(0, 70),
        messageTh: 'ใช้คำเชื่อมซ้อน "Although ... but" ในประโยคเดียวกัน (โครงสร้างแปลตรงจากภาษาไทย "แม้ว่า...แต่")',
        suggestionTh: 'เลือกใช้อย่างใดอย่างหนึ่ง: ตัด "but" ออก หรือตัด "Although" ออกแล้วใช้ ", but"',
      });
      break;
    }
    const becauseSo = sentence.match(DOUBLE_BECAUSE_SO_REGEX);
    if (becauseSo) {
      issues.push({
        code: 'DOUBLE_CONJUNCTION',
        severity: 'error',
        excerpt: becauseSo[0].slice(0, 70),
        messageTh: 'ใช้คำเชื่อมซ้อน "Because ... so" ในประโยคเดียวกัน (โครงสร้างแปลตรงจาก "เพราะว่า...ดังนั้น")',
        suggestionTh: 'เลือกใช้คำเชื่อมเดียว เช่น "Because it rained, I stayed home." หรือ "It rained, so I stayed home."',
      });
      break;
    }
  }

  // 4. "despite of"
  const despiteOf = text.match(DESPITE_OF_REGEX);
  if (despiteOf) {
    issues.push({
      code: 'DESPITE_OF',
      severity: 'error',
      excerpt: despiteOf[0],
      messageTh: 'ห้ามใช้ "despite of" (Despite ไม่ตามด้วย of)',
      suggestionTh: 'ใช้ "despite + คำนาม/V-ing" หรือเปลี่ยนเป็น "in spite of"',
    });
  }

  // 5. Uncountable nouns pluralized or with a/an
  const uncountable = text.match(UNCOUNTABLE_REGEX);
  if (uncountable) {
    issues.push({
      code: 'UNCOUNTABLE_PLURAL_OR_A',
      severity: 'error',
      excerpt: uncountable[0],
      messageTh: `คำนามนับไม่ได้ "${uncountable[0]}" ไม่สามารถเติม -s หรือใช้ a/an นำหน้าได้`,
      suggestionTh: 'ใช้รูปเอกพจน์ไม่เติม s เช่น "some advice", "a piece of information", "useful equipment"',
    });
  }

  // 6. B2 Informal register & lack of hedging
  if (checkHedging) {
    const informalMatch = text.match(INFORMAL_B2_REGEX);
    if (informalMatch) {
      issues.push({
        code: 'INFORMAL_B2_REGISTER',
        severity: 'warning',
        excerpt: informalMatch[0],
        messageTh: `พบภาษาพูด/คำตัดสินแบบเหมารวม ("${informalMatch[0]}") ซึ่งไม่เหมาะกับงานเขียนเชิงวิชาการระดับ B2`,
        suggestionTh:
          'เขียนรูปเต็ม (do not / cannot), ใช้คำทางการ (children / considerable) และใช้ Hedging (tend to / may / often)',
      });
    }
  }

  // 7. Run-on sentence risk
  for (const sentence of sentences) {
    const sWords = sentence.split(/\s+/).filter(Boolean).length;
    if (sWords > 38 && !/[,;:—]/.test(sentence)) {
      issues.push({
        code: 'RUN_ON_RISK',
        severity: 'warning',
        excerpt: `${sentence.slice(0, 60)}...`,
        messageTh: `ประโยคยาวต่อเนื่อง ${sWords} คำโดยไม่มีเครื่องหมายวรรคตอนคั่น เสี่ยงเป็น Run-on Sentence`,
        suggestionTh: 'แบ่งเป็น 2 ประโยค หรือคั่นอนุประโยคด้วยจุลภาค (,) หรือคำเชื่อม (However, Therefore)',
      });
      break;
    }
  }

  const lower = text.toLowerCase();
  const connectorHits = expectedConnectors.filter((conn) =>
    lower.includes(conn.toLowerCase()),
  );
  const hedgingHits = HEDGING_MARKERS.filter((marker) => {
    const escaped = marker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(lower);
  });

  // Deterministic score calculation (0 - 100)
  const wordScore = passedMinWords
    ? 40
    : Math.round((Math.min(wordCount, minWords) / Math.max(minWords, 1)) * 40);

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  const accuracyScore = Math.max(0, 35 - errorCount * 10 - warningCount * 4);

  const connectorScore =
    expectedConnectors.length > 0
      ? Math.round((Math.min(connectorHits.length, 2) / Math.min(expectedConnectors.length, 2)) * 15)
      : 15;

  const hedgingScore = checkHedging
    ? hedgingHits.length >= 2
      ? 10
      : hedgingHits.length === 1
        ? 6
        : 0
    : 10;

  const estimatedScorePercent = Math.min(
    100,
    Math.max(0, wordScore + accuracyScore + connectorScore + hedgingScore),
  );

  return {
    wordCount,
    sentenceCount,
    passedMinWords,
    connectorHits,
    hedgingHits,
    issues,
    estimatedScorePercent,
  };
}
