import React, { useEffect, useState } from 'react';
import { CrimeCase } from '../types';
import { getCaseDetails } from '../services/geminiService';
import { X, Loader2, FileWarning, Fingerprint } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface CaseModalProps {
  caseData: CrimeCase | null;
  onClose: () => void;
}

export const CaseModal: React.FC<CaseModalProps> = ({ caseData, onClose }) => {
  const [details, setDetails] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (caseData) {
      setLoading(true);
      setDetails(null);
      getCaseDetails(caseData.title).then((text) => {
        setDetails(text);
        setLoading(false);
      });
    }
  }, [caseData]);

  if (!caseData) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#f4f1ea] text-slate-900 rounded-sm shadow-2xl overflow-hidden flex flex-col max-h-[90vh] rotate-[0.5deg]">
        
        {/* Header: Looks like a file folder tab */}
        <div className="bg-[#e6e1d6] p-4 border-b border-[#d1cbb8] flex justify-between items-center relative">
           {/* Coffee stain */}
           <div className="absolute -top-4 left-20 w-24 h-24 rounded-full border-4 border-[#8b4513]/10 opacity-40 pointer-events-none blur-[1px]" />
           
           <div className="flex items-center gap-3">
             <div className="bg-red-700 text-white px-3 py-1 text-sm font-bold uppercase tracking-widest font-typewriter -rotate-2 shadow-sm">
               TOP SECRET
             </div>
             <h2 className="text-xl font-bold font-typewriter uppercase text-slate-800">
               CASE #{caseData.id || 'UNK-001'}
             </h2>
           </div>
           
           <button 
             onClick={onClose}
             className="p-2 hover:bg-red-100 rounded-full transition-colors text-red-900"
           >
             <X size={24} />
           </button>
        </div>

        {/* Content Area */}
        <div className="p-8 overflow-y-auto font-typewriter text-sm leading-relaxed relative bg-[url('https://www.transparenttextures.com/patterns/paper.png')]">
          
          <div className="flex flex-col md:flex-row gap-6 mb-8 border-b-2 border-dashed border-slate-300 pb-6">
            <div className="flex-1">
               <h1 className="text-3xl font-bold text-slate-900 mb-2">{caseData.title}</h1>
               <div className="flex flex-wrap gap-4 text-slate-600">
                 <span className="flex items-center gap-1"><FileWarning size={14}/> {caseData.solved ? 'ENCERRADO' : 'EM ABERTO'}</span>
                 <span className="flex items-center gap-1"><Fingerprint size={14}/> {caseData.location}</span>
               </div>
            </div>
            <div className="w-32 h-32 bg-slate-200 border-4 border-white shadow-md rotate-2 flex items-center justify-center overflow-hidden shrink-0">
               {/* Placeholder for mugshot or evidence photo */}
               <span className="text-slate-400 text-xs text-center p-2">EVIDÊNCIA FOTOGRÁFICA AUSENTE</span>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="animate-spin text-red-800" size={48} />
              <p className="text-slate-500 animate-pulse">Decodificando arquivos criptografados...</p>
            </div>
          ) : (
            <div className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:uppercase prose-p:text-slate-800 prose-li:text-slate-800">
              <ReactMarkdown>{details || ''}</ReactMarkdown>
            </div>
          )}

          <div className="mt-12 pt-6 border-t border-[#d1cbb8] text-center text-xs text-slate-500 uppercase tracking-widest">
            Departamento de Investigação Digital • Documento Gerado por IA
          </div>
        </div>
      </div>
    </div>
  );
};
