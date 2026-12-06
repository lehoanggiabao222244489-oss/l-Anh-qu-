import type { ExerciseQuestion, VerbLookupEntry } from '../data/grammarData';

export interface IngTransformResult {
  base: string;
  result: string;
  altResult?: string;
  ruleLabel: string;
  explanation: string;
}

const KEEP_E_VERBS = new Set([
  'be',
  'see',
  'agree',
  'flee',
  'free',
  'knee',
  'pee',
  'tee',
  'dye',
  'eye',
  'singe',
  'age',
]);

const UNSTRESSED_FINAL_SYLLABLE = new Set([
  'open',
  'visit',
  'listen',
  'happen',
  'enter',
  'offer',
  'suffer',
  'differ',
  'answer',
  'follow',
  'borrow',
  'develop',
  'remember',
  'consider',
  'deliver',
  'order',
  'water',
  'cover',
  'discover',
  'wonder',
  'limit',
  'edit',
  'credit',
  'profit',
  'focus',
  'target',
  'market',
  'budget',
  'benefit',
  'iron',
]);

const STRESSED_FINAL_SYLLABLE = new Set([
  'begin',
  'prefer',
  'refer',
  'occur',
  'admit',
  'permit',
  'commit',
  'submit',
  'omit',
  'regret',
  'forget',
  'control',
  'patrol',
  'equip',
  'upset',
  'compel',
  'propel',
  'repel',
  'excel',
  'transfer',
]);

const UK_US_DOUBLE_L = new Set(['travel', 'cancel', 'label', 'model', 'signal', 'marvel', 'quarrel']);

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

function isVowel(ch: string): boolean {
  return VOWELS.has(ch);
}

function countVowelGroups(word: string): number {
  const matches = word.match(/[aeiouy]+/g);
  return matches ? matches.length : 0;
}

/**
 * Computes the English V-ing form of a base verb along with the Vietnamese spelling rule.
 */
export function toIngForm(rawInput: string): IngTransformResult | null {
  const cleaned = rawInput.trim().toLowerCase().replace(/[^a-z]/g, '');
  if (!cleaned) return null;

  // 1. Special UK/US double-L verbs (e.g. travel)
  if (UK_US_DOUBLE_L.has(cleaned)) {
    return {
      base: cleaned,
      result: `${cleaned}ling`,
      altResult: `${cleaned}ing`,
      ruleLabel: 'Trường hợp Anh–Anh & Anh–Mỹ',
      explanation: `Động từ tận cùng "-l" sau một nguyên âm: Anh–Anh gấp đôi "l" (${cleaned}ling), Anh–Mỹ viết một "l" (${cleaned}ing). Cả hai cách viết đều đúng.`,
    };
  }

  // 2. -ie -> -ying (lie, die, tie)
  if (cleaned.endsWith('ie') && cleaned.length >= 3) {
    return {
      base: cleaned,
      result: `${cleaned.slice(0, -2)}ying`,
      ruleLabel: 'Đổi -ie → -y + ing',
      explanation: `Động từ kết thúc bằng "-ie" đổi thành "-y" rồi thêm "-ing" (${cleaned} → ${cleaned.slice(0, -2)}ying).`,
    };
  }

  // 3. Keep -e exceptions (see, be, agree, dye...)
  if (KEEP_E_VERBS.has(cleaned) || cleaned.endsWith('ee') || cleaned.endsWith('ye') || cleaned.endsWith('oe')) {
    return {
      base: cleaned,
      result: `${cleaned}ing`,
      ruleLabel: 'Ngoại lệ giữ nguyên -e',
      explanation: `Với các động từ đặc biệt như ${cleaned} (đuôi -ee, -ye, -oe hoặc "be"), giữ nguyên chữ "e" rồi thêm "-ing".`,
    };
  }

  // 4. Silent -e drop (write -> writing, make -> making)
  if (cleaned.endsWith('e') && cleaned.length >= 3) {
    return {
      base: cleaned,
      result: `${cleaned.slice(0, -1)}ing`,
      ruleLabel: 'Bỏ -e câm cuối + ing',
      explanation: `Động từ kết thúc bằng một chữ "e" câm: bỏ "e" rồi thêm "-ing" (${cleaned} → ${cleaned.slice(0, -1)}ing).`,
    };
  }

  // 5. Ending with -c -> -cking (picnic, panic, traffic)
  if (cleaned.endsWith('c')) {
    return {
      base: cleaned,
      result: `${cleaned}king`,
      ruleLabel: 'Đuôi -c thêm k + ing',
      explanation: `Động từ tận cùng bằng "-c" thêm "k" trước "-ing" để giữ âm /k/ (${cleaned} → ${cleaned}king).`,
    };
  }

  // 6. Never double w, x, y
  const last = cleaned[cleaned.length - 1];
  const prev = cleaned[cleaned.length - 2] ?? '';
  const prev2 = cleaned[cleaned.length - 3] ?? '';

  if ((last === 'w' || last === 'x' || last === 'y') && isVowel(prev)) {
    return {
      base: cleaned,
      result: `${cleaned}ing`,
      ruleLabel: 'Không gấp đôi w, x, y',
      explanation: `Động từ kết thúc bằng "${last}" KHÔNG bao giờ gấp đôi phụ âm cuối — chỉ cần thêm "-ing" (${cleaned} → ${cleaned}ing).`,
    };
  }

  // 7. CVC doubling checks
  const endsWithCvc =
    cleaned.length >= 3 &&
    !isVowel(last) &&
    isVowel(prev) &&
    !isVowel(prev2) &&
    last !== 'w' &&
    last !== 'x' &&
    last !== 'y';

  if (endsWithCvc) {
    if (UNSTRESSED_FINAL_SYLLABLE.has(cleaned)) {
      return {
        base: cleaned,
        result: `${cleaned}ing`,
        ruleLabel: '2+ âm tiết, trọng âm KHÔNG ở âm cuối',
        explanation: `Trọng âm của "${cleaned}" không rơi vào âm tiết cuối nên KHÔNG gấp đôi phụ âm "${last}" (${cleaned} → ${cleaned}ing).`,
      };
    }

    if (STRESSED_FINAL_SYLLABLE.has(cleaned)) {
      return {
        base: cleaned,
        result: `${cleaned}${last}ing`,
        ruleLabel: '2+ âm tiết, trọng âm ở âm cuối → Gấp đôi',
        explanation: `"${cleaned}" có trọng âm rơi vào âm tiết cuối và kết thúc bằng 1 nguyên âm + 1 phụ âm → gấp đôi "${last}" (${cleaned} → ${cleaned}${last}ing).`,
      };
    }

    // Single syllable CVC (run, sit, swim, stop, cut, plan, shop, chat...)
    const vowelGroups = countVowelGroups(cleaned);
    if (vowelGroups === 1) {
      return {
        base: cleaned,
        result: `${cleaned}${last}ing`,
        ruleLabel: '1 âm tiết (Phụ – Nguyên – Phụ âm) → Gấp đôi',
        explanation: `Động từ 1 âm tiết kết thúc bằng 1 nguyên âm ngắn + 1 phụ âm → gấp đôi phụ âm cuối "${last}" rồi thêm "-ing" (${cleaned} → ${cleaned}${last}ing).`,
      };
    }
  }

  // 8. Default rule: simply add -ing
  return {
    base: cleaned,
    result: `${cleaned}ing`,
    ruleLabel: 'Quy tắc chung: Thêm trực tiếp -ing',
    explanation: `Động từ "${cleaned}" không thuộc các trường hợp biến đổi đặc biệt, chỉ cần thêm trực tiếp "-ing" (${cleaned} → ${cleaned}ing).`,
  };
}

/**
 * Normalizes student input for grading (case-insensitive, trims spaces, unifies apostrophes).
 */
export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.?!]+$/g, '');
}

export type AnswerStatus = 'correct' | 'incorrect' | 'empty';

export function checkExerciseAnswer(
  userInput: string | undefined,
  acceptedAnswers: string[]
): AnswerStatus {
  const normalized = normalizeAnswer(userInput ?? '');
  if (!normalized) return 'empty';
  const accepted = acceptedAnswers.map((a) => normalizeAnswer(a));
  return accepted.includes(normalized) ? 'correct' : 'incorrect';
}

export interface GradeSummary {
  correct: number;
  incorrect: number;
  empty: number;
  total: number;
  percentage: number;
}

export function gradeSection(
  questions: ExerciseQuestion[],
  userAnswers: Record<string, string>
): GradeSummary {
  let correct = 0;
  let incorrect = 0;
  let empty = 0;

  for (const q of questions) {
    const status = checkExerciseAnswer(userAnswers[q.id], q.acceptedAnswers);
    if (status === 'correct') correct += 1;
    else if (status === 'incorrect') incorrect += 1;
    else empty += 1;
  }

  const total = questions.length;
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  return { correct, incorrect, empty, total, percentage };
}

/**
 * Filters and ranks dictionary entries by query match on term, formula, summary, or examples.
 */
export function searchVerbDictionary(
  query: string,
  dictionary: VerbLookupEntry[]
): VerbLookupEntry[] {
  const q = normalizeAnswer(query);
  if (!q) return dictionary;

  const scored = dictionary
    .map((entry) => {
      const termLower = entry.term.toLowerCase();
      const formulaLower = entry.formula.toLowerCase();
      const summaryLower = entry.summary.toLowerCase();
      const catLower = entry.categoryLabel.toLowerCase();

      let score = 0;
      if (termLower === q || termLower.split('/').some((part) => part.trim() === q)) {
        score = 100;
      } else if (termLower.startsWith(q)) {
        score = 80;
      } else if (termLower.includes(q)) {
        score = 60;
      } else if (formulaLower.includes(q) || catLower.includes(q)) {
        score = 40;
      } else if (summaryLower.includes(q)) {
        score = 20;
      }
      return { entry, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map((item) => item.entry);
}
