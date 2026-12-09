export type WordPronunciationStatus = 'correct' | 'close' | 'needs_practice';

export interface WordPronunciationItem {
  targetWord: string;
  heardWord: string | null;
  status: WordPronunciationStatus;
  score: number;
  tipTh: string | null;
}

export interface RetryWordCoachItem {
  word: string;
  heardWord: string | null;
  score: number;
  tipTh: string;
}

export interface PronunciationEvaluation {
  overallScore: number;
  wordAccuracyScore: number;
  keywordScore: number;
  fluencyScore: number;
  gradeLabelTh: string;
  wordResults: WordPronunciationItem[];
  retryWords: RetryWordCoachItem[];
  summaryTh: string;
}

const CONTRACTION_MAP: Record<string, string> = {
  "i'm": 'i am',
  "you're": 'you are',
  "he's": 'he is',
  "she's": 'she is',
  "it's": 'it is',
  "we're": 'we are',
  "they're": 'they are',
  "don't": 'do not',
  "doesn't": 'does not',
  "didn't": 'did not',
  "can't": 'cannot',
  "won't": 'will not',
  "isn't": 'is not',
  "aren't": 'are not',
  "i'd": 'i would',
  "i'll": 'i will',
  "i've": 'i have',
  "let's": 'let us',
};

const MINIMAL_PAIR_TIPS: Record<string, string> = {
  live: 'ออกเสียงสระสั้น /lɪv/ กระชับ ไม่ลากยาวเป็น leave (/liːv/)',
  leave: 'ออกเสียงสระยาว /liːv/ ยิ้มมุมปากเล็กน้อย',
  ship: 'ออกเสียงสระสั้น /ʃɪp/ ไม่ลากยาวเป็น sheep',
  sheep: 'ออกเสียงสระยาว /ʃiːp/',
  think: 'วางปลายลิ้นเบาๆ ระหว่างฟันบน-ล่างแล้วเป่าลม (/θ/) ไม่เป็น ท (tink)',
  thank: 'แตะปลายลิ้นระหว่างฟันออกเสียง /θ/ ในคำว่า thank (ไม่เป็น tank)',
  three: 'แตะปลายลิ้นระหว่างฟันแล้วต่อเสียง /r/ ห่อลิ้นเบาๆ ใน three',
  very: 'แตะฟันบนที่ริมฝีปากล่างสั่นเบาๆ (/v/) ไม่ใช่ออกเสียง ว (wery)',
  visit: 'เริ่มด้วยเสียง /v/ ฟันบนแตะริมฝีปากล่าง และออกเสียงท้าย -t เบาๆ',
};

export function normalizeSpeechTokens(text: string): string[] {
  let normalized = (text || '').toLowerCase().replace(/[’`]/g, "'");
  for (const [abbr, expanded] of Object.entries(CONTRACTION_MAP)) {
    normalized = normalized.replace(new RegExp(`\\b${abbr}\\b`, 'g'), expanded);
  }
  return normalized
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/-/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j += 1) prev[j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j];
  }
  return prev[b.length];
}

function phoneticKey(word: string): string {
  return word
    .toLowerCase()
    .replace(/^th|th/g, 't')
    .replace(/ph/g, 'f')
    .replace(/v/g, 'w')
    .replace(/r/g, 'l')
    .replace(/(ed|es|s)$/g, '')
    .replace(/[aeiou]+/g, 'a');
}

function similarityScore(target: string, spoken: string): number {
  if (target === spoken) return 100;
  const maxLen = Math.max(target.length, spoken.length);
  if (maxLen === 0) return 0;
  const dist = levenshtein(target, spoken);
  const rawSim = Math.max(0, 1 - dist / maxLen);

  // Detect stem match where final -s/-es/-ed was dropped (very common Thai L1 error)
  if (
    (target.endsWith('ed') && target.slice(0, -2) === spoken) ||
    (target.endsWith('es') && target.slice(0, -2) === spoken) ||
    (target.endsWith('s') && target.slice(0, -1) === spoken)
  ) {
    return 72;
  }

  // Phonetic skeleton match (e.g. think/tink, very/wery, light/right)
  if (target.length >= 3 && phoneticKey(target) === phoneticKey(spoken)) {
    return Math.max(68, Math.round(rawSim * 90));
  }

  return Math.round(rawSim * 100);
}

function buildThaiPronunciationTip(target: string, heard: string | null): string {
  const lower = target.toLowerCase();
  if (MINIMAL_PAIR_TIPS[lower]) {
    return heard
      ? `${MINIMAL_PAIR_TIPS[lower]} (ระบบได้ยินเป็น "${heard}")`
      : MINIMAL_PAIR_TIPS[lower];
  }

  if (lower.includes('th')) {
    return heard
      ? `เน้นเสียง th (/θ/ หรือ /ð/) แตะปลายลิ้นระหว่างฟันเบาๆ ในคำว่า "${target}" (ระบบได้ยินเป็น "${heard}")`
      : `เน้นเสียง th (/θ/ หรือ /ð/) แตะปลายลิ้นระหว่างฟันในคำว่า "${target}"`;
  }
  if (lower.startsWith('v') || lower.includes('v')) {
    return heard
      ? `เน้นเสียง /v/ ฟันบนแตะริมฝีปากล่างในคำว่า "${target}" อย่าออกเป็น ว (ระบบได้ยินเป็น "${heard}")`
      : `เน้นเสียง /v/ ฟันบนแตะริมฝีปากล่างในคำว่า "${target}"`;
  }
  if (lower.endsWith('ed')) {
    return heard
      ? `อย่าลืมออกเสียงท้าย -ed ในคำว่า "${target}" (/t/ หรือ /d/) ให้ชัดเจน (ระบบได้ยินเป็น "${heard}")`
      : `ออกเสียงพยัญชนะท้าย -ed ในคำว่า "${target}" ให้ครบ`;
  }
  if (lower.endsWith('s') && lower.length > 3) {
    return heard
      ? `อย่าลืมเป่าลมเสียงท้าย -s/-z ในคำว่า "${target}" (ระบบได้ยินเป็น "${heard}")`
      : `เป่าลมเสียงท้าย -s ในคำว่า "${target}" ให้ชัดเจน`;
  }
  if (lower.includes('r') || lower.includes('l')) {
    return heard
      ? `แยกเสียง /r/ (ห่อลิ้นไม่แตะเพดาน) กับ /l/ (ปลายลิ้นแตะปุ่มเหงือก) ในคำว่า "${target}" (ระบบได้ยินเป็น "${heard}")`
      : `ออกเสียงคำว่า "${target}" ช้าและชัด แยกเสียง r/l ให้ชัดเจน`;
  }
  if (/[tkdp]$/.test(lower) && lower.length >= 3) {
    return `ปล่อยลมเสียงพยัญชนะท้ายในคำว่า "${target}" เบาๆ ไม่กลืนเสียงท้าย`;
  }
  return heard
    ? `ลองกดฟังเสียงช้า 0.75x แล้วออกเสียงคำว่า "${target}" ซ้ำอีกครั้ง (ระบบได้ยินเป็น "${heard}")`
    : `ยังไม่ได้ยินคำว่า "${target}" ชัดเจน ลองกดฟังต้นแบบแล้วพูดซ้ำช้าๆ`;
}

export function evaluatePronunciation(params: {
  referenceText: string;
  spokenTranscript: string;
  expectedKeywords?: string[];
}): PronunciationEvaluation {
  const refTokens = normalizeSpeechTokens(params.referenceText);
  const spokenTokens = normalizeSpeechTokens(params.spokenTranscript);
  const normalizedSpokenFull = spokenTokens.join(' ');

  if (refTokens.length === 0 || spokenTokens.length === 0) {
    return {
      overallScore: 0,
      wordAccuracyScore: 0,
      keywordScore: 0,
      fluencyScore: 0,
      gradeLabelTh: 'ยังไม่มีเสียงที่วิเคราะห์ได้',
      wordResults: [],
      retryWords: [],
      summaryTh: 'กรุณากดปุ่มพูดตรวจคำอัตโนมัติแล้วพูดให้ชัดเจนก่อนวิเคราะห์ครับ',
    };
  }

  // Greedy windowed matching preserves word order while tolerating insertions/skips
  const usedSpokenIndices = new Set<number>();
  const wordResults: WordPronunciationItem[] = [];

  for (let i = 0; i < refTokens.length; i += 1) {
    const target = refTokens[i];
    let bestIdx = -1;
    let bestScore = -1;

    // Prefer nearby words in sequence, then fall back across transcript
    for (let j = 0; j < spokenTokens.length; j += 1) {
      if (usedSpokenIndices.has(j)) continue;
      const sim = similarityScore(target, spokenTokens[j]);
      const distancePenalty = Math.min(10, Math.abs(j - i) * 1.5);
      const effective = sim - (sim === 100 ? 0 : distancePenalty);
      if (effective > bestScore) {
        bestScore = effective;
        bestIdx = j;
      }
    }

    const rawBest = bestIdx >= 0 ? similarityScore(target, spokenTokens[bestIdx]) : 0;
    let status: WordPronunciationStatus = 'needs_practice';
    let heardWord: string | null = null;
    let finalScore = 0;

    if (bestIdx >= 0 && rawBest >= 90) {
      usedSpokenIndices.add(bestIdx);
      status = 'correct';
      heardWord = spokenTokens[bestIdx];
      finalScore = 100;
    } else if (bestIdx >= 0 && rawBest >= 62) {
      usedSpokenIndices.add(bestIdx);
      status = 'close';
      heardWord = spokenTokens[bestIdx];
      finalScore = rawBest;
    } else {
      status = 'needs_practice';
      heardWord = bestIdx >= 0 && rawBest >= 40 ? spokenTokens[bestIdx] : null;
      finalScore = rawBest >= 40 ? Math.min(45, rawBest) : 0;
    }

    wordResults.push({
      targetWord: target,
      heardWord,
      status,
      score: finalScore,
      tipTh: status === 'correct' ? null : buildThaiPronunciationTip(target, heardWord),
    });
  }

  const wordAccuracyScore = Math.round(
    wordResults.reduce((sum, item) => sum + item.score, 0) / wordResults.length
  );

  // Keyword coverage
  const keywords = (params.expectedKeywords || []).filter(Boolean);
  let keywordScore = wordAccuracyScore;
  if (keywords.length > 0) {
    let matchedKeywords = 0;
    for (const kw of keywords) {
      const kwNorm = normalizeSpeechTokens(kw).join(' ');
      if (kwNorm && normalizedSpokenFull.includes(kwNorm)) {
        matchedKeywords += 1;
      }
    }
    keywordScore = Math.round((matchedKeywords / keywords.length) * 100);
  }

  // Fluency & completeness based on spoken ratio vs target length
  const lengthRatio = Math.min(1, spokenTokens.length / Math.max(1, refTokens.length));
  const correctOrCloseRatio =
    wordResults.filter((w) => w.status !== 'needs_practice').length / wordResults.length;
  const fluencyScore = Math.round((lengthRatio * 0.4 + correctOrCloseRatio * 0.6) * 100);

  const overallScore = Math.round(
    wordAccuracyScore * 0.55 + keywordScore * 0.25 + fluencyScore * 0.2
  );

  // Deduplicated retry words prioritized by lowest score
  const retryMap = new Map<string, RetryWordCoachItem>();
  for (const item of wordResults) {
    if (item.status === 'correct') continue;
    const prev = retryMap.get(item.targetWord);
    if (!prev || item.score < prev.score) {
      retryMap.set(item.targetWord, {
        word: item.targetWord,
        heardWord: item.heardWord,
        score: item.score,
        tipTh: item.tipTh || buildThaiPronunciationTip(item.targetWord, item.heardWord),
      });
    }
  }
  const retryWords = Array.from(retryMap.values())
    .sort((a, b) => a.score - b.score)
    .slice(0, 8);

  let gradeLabelTh = 'ควรฝึกเพิ่มอีกนิด';
  if (overallScore >= 88) gradeLabelTh = 'ยอดเยี่ยม (Native-like Clarity)';
  else if (overallScore >= 75) gradeLabelTh = 'ดีมาก (Clear & Natural)';
  else if (overallScore >= 55) gradeLabelTh = 'พอใช้ (ควรเน้นบางคำ)';

  const summaryTh =
    retryWords.length === 0
      ? 'ออกเสียงชัดเจนครบทุกคำ! ลองเพิ่มความเร็วเป็น 0.95x เพื่อความคล่องแคล่วครับ'
      : `ออกเสียงชัดเจน ${wordResults.filter((w) => w.status === 'correct').length}/${wordResults.length} คำ — แนะนำกดฟังและฝึกซ้ำคำว่า ${retryWords
          .slice(0, 3)
          .map((w) => `"${w.word}"`)
          .join(', ')}`;

  return {
    overallScore,
    wordAccuracyScore,
    keywordScore,
    fluencyScore,
    gradeLabelTh,
    wordResults,
    retryWords,
    summaryTh,
  };
}
