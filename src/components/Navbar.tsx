import { useState } from 'react';
import { Menu, Presentation, X } from 'lucide-react';

interface NavbarProps {
  onSelectKnowledgeTab: (tab: 'ving' | 'tov' | 'compare' | 'traps') => void;
  onJumpToPractice: () => void;
  onOpenPresentation: () => void;
}

export function Navbar({
  onSelectKnowledgeTab,
  onJumpToPractice,
  onOpenPresentation,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const jumpToSection = (id: string, tab?: 'ving' | 'tov' | 'compare' | 'traps') => {
    setMenuOpen(false);
    if (tab) {
      onSelectKnowledgeTab(tab);
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F9F8]/95 backdrop-blur-sm border-b border-[#DCE4E3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#so-do"
          className="font-display text-lg sm:text-xl font-bold text-[#0F3D3E] whitespace-nowrap shrink-0"
        >
          Sổ tay V-ing &amp; To-V
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#395355]"
        >
          <a
            href="#so-do"
            className="py-1 whitespace-nowrap shrink-0 hover:text-[#0F3D3E] hover:underline underline-offset-8 decoration-2 decoration-[#0D7A66] transition-colors"
          >
            Sơ đồ tư duy
          </a>
          <a
            href="#kien-thuc"
            onClick={() => onSelectKnowledgeTab('ving')}
            className="py-1 whitespace-nowrap shrink-0 hover:text-[#0F3D3E] hover:underline underline-offset-8 decoration-2 decoration-[#0D7A66] transition-colors"
          >
            Tóm tắt nhanh
          </a>
          <a
            href="#kien-thuc"
            onClick={() => onSelectKnowledgeTab('compare')}
            className="py-1 whitespace-nowrap shrink-0 hover:text-[#0F3D3E] hover:underline underline-offset-8 decoration-2 decoration-[#0D7A66] transition-colors"
          >
            So sánh &amp; Bẫy
          </a>
          <a
            href="#bai-tap"
            className="py-1 whitespace-nowrap shrink-0 hover:text-[#0F3D3E] hover:underline underline-offset-8 decoration-2 decoration-[#0D7A66] transition-colors"
          >
            Luyện tập
          </a>
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPresentation}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F3D3E] rounded-lg hover:bg-[#165354] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <Presentation className="w-4 h-4 text-[#8CE6CE]" />
            Thuyết trình
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Đóng mục lục' : 'Mở mục lục'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE4E3] bg-white text-[#0F3D3E] hover:bg-[#EDF3F1] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mục lục di động"
          className="md:hidden border-t border-[#DCE4E3] bg-white px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#so-do"
              onClick={() => setMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[#112A2C] rounded-lg hover:bg-[#F1F5F4] min-h-[44px] flex items-center"
            >
              Sơ đồ tư duy
            </a>
            <button
              type="button"
              onClick={() => jumpToSection('kien-thuc', 'ving')}
              className="text-left px-3 py-2.5 text-sm font-medium text-[#112A2C] rounded-lg hover:bg-[#F1F5F4] min-h-[44px] flex items-center cursor-pointer"
            >
              Tóm tắt nhanh V-ing &amp; To-V
            </button>
            <button
              type="button"
              onClick={() => jumpToSection('kien-thuc', 'compare')}
              className="text-left px-3 py-2.5 text-sm font-medium text-[#112A2C] rounded-lg hover:bg-[#F1F5F4] min-h-[44px] flex items-center cursor-pointer"
            >
              So sánh &amp; Bẫy dễ nhầm
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onJumpToPractice();
              }}
              className="text-left px-3 py-2.5 text-sm font-medium text-[#112A2C] rounded-lg hover:bg-[#F1F5F4] min-h-[44px] flex items-center cursor-pointer"
            >
              Làm 25 câu luyện tập
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPresentation();
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F3D3E] rounded-lg hover:bg-[#165354] min-h-[44px] cursor-pointer"
            >
              <Presentation className="w-4 h-4 text-[#8CE6CE]" />
              Thuyết trình &amp; Lời dẫn MC
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
