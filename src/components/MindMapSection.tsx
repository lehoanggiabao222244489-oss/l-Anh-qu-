import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, createDrawable, stagger } from 'animejs';
import { ArrowRight, ChevronLeft, ChevronRight, Presentation } from 'lucide-react';
import { MIND_MAP_NODES, type MindMapGroup, type MindMapNode } from '../data/grammarData';
import { HighlightExample } from './HighlightExample';

type FilterMode = 'all' | MindMapGroup;

interface BranchPath {
  id: string;
  group: MindMapGroup;
  d: string;
  endX: number;
  endY: number;
}

interface MindMapSectionProps {
  onOpenKnowledgeTab: (tab: 'ving' | 'tov' | 'compare' | 'traps') => void;
  onOpenPresentation: () => void;
}

const GROUP_STYLES: Record<
  MindMapGroup,
  {
    label: string;
    stroke: string;
    accentText: string;
    activeBg: string;
    activeBorder: string;
    idleBorder: string;
    codeBg: string;
    formulaBg: string;
  }
> = {
  ving: {
    label: 'Nhánh V-ing',
    stroke: '#0D7A66',
    accentText: 'text-[#0B6655]',
    activeBg: 'bg-[#EAF7F3]',
    activeBorder: 'border-[#0D7A66]',
    idleBorder: 'border-[#CFE6DF]',
    codeBg: 'bg-[#0D7A66] text-white',
    formulaBg: 'bg-[#EAF7F3] border-[#BFE5D8]',
  },
  tov: {
    label: 'Nhánh To-V',
    stroke: '#C25E14',
    accentText: 'text-[#9A3412]',
    activeBg: 'bg-[#FEF5E7]',
    activeBorder: 'border-[#C25E14]',
    idleBorder: 'border-[#F0D9C0]',
    codeBg: 'bg-[#C25E14] text-white',
    formulaBg: 'bg-[#FEF5E7] border-[#F3D5B5]',
  },
  both: {
    label: 'Cả hai & Bẫy',
    stroke: '#4338CA',
    accentText: 'text-[#3730A3]',
    activeBg: 'bg-[#EEF2FF]',
    activeBorder: 'border-[#4338CA]',
    idleBorder: 'border-[#D5DCF9]',
    codeBg: 'bg-[#4338CA] text-white',
    formulaBg: 'bg-[#EEF2FF] border-[#C7D2FE]',
  },
};

export function MindMapSection({ onOpenKnowledgeTab, onOpenPresentation }: MindMapSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [selectedId, setSelectedId] = useState<string>('mm-ing-3');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [paths, setPaths] = useState<BranchPath[]>([]);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const hasAnimatedBranchesRef = useRef(false);
  const hubRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const vingNodes = MIND_MAP_NODES.filter((n) => n.group === 'ving');
  const tovNodes = MIND_MAP_NODES.filter((n) => n.group === 'tov');
  const bothNodes = MIND_MAP_NODES.filter((n) => n.group === 'both');

  const selectedIndex = Math.max(
    0,
    MIND_MAP_NODES.findIndex((n) => n.id === selectedId)
  );
  const selectedNode: MindMapNode = MIND_MAP_NODES[selectedIndex] ?? MIND_MAP_NODES[0];
  const selectedStyle = GROUP_STYLES[selectedNode.group];

  const computePaths = useCallback(() => {
    const canvas = canvasRef.current;
    const hub = hubRef.current;
    if (!canvas || !hub) return;

    const cRect = canvas.getBoundingClientRect();
    if (cRect.width < 920) {
      setPaths([]);
      setCanvasSize({ width: cRect.width, height: cRect.height });
      return;
    }

    const hRect = hub.getBoundingClientRect();
    const hubCx = hRect.left - cRect.left + hRect.width / 2;
    const hubCy = hRect.top - cRect.top + hRect.height / 2;
    const hubLeft = hRect.left - cRect.left + 8;
    const hubRight = hRect.right - cRect.left - 8;
    const hubBottom = hRect.bottom - cRect.top - 6;

    const computed: BranchPath[] = [];

    for (const node of MIND_MAP_NODES) {
      const el = nodeRefs.current[node.id];
      if (!el) continue;
      const nRect = el.getBoundingClientRect();

      if (node.group === 'ving') {
        const endX = nRect.right - cRect.left + 2;
        const endY = nRect.top - cRect.top + nRect.height / 2;
        const startX = hubLeft;
        const startY = hubCy;
        const cp1X = startX - (startX - endX) * 0.45;
        const cp2X = endX + (startX - endX) * 0.35;
        computed.push({
          id: node.id,
          group: node.group,
          d: `M ${startX} ${startY} C ${cp1X} ${startY}, ${cp2X} ${endY}, ${endX} ${endY}`,
          endX,
          endY,
        });
      } else if (node.group === 'tov') {
        const endX = nRect.left - cRect.left - 2;
        const endY = nRect.top - cRect.top + nRect.height / 2;
        const startX = hubRight;
        const startY = hubCy;
        const cp1X = startX + (endX - startX) * 0.45;
        const cp2X = endX - (endX - startX) * 0.35;
        computed.push({
          id: node.id,
          group: node.group,
          d: `M ${startX} ${startY} C ${cp1X} ${startY}, ${cp2X} ${endY}, ${endX} ${endY}`,
          endX,
          endY,
        });
      } else {
        const endX = nRect.left - cRect.left + nRect.width / 2;
        const endY = nRect.top - cRect.top - 2;
        const startX = hubCx;
        const startY = hubBottom;
        const midY = startY + (endY - startY) * 0.56;
        computed.push({
          id: node.id,
          group: node.group,
          d: `M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`,
          endX,
          endY,
        });
      }
    }

    setCanvasSize({ width: cRect.width, height: cRect.height });
    setPaths(computed);
  }, []);

  useLayoutEffect(() => {
    computePaths();
  }, [computePaths, filter, selectedId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => computePaths());
    ro.observe(canvas);
    const fontsReady = document.fonts?.ready;
    if (fontsReady) {
      fontsReady.then(() => computePaths());
    }
    return () => ro.disconnect();
  }, [computePaths]);

  // One orchestrated Anime.js SVG line-drawing entrance when mind map paths first render
  useEffect(() => {
    if (hasAnimatedBranchesRef.current || paths.length === 0 || !svgRef.current) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    hasAnimatedBranchesRef.current = true;
    if (prefersReduced) return;

    const solidPaths = svgRef.current.querySelectorAll<SVGPathElement>('[data-branch-draw="solid"]');
    if (solidPaths.length === 0) return;

    const drawAnim = animate(createDrawable(solidPaths), {
      draw: ['0 0', '0 1'],
      duration: 760,
      delay: stagger(65),
      ease: 'outExpo',
    });

    return () => {
      drawAnim.cancel();
    };
  }, [paths.length]);

  const handleFilterChange = (next: FilterMode) => {
    setFilter(next);
    if (next !== 'all' && selectedNode.group !== next) {
      const firstOfGroup = MIND_MAP_NODES.find((n) => n.group === next);
      if (firstOfGroup) setSelectedId(firstOfGroup.id);
    }
  };

  const stepNode = (delta: number) => {
    const nextIndex = (selectedIndex + delta + MIND_MAP_NODES.length) % MIND_MAP_NODES.length;
    setSelectedId(MIND_MAP_NODES[nextIndex].id);
  };

  const renderLeafNode = (node: MindMapNode) => {
    const st = GROUP_STYLES[node.group];
    const isSelected = node.id === selectedNode.id;
    const isDimmed = filter !== 'all' && node.group !== filter;

    return (
      <button
        key={node.id}
        ref={(el) => {
          nodeRefs.current[node.id] = el;
        }}
        type="button"
        onClick={() => setSelectedId(node.id)}
        onMouseEnter={() => setHoveredId(node.id)}
        onMouseLeave={() => setHoveredId(null)}
        aria-pressed={isSelected}
        className={`relative z-10 w-full text-left px-4 py-3 rounded-2xl border transition-all duration-150 cursor-pointer ${
          isSelected
            ? `${st.activeBg} ${st.activeBorder} border-2 shadow-sm`
            : `bg-white ${st.idleBorder} hover:border-[#0F3D3E]/55 hover:bg-white`
        } ${isDimmed ? 'opacity-30' : 'opacity-100'}`}
      >
        <div className="flex items-start gap-2.5">
          <span
            className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded-md shrink-0 mt-0.5 ${st.codeBg}`}
          >
            {node.code}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-bold text-[#112A2C] leading-snug">{node.title}</p>
            <p className="mt-0.5 text-[12px] text-[#4C6466] leading-snug">{node.shortHint}</p>
          </div>
        </div>
      </button>
    );
  };

  return (
    <section id="so-do" className="pt-8 pb-12 sm:pt-10 sm:pb-14 scroll-mt-16 border-b border-[#DCE4E3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Compact, crisp Editorial Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#0B6655] mb-1.5">
              Ngữ pháp Tiếng Anh trọng tâm · SGK Lớp 10 &amp; Ôn thi THPT
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#0F3D3E] leading-[1.15]">
              Sơ đồ tư duy <span className="text-[#0D7A66] whitespace-nowrap">V-ing</span> &amp;{' '}
              <span className="text-[#B45309] whitespace-nowrap">To-V</span>
            </h1>
            <p className="mt-2 text-[15px] text-[#4C6466] max-w-[62ch]">
              Gói gọn toàn bộ kiến thức trong 11 nhánh trực quan. Bấm vào từng nhánh để xem công
              thức, ví dụ song ngữ hoặc bật chế độ thuyết trình kèm lời dẫn MC.
            </p>
            <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenPresentation}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F3D3E] hover:bg-[#165354] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                <Presentation className="w-4 h-4 text-[#8CE6CE]" />
                Thuyết Trình
              </button>
              <a
                href="#bai-tap"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#0F3D3E] bg-white border border-[#CFDADA] hover:border-[#0F3D3E] rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
              >
                Làm 25 câu tự chấm
              </a>
            </div>
          </div>

          {/* Interactive Mind Map Filter Tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E8EFEE] rounded-xl self-start lg:self-auto"
            role="group"
            aria-label="Lọc nhánh sơ đồ tư duy"
          >
            {(
              [
                { id: 'all', label: 'Toàn cảnh (11)' },
                { id: 'ving', label: 'Nhánh V-ing' },
                { id: 'tov', label: 'Nhánh To-V' },
                { id: 'both', label: 'Đổi nghĩa & Bẫy' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                  filter === tab.id
                    ? 'bg-white text-[#0F3D3E] shadow-xs'
                    : 'text-[#4C6466] hover:text-[#0F3D3E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* TRUE RADIAL CURVED-BRANCH MIND MAP CANVAS */}
        <div
          ref={canvasRef}
          data-testid="radial-mindmap-canvas"
          className="relative rounded-3xl border border-[#D4E0DE] bg-[#FAFDFC] px-5 py-7 sm:px-8 sm:py-9 overflow-hidden"
          style={{
            backgroundImage: 'radial-gradient(#D3DFDD 1.15px, transparent 1.15px)',
            backgroundSize: '22px 22px',
          }}
        >
          {/* Measured Organic Cubic Bézier Curves Layer (Desktop >= 1024px) */}
          {paths.length > 0 && canvasSize.width > 0 && (
            <svg
              ref={svgRef}
              aria-hidden="true"
              width={canvasSize.width}
              height={canvasSize.height}
              viewBox={`0 0 ${canvasSize.width} ${canvasSize.height}`}
              className="hidden lg:block absolute inset-0 pointer-events-none z-0"
            >
              {paths.map((p) => {
                const st = GROUP_STYLES[p.group];
                const isSelected = p.id === selectedNode.id;
                const isHovered = p.id === hoveredId;
                const isDimmed = filter !== 'all' && p.group !== filter;

                return (
                  <g key={p.id} opacity={isDimmed ? 0.16 : isSelected || isHovered ? 1 : 0.55}>
                    {isSelected && (
                      <path
                        d={p.d}
                        fill="none"
                        stroke={st.stroke}
                        strokeWidth={8}
                        strokeOpacity={0.14}
                        strokeLinecap="round"
                      />
                    )}
                    <path
                      data-branch-draw={p.group === 'both' ? 'dashed' : 'solid'}
                      d={p.d}
                      fill="none"
                      stroke={st.stroke}
                      strokeWidth={isSelected ? 3.2 : isHovered ? 2.6 : 2}
                      strokeDasharray={p.group === 'both' && !isSelected ? '5 5' : undefined}
                      strokeLinecap="round"
                    />
                    <circle
                      cx={p.endX}
                      cy={p.endY}
                      r={isSelected ? 4.5 : 3.2}
                      fill={isSelected ? st.stroke : '#FFFFFF'}
                      stroke={st.stroke}
                      strokeWidth={2}
                    />
                  </g>
                );
              })}
            </svg>
          )}

          {/* Top 3-Column Radial Grid: V-ing (Left) — Central Hub — To-V (Right) */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_220px_minmax(0,1fr)] gap-6 lg:gap-12 items-center">
            {/* Center Hub (shows first on mobile for clear hierarchy, center column on desktop) */}
            <div className="order-1 lg:order-2 flex flex-col items-center justify-center py-2">
              <div
                ref={hubRef}
                className="w-44 h-44 sm:w-48 sm:h-48 rounded-full bg-[#0F3D3E] text-white flex flex-col items-center justify-center text-center px-3 py-4 shadow-md ring-8 ring-[#0F3D3E]/8 border-2 border-[#236566]"
              >
                <span className="text-[11px] font-semibold tracking-wide text-[#9BE0CD] whitespace-nowrap">
                  Trung tâm ngữ pháp
                </span>
                <p className="mt-1 font-display text-[22px] sm:text-[24px] font-bold leading-tight whitespace-nowrap">
                  <span className="text-[#8CE6CE]">V-ing</span>
                  <span className="text-white/75 text-[18px] mx-1">&amp;</span>
                  <span className="text-[#F8C497]">To-V</span>
                </p>
                <p className="mt-1.5 text-[11.5px] leading-snug text-[#D3E6E3] max-w-[144px]">
                  Nhìn cụm trước · Đọc ngữ cảnh
                </p>
              </div>
            </div>

            {/* Left Column: V-ing Branches */}
            <div className="order-2 lg:order-1 space-y-3">
              <div className="flex items-center justify-between gap-2 px-1">
                <h2 className="text-[13px] font-bold text-[#0B6655]">
                  Nhánh trái · <span className="whitespace-nowrap">V-ing</span> (Danh động từ &amp; Phân từ)
                </h2>
                <span className="font-mono text-[11px] text-[#536B6D] tabular-nums whitespace-nowrap shrink-0">
                  4 ý
                </span>
              </div>
              <div className="space-y-3">{vingNodes.map(renderLeafNode)}</div>
            </div>

            {/* Right Column: To-V Branches */}
            <div className="order-3 lg:order-3 space-y-3">
              <div className="flex items-center justify-between gap-2 px-1">
                <h2 className="text-[13px] font-bold text-[#9A3412]">
                  Nhánh phải · <span className="whitespace-nowrap">To-V</span> (Nguyên mẫu có to)
                </h2>
                <span className="font-mono text-[11px] text-[#536B6D] tabular-nums whitespace-nowrap shrink-0">
                  4 ý
                </span>
              </div>
              <div className="space-y-3">{tovNodes.map(renderLeafNode)}</div>
            </div>
          </div>

          {/* Bottom Curved Branch Row: Contrast & Exam Traps */}
          <div className="relative z-10 mt-8 lg:mt-14 pt-5 lg:pt-0 border-t lg:border-t-0 border-[#E2EBEA]">
            <div className="flex items-center justify-between lg:justify-center gap-3 mb-3.5 px-1">
              <h2 className="relative z-10 bg-[#FAFDFC] px-3 py-0.5 rounded-md text-[13px] font-bold text-[#3730A3]">
                Nhánh dưới · Đổi nghĩa, Bẫy giới từ &amp; V không to
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 max-w-[960px] mx-auto">
              {bothNodes.map(renderLeafNode)}
            </div>
          </div>
        </div>

        {/* SLEEK LIVE CONCEPT INSPECTOR STRIP (Directly below Mind Map — zero extra scroll!) */}
        <div
          data-testid="mindmap-inspector"
          className="mt-5 bg-white border border-[#DCE4E3] rounded-2xl p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left info: Title + Summary + Formula */}
            <div className="lg:col-span-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`font-mono text-xs font-semibold px-2 py-0.5 rounded-md ${selectedStyle.codeBg}`}
                  >
                    {selectedNode.code}
                  </span>
                  <span className={`text-xs font-semibold ${selectedStyle.accentText}`}>
                    {selectedStyle.label}
                  </span>
                  <span className="text-xs text-[#6B8284] font-mono tabular-nums">
                    ({selectedIndex + 1}/{MIND_MAP_NODES.length})
                  </span>
                </div>

                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => stepNode(-1)}
                    aria-label="Nhánh trước"
                    className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-[#DCE4E3] text-[#395355] hover:bg-[#F1F5F4] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepNode(1)}
                    aria-label="Nhánh tiếp theo"
                    className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-[#DCE4E3] text-[#395355] hover:bg-[#F1F5F4] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="font-display text-2xl font-bold text-[#0F3D3E]">
                {selectedNode.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#354E50]">{selectedNode.summary}</p>

              <div
                className={`px-3.5 py-2.5 rounded-xl border font-mono text-[13px] font-medium ${selectedStyle.formulaBg} ${selectedStyle.accentText}`}
              >
                {selectedNode.formula}
              </div>
            </div>

            {/* Right info: Example + Keywords + Jump button */}
            <div className="lg:col-span-6 lg:border-l lg:border-[#EDF2F1] lg:pl-6 space-y-3.5">
              <div>
                <p className="text-xs font-semibold text-[#536B6D] mb-1.5">Ví dụ song ngữ</p>
                {selectedNode.examples.map((ex, i) => (
                  <HighlightExample
                    key={i}
                    en={ex.en}
                    highlight={ex.highlight}
                    vi={ex.vi}
                    tone={selectedNode.group}
                  />
                ))}
              </div>

              <div className="pt-3 border-t border-[#EDF2F1]">
                <p className="text-xs font-semibold text-[#536B6D] mb-1">Từ khóa nhận diện</p>
                <p className="font-mono text-[12.5px] leading-relaxed text-[#1B3A3C]">
                  {selectedNode.keywords.join(' · ')}
                </p>
              </div>

              {selectedNode.caution && (
                <p className="text-xs leading-relaxed text-[#4C6466] bg-[#F7F9F8] border border-[#E2E9E8] rounded-lg px-3 py-2">
                  <strong className="text-[#112A2C]">Lưu ý: </strong>
                  {selectedNode.caution}
                </p>
              )}

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onOpenKnowledgeTab(selectedNode.targetTab);
                    document.getElementById('kien-thuc')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B6655] hover:underline underline-offset-4 cursor-pointer"
                >
                  Xem bảng tóm tắt chi tiết mục này
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
