import React, { useRef } from 'react';
import { CrimeCase } from '../types';
import { CaseCard } from './CaseCard';
import { ChevronLeft, ChevronRight, FolderOpen } from 'lucide-react';

interface CaseCarouselProps {
  title: string;
  cases: CrimeCase[];
  onCaseClick: (c: CrimeCase) => void;
}

export const CaseCarousel: React.FC<CaseCarouselProps> = ({ title, cases, onCaseClick }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 340;
      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  if (cases.length === 0) return null;

  return (
    <div className="my-8 relative animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between mb-6 px-2">
        <div className="flex items-center gap-3">
          <FolderOpen className="text-red-700" size={24} />
          <h2 className="text-xl font-bold font-typewriter text-slate-200 uppercase tracking-widest border-l-4 border-red-800 pl-3">
            {title}
          </h2>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => scroll('left')}
            className="p-2 bg-slate-900 border border-slate-700 hover:border-red-600 hover:text-red-500 rounded-sm transition-all text-slate-400"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-2 bg-slate-900 border border-slate-700 hover:border-red-600 hover:text-red-500 rounded-sm transition-all text-slate-400"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Gradient masks for scroll hint */}
      <div className="absolute left-0 top-16 bottom-0 w-8 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-16 bottom-0 w-8 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-8 px-2 scrollbar-hide snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {cases.map((c, idx) => (
          <div key={c.id || idx} className="min-w-[300px] md:min-w-[350px] snap-start">
            <CaseCard data={c} onClick={onCaseClick} />
          </div>
        ))}
      </div>
    </div>
  );
};
