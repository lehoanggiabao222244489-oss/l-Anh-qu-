import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { MindMapSection } from './components/MindMapSection';
import { KnowledgeHub, type KnowledgeTab } from './components/KnowledgeHub';
import { PracticeSection } from './components/PracticeSection';
import { PresentationMode } from './components/PresentationMode';

export default function App() {
  const [knowledgeTab, setKnowledgeTab] = useState<KnowledgeTab>('ving');
  const [presentationOpen, setPresentationOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('present') === '1';
  });

  const handleJumpToPractice = () => {
    document.getElementById('bai-tap')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F7F9F8] text-[#112A2C] flex flex-col">
      <Navbar
        onSelectKnowledgeTab={setKnowledgeTab}
        onJumpToPractice={handleJumpToPractice}
        onOpenPresentation={() => setPresentationOpen(true)}
      />

      <main className="flex-1">
        <MindMapSection
          onOpenKnowledgeTab={setKnowledgeTab}
          onOpenPresentation={() => setPresentationOpen(true)}
        />
        <KnowledgeHub activeTab={knowledgeTab} onTabChange={setKnowledgeTab} />
        <PracticeSection />
      </main>

      <footer className="border-t border-[#DCE4E3] bg-white py-6">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#536B6D]">
          <p className="font-medium text-[#0F3D3E]">
            Sổ tay Ngữ pháp V-ing &amp; To-V · Sơ đồ tư duy, bài thuyết trình MC &amp; 25 câu luyện tập
          </p>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => setPresentationOpen(true)}
              className="font-semibold text-[#0B6655] hover:underline whitespace-nowrap cursor-pointer"
            >
              Chế độ thuyết trình
            </button>
            <a href="#so-do" className="hover:text-[#0F3D3E] hover:underline whitespace-nowrap">
              Sơ đồ tư duy
            </a>
            <a href="#kien-thuc" className="hover:text-[#0F3D3E] hover:underline whitespace-nowrap">
              Tóm tắt nhanh
            </a>
            <a href="#bai-tap" className="hover:text-[#0F3D3E] hover:underline whitespace-nowrap">
              Bài tập 25 câu
            </a>
          </div>
        </div>
      </footer>

      {presentationOpen && (
        <PresentationMode
          onClose={() => setPresentationOpen(false)}
          onJumpToPractice={handleJumpToPractice}
        />
      )}
    </div>
  );
}
