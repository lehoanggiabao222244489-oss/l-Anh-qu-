import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Maximize2,
  Mic,
  Minimize2,
  RotateCcw,
  Users,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import {
  PRESENTATION_GROUP_INFO,
  PRESENTATION_SLIDES,
  type PresentationSlide,
  type SlideTone,
} from '../data/presentationSlides';
import {
  buildFullMcScriptText,
  clampSlideIndex,
  getSlideProgressPercent,
} from '../utils/presentationEngine';

interface PresentationModeProps {
  onClose: () => void;
  onJumpToPractice: () => void;
}

const TONE_ACCENTS: Record<
  SlideTone,
  { kicker: string; formulaBg: string; cardBorder: string; softBg: string }
> = {
  ink: {
    kicker: 'text-[#0D7A66]',
    formulaBg: 'bg-[#EBF7F4] border-[#BCE3D8] text-[#0F3D3E]',
    cardBorder: 'border-[#D7E6E3]',
    softBg: 'bg-[#F5FBF9]',
  },
  ving: {
    kicker: 'text-[#0B735F]',
    formulaBg: 'bg-[#E6F8F2] border-[#B2E4D4] text-[#0A6252]',
    cardBorder: 'border-[#C6E5DB]',
    softBg: 'bg-[#F3FBF8]',
  },
  tov: {
    kicker: 'text-[#B45309]',
    formulaBg: 'bg-[#FEF6E8] border-[#F6D5A7] text-[#9A3412]',
    cardBorder: 'border-[#F2D9B8]',
    softBg: 'bg-[#FFFBF4]',
  },
  both: {
    kicker: 'text-[#4338CA]',
    formulaBg: 'bg-[#EEF2FF] border-[#C7D2FE] text-[#3730A3]',
    cardBorder: 'border-[#D4DCFA]',
    softBg: 'bg-[#F7F9FF]',
  },
};

const MC_FONT_CLASSES = [
  'text-[15px] leading-[1.65]',
  'text-[17px] leading-[1.7]',
  'text-[19.5px] leading-[1.72]',
];

export function PresentationMode({ onClose, onJumpToPractice }: PresentationModeProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  // Lời dẫn chỉ được kích hoạt khi bấm vào nút "Lời dẫn"
  const [showMcPanel, setShowMcPanel] = useState(false);
  const [mcFontLevel, setMcFontLevel] = useState<0 | 1 | 2>(1);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFullScript, setShowFullScript] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [quizSelections, setQuizSelections] = useState<Record<string, number>>({});

  const stageRootRef = useRef<HTMLDivElement | null>(null);
  const stageScrollRef = useRef<HTMLDivElement | null>(null);
  const slideContentRef = useRef<HTMLDivElement | null>(null);

  const totalSlides = PRESENTATION_SLIDES.length;
  const currentSlide: PresentationSlide =
    PRESENTATION_SLIDES[clampSlideIndex(slideIndex, totalSlides)];
  const accent = TONE_ACCENTS[currentSlide.tone];
  const progressPercent = getSlideProgressPercent(slideIndex, totalSlides);

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      stopSpeech();
      setSlideIndex(clampSlideIndex(nextIdx, totalSlides));
      setActiveLineIdx(0);
    },
    [stopSpeech, totalSlides]
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      stopSpeech();
    };
  }, [stopSpeech]);

  // Reset scroll & play orchestrated Anime.js entrance when slide changes
  useEffect(() => {
    if (stageScrollRef.current) {
      stageScrollRef.current.scrollTop = 0;
    }
    const container = slideContentRef.current;
    if (!container) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const targets = container.querySelectorAll('[data-slide-anim]');
    if (targets.length === 0) return;

    const anim = animate(targets, {
      opacity: [0, 1],
      translateY: [12, 0],
      duration: 360,
      delay: stagger(50),
      ease: 'outExpo',
    });

    return () => {
      anim.cancel();
    };
  }, [slideIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'Escape') {
        if (showFullScript) {
          setShowFullScript(false);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goToSlide(slideIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goToSlide(slideIndex - 1);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setShowMcPanel((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goToSlide, onClose, showFullScript, slideIndex]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageRootRef.current?.requestFullscreen) {
        await stageRootRef.current.requestFullscreen();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial inside sandboxed iframes
    }
  };

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(currentSlide.mcLines.join(' '));
    utterance.lang = 'vi-VN';
    utterance.rate = 0.98;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.cancel();
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyFullScript = async () => {
    const text = buildFullMcScriptText(PRESENTATION_SLIDES);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedScript(true);
      window.setTimeout(() => setCopiedScript(false), 2200);
    } catch {
      setCopiedScript(false);
    }
  };

  const renderSlideBody = (slide: PresentationSlide) => {
    switch (slide.layout) {
      case 'cover':
        return (
          <div className="w-full flex flex-col gap-5">
            <div className="space-y-3.5">
              <p data-slide-anim className="text-sm font-bold text-[#0D7A66]">
                {slide.kicker}
              </p>
              <h2
                data-slide-anim
                className="font-display text-3xl sm:text-4xl xl:text-[3rem] font-bold text-[#0F3D3E] leading-[1.12] max-w-[20ch]"
              >
                Làm chủ <span className="text-[#0D7A66] whitespace-nowrap">V-ing</span> &amp;{' '}
                <span className="text-[#D97706] whitespace-nowrap">To-V</span> trong 10 phút
              </h2>
              <p
                data-slide-anim
                className="text-base sm:text-[17px] text-[#415C5E] max-w-[58ch] leading-relaxed"
              >
                {slide.subtitle}
              </p>
            </div>

            {/* Class & 5 Group Members Card */}
            <div
              data-slide-anim
              className="rounded-2xl border border-[#C6E5DB] bg-[#F2FBF8] px-5 py-4 space-y-2"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-[#0B6655]">
                <Users className="w-4 h-4 shrink-0" />
                <span>
                  Nhóm thực hiện (5 thành viên) — {PRESENTATION_GROUP_INFO.className},{' '}
                  {PRESENTATION_GROUP_INFO.schoolName}
                </span>
              </div>
              <p className="text-sm sm:text-[15.5px] font-semibold text-[#112A2C] leading-relaxed">
                {PRESENTATION_GROUP_INFO.members.join('  ·  ')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {slide.points?.map((pt, idx) => (
                <div
                  key={pt.label}
                  data-slide-anim
                  className="rounded-2xl border border-[#DCE8E5] bg-[#FAFCFB] p-4 space-y-1"
                >
                  <span className="font-mono text-xs font-bold text-[#0D7A66]">0{idx + 1}</span>
                  <p className="text-sm font-bold text-[#0F3D3E]">{pt.label}</p>
                  <p className="text-xs sm:text-[13px] text-[#4C6466] leading-relaxed">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'mindmap':
        return (
          <div className="w-full flex flex-col gap-4">
            <div className="space-y-1.5">
              <p data-slide-anim className={`text-sm font-bold ${accent.kicker}`}>
                {slide.kicker}
              </p>
              <h2
                data-slide-anim
                className="font-display text-2xl sm:text-3xl xl:text-4xl font-bold text-[#0F3D3E] leading-tight"
              >
                {slide.title}
              </h2>
              <p data-slide-anim className="text-sm sm:text-base text-[#4C6466]">
                {slide.subtitle}
              </p>
            </div>

            <div data-slide-anim className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              {slide.points?.map((pt, idx) => {
                const styles = [
                  'bg-[#EBF9F4] border-[#B6E2D3] text-[#0A6655]',
                  'bg-[#FFF6E8] border-[#F6D3A3] text-[#A2410B]',
                  'bg-[#EFF2FF] border-[#C7D2FE] text-[#3730A3]',
                ][idx];
                return (
                  <div
                    key={pt.label}
                    className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-2.5 ${styles}`}
                  >
                    <div>
                      <p className="text-base font-bold">{pt.label}</p>
                      {pt.formula && (
                        <p className="mt-0.5 font-mono text-xs opacity-90">{pt.formula}</p>
                      )}
                    </div>
                    <p className="text-xs sm:text-[14px] text-[#1D393B] leading-relaxed bg-white rounded-xl p-3.5 border border-white/80">
                      {pt.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            {slide.takeaway && (
              <div
                data-slide-anim
                className="rounded-xl bg-[#EBF7F4] border border-[#BBE2D6] text-[#0F3D3E] px-4 py-3 text-sm font-semibold"
              >
                {slide.takeaway}
              </div>
            )}
          </div>
        );

      case 'rules':
        return (
          <div className="w-full flex flex-col gap-4">
            <div className="space-y-1.5">
              <p data-slide-anim className={`text-sm font-bold ${accent.kicker}`}>
                {slide.kicker}
              </p>
              <h2
                data-slide-anim
                className="font-display text-2xl sm:text-3xl xl:text-4xl font-bold text-[#0F3D3E] leading-tight"
              >
                {slide.title}
              </h2>
              <p data-slide-anim className="text-sm sm:text-base text-[#4C6466]">
                {slide.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {slide.points?.map((pt) => (
                <div
                  key={pt.label}
                  data-slide-anim
                  className="rounded-2xl border border-[#C6E5DB] bg-[#F5FBF9] p-4 sm:p-5 space-y-2.5"
                >
                  <h3 className="text-base font-bold text-[#0F3D3E]">{pt.label}</h3>
                  {pt.formula && (
                    <p className="font-mono text-xs sm:text-[13px] font-semibold px-3 py-2 rounded-lg bg-white text-[#0A6655] border border-[#BFE5D8]">
                      {pt.formula}
                    </p>
                  )}
                  <p className="text-xs sm:text-sm text-[#314B4D] leading-relaxed">{pt.detail}</p>
                </div>
              ))}
            </div>

            {slide.takeaway && (
              <p
                data-slide-anim
                className="rounded-xl bg-[#FFFBF2] border border-[#F2DFB8] px-4 py-2.5 text-xs sm:text-sm text-[#3F3420]"
              >
                <strong className="text-[#9A3412]">Lưu ý: </strong>
                {slide.takeaway}
              </p>
            )}
          </div>
        );

      case 'branch':
        return (
          <div className="w-full flex flex-col gap-3.5">
            <div className="space-y-1.5">
              <p data-slide-anim className={`text-sm font-bold ${accent.kicker}`}>
                {slide.kicker}
              </p>
              <h2
                data-slide-anim
                className="font-display text-2xl sm:text-3xl xl:text-[2.1rem] font-bold text-[#0F3D3E] leading-tight"
              >
                {slide.title}
              </h2>
              {slide.formulaBanner && (
                <div
                  data-slide-anim
                  className={`px-3.5 py-2 rounded-xl border font-mono text-xs sm:text-[13px] font-semibold ${accent.formulaBg}`}
                >
                  {slide.formulaBanner}
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              {slide.points?.map((pt) => (
                <div
                  key={pt.label}
                  data-slide-anim
                  className={`rounded-2xl border ${accent.cardBorder} ${accent.softBg} p-3.5 grid grid-cols-1 md:grid-cols-12 gap-3 items-start`}
                >
                  <div className="md:col-span-7 space-y-1">
                    <h3 className="text-sm sm:text-base font-bold text-[#0F3D3E]">{pt.label}</h3>
                    <p className="text-xs sm:text-[14px] text-[#314B4D] leading-relaxed">
                      {pt.detail}
                    </p>
                  </div>
                  {pt.exampleEn && (
                    <div className="md:col-span-5 md:border-l md:border-[#DCE8E5] md:pl-4 space-y-0.5">
                      <p className="text-xs sm:text-[14px] font-semibold text-[#112A2C]" lang="en">
                        {pt.exampleEn}
                      </p>
                      {pt.exampleVi && <p className="text-xs text-[#4C6466]">{pt.exampleVi}</p>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'compare':
        return (
          <div className="w-full flex flex-col gap-3">
            <div className="space-y-1">
              <p data-slide-anim className={`text-sm font-bold ${accent.kicker}`}>
                {slide.kicker}
              </p>
              <h2
                data-slide-anim
                className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D3E] leading-tight"
              >
                {slide.title}
              </h2>
            </div>

            <div
              data-slide-anim
              className="rounded-2xl border border-[#DCE6E4] overflow-hidden bg-white"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-[14px]">
                  <thead>
                    <tr className="border-b border-[#DCE6E4] font-semibold">
                      <th className="py-2.5 px-3.5 bg-[#F5F8F7] text-[#112A2C] w-[18%]">
                        Động từ
                      </th>
                      <th className="py-2.5 px-3.5 bg-[#E6F8F2] text-[#0A6252] w-[41%]">
                        + V-ing (Đã / Đang làm)
                      </th>
                      <th className="py-2.5 px-3.5 bg-[#FEF6E8] text-[#9A3412] w-[41%]">
                        + to V (Sắp làm / Mục đích)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF3F2]">
                    {slide.comparePairs?.map((row) => (
                      <tr key={row.verb}>
                        <th className="py-2 px-3.5 font-mono font-semibold text-[#0F3D3E]">
                          {row.verb}
                        </th>
                        <td className="py-2 px-3.5 text-[#1D393B]">{row.ving}</td>
                        <td className="py-2 px-3.5 text-[#1D393B] border-l border-[#EDF3F2]">
                          {row.tov}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {slide.takeaway && (
              <p data-slide-anim className="text-xs sm:text-[13.5px] text-[#354E50]">
                <strong className="text-[#3730A3]">Mở rộng: </strong>
                {slide.takeaway}
              </p>
            )}
          </div>
        );

      case 'traps':
        return (
          <div className="w-full flex flex-col gap-4">
            <div className="space-y-1.5">
              <p data-slide-anim className={`text-sm font-bold ${accent.kicker}`}>
                {slide.kicker}
              </p>
              <h2
                data-slide-anim
                className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D3E] leading-tight"
              >
                {slide.title}
              </h2>
              <p data-slide-anim className="text-sm text-[#4C6466]">
                {slide.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {slide.points?.map((pt) => (
                <div
                  key={pt.label}
                  data-slide-anim
                  className="rounded-2xl border border-[#D4DCFA] bg-[#F7F9FF] p-4 sm:p-5 space-y-2"
                >
                  <h3 className="text-sm sm:text-base font-bold text-[#0F3D3E]">{pt.label}</h3>
                  {pt.formula && (
                    <p className="font-mono text-xs sm:text-[13px] font-semibold px-3 py-1.5 rounded-lg bg-white text-[#3730A3] border border-[#C7D2FE]">
                      {pt.formula}
                    </p>
                  )}
                  <p className="text-xs sm:text-[14px] text-[#314B4D] leading-relaxed">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'quiz':
        return (
          <div className="w-full flex flex-col gap-3.5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-1">
                <p data-slide-anim className={`text-sm font-bold ${accent.kicker}`}>
                  {slide.kicker}
                </p>
                <h2
                  data-slide-anim
                  className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D3E] leading-tight"
                >
                  {slide.title}
                </h2>
              </div>
              {Object.keys(quizSelections).length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuizSelections({})}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#395355] border border-[#DCE6E4] rounded-lg hover:bg-[#F1F6F5] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Làm lại 3 câu
                </button>
              )}
            </div>

            <div className="space-y-3">
              {slide.quizItems?.map((q, qIdx) => {
                const picked = quizSelections[q.id];
                const hasPicked = picked !== undefined;
                const isCorrect = picked === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    data-slide-anim
                    className="rounded-2xl border border-[#DCE6E4] bg-[#F8FCFB] p-4 space-y-2.5"
                  >
                    <p className="text-sm sm:text-base font-semibold text-[#112A2C]" lang="en">
                      <span className="font-mono text-xs text-[#0D7A66] mr-2">
                        Câu {qIdx + 1}:
                      </span>
                      {q.sentence}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {q.options.map((opt, optIdx) => {
                        const letter = String.fromCharCode(65 + optIdx);
                        let style =
                          'bg-white text-[#112A2C] border-[#D5E1DF] hover:border-[#0D7A66]';
                        if (hasPicked) {
                          if (optIdx === q.correctIndex) {
                            style =
                              'bg-[#E6F8F2] text-[#0A6252] border-[#0D7A66] font-semibold';
                          } else if (optIdx === picked) {
                            style =
                              'bg-[#FEF2F2] text-[#991B1B] border-[#DC2626] line-through';
                          }
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setQuizSelections((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            aria-pressed={picked === optIdx}
                            className={`px-3.5 py-2 text-sm rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${style}`}
                          >
                            <span className="font-mono text-xs opacity-75 mr-1">
                              {letter}.{' '}
                            </span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {hasPicked && (
                      <p
                        className={`text-xs sm:text-[13.5px] flex items-center gap-1.5 font-semibold ${
                          isCorrect ? 'text-[#0A6252]' : 'text-[#B91C1C]'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 shrink-0" />
                        )}
                        <span>
                          {isCorrect ? 'Chính xác! ' : 'Chưa đúng! '}
                          <span className="text-[#354E50] font-normal">{q.explanation}</span>
                        </span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'closing':
        return (
          <div className="w-full flex flex-col gap-4">
            <div className="space-y-1.5">
              <p data-slide-anim className="text-sm font-bold text-[#0D7A66]">
                {slide.kicker}
              </p>
              <h2
                data-slide-anim
                className="font-display text-2xl sm:text-3xl xl:text-4xl font-bold text-[#0F3D3E] leading-tight"
              >
                {slide.title}
              </h2>
              <p data-slide-anim className="text-sm sm:text-base text-[#4C6466]">
                {slide.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {slide.points?.map((pt) => (
                <div
                  key={pt.label}
                  data-slide-anim
                  className="rounded-2xl border border-[#D4E4E1] bg-[#F5FBF9] p-4 sm:p-5 space-y-2"
                >
                  <h3 className="text-sm sm:text-base font-bold text-[#0F3D3E]">{pt.label}</h3>
                  <p className="text-xs sm:text-sm text-[#354E50] leading-relaxed">{pt.detail}</p>
                </div>
              ))}
            </div>

            <div
              data-slide-anim
              className="rounded-2xl bg-[#EBF8F4] border border-[#BCE3D7] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-sm sm:text-base font-bold text-[#0F3D3E] leading-snug">
                  {slide.takeaway}
                </p>
                <p className="text-xs text-[#3D5E60]">
                  Nhóm thực hiện: {PRESENTATION_GROUP_INFO.members.join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  window.setTimeout(() => onJumpToPractice(), 80);
                }}
                className="px-4 py-2.5 text-sm font-semibold bg-[#0D7A66] text-white rounded-xl hover:bg-[#0A6252] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                Làm ngay 25 câu luyện tập
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      ref={stageRootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Chế độ thuyết trình và lời dẫn MC"
      data-testid="presentation-stage"
      className="fixed inset-0 z-50 bg-[#EEF5F3] text-[#112A2C] flex flex-col overflow-hidden"
    >
      {/* Bright Top Toolbar */}
      <header className="relative bg-white border-b border-[#D8E5E2] px-3 sm:px-5 h-14 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#1E3B3D] bg-[#F2F7F6] hover:bg-[#E4EFED] border border-[#D8E5E2] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
          >
            <X className="w-4 h-4" />
            Thoát
          </button>
          <span className="font-mono text-xs sm:text-sm font-bold text-[#0D7A66] tabular-nums whitespace-nowrap">
            Slide {currentSlide.number}/{totalSlides}
          </span>
          <span className="hidden md:inline text-xs font-medium text-[#536D6F] truncate">
            {PRESENTATION_GROUP_INFO.className} · {PRESENTATION_GROUP_INFO.schoolName}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowMcPanel((prev) => !prev)}
            aria-pressed={showMcPanel}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
              showMcPanel
                ? 'bg-[#0D7A66] text-white border-[#0D7A66] hover:bg-[#0B6655]'
                : 'bg-[#EAF7F3] text-[#0B6655] border-[#BBE2D6] hover:bg-[#DCF1EA]'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>{showMcPanel ? 'Ẩn lời dẫn' : 'Lời dẫn'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowFullScript((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#2A4648] bg-[#F4F8F7] border border-[#D8E5E2] hover:bg-[#E7F0EE] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px]"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Toàn bộ lời dẫn</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Thu nhỏ màn hình' : 'Toàn màn hình'}
            className="hidden md:inline-flex items-center justify-center w-9 h-9 text-[#2A4648] bg-[#F4F8F7] border border-[#D8E5E2] hover:bg-[#E7F0EE] rounded-lg cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Hairline Progress Bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#E5EFED]"
        >
          <div
            className="h-full bg-[#0D7A66] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Main Column: Bright Slide Stage on Top + Collapsible Bottom MC Script Bar */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
        {/* Slide Stage */}
        <div
          ref={stageScrollRef}
          className="flex-1 min-h-0 overflow-y-auto flex flex-col items-center p-3.5 sm:p-5 lg:p-6"
        >
          <div
            ref={slideContentRef}
            data-testid="active-slide-card"
            className="shrink-0 my-auto w-full max-w-[1040px] bg-white text-[#112A2C] rounded-3xl shadow-md border border-[#D4E3E0] p-5 sm:p-7 lg:p-8"
          >
            {renderSlideBody(currentSlide)}
          </div>
        </div>

        {/* Bottom MC Script Drawer — ONLY visible when user clicks "Lời dẫn" */}
        {showMcPanel && (
          <section
            aria-label="Lời dẫn MC đọc trước lớp"
            data-testid="mc-teleprompter-panel"
            className="shrink-0 bg-[#FFFDF7] border-t-2 border-[#0D7A66]/40 shadow-[0_-6px_24px_rgba(15,61,62,0.06)]"
          >
            <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-2 border-b border-[#EFE8D8] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0F3D3E]">
                <Mic className="w-4 h-4 text-[#0D7A66] shrink-0" />
                <span>Lời dẫn Slide {currentSlide.number}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMcFontLevel((l) => (l > 0 ? ((l - 1) as 0 | 1 | 2) : l))}
                  disabled={mcFontLevel === 0}
                  aria-label="Giảm cỡ chữ lời dẫn"
                  className="px-2 py-1 text-xs font-mono font-semibold rounded-md bg-white text-[#224042] border border-[#DDD5C3] disabled:opacity-40 hover:bg-[#F5EFE0] cursor-pointer"
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => setMcFontLevel((l) => (l < 2 ? ((l + 1) as 0 | 1 | 2) : l))}
                  disabled={mcFontLevel === 2}
                  aria-label="Tăng cỡ chữ lời dẫn"
                  className="px-2 py-1 text-xs font-mono font-semibold rounded-md bg-white text-[#224042] border border-[#DDD5C3] disabled:opacity-40 hover:bg-[#F5EFE0] cursor-pointer"
                >
                  A+
                </button>
                <button
                  type="button"
                  onClick={handleToggleSpeech}
                  aria-label={isSpeaking ? 'Dừng đọc mẫu' : 'Đọc mẫu lời dẫn'}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md border cursor-pointer ${
                    isSpeaking
                      ? 'bg-[#0D7A66] text-white border-[#0D7A66]'
                      : 'bg-white text-[#224042] border-[#DDD5C3] hover:bg-[#F5EFE0]'
                  }`}
                >
                  {isSpeaking ? (
                    <VolumeX className="w-3.5 h-3.5" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  <span>{isSpeaking ? 'Dừng' : 'Đọc mẫu'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowMcPanel(false)}
                  aria-label="Đóng khung lời dẫn"
                  className="p-1 text-[#536D6F] hover:text-[#112A2C] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="max-h-[195px] sm:max-h-[215px] overflow-y-auto px-4 sm:px-6 py-3">
              <div className="max-w-[1040px] mx-auto space-y-2">
                {currentSlide.mcLines.map((line, idx) => {
                  const isActive = idx === activeLineIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveLineIdx(idx)}
                      aria-pressed={isActive}
                      className={`w-full text-left rounded-xl px-4 py-2.5 border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#EAF7F3] border-[#0D7A66]/55 text-[#0F2F30]'
                          : 'bg-white border-[#EAE2D0] text-[#2A4446] hover:border-[#0D7A66]/35'
                      }`}
                    >
                      <p
                        data-testid={idx === 0 ? 'mc-primary-script' : undefined}
                        className={MC_FONT_CLASSES[mcFontLevel]}
                      >
                        {line}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Bright Bottom Navigation Bar */}
      <footer className="bg-white border-t border-[#D8E5E2] px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3 shrink-0">
        <button
          type="button"
          onClick={() => goToSlide(slideIndex - 1)}
          disabled={slideIndex === 0}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#1E3B3D] bg-[#F2F7F6] hover:bg-[#E4EFED] border border-[#D8E5E2] disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
        >
          <ChevronLeft className="w-4 h-4" />
          Slide trước
        </button>

        <div
          className="hidden md:flex items-center gap-1.5 overflow-x-auto py-0.5"
          role="navigation"
          aria-label="Chọn nhanh slide"
        >
          {PRESENTATION_SLIDES.map((s, idx) => {
            const isCurrent = idx === slideIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Chuyển đến Slide ${s.number}: ${s.shortTitle}`}
                aria-current={isCurrent ? 'step' : undefined}
                title={`Slide ${s.number}: ${s.shortTitle}`}
                className={`h-8 px-2.5 rounded-lg font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isCurrent
                    ? 'bg-[#0D7A66] text-white'
                    : 'bg-[#F2F7F6] text-[#3B5658] hover:bg-[#E0EEEC] hover:text-[#0F3D3E]'
                }`}
              >
                {s.number}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => goToSlide(slideIndex + 1)}
          disabled={slideIndex === totalSlides - 1}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0D7A66] hover:bg-[#0B6655] disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
        >
          Slide tiếp theo
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>

      {/* Bright Full Spoken Script Modal */}
      {showFullScript && (
        <div
          data-testid="full-mc-script-modal"
          className="absolute inset-0 z-20 bg-[#0F3D3E]/35 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div className="w-full max-w-[820px] max-h-[85vh] bg-white border border-[#D4E3E0] rounded-2xl flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-[#E4EEEC] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0F3D3E]">
                  Lời dẫn trọn bộ 10 slide — {PRESENTATION_GROUP_INFO.className}
                </h3>
                <p className="text-xs text-[#536D6F] mt-0.5">
                  {PRESENTATION_GROUP_INFO.schoolName} ·{' '}
                  {PRESENTATION_GROUP_INFO.members.join(', ')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyFullScript}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#0D7A66] text-white rounded-lg hover:bg-[#0B6655] cursor-pointer whitespace-nowrap min-h-[38px]"
                >
                  {copiedScript ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedScript ? 'Đã sao chép' : 'Sao chép lời dẫn'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowFullScript(false)}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#1E3B3D] bg-[#F2F7F6] hover:bg-[#E4EFED] border border-[#D8E5E2] rounded-lg cursor-pointer min-h-[38px]"
                >
                  <X className="w-4 h-4" />
                  Đóng
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FAFDFC]">
              {PRESENTATION_SLIDES.map((s, idx) => (
                <section
                  key={s.id}
                  className="rounded-xl border border-[#DCE8E5] bg-white p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#0D7A66]">
                      Slide {s.number}: {s.shortTitle}
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        goToSlide(idx);
                        setShowFullScript(false);
                        setShowMcPanel(true);
                      }}
                      className="text-xs font-semibold text-[#0F3D3E] hover:text-[#0D7A66] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      Mở slide này
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {s.mcLines.map((line, lineIdx) => (
                      <p key={lineIdx} className="text-sm text-[#1E393B] leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
