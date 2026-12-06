import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { EXERCISE_SECTIONS, type ExerciseSection } from '../data/grammarData';
import { checkExerciseAnswer, gradeSection } from '../utils/grammarEngine';

export function PracticeSection() {
  const [activeSecId, setActiveSecId] = useState<string>(EXERCISE_SECTIONS[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [gradedSections, setGradedSections] = useState<Record<string, boolean>>({});
  const [revealedSections, setRevealedSections] = useState<Record<string, boolean>>({});
  const [showFullAnswerKey, setShowFullAnswerKey] = useState<boolean>(false);

  const activeSection: ExerciseSection =
    EXERCISE_SECTIONS.find((s) => s.id === activeSecId) ?? EXERCISE_SECTIONS[0];

  const isCurrentGraded = Boolean(gradedSections[activeSection.id]);
  const isCurrentRevealed = Boolean(revealedSections[activeSection.id]);

  const currentSummary = useMemo(
    () => gradeSection(activeSection.questions, answers),
    [activeSection, answers]
  );

  const overallStats = useMemo(() => {
    const allQuestions = EXERCISE_SECTIONS.flatMap((s) => s.questions);
    const answeredCount = allQuestions.filter((q) => (answers[q.id] ?? '').trim().length > 0).length;
    const totalCorrectGraded = EXERCISE_SECTIONS.reduce((acc, sec) => {
      if (!gradedSections[sec.id]) return acc;
      return acc + gradeSection(sec.questions, answers).correct;
    }, 0);
    return {
      total: allQuestions.length,
      answeredCount,
      totalCorrectGraded,
    };
  }, [answers, gradedSections]);

  const updateAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleGradeCurrent = () => {
    setGradedSections((prev) => ({ ...prev, [activeSection.id]: true }));
  };

  const handleResetCurrent = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      for (const q of activeSection.questions) {
        delete next[q.id];
      }
      return next;
    });
    setGradedSections((prev) => ({ ...prev, [activeSection.id]: false }));
    setRevealedSections((prev) => ({ ...prev, [activeSection.id]: false }));
  };

  const handleToggleRevealCurrent = () => {
    setRevealedSections((prev) => ({ ...prev, [activeSection.id]: !prev[activeSection.id] }));
  };

  return (
    <section id="bai-tap" className="py-12 sm:py-14 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header & compact score tracker */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#0B6655] mb-1">
              Thực hành 5 dạng bài trọng tâm
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D3E]">
              Bài tập tự chấm &amp; Đáp án chi tiết (25 câu)
            </h2>
          </div>

          <div className="bg-white border border-[#DCE4E3] rounded-xl px-4 py-2.5 flex items-center gap-5 self-start lg:self-auto text-xs">
            <div>
              <span className="text-[#536B6D]">Đã làm: </span>
              <strong className="font-mono tabular-nums text-[#0F3D3E]">
                {overallStats.answeredCount}/{overallStats.total}
              </strong>
            </div>
            <div className="w-px h-4 bg-[#E2E9E8]" aria-hidden="true" />
            <div>
              <span className="text-[#536B6D]">Đã chấm đúng: </span>
              <strong className="font-mono tabular-nums text-[#0B6655]">
                {overallStats.totalCorrectGraded}/{overallStats.total}
              </strong>
            </div>
          </div>
        </div>

        {/* 5 Exercise Type Segmented Tabs */}
        <div
          className="flex flex-wrap items-center gap-1.5 p-1 bg-[#E8EFEE] rounded-xl mb-5"
          role="tablist"
          aria-label="Chọn dạng bài tập"
        >
          {EXERCISE_SECTIONS.map((sec) => {
            const isSelected = sec.id === activeSection.id;
            const isGraded = Boolean(gradedSections[sec.id]);
            const summary = gradeSection(sec.questions, answers);

            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSecId(sec.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] flex items-center gap-2 ${
                  isSelected
                    ? 'bg-white text-[#0F3D3E] shadow-xs'
                    : 'text-[#4C6466] hover:text-[#0F3D3E]'
                }`}
              >
                <span>{sec.shortTitle}</span>
                <span className="font-mono text-[11px] tabular-nums text-[#5D7577]">
                  {isGraded ? `${summary.correct}/${summary.total}` : `${sec.questions.length}c`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Exercise Card */}
        <div
          className="bg-white border border-[#DCE4E3] rounded-2xl p-5 sm:p-7"
          data-testid="active-exercise-panel"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#E6ECEB]">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F3D3E]">
                {activeSection.code}. {activeSection.title}
              </h3>
              <p className="mt-0.5 text-sm text-[#4C6466]">{activeSection.instruction}</p>
            </div>

            {isCurrentGraded && (
              <div
                role="status"
                data-testid="section-score"
                className="font-mono text-sm font-semibold tabular-nums text-[#0B6655] bg-[#EAF7F3] border border-[#BFE5D8] rounded-lg px-3.5 py-1.5 whitespace-nowrap shrink-0"
              >
                {currentSummary.correct}/{currentSummary.total} đúng ({currentSummary.percentage}%)
              </div>
            )}
          </div>

          <ol className="divide-y divide-[#EDF2F1]">
            {activeSection.questions.map((q, index) => {
              const userVal = answers[q.id] ?? '';
              const status = isCurrentGraded
                ? checkExerciseAnswer(userVal, q.acceptedAnswers)
                : null;

              return (
                <li key={q.id} className="py-4">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-baseline gap-2.5 text-[15px] leading-relaxed text-[#112A2C]">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#536B6D] w-6 shrink-0">
                        {String(index + 1).padStart(2, '0')}.
                      </span>

                      {q.mode === 'choice' ? (
                        <p lang="en">
                          {q.promptBefore ? `${q.promptBefore} ` : ''}
                          <span className="inline-block min-w-[60px] border-b-2 border-[#0F3D3E]/40 text-center font-mono text-sm font-semibold text-[#0B6655] px-1">
                            {userVal || '___'}
                          </span>
                          {q.promptAfter ? ` ${q.promptAfter}` : ''}
                        </p>
                      ) : (
                        <div className="flex-1 flex flex-wrap items-center gap-x-2 gap-y-2">
                          <label htmlFor={q.id} className="inline-flex flex-wrap items-center gap-1.5" lang="en">
                            {q.promptBefore && <span>{q.promptBefore}</span>}
                            {q.errorHighlight && (
                              <span className="px-1.5 py-0.5 rounded bg-[#FEE2E2] text-[#991B1B] font-semibold line-through decoration-2">
                                {q.errorHighlight}
                              </span>
                            )}
                            {q.promptCue && (
                              <span className="font-mono text-xs text-[#536B6D]">{q.promptCue}</span>
                            )}
                          </label>

                          <input
                            id={q.id}
                            type="text"
                            value={userVal}
                            onChange={(e) => updateAnswer(q.id, e.target.value)}
                            autoComplete="off"
                            spellCheck={false}
                            aria-label={`Câu ${index + 1} - ${activeSection.code}`}
                            placeholder="Nhập đáp án..."
                            className={`w-44 sm:w-52 px-3 py-1.5 text-sm font-mono rounded-lg border transition-colors min-h-[40px] ${
                              status === 'correct'
                                ? 'bg-[#EAF7F3] border-[#0D7A66] text-[#0B6655]'
                                : status === 'incorrect'
                                  ? 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B]'
                                  : 'bg-[#F6F8F7] border-[#CFDADA] text-[#112A2C] focus:bg-white focus:border-[#0D7A66]'
                            }`}
                          />

                          {q.promptAfter && <span lang="en">{q.promptAfter}</span>}
                        </div>
                      )}
                    </div>

                    {q.mode === 'choice' && q.options && (
                      <div className="pl-8 flex flex-wrap gap-2">
                        {q.options.map((opt, optIdx) => {
                          const letter = String.fromCharCode(65 + optIdx);
                          const isPicked = userVal === opt;
                          const isRightOpt =
                            checkExerciseAnswer(opt, q.acceptedAnswers) === 'correct';

                          let btnStyle =
                            'bg-[#F6F8F7] text-[#112A2C] border-[#DCE4E3] hover:border-[#0F3D3E] hover:bg-white';
                          if (isCurrentGraded) {
                            if (isRightOpt) {
                              btnStyle = 'bg-[#EAF7F3] text-[#0B6655] border-[#0D7A66] font-semibold';
                            } else if (isPicked && !isRightOpt) {
                              btnStyle =
                                'bg-[#FEF2F2] text-[#991B1B] border-[#DC2626] line-through';
                            }
                          } else if (isPicked) {
                            btnStyle = 'bg-[#0F3D3E] text-white border-[#0F3D3E]';
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => updateAnswer(q.id, opt)}
                              aria-pressed={isPicked}
                              className={`px-3.5 py-2 text-sm rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] ${btnStyle}`}
                            >
                              <span className="font-mono text-xs opacity-75 mr-1">
                                {letter}.{' '}
                              </span>
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {(isCurrentGraded || isCurrentRevealed) && (
                      <div className="pl-8 text-[13px] leading-relaxed flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2.5">
                        {status === 'correct' && (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#0B6655] shrink-0">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            Đúng
                          </span>
                        )}
                        {status === 'incorrect' && (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#B91C1C] shrink-0">
                            <XCircle className="w-4 h-4 shrink-0" />
                            Chưa đúng · Đáp án:{' '}
                            <span className="font-mono underline">{q.displayAnswer}</span>
                          </span>
                        )}
                        {status === 'empty' && (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#9A3412] shrink-0">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            Chưa trả lời · Đáp án:{' '}
                            <span className="font-mono underline">{q.displayAnswer}</span>
                          </span>
                        )}
                        {!isCurrentGraded && isCurrentRevealed && (
                          <span className="font-semibold text-[#0F3D3E] shrink-0">
                            Đáp án: <span className="font-mono text-[#0B6655]">{q.displayAnswer}</span>
                          </span>
                        )}
                        <span className="text-[#4C6466]">{q.explanation}</span>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Controls */}
          <div className="mt-5 pt-4 border-t border-[#E6ECEB] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleGradeCurrent}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F3D3E] rounded-lg hover:bg-[#165354] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                Chấm điểm phần này
              </button>
              <button
                type="button"
                onClick={handleToggleRevealCurrent}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#0F3D3E] bg-[#EDF4F2] rounded-lg hover:bg-[#DFECE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                <Eye className="w-4 h-4" />
                {isCurrentRevealed ? 'Ẩn gợi ý' : 'Hiện đáp án'}
              </button>
              <button
                type="button"
                onClick={handleResetCurrent}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#4C6466] bg-white border border-[#DCE4E3] rounded-lg hover:text-[#112A2C] hover:border-[#9EB3B2] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                <RotateCcw className="w-4 h-4" />
                Làm lại
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowFullAnswerKey((prev) => !prev)}
              aria-expanded={showFullAnswerKey}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6655] hover:underline underline-offset-4 cursor-pointer min-h-[40px]"
            >
              {showFullAnswerKey ? 'Ẩn bảng đáp án 25 câu' : 'Mở bảng đáp án tổng hợp (25 câu)'}
              {showFullAnswerKey ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Compact Answer Key Drawer */}
        {showFullAnswerKey && (
          <div
            id="dap-an"
            data-testid="full-answer-key"
            className="mt-5 bg-white border border-[#DCE4E3] rounded-2xl p-5 sm:p-6"
          >
            <h3 className="font-display text-xl font-bold text-[#0F3D3E] mb-4">
              Đáp án &amp; Giải thích tổng hợp (25 câu)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {EXERCISE_SECTIONS.map((sec) => (
                <div key={sec.id} className="space-y-2">
                  <p className="font-mono text-xs font-semibold text-[#0B6655] pb-1.5 border-b border-[#EDF2F1]">
                    {sec.code} · {sec.shortTitle}
                  </p>
                  <ol className="space-y-1.5">
                    {sec.questions.map((q, idx) => (
                      <li key={q.id} className="text-xs leading-relaxed text-[#354E50]">
                        <span className="font-mono text-[#6B8284] mr-1">{idx + 1}.</span>
                        <strong className="font-mono text-[#0B6655] mr-1">{q.displayAnswer}</strong>
                        <span className="text-[#4C6466]">— {q.explanation}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
