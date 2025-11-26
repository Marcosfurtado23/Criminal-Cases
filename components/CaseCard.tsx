import React from 'react';
import { CrimeCase } from '../types';
import { FileText, MapPin, Calendar, CheckCircle, XCircle, Tag } from 'lucide-react';

interface CaseCardProps {
  data: CrimeCase;
  onClick: (c: CrimeCase) => void;
}

export const CaseCard: React.FC<CaseCardProps> = ({ data, onClick }) => {
  return (
    <div 
      onClick={() => onClick(data)}
      className="group relative bg-slate-900 border border-slate-700 hover:border-red-800 transition-all duration-300 cursor-pointer overflow-hidden rounded-sm shadow-lg hover:shadow-red-900/20"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-slate-800 via-red-900 to-slate-800 opacity-50 group-hover:opacity-100 transition-opacity" />
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <span className="font-typewriter text-xs text-red-500 uppercase tracking-widest border border-red-900/50 px-2 py-0.5 rounded bg-red-950/20">
            CONFIDENCIAL
          </span>
          {data.solved ? (
            <div className="flex items-center text-green-600 text-xs gap-1">
              <CheckCircle size={12} /> Resolvido
            </div>
          ) : (
            <div className="flex items-center text-red-500 text-xs gap-1">
              <XCircle size={12} /> Em Aberto
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-red-500 transition-colors font-typewriter">
          {data.title}
        </h3>
        
        <p className="text-slate-400 text-sm line-clamp-3 mb-4 font-sans leading-relaxed">
          {data.summary}
        </p>

        {data.tags && data.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {data.tags.map((tag, index) => (
              <div 
                key={index}
                className="flex items-center gap-1 text-[10px] font-typewriter uppercase tracking-wider text-slate-400 border border-slate-700 px-2 py-0.5 rounded bg-slate-800/50"
              >
                <Tag size={10} className="text-slate-500" />
                {tag}
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-2 text-xs text-slate-500 font-typewriter border-t border-slate-800 pt-3">
          <div className="flex items-center gap-2">
            <Calendar size={12} className="text-slate-600" />
            {data.date}
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={12} className="text-slate-600" />
            {data.location}
          </div>
        </div>
      </div>
      
      {/* Tape effect on corner */}
      <div className="absolute -top-3 -right-8 w-24 h-8 bg-yellow-600/20 rotate-45 backdrop-blur-sm border border-yellow-600/10" />
    </div>
  );
};