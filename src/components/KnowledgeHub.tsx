import { useMemo, useState } from 'react';
import { Search, Sparkles, X } from 'lucide-react';
import {
  COMPARISON_ROWS,
  TOV_MODULES,
  TRAP_CARDS,
  VERB_DICTIONARY,
  VING_MODULES,
  type KnowledgeModule,
} from '../data/grammarData';
import { searchVerbDictionary, toIngForm } from '../utils/grammarEngine';
import { HighlightExample } from './HighlightExample';

export type KnowledgeTab = 'ving' | 'tov' | 'compare' | 'traps';

interface KnowledgeHubProps {
  activeTab: KnowledgeTab;
  onTabChange: (tab: KnowledgeTab) => void;
}

const SAMPLE_SPELLING = ['write', 'swim', 'lie', 'see', 'begin', 'open', 'travel'];
const QUICK_LOOKUP = ['stop', 'enjoy', 'decide', 'allow', 'used to', 'make'];

function CompactModuleCard({ mod }: { mod: KnowledgeModule }) {
  const isVing = mod.group === 'ving';
  const accentText = isVing ? 'text-[#0B6655]' : 'text-[#9A3412]';
  const formulaBox = isVing
    ? 'bg-[#F1F9F6] border-[#D2EAE2] text-[#0B6655]'
    : 'bg-[#FDF7F0] border-[#F1DFC8] text-[#9A3412]';

  return (
    <article className="bg-white border border-[#DCE4E3] rounded-2xl p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className={`font-mono font-semibold tabular-nums ${accentText}`}>
            {mod.number} · {isVing ? 'V-ing' : 'To-V'}
          </span>
        </div>
        <h3 className="mt-1.5 font-display text-[19px] font-bold text-[#0F3D3E] leading-snug">
          {mod.title}
        </h3>
        <div
          className={`mt-2.5 px-3 py-1.5 rounded-lg border font-mono text-[12px] font-medium ${formulaBox}`}
        >
          {mod.formula}
        </div>
        <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#354E50]">{mod.description}</p>
        {mod.wordBank && (
          <p className="mt-2.5 pt-2.5 border-t border-[#EDF2F1] font-mono text-[12px] leading-6 text-[#1B3A3C]">
            {mod.wordBank.join(' · ')}
          </p>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-[#EDF2F1] space-y-2">
        {mod.examples.map((ex, i) => (
          <HighlightExample
            key={i}
            en={ex.en}
            highlight={ex.highlight}
            vi={ex.vi}
            tone={mod.group}
          />
        ))}
        {mod.tip && (
          <p className="text-xs text-[#4C6466] pt-1">
            <strong className="text-[#112A2C]">Mẹo:</strong> {mod.tip}
          </p>
        )}
      </div>
    </article>
  );
}

export function KnowledgeHub({ activeTab, onTabChange }: KnowledgeHubProps) {
  const [verbInput, setVerbInput] = useState('swim');
  const [lookupQuery, setLookupQuery] = useState('');
  const [selectedLookupId, setSelectedLookupId] = useState('stop');

  const transform = useMemo(() => toIngForm(verbInput), [verbInput]);
  const lookupResults = useMemo(
    () => searchVerbDictionary(lookupQuery, VERB_DICTIONARY),
    [lookupQuery]
  );

  const activeLookup = useMemo(() => {
    if (lookupQuery.trim()) {
      return lookupResults.find((r) => r.id === selectedLookupId) ?? lookupResults[0] ?? null;
    }
    return VERB_DICTIONARY.find((r) => r.id === selectedLookupId) ?? VERB_DICTIONARY[0];
  }, [lookupQuery, lookupResults, selectedLookupId]);

  return (
    <section id="kien-thuc" className="py-12 sm:py-14 scroll-mt-16 border-b border-[#DCE4E3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header + 4 Clean Segmented Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#0B6655] mb-1">
              Tóm tắt kiến thức trọng tâm &amp; Tra cứu nhanh
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D3E]">
              Bảng tóm tắt gọn nhẹ theo từng chuyên đề
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E8EFEE] rounded-xl self-start lg:self-auto"
            role="tablist"
            aria-label="Chọn chuyên đề kiến thức"
          >
            {(
              [
                { id: 'ving', label: 'V-ing (6 ý)' },
                { id: 'tov', label: 'To-V (6 ý)' },
                { id: 'compare', label: 'Đổi nghĩa (8 từ)' },
                { id: 'traps', label: '4 Bẫy & Tra cứu' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                  activeTab === tab.id
                    ? 'bg-white text-[#0F3D3E] shadow-xs'
                    : 'text-[#4C6466] hover:text-[#0F3D3E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: V-ING */}
        {activeTab === 'ving' && (
          <div className="space-y-5">
            {/* Compact 1-bar Interactive Spelling Lab */}
            <div
              data-testid="ing-spelling-lab"
              className="bg-white border border-[#DCE4E3] rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <label
                  htmlFor="ing-lab-input"
                  className="text-sm font-bold text-[#0F3D3E] inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 text-[#0D7A66]" />
                  Thử thêm -ing:
                </label>
                <input
                  id="ing-lab-input"
                  type="text"
                  value={verbInput}
                  onChange={(e) => setVerbInput(e.target.value)}
                  placeholder="vd: lie, begin..."
                  className="w-36 px-3 py-1.5 text-sm font-mono bg-[#F6F8F7] border border-[#CFDADA] rounded-lg text-[#112A2C] focus:bg-white focus:border-[#0D7A66] min-h-[38px]"
                />
                {transform && (
                  <span
                    data-testid="ing-lab-output"
                    className="px-3 py-1.5 rounded-lg bg-[#EAF7F3] border border-[#BFE5D8] font-mono text-sm font-semibold text-[#0B6655]"
                  >
                    → {transform.result}
                    {transform.altResult ? ` / ${transform.altResult}` : ''}
                  </span>
                )}
                <div className="flex flex-wrap gap-1" role="group" aria-label="Động từ mẫu">
                  {SAMPLE_SPELLING.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVerbInput(v)}
                      className={`px-2 py-1 text-xs font-mono rounded border cursor-pointer ${
                        verbInput.trim().toLowerCase() === v
                          ? 'bg-[#0F3D3E] text-white border-[#0F3D3E]'
                          : 'bg-[#F6F8F7] text-[#395355] border-[#DCE4E3] hover:border-[#0D7A66]'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              {transform && (
                <p
                  data-testid="ing-lab-rule"
                  className="text-xs text-[#354E50] lg:max-w-[380px] leading-relaxed"
                >
                  <strong className="text-[#0B6655]">{transform.ruleLabel}:</strong>{' '}
                  {transform.explanation}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {VING_MODULES.map((mod) => (
                <CompactModuleCard key={mod.id} mod={mod} />
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: TO-V */}
        {activeTab === 'tov' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {TOV_MODULES.map((mod) => (
                <CompactModuleCard key={mod.id} mod={mod} />
              ))}
            </div>
            <p className="bg-white border border-[#DCE4E3] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#354E50]">
              <strong className="text-[#0F3D3E]">Phân biệt nhanh chữ “to”: </strong>
              <span className="font-mono text-[#9A3412]">want to learn</span> (“to” là nguyên mẫu) ≠{' '}
              <span className="font-mono text-[#0B6655]">look forward to learning</span> (“to” là giới
              từ → + V-ing).
            </p>
          </div>
        )}

        {/* TAB 3: COMPARISON */}
        {activeTab === 'compare' && (
          <div className="space-y-4">
            <div className="bg-white border border-[#DCE4E3] rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[660px]">
                  <thead>
                    <tr className="border-b border-[#DCE4E3] text-xs font-semibold">
                      <th scope="col" className="py-3 px-4 bg-[#F6F8F7] text-[#112A2C] w-[14%]">
                        Động từ
                      </th>
                      <th scope="col" className="py-3 px-4 bg-[#EAF7F3] text-[#0B6655] w-[43%]">
                        + V-ing (Quá khứ · Đang làm · Thử · Bị động)
                      </th>
                      <th scope="col" className="py-3 px-4 bg-[#FEF5E7] text-[#9A3412] w-[43%]">
                        + to V (Tương lai · Mục đích · Cố gắng · Chủ động)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF2F1]">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.verb} className="align-top hover:bg-[#FAFDFC]">
                        <th
                          scope="row"
                          className="py-3 px-4 font-mono text-sm font-semibold text-[#0F3D3E] whitespace-nowrap"
                        >
                          {row.verb}
                        </th>
                        <td className="py-3 px-4 space-y-1">
                          <p className="text-[13.5px] font-semibold text-[#112A2C]">
                            {row.vingMeaning}
                          </p>
                          <HighlightExample
                            en={row.vingEn}
                            highlight={row.vingHighlight}
                            vi={row.vingVi}
                            tone="ving"
                          />
                        </td>
                        <td className="py-3 px-4 space-y-1 border-l border-[#EDF2F1]">
                          <p className="text-[13.5px] font-semibold text-[#112A2C]">
                            {row.tovMeaning}
                          </p>
                          <HighlightExample
                            en={row.tovEn}
                            highlight={row.tovHighlight}
                            vi={row.tovVi}
                            tone="tov"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="bg-white border border-[#DCE4E3] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#354E50]">
              <strong className="text-[#0F3D3E]">Nghĩa gần nhau: </strong>
              <span className="font-mono text-[#112A2C]">begin, start, continue, like, love, hate, prefer</span>{' '}
              nhận được cả hai dạng (<em>It started raining ≈ It started to rain</em>). Riêng sau{' '}
              <strong className="text-[#9A3412]">would like / would love</strong> luôn dùng{' '}
              <strong className="text-[#9A3412]">to V</strong>.
            </p>
          </div>
        )}

        {/* TAB 4: 4 TRAPS + COMPACT VERB LOOKUP */}
        {activeTab === 'traps' && (
          <div className="space-y-5">
            {/* Quick Verb Lookup Bar */}
            <div className="bg-white border border-[#DCE4E3] rounded-2xl p-5">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-5 space-y-2.5">
                  <label htmlFor="verb-lookup-input" className="text-sm font-bold text-[#0F3D3E] block">
                    Tra cứu nhanh động từ &amp; cấu trúc
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#5D7577] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="verb-lookup-input"
                      type="text"
                      value={lookupQuery}
                      onChange={(e) => {
                        const v = e.target.value;
                        setLookupQuery(v);
                        const matches = searchVerbDictionary(v, VERB_DICTIONARY);
                        if (matches.length > 0) setSelectedLookupId(matches[0].id);
                      }}
                      placeholder="Nhập động từ... (vd: stop, used to, allow)"
                      className="w-full pl-9 pr-9 py-2 text-sm bg-[#F6F8F7] border border-[#CFDADA] rounded-lg text-[#112A2C] focus:bg-white focus:border-[#0D7A66] min-h-[42px]"
                    />
                    {lookupQuery && (
                      <button
                        type="button"
                        aria-label="Xóa từ khóa"
                        onClick={() => setLookupQuery('')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#5D7577] hover:text-[#112A2C] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_LOOKUP.map((term) => {
                      const found = searchVerbDictionary(term, VERB_DICTIONARY)[0];
                      const active = found && activeLookup?.id === found.id && !lookupQuery;
                      return (
                        <button
                          key={term}
                          type="button"
                          onClick={() => {
                            setLookupQuery('');
                            if (found) setSelectedLookupId(found.id);
                          }}
                          className={`px-2.5 py-1 text-xs font-mono rounded-md border cursor-pointer ${
                            active
                              ? 'bg-[#0F3D3E] text-white border-[#0F3D3E]'
                              : 'bg-[#F6F8F7] text-[#395355] border-[#DCE4E3] hover:border-[#0D7A66]'
                          }`}
                        >
                          {term}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  data-testid="verb-lookup-result"
                  className="lg:col-span-7 lg:border-l lg:border-[#EDF2F1] lg:pl-5"
                >
                  {activeLookup ? (
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base font-bold text-[#112A2C]">{activeLookup.term}</h3>
                        <span className="text-xs font-semibold text-[#3730A3]">
                          {activeLookup.categoryLabel}
                        </span>
                      </div>
                      <p className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#EEF2FF] border border-[#D5DCF9] text-[#3730A3]">
                        {activeLookup.formula}
                      </p>
                      <p className="text-xs sm:text-sm text-[#354E50]">{activeLookup.summary}</p>
                      {activeLookup.examples.map((ex, i) => (
                        <HighlightExample
                          key={i}
                          en={ex.en}
                          highlight={ex.highlight}
                          vi={ex.vi}
                          tone="both"
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-[#4C6466] py-4">
                      Không tìm thấy kết quả cho “{lookupQuery}”.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* 4 Classic Exam Traps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {TRAP_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="bg-white border border-[#DCE4E3] rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#3730A3]">
                      Bẫy {card.number}
                    </span>
                    <h3 className="mt-1 font-display text-[19px] font-bold text-[#0F3D3E]">
                      {card.title}
                    </h3>
                    <div className="mt-2.5 px-3 py-1.5 rounded-lg bg-[#EEF2FF] border border-[#D5DCF9] font-mono text-[12px] font-medium text-[#3730A3]">
                      {card.formula}
                    </div>
                    <dl className="mt-3 space-y-1.5 text-[13.5px]">
                      {card.points.map((pt) => (
                        <div key={pt.label}>
                          <dt className="font-mono text-[12.5px] font-semibold text-[#112A2C] inline">
                            {pt.label}:{' '}
                          </dt>
                          <dd className="text-[#3D5658] inline">{pt.detail}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#EDF2F1]">
                    <HighlightExample
                      en={card.example.en}
                      highlight={card.example.highlight}
                      vi={card.example.vi}
                      tone="both"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
