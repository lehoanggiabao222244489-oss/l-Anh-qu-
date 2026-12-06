export type VerbCategory =
  | 'ving'
  | 'tov'
  | 'both-diff'
  | 'both-same'
  | 'bare'
  | 'prep-to';

export interface BilingualExample {
  en: string;
  highlight: string;
  vi: string;
}

export interface VerbLookupEntry {
  id: string;
  term: string;
  category: VerbCategory;
  categoryLabel: string;
  formula: string;
  summary: string;
  examples: BilingualExample[];
  note?: string;
}

export type MindMapGroup = 'ving' | 'tov' | 'both';

export interface MindMapNode {
  id: string;
  code: string;
  group: MindMapGroup;
  title: string;
  shortHint: string;
  summary: string;
  formula: string;
  keywords: string[];
  examples: BilingualExample[];
  targetTab: 'ving' | 'tov' | 'compare' | 'traps';
  caution?: string;
}

export interface KnowledgeModule {
  id: string;
  number: string;
  group: 'ving' | 'tov';
  title: string;
  formula: string;
  description: string;
  wordBank?: string[];
  examples: BilingualExample[];
  tip?: string;
}

export interface ComparisonRow {
  verb: string;
  vingMeaning: string;
  vingEn: string;
  vingHighlight: string;
  vingVi: string;
  tovMeaning: string;
  tovEn: string;
  tovHighlight: string;
  tovVi: string;
}

export interface TrapCardData {
  id: string;
  number: string;
  title: string;
  formula: string;
  points: { label: string; detail: string }[];
  example: BilingualExample;
}

export type ExerciseMode = 'fill' | 'choice';

export interface ExerciseQuestion {
  id: string;
  promptBefore: string;
  promptCue?: string;
  promptAfter: string;
  errorHighlight?: string;
  mode: ExerciseMode;
  options?: string[];
  acceptedAnswers: string[];
  displayAnswer: string;
  explanation: string;
}

export interface ExerciseSection {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  instruction: string;
  questions: ExerciseQuestion[];
}

export const VERB_DICTIONARY: VerbLookupEntry[] = [
  {
    id: 'enjoy',
    term: 'enjoy / avoid / mind / finish',
    category: 'ving',
    categoryLabel: '+ V-ing',
    formula: 'enjoy / avoid / mind / finish + V-ing',
    summary: 'Nhóm động từ bắt buộc đi với danh động từ V-ing, không dùng to V.',
    examples: [
      {
        en: 'I enjoy listening to music. / Would you mind closing the door?',
        highlight: 'listening',
        vi: 'Mình thích nghe nhạc. / Bạn có phiền đóng cửa không?',
      },
    ],
  },
  {
    id: 'suggest',
    term: 'suggest / recommend',
    category: 'ving',
    categoryLabel: '+ V-ing',
    formula: 'suggest + V-ing  |  suggest (that) + S + (should) + V',
    summary: 'Đề nghị, gợi ý làm gì. Không dùng "suggest sb to do".',
    examples: [
      {
        en: 'Mai suggested taking the bus.',
        highlight: 'taking',
        vi: 'Mai đề nghị đi xe buýt.',
      },
    ],
  },
  {
    id: 'spend',
    term: 'spend time / be worth / it is no use',
    category: 'ving',
    categoryLabel: '+ V-ing (Cụm cố định)',
    formula: 'spend time + V-ing  |  be worth + V-ing  |  have difficulty (in) + V-ing',
    summary: 'Các cụm từ cố định luôn đi trực tiếp với V-ing.',
    examples: [
      {
        en: 'I spent two hours doing homework. / This book is worth reading.',
        highlight: 'doing',
        vi: 'Mình mất hai tiếng làm bài. / Cuốn sách này đáng đọc.',
      },
    ],
  },
  {
    id: 'decide',
    term: 'decide / want / agree / manage / offer',
    category: 'tov',
    categoryLabel: '+ to V',
    formula: 'decide / agree / manage / offer + (not) to V',
    summary: 'Nhóm động từ diễn tả kế hoạch, quyết định, đề nghị hướng tới hành động.',
    examples: [
      {
        en: 'We managed to finish on time. / They decided not to wait.',
        highlight: 'to finish',
        vi: 'Chúng mình xoay xở xong đúng giờ. / Họ quyết định không đợi.',
      },
    ],
  },
  {
    id: 'allow',
    term: 'allow / advise / remind / ask',
    category: 'tov',
    categoryLabel: '+ O + to V (không O → V-ing)',
    formula: 'remind/ask + O + (not) to V  |  allow + V-ing vs allow + O + to V',
    summary: 'Khi có tân ngữ chỉ người phía sau dùng to V; riêng allow/advise không có O dùng V-ing.',
    examples: [
      {
        en: 'They allow visitors to park here. (Không O: They allow parking here.)',
        highlight: 'to park',
        vi: 'Họ cho phép khách đỗ xe ở đây.',
      },
    ],
  },
  {
    id: 'stop',
    term: 'stop',
    category: 'both-diff',
    categoryLabel: 'Cả hai — Đổi nghĩa',
    formula: 'stop + V-ing (ngừng hẳn) ≠ stop + to V (dừng để làm việc khác)',
    summary: 'V-ing là dừng hẳn việc đang làm; to V là tạm dừng để làm một việc khác.',
    examples: [
      {
        en: 'Nina stopped checking her phone. ≠ Nina stopped to check her phone.',
        highlight: 'checking',
        vi: 'Nina không xem điện thoại nữa. ≠ Nina dừng lại để xem điện thoại.',
      },
    ],
  },
  {
    id: 'remember',
    term: 'remember / forget / regret',
    category: 'both-diff',
    categoryLabel: 'Cả hai — Đổi nghĩa',
    formula: '+ V-ing (việc đã làm trong quá khứ) ≠ + to V (việc cần làm / báo tin)',
    summary: 'V-ing hướng về ký ức quá khứ; to V hướng về bổn phận cần làm hoặc thông báo trang trọng.',
    examples: [
      {
        en: 'I remember sending the email. ≠ Remember to send the email.',
        highlight: 'sending',
        vi: 'Mình nhớ đã gửi email rồi. ≠ Nhớ gửi email nhé.',
      },
    ],
  },
  {
    id: 'try',
    term: 'try / mean / go on / need',
    category: 'both-diff',
    categoryLabel: 'Cả hai — Đổi nghĩa',
    formula: 'try V-ing (thử cách) ≠ try to V (cố gắng)  |  Vật + need + V-ing (bị động)',
    summary: 'Đọc ngữ cảnh để phân biệt: thử vs cố gắng; kéo theo vs có ý định; bị động vs chủ động.',
    examples: [
      {
        en: 'Try adding lemon. / The bike needs repairing (= to be repaired).',
        highlight: 'repairing',
        vi: 'Thử thêm chanh xem sao. / Xe đạp cần được sửa.',
      },
    ],
  },
  {
    id: 'used-to',
    term: 'used to / be used to / look forward to',
    category: 'prep-to',
    categoryLabel: 'Bẫy giới từ "to" & 3 mẫu "used"',
    formula: 'used to + V (từng) | be/get used to + V-ing (quen) | be used to + V (được dùng để)',
    summary: 'Phân biệt kỹ chữ "to" là giới từ (look forward to / be used to + V-ing) hay nguyên mẫu.',
    examples: [
      {
        en: 'I used to walk to school, and now I am used to riding a bike.',
        highlight: 'riding',
        vi: 'Mình từng đi bộ tới trường, còn nay mình quen đi xe đạp rồi.',
      },
    ],
  },
  {
    id: 'make-let',
    term: 'make / let / see / hear',
    category: 'bare',
    categoryLabel: '+ V không to (Bare V) / Giác quan',
    formula: 'make/let + O + V (Bị động: be made to V) | see + O + V-ing (đang) / V (trọn vẹn)',
    summary: 'Sau modal, make/let chủ động dùng V không to; sau see/hear chia theo đang diễn ra hay trọn vẹn.',
    examples: [
      {
        en: 'The coach made us run. → We were made to run.',
        highlight: 'to run',
        vi: 'HLV bắt chúng mình chạy. → Chúng mình bị bắt chạy.',
      },
    ],
  },
];

export const MIND_MAP_NODES: MindMapNode[] = [
  // LEFT BRANCH: V-ING (4 ultra-clear branches)
  {
    id: 'mm-ing-1',
    code: 'V1',
    group: 'ving',
    title: 'Quy tắc thêm -ing',
    shortHint: 'bỏ e · ie→y · gấp đôi',
    summary: 'Bốn quy tắc chính tả: bỏ e câm (write→writing, trừ see/be), ie→y (lie→lying), gấp đôi phụ âm (swim→swimming, begin→beginning; không gấp đôi open, fix, play).',
    formula: 'make → making · tie → tying · run → running · open → opening',
    keywords: ['bỏ e câm', 'see → seeing', 'lie → lying', 'begin → beginning', 'travel → travelling/traveling'],
    examples: [
      {
        en: 'The children are running around the yard.',
        highlight: 'running',
        vi: 'Bọn trẻ đang chạy quanh sân.',
      },
    ],
    targetTab: 'ving',
  },
  {
    id: 'mm-ing-2',
    code: 'V2',
    group: 'ving',
    title: 'Làm chủ ngữ & Bổ ngữ',
    shortHint: 'gọi tên hoạt động · chia số ít',
    summary: 'V-ing đóng vai trò danh từ đứng đầu câu gọi tên hoạt động (động từ chính chia số ít) hoặc đứng sau be làm bổ ngữ.',
    formula: 'V-ing (Chủ ngữ) + V số ít  |  My hobby is + V-ing',
    keywords: ['Drawing helps...', 'Eating too much is...', 'not + V-ing'],
    examples: [
      {
        en: 'Drawing helps me relax after class.',
        highlight: 'Drawing',
        vi: 'Vẽ giúp mình thư giãn sau giờ học.',
      },
    ],
    targetTab: 'ving',
  },
  {
    id: 'mm-ing-3',
    code: 'V3',
    group: 'ving',
    title: 'Sau động từ, Giới từ & Cụm cố định',
    shortHint: 'enjoy, avoid, good at, be worth...',
    summary: 'Luôn dùng V-ing sau nhóm động từ (enjoy, avoid, mind, finish, suggest...), ngay sau mọi giới từ và các cụm cố định (spend time, be worth, can’t help, have difficulty).',
    formula: 'enjoy / avoid / mind + V-ing  |  Giới từ + V-ing',
    keywords: ['enjoy', 'avoid', 'mind', 'suggest', 'good at', 'without', 'spend time', 'be worth', 'have difficulty'],
    examples: [
      {
        en: 'Mai suggested taking the bus. / We left without making a sound.',
        highlight: 'taking',
        vi: 'Mai đề nghị đi xe buýt. / Chúng tôi rời đi không gây tiếng động.',
      },
    ],
    targetTab: 'ving',
  },
  {
    id: 'mm-ing-4',
    code: 'V4',
    group: 'ving',
    title: 'Phân từ & Tính từ -ing / -ed',
    shortHint: 'tiếp diễn · rút gọn · gây cảm xúc',
    summary: 'Dùng trong thì tiếp diễn (be + V-ing), rút gọn mệnh đề quan hệ chủ động (the girl holding the map) và tính từ -ing (bản chất gây cảm xúc) vs -ed (cảm xúc của người).',
    formula: 'be + V-ing  |  N + V-ing  |  boring (gây chán) ≠ bored (thấy chán)',
    keywords: ['is singing', 'the girl holding...', 'Walking home, Linh...', 'confusing / confused'],
    examples: [
      {
        en: 'The instructions were confusing, so we felt confused.',
        highlight: 'confusing',
        vi: 'Hướng dẫn khó hiểu nên chúng mình thấy bối rối.',
      },
    ],
    targetTab: 'ving',
  },

  // RIGHT BRANCH: TO-V (4 ultra-clear branches)
  {
    id: 'mm-to-1',
    code: 'T1',
    group: 'tov',
    title: 'Sau động từ & V + O + to V',
    shortHint: 'decide, agree · ask/remind + O + to V',
    summary: 'Đi trực tiếp sau want, decide, agree, manage, offer... hoặc sau tân ngữ của ask, tell, advise, allow, remind. Dạng phủ định đặt "not" trước "to".',
    formula: 'decide + (not) to V  |  remind / allow + O + (not) to V',
    keywords: ['want', 'decide', 'agree', 'manage', 'offer', 'ask/tell/remind + O + to V'],
    examples: [
      {
        en: 'The teacher reminded us not to leave our bags behind.',
        highlight: 'not to leave',
        vi: 'Cô giáo nhắc chúng mình đừng bỏ quên cặp.',
      },
    ],
    targetTab: 'tov',
    caution: 'allow/advise không có O → + V-ing (allow parking); có O → + O + to V (allow visitors to park).',
  },
  {
    id: 'mm-to-2',
    code: 'T2',
    group: 'tov',
    title: 'Chỉ mục đích & Công dụng (SGK 10)',
    shortHint: 'in order to · be used to V / for V-ing',
    summary: 'Dùng to V / in order (not) to V / so as (not) to V trả lời “để làm gì?”. Mô tả công dụng thiết bị (SGK 10 Unit 5): be used to V = be used for V-ing.',
    formula: 'to V / in order (not) to V  |  be used to V = be used for V-ing',
    keywords: ['to catch the bus', 'in order not to...', 'be used to store', 'be used for storing'],
    examples: [
      {
        en: 'I set an alarm to catch the first bus.',
        highlight: 'to catch',
        vi: 'Mình đặt báo thức để kịp chuyến xe buýt đầu tiên.',
      },
    ],
    targetTab: 'tov',
  },
  {
    id: 'mm-to-3',
    code: 'T3',
    group: 'tov',
    title: 'Sau tính từ, too & enough',
    shortHint: 'It is + adj + to V · too...to · enough to',
    summary: 'To V theo sau tính từ cảm xúc/đánh giá (ready, happy, easy), mẫu chủ ngữ giả It is + adj + (for O) + to V, quá...để (too...to) và đủ...để (enough to).',
    formula: 'It is + adj + (for O) + to V  |  too + adj + to V  |  adj + enough + to V',
    keywords: ['ready to go', 'It is easy to...', 'too heavy to carry', 'long enough to reach'],
    examples: [
      {
        en: 'The box is too heavy to carry alone.',
        highlight: 'to carry',
        vi: 'Chiếc hộp quá nặng để bê một mình.',
      },
    ],
    targetTab: 'tov',
  },
  {
    id: 'mm-to-4',
    code: 'T4',
    group: 'tov',
    title: 'Từ để hỏi, Danh từ & It takes',
    shortHint: 'how to V · the first to V · It takes O time to V',
    summary: 'Dùng sau wh-word (what/how/where/whether + to V, không dùng if to V), sau số thứ tự (the first to arrive) và mẫu viết lại câu It takes / It costs.',
    formula: 'how / where + to V  |  It takes/took + O + time + to V',
    keywords: ['how to connect', 'something to eat', 'the first to arrive', 'It took us 10 minutes to find'],
    examples: [
      {
        en: 'It took us ten minutes to find the room.',
        highlight: 'to find',
        vi: 'Chúng mình mất mười phút để tìm ra phòng.',
      },
    ],
    targetTab: 'tov',
  },

  // BOTTOM BRANCH: BOTH & TRAPS (3 ultra-clear branches)
  {
    id: 'mm-both-1',
    code: 'B1',
    group: 'both',
    title: '8 động từ đổi nghĩa',
    shortHint: 'stop · remember · forget · try · regret · mean · go on · need',
    summary: 'Nhận cả V-ing và to V nhưng nghĩa đổi hoàn toàn. Mẹo chung: V-ing hướng về quá khứ / việc đang làm / thử / bị động; to V hướng về tương lai / mục đích / cố gắng.',
    formula: 'stop V-ing (ngừng hẳn) ≠ stop to V (dừng để làm việc khác)',
    keywords: ['stop', 'remember', 'forget', 'try', 'regret', 'mean', 'go on', 'need'],
    examples: [
      {
        en: 'I remember sending the email. ≠ Remember to send the email.',
        highlight: 'sending',
        vi: 'Mình nhớ đã gửi email. ≠ Nhớ gửi email nhé.',
      },
    ],
    targetTab: 'compare',
  },
  {
    id: 'mm-both-2',
    code: 'B2',
    group: 'both',
    title: 'Bẫy giới từ "to" & 3 mẫu "used"',
    shortHint: 'look forward to V-ing · used to V ≠ be used to V-ing',
    summary: 'Đừng thấy "to" là chọn nguyên mẫu! Trong look forward to, object to, be/get used to thì "to" là giới từ nên đi với V-ing.',
    formula: 'used to V (từng) | be/get used to V-ing (quen) | be used to V (được dùng để)',
    keywords: ['look forward to', 'object to', 'used to walk', 'be used to walking', 'be used to open'],
    examples: [
      {
        en: 'I look forward to hearing from you. / Nam is used to standing.',
        highlight: 'hearing',
        vi: 'Mình mong nhận tin từ bạn. / Nam quen đứng rồi.',
      },
    ],
    targetTab: 'traps',
  },
  {
    id: 'mm-both-3',
    code: 'B3',
    group: 'both',
    title: 'V không to, Giác quan & Bị động',
    shortHint: 'make/let + O + V · see/hear · being V3 / to be V3',
    summary: 'Sau modal, make/let chủ động dùng V không to (bị động: be made to V). Động từ giác quan see/hear + O + V-ing (đang) hoặc + V (trọn vẹn).',
    formula: 'make + O + V → be made + to V  |  being V3 / to be V3',
    keywords: ['can/must + V', 'make/let + O + V', 'help + O + (to) V', 'see + O + V-ing/V', 'being interrupted'],
    examples: [
      {
        en: 'The coach made us run. → We were made to run.',
        highlight: 'to run',
        vi: 'HLV bắt chúng mình chạy. → Chúng mình bị bắt chạy.',
      },
    ],
    targetTab: 'traps',
  },
];

export const VING_MODULES: KnowledgeModule[] = [
  {
    id: 'mod-ing-1',
    number: '01',
    group: 'ving',
    title: 'Quy tắc chính tả thêm -ing',
    formula: 'bỏ e câm · ie → y · gấp đôi phụ âm (trừ w, x, y)',
    description:
      'Bỏ -e câm (write→writing, giữ e với see/be). Đổi -ie→-y (lie→lying). Gấp đôi phụ âm cuối khi 1 âm tiết hoặc trọng âm rơi vào âm cuối (swim→swimming, begin→beginning; không gấp đôi open→opening, fix→fixing). Travel: travelling / traveling.',
    examples: [
      {
        en: 'The children are running and tying their shoes.',
        highlight: 'running',
        vi: 'Bọn trẻ đang chạy và buộc dây giày.',
      },
    ],
  },
  {
    id: 'mod-ing-2',
    number: '02',
    group: 'ving',
    title: 'Làm chủ ngữ & Bổ ngữ (Gerund)',
    formula: 'V-ing (Chủ ngữ) + V số ít  |  S + be + V-ing',
    description:
      'Gọi tên một hoạt động như danh từ. Khi làm chủ ngữ luôn chia động từ số ít; phủ định thêm "not" ngay trước V-ing.',
    examples: [
      {
        en: 'Drawing helps me relax. / My hobby is reading comics.',
        highlight: 'Drawing',
        vi: 'Vẽ giúp mình thư giãn. / Sở thích của mình là đọc truyện tranh.',
      },
    ],
  },
  {
    id: 'mod-ing-3',
    number: '03',
    group: 'ving',
    title: 'Sau nhóm động từ bắt buộc + V-ing',
    formula: 'S + V (nhóm V-ing) + (not) V-ing',
    description: 'Các động từ dưới đây luôn đi với V-ing. Riêng suggest còn dùng được suggest (that) + mệnh đề.',
    wordBank: [
      'enjoy',
      'avoid',
      'finish',
      'mind',
      'keep',
      'suggest',
      'recommend',
      'consider',
      'admit',
      'deny',
      'delay',
      'imagine',
      'miss',
      'practise',
      'risk',
      'quit',
    ],
    examples: [
      {
        en: 'Mai suggested taking the bus. / Would you mind closing the door?',
        highlight: 'taking',
        vi: 'Mai đề nghị đi xe buýt. / Bạn có phiền đóng cửa không?',
      },
    ],
  },
  {
    id: 'mod-ing-4',
    number: '04',
    group: 'ving',
    title: 'Sau giới từ & Cụm từ cố định',
    formula: 'Giới từ (in, at, of, without, before, after...) + V-ing',
    description: 'Mọi động từ đứng ngay sau giới từ đều chia V-ing. Thuộc lòng các cụm cố định hay ra thi:',
    wordBank: [
      'good at',
      'interested in',
      'instead of',
      'without',
      'give up',
      'put off',
      'feel like',
      "can't help / stand",
      'go + V-ing',
      'spend/waste time + V-ing',
      'be busy / worth',
      "it's no use",
      'have difficulty (in)',
    ],
    examples: [
      {
        en: 'We left without making a sound. / This book is worth reading.',
        highlight: 'making',
        vi: 'Chúng tôi rời đi không gây tiếng động. / Cuốn sách này đáng đọc.',
      },
    ],
  },
  {
    id: 'mod-ing-5',
    number: '05',
    group: 'ving',
    title: 'Phân từ hiện tại (Present Participle)',
    formula: 'be + V-ing (tiếp diễn)  |  N + V-ing (rút gọn chủ động)',
    description:
      'Dùng trong thì tiếp diễn, rút gọn mệnh đề quan hệ mang nghĩa chủ động, và cụm phân từ đầu câu (phải cùng chủ ngữ với mệnh đề chính).',
    examples: [
      {
        en: 'The girl holding the map is Linh. / Walking home, Linh found a key.',
        highlight: 'holding',
        vi: 'Cô gái đang cầm bản đồ là Linh. / Khi đi bộ về nhà, Linh nhặt được chìa khóa.',
      },
    ],
  },
  {
    id: 'mod-ing-6',
    number: '06',
    group: 'ving',
    title: 'Phân biệt Tính từ đuôi -ing và -ed',
    formula: '-ing (bản chất gây cảm xúc)  ≠  -ed (người cảm thấy)',
    description:
      'Trọng tâm SGK Tiếng Anh 10 (Unit 4): boring/bored, confusing/confused, exciting/excited, tiring/tired, surprising/surprised.',
    examples: [
      {
        en: 'The instructions were confusing, so we felt confused.',
        highlight: 'confusing',
        vi: 'Hướng dẫn khó hiểu nên chúng mình cảm thấy bối rối.',
      },
    ],
  },
];

export const TOV_MODULES: KnowledgeModule[] = [
  {
    id: 'mod-to-1',
    number: '01',
    group: 'tov',
    title: 'Sau nhóm động từ bắt buộc + to V',
    formula: 'S + V (nhóm to V) + (not) to V',
    description: 'Diễn tả ý định, kế hoạch, hứa hẹn, quyết định. Phủ định đặt "not" trước "to".',
    wordBank: [
      'want',
      'hope',
      'plan',
      'decide',
      'agree',
      'promise',
      'refuse',
      'offer',
      'manage',
      'fail',
      'learn',
      'choose',
      'expect',
      'seem',
      'afford',
      'would like',
    ],
    examples: [
      {
        en: 'We managed to finish on time. / They decided not to wait.',
        highlight: 'to finish',
        vi: 'Chúng mình xoay xở xong đúng giờ. / Họ quyết định không đợi.',
      },
    ],
  },
  {
    id: 'mod-to-2',
    number: '02',
    group: 'tov',
    title: 'Động từ + Tân ngữ (O) + to V',
    formula: 'S + V + O + (not) to V',
    description: 'Yêu cầu, nhắc nhở, khuyên bảo hoặc cho phép ai đó làm gì.',
    wordBank: [
      'ask',
      'tell',
      'advise',
      'invite',
      'encourage',
      'allow',
      'remind',
      'expect',
      'want',
      'teach',
      'persuade',
      'force',
    ],
    examples: [
      {
        en: 'The teacher reminded us not to leave our bags behind.',
        highlight: 'not to leave',
        vi: 'Cô giáo nhắc chúng mình đừng bỏ quên cặp.',
      },
    ],
    tip: 'allow / advise không có O → + V-ing (allow parking); có O → + O + to V (allow visitors to park).',
  },
  {
    id: 'mod-to-3',
    number: '03',
    group: 'tov',
    title: 'Chỉ mục đích & Công dụng (SGK 10 Unit 5)',
    formula: 'to V / in order (not) to V  |  be used to V = be used for V-ing',
    description:
      'Trả lời câu hỏi “để làm gì?” (phủ định phải dùng in order not to / so as not to). Dùng be used to V hoặc be used for V-ing để nêu công dụng phát minh.',
    examples: [
      {
        en: 'I set an alarm to catch the bus. / A 3D printer is used to make objects.',
        highlight: 'to catch',
        vi: 'Mình đặt báo thức để kịp xe buýt. / Máy in 3D được dùng để tạo vật thể.',
      },
    ],
  },
  {
    id: 'mod-to-4',
    number: '04',
    group: 'tov',
    title: 'Sau tính từ, với too và enough',
    formula: 'It is + adj + (for O) + to V  |  too + adj + to V  |  adj + enough + to V',
    description:
      'Đi sau tính từ cảm xúc/đánh giá (ready, happy, surprised, easy). Chú ý "enough" đứng sau tính từ nhưng đứng trước danh từ.',
    examples: [
      {
        en: 'The box is too heavy to carry alone. / It is easy to get there by bus.',
        highlight: 'to carry',
        vi: 'Chiếc hộp quá nặng để bê một mình. / Đến đó bằng xe buýt rất dễ.',
      },
    ],
  },
  {
    id: 'mod-to-5',
    number: '05',
    group: 'tov',
    title: 'Sau danh từ, số thứ tự & Từ để hỏi',
    formula: 'the first / only + N + to V  |  what / how / where / whether + to V',
    description:
      'Bổ nghĩa danh từ (a chance to try, something to eat), số thứ tự và từ để hỏi. Lưu ý không dùng "if to V".',
    examples: [
      {
        en: "We don't know where to meet. / She was the first to arrive.",
        highlight: 'where to meet',
        vi: 'Chúng mình không biết gặp ở đâu. / Bạn ấy là người đầu tiên đến.',
      },
    ],
  },
  {
    id: 'mod-to-6',
    number: '06',
    group: 'tov',
    title: 'Mẫu viết lại câu It takes / It costs',
    formula: 'It takes/took + O + time + to V  ↔  S + spend/spent + time + V-ing',
    description:
      'Cặp công thức chuyển đổi quen thuộc nhất giữa To-V và V-ing khi nói về thời gian hoặc chi phí.',
    examples: [
      {
        en: 'It took us ten minutes to find the room. (= We spent ten minutes finding it.)',
        highlight: 'to find',
        vi: 'Chúng mình mất mười phút để tìm ra phòng.',
      },
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    verb: 'stop',
    vingMeaning: 'Ngừng hẳn việc đang làm.',
    vingEn: 'Nina stopped checking her phone.',
    vingHighlight: 'checking',
    vingVi: 'Nina không xem điện thoại nữa.',
    tovMeaning: 'Tạm dừng việc khác để làm việc này.',
    tovEn: 'Nina stopped to check her phone.',
    tovHighlight: 'to check',
    tovVi: 'Nina dừng lại để xem điện thoại.',
  },
  {
    verb: 'remember',
    vingMeaning: 'Nhớ việc đã làm (quá khứ).',
    vingEn: 'I remember sending the email.',
    vingHighlight: 'sending',
    vingVi: 'Mình nhớ đã gửi email rồi.',
    tovMeaning: 'Nhớ phải làm việc cần làm.',
    tovEn: 'Remember to send the email.',
    tovHighlight: 'to send',
    tovVi: 'Nhớ gửi email nhé.',
  },
  {
    verb: 'forget',
    vingMeaning: 'Quên ký ức việc đã xảy ra.',
    vingEn: "I'll never forget seeing snow.",
    vingHighlight: 'seeing',
    vingVi: 'Mình sẽ không quên lần đầu thấy tuyết.',
    tovMeaning: 'Quên nên không làm việc đó.',
    tovEn: 'I forgot to attach the file.',
    tovHighlight: 'to attach',
    tovVi: 'Mình quên đính kèm tệp.',
  },
  {
    verb: 'try',
    vingMeaning: 'Thử một cách xem hiệu quả không.',
    vingEn: 'Try adding a little lemon.',
    vingHighlight: 'adding',
    vingVi: 'Thử thêm chút chanh xem sao.',
    tovMeaning: 'Cố gắng nỗ lực (chưa chắc thành công).',
    tovEn: "I tried to open the jar, but couldn't.",
    tovHighlight: 'to open',
    tovVi: 'Mình cố mở lọ nhưng không được.',
  },
  {
    verb: 'regret',
    vingMeaning: 'Hối tiếc việc đã làm.',
    vingEn: 'I regret interrupting you.',
    vingHighlight: 'interrupting',
    vingVi: 'Mình hối tiếc vì đã ngắt lời bạn.',
    tovMeaning: 'Lấy làm tiếc khi phải báo tin buồn.',
    tovEn: 'We regret to announce the cancellation.',
    tovHighlight: 'to announce',
    tovVi: 'Chúng tôi tiếc phải thông báo việc hủy.',
  },
  {
    verb: 'mean',
    vingMeaning: 'Đồng nghĩa với / kéo theo việc.',
    vingEn: 'This job means working weekends.',
    vingHighlight: 'working',
    vingVi: 'Công việc này đòi hỏi làm cuối tuần.',
    tovMeaning: 'Có ý định, chủ ý làm gì.',
    tovEn: "I didn't mean to sound rude.",
    tovHighlight: 'to sound',
    tovVi: 'Mình không có ý nói thô lỗ.',
  },
  {
    verb: 'go on',
    vingMeaning: 'Tiếp tục làm chính việc đó.',
    vingEn: 'She went on explaining the rule.',
    vingHighlight: 'explaining',
    vingVi: 'Cô ấy tiếp tục giải thích quy tắc.',
    tovMeaning: 'Chuyển sang làm một việc khác.',
    tovEn: 'She went on to give an example.',
    tovHighlight: 'to give',
    tovVi: 'Sau đó cô ấy chuyển sang đưa ví dụ.',
  },
  {
    verb: 'need',
    vingMeaning: 'Chủ ngữ (vật) cần được làm (bị động).',
    vingEn: 'The bike needs repairing.',
    vingHighlight: 'repairing',
    vingVi: 'Xe đạp cần được sửa (= to be repaired).',
    tovMeaning: 'Chủ ngữ (người) cần tự làm.',
    tovEn: 'I need to repair the bike.',
    tovHighlight: 'to repair',
    tovVi: 'Mình cần sửa xe đạp.',
  },
];

export const TRAP_CARDS: TrapCardData[] = [
  {
    id: 'trap-1',
    number: '01',
    title: 'Khi "to" là giới từ → cộng V-ing',
    formula: 'look forward to / object to / be committed to + V-ing',
    points: [
      { label: 'look forward to + V-ing', detail: 'mong đợi làm gì' },
      { label: 'object to / be committed to + V-ing', detail: 'phản đối / cam kết làm gì' },
      { label: 'in addition to / be accustomed to + V-ing', detail: 'ngoài việc / quen với việc' },
    ],
    example: {
      en: 'I look forward to hearing from you soon.',
      highlight: 'hearing',
      vi: 'Mình mong sớm nhận được tin từ bạn.',
    },
  },
  {
    id: 'trap-2',
    number: '02',
    title: 'Phân biệt 3 mẫu cấu trúc có "used"',
    formula: 'used to V  ≠  be/get used to V-ing  ≠  be used to V (bị động)',
    points: [
      { label: 'used to + V', detail: 'đã từng làm trong quá khứ' },
      { label: 'be / get used to + V-ing', detail: 'quen / dần quen với việc gì' },
      { label: 'be used to + V (= for + V-ing)', detail: 'được dùng để làm gì (chủ ngữ là vật)' },
    ],
    example: {
      en: 'I used to walk, now I am used to riding. / This key is used to open the gate.',
      highlight: 'riding',
      vi: 'Mình từng đi bộ, giờ quen đi xe. / Chìa khóa này dùng để mở cổng.',
    },
  },
  {
    id: 'trap-3',
    number: '03',
    title: 'Khi dùng V nguyên mẫu không to (SGK 10 Unit 3)',
    formula: 'Modal + V  |  make/let + O + V (Bị động: be made to V)',
    points: [
      { label: 'can, must, should, will + V', detail: 'sau động từ khuyết thiếu' },
      { label: 'make / let + O + V', detail: 'chủ động không to; bị động → be made to V' },
      { label: 'help + O + (to) V', detail: 'dùng được cả V không to lẫn to V' },
    ],
    example: {
      en: 'The coach made us run. → We were made to run.',
      highlight: 'to run',
      vi: 'HLV bắt chúng mình chạy. → Chúng mình bị bắt chạy.',
    },
  },
  {
    id: 'trap-4',
    number: '04',
    title: 'Động từ giác quan & Bị động / Hoàn thành',
    formula: 'see/hear + O + V-ing (đang) / V (trọn vẹn) | being V3 / to be V3',
    points: [
      { label: 'see / hear / watch + O + V-ing vs V', detail: 'thấy đang diễn ra vs thấy từ đầu đến cuối' },
      { label: 'Bị động & Hoàn thành', detail: 'being done / to be done · having done / to have done' },
      { label: 'Chủ thể của V-ing', detail: 'Do you mind me / my opening the window?' },
    ],
    example: {
      en: 'I saw her crossing the road. / He hates being interrupted.',
      highlight: 'being interrupted',
      vi: 'Mình thấy cô ấy đang qua đường. / Anh ấy ghét bị ngắt lời.',
    },
  },
];

export const EXERCISE_SECTIONS: ExerciseSection[] = [
  {
    id: 'sec-1',
    code: 'Dạng 1',
    title: 'Viết dạng V-ing đúng chính tả',
    shortTitle: '1. Thêm -ing',
    instruction: 'Nhập dạng V-ing đúng quy tắc bỏ e, ie → y, gấp đôi phụ âm.',
    questions: [
      {
        id: 's1-q1',
        promptBefore: 'write',
        promptCue: '→',
        promptAfter: '',
        mode: 'fill',
        acceptedAnswers: ['writing'],
        displayAnswer: 'writing',
        explanation: 'Bỏ -e câm ở cuối rồi thêm -ing (write → writing).',
      },
      {
        id: 's1-q2',
        promptBefore: 'swim',
        promptCue: '→',
        promptAfter: '',
        mode: 'fill',
        acceptedAnswers: ['swimming'],
        displayAnswer: 'swimming',
        explanation: '1 âm tiết tận cùng phụ–nguyên–phụ âm → gấp đôi "m" (swimming).',
      },
      {
        id: 's1-q3',
        promptBefore: 'lie',
        promptCue: '→',
        promptAfter: '',
        mode: 'fill',
        acceptedAnswers: ['lying'],
        displayAnswer: 'lying',
        explanation: 'Đuôi -ie đổi thành -y rồi thêm -ing (lie → lying).',
      },
      {
        id: 's1-q4',
        promptBefore: 'begin',
        promptCue: '→',
        promptAfter: '',
        mode: 'fill',
        acceptedAnswers: ['beginning'],
        displayAnswer: 'beginning',
        explanation: '2 âm tiết trọng âm rơi vào âm cuối (/bɪˈɡɪn/) → gấp đôi "n".',
      },
      {
        id: 's1-q5',
        promptBefore: 'open',
        promptCue: '→',
        promptAfter: '',
        mode: 'fill',
        acceptedAnswers: ['opening'],
        displayAnswer: 'opening',
        explanation: 'Trọng âm rơi vào âm đầu (/ˈəʊpən/) → KHÔNG gấp đôi "n".',
      },
    ],
  },
  {
    id: 'sec-2',
    code: 'Dạng 2',
    title: 'Trắc nghiệm chọn dạng động từ đúng',
    shortTitle: '2. Trắc nghiệm',
    instruction: 'Chọn một đáp án đúng nhất cho mỗi câu.',
    questions: [
      {
        id: 's2-q1',
        promptBefore: 'She avoided',
        promptAfter: 'the wet paint.',
        mode: 'choice',
        options: ['touching', 'to touch', 'touch'],
        acceptedAnswers: ['touching'],
        displayAnswer: 'touching',
        explanation: 'avoid + V-ing (tránh làm gì).',
      },
      {
        id: 's2-q2',
        promptBefore: 'Our team agreed',
        promptAfter: 'after school.',
        mode: 'choice',
        options: ['meeting', 'meet', 'to meet'],
        acceptedAnswers: ['to meet'],
        displayAnswer: 'to meet',
        explanation: 'agree + to V (đồng ý làm gì).',
      },
      {
        id: 's2-q3',
        promptBefore: 'Nam is used to',
        promptAfter: 'on a crowded bus.',
        mode: 'choice',
        options: ['stand', 'standing', 'to stand'],
        acceptedAnswers: ['standing'],
        displayAnswer: 'standing',
        explanation: 'be used to + V-ing = quen với việc gì (“to” là giới từ).',
      },
      {
        id: 's2-q4',
        promptBefore: 'The film was so',
        promptAfter: 'that I fell asleep.',
        mode: 'choice',
        options: ['bored', 'boring', 'bore'],
        acceptedAnswers: ['boring'],
        displayAnswer: 'boring',
        explanation: 'Tính từ -ing mô tả bản chất của bộ phim (gây chán).',
      },
      {
        id: 's2-q5',
        promptBefore: 'Her parents let her',
        promptAfter: 'a music band at school.',
        mode: 'choice',
        options: ['join', 'to join', 'joining'],
        acceptedAnswers: ['join'],
        displayAnswer: 'join',
        explanation: 'SGK Tiếng Anh 10 Unit 3: let + O + V nguyên mẫu không to.',
      },
    ],
  },
  {
    id: 'sec-3',
    code: 'Dạng 3',
    title: 'Chia động từ trong ngoặc',
    shortTitle: '3. Chia động từ',
    instruction: 'Điền V-ing, to V hoặc dạng phủ định not to V.',
    questions: [
      {
        id: 's3-q1',
        promptBefore: 'Mia is interested in',
        promptCue: '(design)',
        promptAfter: 'posters.',
        mode: 'fill',
        acceptedAnswers: ['designing'],
        displayAnswer: 'designing',
        explanation: 'Sau giới từ "in" dùng V-ing.',
      },
      {
        id: 's3-q2',
        promptBefore: 'My friends decided',
        promptCue: '(not / wait)',
        promptAfter: 'any longer.',
        mode: 'fill',
        acceptedAnswers: ['not to wait'],
        displayAnswer: 'not to wait',
        explanation: 'decide + to V; phủ định đặt "not" trước "to": not to wait.',
      },
      {
        id: 's3-q3',
        promptBefore: 'We had difficulty',
        promptCue: '(find)',
        promptAfter: 'the right room.',
        mode: 'fill',
        acceptedAnswers: ['finding'],
        displayAnswer: 'finding',
        explanation: 'Cụm cố định: have difficulty (in) + V-ing.',
      },
      {
        id: 's3-q4',
        promptBefore: "We weren't sure how",
        promptCue: '(connect)',
        promptAfter: 'the speakers.',
        mode: 'fill',
        acceptedAnswers: ['to connect'],
        displayAnswer: 'to connect',
        explanation: 'Sau từ để hỏi (how / what / where) dùng to V.',
      },
      {
        id: 's3-q5',
        promptBefore: "The rope isn't long enough",
        promptCue: '(reach)',
        promptAfter: 'the ground.',
        mode: 'fill',
        acceptedAnswers: ['to reach'],
        displayAnswer: 'to reach',
        explanation: 'Cấu trúc: adj + enough + to V.',
      },
    ],
  },
  {
    id: 'sec-4',
    code: 'Dạng 4',
    title: 'Đọc ngữ cảnh — Động từ đổi nghĩa',
    shortTitle: '4. Đổi nghĩa',
    instruction: 'Đọc trọn câu để chọn V-ing hoặc to V sao cho đúng ý nghĩa.',
    questions: [
      {
        id: 's4-q1',
        promptBefore: 'When the bell rang, the class stopped',
        promptCue: '(talk)',
        promptAfter: 'and listened.',
        mode: 'fill',
        acceptedAnswers: ['talking'],
        displayAnswer: 'talking',
        explanation: 'Ngừng hẳn việc đang nói chuyện → stop + V-ing.',
      },
      {
        id: 's4-q2',
        promptBefore: 'We stopped',
        promptCue: '(take)',
        promptAfter: 'a photo before walking on.',
        mode: 'fill',
        acceptedAnswers: ['to take'],
        displayAnswer: 'to take',
        explanation: 'Tạm dừng đi bộ để chụp ảnh → stop + to V.',
      },
      {
        id: 's4-q3',
        promptBefore: 'Remember',
        promptCue: '(charge)',
        promptAfter: 'your phone tonight, before you go out.',
        mode: 'fill',
        acceptedAnswers: ['to charge'],
        displayAnswer: 'to charge',
        explanation: 'Nhắc nhớ thực hiện việc cần làm → remember + to V.',
      },
      {
        id: 's4-q4',
        promptBefore: 'If the sauce tastes flat, try',
        promptCue: '(add)',
        promptAfter: 'a pinch of salt.',
        mode: 'fill',
        acceptedAnswers: ['adding'],
        displayAnswer: 'adding',
        explanation: 'Thử nghiệm một cách xem có ngon hơn không → try + V-ing.',
      },
      {
        id: 's4-q5',
        promptBefore: 'The zipper needs',
        promptCue: '(replace — dùng mẫu need + V-ing)',
        promptAfter: '.',
        mode: 'fill',
        acceptedAnswers: ['replacing'],
        displayAnswer: 'replacing',
        explanation: 'Vật + need + V-ing mang nghĩa bị động (= needs to be replaced).',
      },
    ],
  },
  {
    id: 'sec-5',
    code: 'Dạng 5',
    title: 'Sửa lỗi sai & Viết lại câu',
    shortTitle: '5. Sửa lỗi & Viết lại',
    instruction: 'Nhập cụm đúng thay cho phần gạch đỏ hoặc hoàn thành câu viết lại.',
    questions: [
      {
        id: 's5-q1',
        promptBefore: "I'm looking forward to",
        errorHighlight: 'hear',
        promptAfter: 'your story.',
        mode: 'fill',
        acceptedAnswers: ['hearing'],
        displayAnswer: 'hearing',
        explanation: '"to" trong look forward to là giới từ → + V-ing.',
      },
      {
        id: 's5-q2',
        promptBefore: 'The guide told us',
        errorHighlight: 'not touch',
        promptAfter: 'the paintings.',
        mode: 'fill',
        acceptedAnswers: ['not to touch'],
        displayAnswer: 'not to touch',
        explanation: 'Cấu trúc: tell + O + not to V.',
      },
      {
        id: 's5-q3',
        promptBefore: 'My parents made me',
        errorHighlight: 'to apologize',
        promptAfter: '.',
        mode: 'fill',
        acceptedAnswers: ['apologize', 'apologise'],
        displayAnswer: 'apologize / apologise',
        explanation: 'Chủ động: make + O + V nguyên mẫu không to.',
      },
      {
        id: 's5-q4',
        promptBefore: 'She spent two hours doing homework. → It took her two hours',
        promptCue: '(động từ)',
        promptAfter: 'homework.',
        mode: 'fill',
        acceptedAnswers: ['to do'],
        displayAnswer: 'to do',
        explanation: 'spend + time + V-ing ↔ It took + O + time + to V.',
      },
      {
        id: 's5-q5',
        promptBefore: 'A tablet is used for taking notes. → A tablet is used',
        promptCue: '(động từ)',
        promptAfter: 'notes.',
        mode: 'fill',
        acceptedAnswers: ['to take'],
        displayAnswer: 'to take',
        explanation: 'SGK 10 Unit 5: be used for + V-ing ↔ be used + to V.',
      },
    ],
  },
];
