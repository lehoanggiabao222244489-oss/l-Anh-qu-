export type SlideTone = 'ink' | 'ving' | 'tov' | 'both';

export type SlideLayout =
  | 'cover'
  | 'mindmap'
  | 'rules'
  | 'branch'
  | 'compare'
  | 'traps'
  | 'quiz'
  | 'closing';

export interface SlidePoint {
  label: string;
  formula?: string;
  detail: string;
  exampleEn?: string;
  exampleVi?: string;
}

export interface SlideQuizItem {
  id: string;
  sentence: string;
  options: [string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface PresentationSlide {
  id: string;
  number: number;
  shortTitle: string;
  kicker: string;
  title: string;
  subtitle: string;
  tone: SlideTone;
  layout: SlideLayout;
  formulaBanner?: string;
  points?: SlidePoint[];
  comparePairs?: Array<{
    verb: string;
    ving: string;
    tov: string;
  }>;
  quizItems?: SlideQuizItem[];
  takeaway?: string;
  /** Chỉ gồm các câu nói trực tiếp trước lớp, gọn gàng, không thừa thãi */
  mcLines: string[];
}

export const PRESENTATION_GROUP_INFO = {
  className: 'Lớp 10A2',
  schoolName: 'Trường THPT Đinh Tiên Hoàng',
  members: [
    'Lê Hoàng Gia Bảo',
    'Quỳnh Ngân',
    'Hồng Quân',
    'Tuyền',
    'Huỳnh Anh Tuấn',
  ],
} as const;

export const PRESENTATION_SLIDES: PresentationSlide[] = [
  {
    id: 'slide-1',
    number: 1,
    shortTitle: 'Mở màn',
    kicker: `${PRESENTATION_GROUP_INFO.className} · ${PRESENTATION_GROUP_INFO.schoolName}`,
    title: 'Làm chủ V-ing & To-V trong 10 phút',
    subtitle:
      'Tổng hợp trọng tâm ngữ pháp qua sơ đồ tư duy 3 nhánh, 8 động từ đổi nghĩa, 4 bẫy đề thi và mini-game tương tác.',
    tone: 'ink',
    layout: 'cover',
    points: [
      {
        label: 'Sơ đồ 3 nhánh trực quan',
        detail: 'Nhìn một lần nắm gọn toàn bộ cấu trúc V-ing, To-V và nhóm dễ nhầm.',
      },
      {
        label: '8 động từ đổi nghĩa & 4 bẫy thi',
        detail: 'Phân biệt nhanh nghĩa quá khứ / đang làm (V-ing) với tương lai / mục đích (To-V).',
      },
      {
        label: 'Mini-game cùng cả lớp',
        detail: '3 câu trắc nghiệm nhanh ngay trên màn chiếu trước khi làm 25 câu tự chấm.',
      },
    ],
    mcLines: [
      'Xin chào thầy cô và các bạn lớp 10A2, trường THPT Đinh Tiên Hoàng! Nhóm chúng mình gồm 5 thành viên: Lê Hoàng Gia Bảo, Quỳnh Ngân, Hồng Quân, Tuyền và Huỳnh Anh Tuấn.',
      'Hôm nay nhóm xin thuyết trình chuyên đề Ngữ pháp Tiếng Anh: V-ing và To-V — hai dạng động từ xuất hiện rất thường xuyên trong các bài kiểm tra lớp 10 và đề thi THPT.',
      'Trong khoảng 10 phút tới, nhóm sẽ cùng cả lớp đi qua sơ đồ tư duy 3 nhánh, các quy tắc trọng tâm, 8 động từ đổi nghĩa, 4 cái bẫy hay gặp và một mini-game nhỏ. Mời thầy cô và các bạn cùng theo dõi!',
    ],
  },
  {
    id: 'slide-2',
    number: 2,
    shortTitle: 'Sơ đồ tổng quan',
    kicker: 'Bức tranh toàn cảnh',
    title: 'Tư duy 3 nhánh: Nhìn cụm trước, đọc ngữ cảnh',
    subtitle:
      'Gom toàn bộ kiến thức V-ing và To-V vào 3 nhánh rõ ràng để dễ nhớ và áp dụng ngay khi làm bài.',
    tone: 'ink',
    layout: 'mindmap',
    points: [
      {
        label: 'Nhánh trái · V-ing',
        formula: 'Danh động từ & Phân từ',
        detail: 'Quy tắc thêm -ing · Làm chủ ngữ · Sau động từ & giới từ · Tính từ -ing / -ed.',
      },
      {
        label: 'Nhánh phải · To-V',
        formula: 'Nguyên mẫu có to',
        detail: 'Sau động từ & V + O + to V · Chỉ mục đích · Sau tính từ, too / enough · Từ để hỏi.',
      },
      {
        label: 'Nhánh dưới · Giao thoa & Bẫy',
        formula: 'Phân biệt & Né bẫy đề thi',
        detail: '8 động từ đổi nghĩa · Bẫy giới từ "to" & 3 mẫu "used" · V không to & Bị động.',
      },
    ],
    takeaway: 'Nguyên tắc vàng: Luôn nhìn cụm đứng ngay trước chỗ trống và đọc ngữ cảnh cả câu.',
    mcLines: [
      'Nhìn tổng quan, toàn bộ chuyên đề V-ing và To-V chỉ gói gọn trong đúng 3 nhánh lớn trên màn hình.',
      'Nhánh màu xanh bên trái là V-ing, dùng khi gọi tên hoạt động, sau giới từ và làm phân từ. Nhánh màu cam bên phải là To-V, gắn với mục đích, dự định và các cấu trúc sau tính từ. Nhánh màu tím ở dưới là phần giao thoa gồm các động từ đổi nghĩa và những cái bẫy dễ mất điểm.',
      'Các bạn chỉ cần nhớ nguyên tắc vàng: gặp câu chia động từ, hãy nhìn cụm đứng ngay trước chỗ trống rồi đọc ngữ cảnh để chọn đúng nhánh.',
    ],
  },
  {
    id: 'slide-3',
    number: 3,
    shortTitle: 'Chính tả thêm -ing',
    kicker: 'Nhánh V-ing · Phần 1',
    title: '3 quy tắc thêm đuôi -ing không bao giờ sai',
    subtitle: 'Viết đúng chính tả trước khi chia dạng động từ — đặc biệt lưu ý quy tắc gấp đôi phụ âm.',
    tone: 'ving',
    layout: 'rules',
    points: [
      {
        label: '1. Bỏ -e câm cuối từ',
        formula: 'write → writing · make → making',
        detail: 'Giữ nguyên nếu kết thúc bằng -ee hoặc động từ be: see → seeing, agree → agreeing.',
      },
      {
        label: '2. Đổi -ie thành -y',
        formula: 'lie → lying · die → dying · tie → tying',
        detail: 'Nhớ bộ 3 từ quen thuộc: lie (nằm), die (chết), tie (buộc dây).',
      },
      {
        label: '3. Gấp đôi phụ âm cuối',
        formula: 'swim → swimming · begin → beginning',
        detail:
          'Gấp đôi khi 1 âm tiết hoặc trọng âm rơi vào âm cuối (trừ w, x, y). Trọng âm âm 1 không gấp đôi: open → opening.',
      },
    ],
    takeaway: 'Ngoại lệ hay gặp: travel → travelling (Anh-Anh) hoặc traveling (Anh-Mỹ) đều đúng.',
    mcLines: [
      'Đầu tiên là nhánh V-ing với 3 quy tắc chính tả khi thêm đuôi -ing.',
      'Thứ nhất, bỏ e câm cuối từ như write thành writing, nhưng giữ nguyên e nếu tận cùng là ee như see thành seeing. Thứ hai, đổi ie thành y như lie, die, tie thành lying, dying, tying.',
      'Thứ ba, chỉ gấp đôi phụ âm cuối khi từ có 1 âm tiết như swim thành swimming, hoặc có trọng âm ở âm cuối như begin thành beginning. Với những từ nhấn âm đầu như open hay kết thúc bằng w, x, y như fix thì không gấp đôi nhé các bạn.',
    ],
  },
  {
    id: 'slide-4',
    number: 4,
    shortTitle: 'Chức năng V-ing',
    kicker: 'Nhánh V-ing · Phần 2',
    title: '3 vị trí chắc chắn chọn V-ing (Danh động từ)',
    subtitle: 'Nhớ nhóm động từ đi với V-ing, quy tắc sau mọi giới từ và các cụm từ cố định hay ra thi.',
    tone: 'ving',
    layout: 'branch',
    formulaBanner: 'V-ing (Chủ ngữ) + V số ít   |   enjoy / avoid / suggest + V-ing   |   Giới từ + V-ing',
    points: [
      {
        label: 'Làm Chủ ngữ & Bổ ngữ',
        detail: 'Gọi tên hoạt động như danh từ. Khi đứng đầu câu làm chủ ngữ luôn chia động từ số ít.',
        exampleEn: 'Drawing helps me relax after school.',
        exampleVi: 'Vẽ tranh giúp mình thư giãn sau giờ học.',
      },
      {
        label: 'Sau nhóm động từ + V-ing',
        detail: 'enjoy, avoid, finish, mind, keep, suggest, recommend, admit, deny, delay, practise, miss.',
        exampleEn: 'Mai suggested taking the bus to school.',
        exampleVi: 'Mai đề nghị đi xe buýt đến trường.',
      },
      {
        label: 'Sau MỌI giới từ & Cụm cố định',
        detail: 'good at, interested in, without, instead of · spend time, be worth, can’t help, have difficulty.',
        exampleEn: 'We left without making a sound. / This book is worth reading.',
        exampleVi: 'Chúng tôi rời đi không gây tiếng động. / Cuốn sách này đáng đọc.',
      },
    ],
    mcLines: [
      'Tiếp theo là 3 vị trí chắc chắn dùng V-ing.',
      'Một là làm chủ ngữ chỉ hoạt động, ví dụ "Drawing helps me relax" và nhớ chia động từ số ít. Hai là sau nhóm động từ như enjoy, avoid, mind, finish, suggest — ta nói "Mai suggested taking the bus".',
      'Ba là quy tắc dễ ăn điểm nhất: sau mọi giới từ như in, at, of, without, instead of đều dùng V-ing, cùng các cụm cố định hay thi như spend time, be worth và have difficulty.',
    ],
  },
  {
    id: 'slide-5',
    number: 5,
    shortTitle: 'Phân từ & Tính từ',
    kicker: 'Nhánh V-ing · Trọng tâm SGK Lớp 10',
    title: 'Phân từ hiện tại & Tính từ đuôi -ing / -ed',
    subtitle: 'Phân biệt nhanh -ing (bản chất gây cảm xúc) và -ed (cảm nhận của người nghe) — Unit 4 Tiếng Anh 10.',
    tone: 'ving',
    layout: 'branch',
    formulaBanner: '-ing = Bản chất gây ra cảm xúc   ≠   -ed = Cảm xúc con người cảm thấy',
    points: [
      {
        label: 'Tính từ -ing vs. -ed (SGK Lớp 10)',
        detail: 'boring / bored · confusing / confused · exciting / excited · tiring / tired · surprising / surprised.',
        exampleEn: 'The instructions were confusing, so we felt confused.',
        exampleVi: 'Phần hướng dẫn khó hiểu nên chúng mình cảm thấy bối rối.',
      },
      {
        label: 'Rút gọn mệnh đề quan hệ chủ động',
        detail: 'Thay "who / which + V chủ động" bằng V-ing để câu gọn và tự nhiên hơn.',
        exampleEn: 'The girl holding the map is Linh.',
        exampleVi: 'Cô gái đang cầm bản đồ là Linh.',
      },
      {
        label: 'Cụm phân từ đầu câu (cùng chủ ngữ)',
        detail: 'Hai hành động xảy ra đồng thời hoặc nối tiếp bởi cùng một chủ ngữ.',
        exampleEn: 'Walking home from school, Linh found a lost key.',
        exampleVi: 'Khi đang đi bộ từ trường về nhà, Linh nhặt được chiếc chìa khóa bị rơi.',
      },
    ],
    mcLines: [
      'Trong chương trình Tiếng Anh lớp 10 Unit 4, V-ing còn rất hay ra ở phần tính từ đuôi -ing và -ed.',
      'Cách phân biệt cực dễ: đuôi -ing mô tả bản chất gây ra cảm xúc, còn đuôi -ed nói về cảm xúc người đó cảm thấy. Ví dụ: "The instructions were confusing, so we felt confused" — hướng dẫn gây bối rối nên chúng mình cảm thấy bối rối.',
      'Ngoài ra, V-ing còn dùng để rút gọn mệnh đề quan hệ mang nghĩa chủ động, như "The girl holding the map is Linh".',
    ],
  },
  {
    id: 'slide-6',
    number: 6,
    shortTitle: 'Nhánh To-V trọng tâm',
    kicker: 'Nhánh To-V · Nguyên mẫu có to',
    title: '4 cấu trúc To-V xuất hiện dày đặc nhất',
    subtitle: 'Gắn với dự định, yêu cầu, mục đích sử dụng và các mẫu tính từ quen thuộc.',
    tone: 'tov',
    layout: 'branch',
    formulaBanner: 'decide / want + to V   |   V + O + to V   |   in order to V   |   It is + adj + to V',
    points: [
      {
        label: 'Sau động từ & Mẫu V + O + to V',
        detail: 'decide, agree, hope, promise, refuse, manage · ask / tell / advise / remind / encourage + O + to V.',
        exampleEn: 'She decided to join the music club. / The teacher reminded us to review.',
        exampleVi: 'Cô ấy quyết định tham gia câu lạc bộ âm nhạc. / Cô giáo nhắc chúng tôi ôn bài.',
      },
      {
        label: 'Chỉ mục đích & Công dụng (SGK Lớp 10 Unit 5)',
        detail: 'Dùng to V / in order (not) to V. Lưu ý cặp đôi công dụng: be used to V = be used for V-ing.',
        exampleEn: 'This app is used to learn vocabulary / for learning vocabulary.',
        exampleVi: 'Ứng dụng này được dùng để học từ vựng.',
      },
      {
        label: 'Sau tính từ, too / enough & Từ để hỏi',
        detail: 'It is + adj + (for sb) + to V · too + adj + to V · adj + enough + to V · how / what / where + to V.',
        exampleEn: 'It is easy to use this map. / Do you know how to solve this?',
        exampleVi: 'Rất dễ để sử dụng bản đồ này. / Bạn có biết cách giải bài này không?',
      },
    ],
    mcLines: [
      'Sang nhánh thứ hai là To-V — động từ nguyên mẫu có to, thường hướng tới mục đích, kế hoạch và tương lai.',
      'Các bạn cần nắm chắc 4 cấu trúc: sau các động từ như decide, hope, promise; mẫu V + tân ngữ + to V như ask, advise, remind; chỉ mục đích với in order to hoặc công dụng "be used to V" bằng "be used for V-ing" trong Unit 5 Tiếng Anh 10.',
      'Cuối cùng là To-V sau tính từ như "It is easy to use", cấu trúc too...to, enough to và sau từ để hỏi như "how to solve".',
    ],
  },
  {
    id: 'slide-7',
    number: 7,
    shortTitle: '8 động từ đổi nghĩa',
    kicker: 'Nhánh dưới · Trọng tâm phân loại điểm cao',
    title: '8 động từ thay đổi hoàn toàn nghĩa giữa V-ing & To-V',
    subtitle: 'Quy luật chung: V-ing hướng về việc đã làm / đang diễn ra — To-V hướng về việc sắp làm / mục đích.',
    tone: 'both',
    layout: 'compare',
    comparePairs: [
      { verb: 'stop', ving: 'dừng hẳn việc đang làm', tov: 'dừng lại ĐỂ làm việc khác' },
      { verb: 'remember', ving: 'nhớ việc ĐÃ làm (quá khứ)', tov: 'nhớ PHẢI làm (nhiệm vụ)' },
      { verb: 'forget', ving: 'quên ký ức việc ĐÃ làm', tov: 'quên mất KHÔNG làm nhiệm vụ' },
      { verb: 'try', ving: 'thử làm xem kết quả ra sao', tov: 'cố gắng, nỗ lực làm gì' },
      { verb: 'regret', ving: 'hối hận vì việc ĐÃ làm', tov: 'lấy làm tiếc khi SẮP báo tin xấu' },
      { verb: 'mean', ving: 'có nghĩa là, đồng nghĩa với', tov: 'có ý định, cố tình làm gì' },
      { verb: 'go on', ving: 'tiếp tục chính việc đang làm', tov: 'chuyển sang bước / việc mới' },
      { verb: 'need', ving: 'cần ĐƯỢC làm (nghĩa bị động)', tov: 'cần làm gì (nghĩa chủ động)' },
    ],
    takeaway: 'Mở rộng: allow / advise / permit + V-ing (không tân ngữ) ≠ + O + to V (có tân ngữ).',
    mcLines: [
      'Đây là bảng quan trọng nhất giúp lấy điểm cao: 8 động từ đi với cả V-ing lẫn To-V nhưng nghĩa khác hẳn nhau.',
      'Mẹo nhớ nhanh là V-ing gắn với việc đã làm hoặc đang làm, còn To-V gắn với mục đích hoặc việc sắp làm. Ví dụ: "stop smoking" là bỏ hẳn thuốc lá, còn "stop to buy water" là dừng lại để mua nước.',
      'Tương tự, "remember locking" là nhớ đã khóa cửa rồi, còn "remember to lock" là nhớ lát nữa phải khóa. Với "try": try + V-ing là thử làm, try + to V là cố gắng làm. Còn "need + V-ing" mang nghĩa bị động, ví dụ "The bike needs repairing" là chiếc xe cần được sửa.',
    ],
  },
  {
    id: 'slide-8',
    number: 8,
    shortTitle: '4 cái bẫy kinh điển',
    kicker: 'Nhánh dưới · Né bẫy mất điểm oan',
    title: '4 cái bẫy đề thi rất thích gài học sinh',
    subtitle: 'Ghi nhớ 4 khung cảnh báo này giúp tránh hầu hết lỗi sai đáng tiếc khi làm trắc nghiệm.',
    tone: 'both',
    layout: 'traps',
    points: [
      {
        label: 'Bẫy 1 · Chữ "to" là giới từ (+ V-ing)',
        formula: 'look forward to · be used to · object to + V-ing',
        detail: 'Với các cụm này, "to" là giới từ nên bắt buộc chia V-ing, không dùng V nguyên mẫu.',
      },
      {
        label: 'Bẫy 2 · Phân biệt 3 mẫu "used"',
        formula: 'used to V  ≠  be/get used to V-ing  ≠  be used to V',
        detail: 'Đã từng làm (quá khứ) ≠ Đã quen với việc gì ≠ Được dùng để làm gì (công dụng).',
      },
      {
        label: 'Bẫy 3 · Động từ nguyên mẫu KHÔNG to',
        formula: 'make / let + O + V  (bị động: be made to V)',
        detail: 'Sau make, let, had better, would rather là V không to. Riêng bị động "be made" phải thêm to V.',
      },
      {
        label: 'Bẫy 4 · Bị động của V-ing & To-V',
        formula: 'being + V3/ed   |   to be + V3/ed',
        detail: 'Khi chủ ngữ chịu tác động: "I hate being laughed at" · "She expects to be invited".',
      },
    ],
    mcLines: [
      'Để không mất điểm oan, cả lớp cần tránh 4 cái bẫy rất hay gặp trên màn hình.',
      'Bẫy một là chữ "to" đóng vai trò giới từ trong look forward to, be used to, object to — sau chúng phải là V-ing. Bẫy hai là phân biệt 3 mẫu "used": used to V là đã từng làm, be used to V-ing là quen với việc gì, còn be used to V là được dùng để làm gì.',
      'Bẫy ba là sau make và let dùng V không to, nhưng sang bị động "be made" lại phải thêm to V. Cuối cùng là dạng bị động being + V3 và to be + V3 khi chủ ngữ chịu tác động.',
    ],
  },
  {
    id: 'slide-9',
    number: 9,
    shortTitle: 'Mini-Game tại lớp',
    kicker: 'Tương tác nhanh · 3 câu khởi động',
    title: 'Thử phản xạ cùng cả lớp: Chọn V-ing, To-V hay V?',
    subtitle: 'Bấm trực tiếp vào đáp án trên màn chiếu để mở lời giải ngay lập tức.',
    tone: 'ink',
    layout: 'quiz',
    quizItems: [
      {
        id: 'live-q1',
        sentence: 'I look forward to ___ from you soon.',
        options: ['hear', 'hearing', 'to hear'],
        correctIndex: 1,
        explanation: 'Bẫy giới từ "to": look forward to + V-ing → hearing.',
      },
      {
        id: 'live-q2',
        sentence: 'On the way home, he stopped ___ some milk for his sister.',
        options: ['buying', 'buy', 'to buy'],
        correctIndex: 2,
        explanation: 'Dừng lại trên đường ĐỂ làm việc khác → stop + to V (to buy).',
      },
      {
        id: 'live-q3',
        sentence: 'Her funny story made everyone in the room ___.',
        options: ['laugh', 'to laugh', 'laughing'],
        correctIndex: 0,
        explanation: 'Cấu trúc chủ động: make + O + V nguyên mẫu không to → laugh.',
      },
    ],
    mcLines: [
      'Bây giờ mời cả lớp cùng thử phản xạ nhanh với 3 câu hỏi trên màn hình nhé!',
      'Câu 1: "I look forward to ___ from you soon." Các bạn chọn A, B hay C nào? Đáp án đúng là B — hearing, vì "to" ở đây là giới từ.',
      'Câu 2: "On the way home, he stopped ___ some milk." Dừng lại để mua sữa nên mình chọn C — to buy. Và câu 3: "Her funny story made everyone in the room ___." Sau make + tân ngữ dùng động từ nguyên mẫu không to nên đáp án là A — laugh!',
    ],
  },
  {
    id: 'slide-10',
    number: 10,
    shortTitle: 'Tổng kết & Kết bài',
    kicker: `${PRESENTATION_GROUP_INFO.className} · ${PRESENTATION_GROUP_INFO.schoolName}`,
    title: '3 bước vàng khi làm bài tập V-ing & To-V',
    subtitle: 'Áp dụng đúng 3 bước này để tự tin xử lý mọi dạng bài trắc nghiệm, chia động từ và viết lại câu.',
    tone: 'ink',
    layout: 'closing',
    points: [
      {
        label: 'Bước 1 · Nhìn cụm đứng ngay trước',
        detail: 'Xác định là động từ nhóm V-ing, động từ nhóm To-V, giới từ hay make/let (V không to).',
      },
      {
        label: 'Bước 2 · Nếu là từ đổi nghĩa → Đọc ngữ cảnh',
        detail: 'Việc đã làm / đang diễn ra / thử / bị động → V-ing. Việc sắp làm / mục đích / cố gắng → To-V.',
      },
      {
        label: 'Bước 3 · Kiểm tra bẫy "to" & chính tả',
        detail: 'Kiểm tra lại look forward to, 3 mẫu used và quy tắc gấp đôi phụ âm trước khi nộp bài.',
      },
    ],
    takeaway: 'Cảm ơn thầy cô và các bạn lớp 10A2 đã lắng nghe bài thuyết trình của nhóm!',
    mcLines: [
      'Để tổng kết lại, khi gặp bài tập V-ing và To-V, các bạn chỉ cần làm theo 3 bước: Bước 1 nhìn cụm đứng ngay trước chỗ trống; Bước 2 nếu là động từ đổi nghĩa thì đọc ngữ cảnh xem đã làm hay sắp làm; Bước 3 kiểm tra bẫy giới từ "to" và chính tả thêm -ing.',
      'Bài thuyết trình của nhóm gồm 5 thành viên: Lê Hoàng Gia Bảo, Quỳnh Ngân, Hồng Quân, Tuyền và Huỳnh Anh Tuấn đến đây là kết thúc. Xin cảm ơn thầy cô và các bạn lớp 10A2 đã lắng nghe!',
    ],
  },
];
