import React, { useState, useEffect } from 'react';
import { GunLoader } from './components/GunLoader';
import { CaseCard } from './components/CaseCard';
import { CaseCarousel } from './components/CaseCarousel';
import { CaseModal } from './components/CaseModal';
import { searchCases } from './services/geminiService';
import { CrimeCase } from './types';
import { Search, Siren, AlertTriangle } from 'lucide-react';

const SUGGESTED_TOPICS = [
  "Serial Killers BR",
  "Crimes de Hollywood",
  "Casos não resolvidos anos 80",
  "O Zodiac Killer",
  "Jack o Estripador"
];

export default function App() {
  const [loadingScreen, setLoadingScreen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [cases, setCases] = useState<CrimeCase[]>([]);
  const [selectedCase, setSelectedCase] = useState<CrimeCase | null>(null);

  // Initial load of some famous cases
  useEffect(() => {
    if (!loadingScreen) {
        handleSearch("Casos famosos internacionais", true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadingScreen]);

  const handleSearch = async (query: string, isAuto = false) => {
    if (!query.trim()) return;
    setSearching(true);
    setSearchQuery(query);
    
    const results = await searchCases(query);
    setCases(results);
    setSearching(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(searchQuery);
    }
  };

  // Logic to split cases if there are many (more than 3)
  const showCarousel = cases.length > 3;
  const gridCases = showCarousel ? cases.slice(0, 3) : cases;
  const carouselCases = showCarousel ? cases.slice(3) : [];

  return (
    <>
      {loadingScreen && <GunLoader onFinished={() => setLoadingScreen(false)} />}

      {!loadingScreen && (
        <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-slate-200">
          
          {/* Navbar / Header */}
          <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 shadow-2xl">
            <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-red-700 p-2 rounded-full shadow-[0_0_15px_rgba(185,28,28,0.5)]">
                  <Siren size={24} className="text-white animate-pulse" />
                </div>
                <h1 className="text-2xl font-typewriter font-bold text-slate-100 tracking-widest uppercase">
                  Arquivo<span className="text-red-600">Criminal</span>
                </h1>
              </div>

              <div className="relative w-full md:w-96">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Investigar caso ou tópico..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-full py-2 pl-4 pr-12 text-slate-200 focus:outline-none focus:border-red-700 focus:ring-1 focus:ring-red-900 transition-all font-typewriter text-sm shadow-inner"
                />
                <button 
                  onClick={() => handleSearch(searchQuery)}
                  className="absolute right-1 top-1 bg-slate-800 hover:bg-red-900 p-1.5 rounded-full text-slate-400 hover:text-white transition-colors"
                >
                  <Search size={18} />
                </button>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="container mx-auto px-4 py-8">
            
            {/* Tags / Quick Filters */}
            <div className="flex flex-wrap gap-2 mb-8 justify-center md:justify-start">
              {SUGGESTED_TOPICS.map((topic) => (
                <button
                  key={topic}
                  onClick={() => handleSearch(topic)}
                  className="px-3 py-1 bg-slate-900 border border-slate-800 hover:border-red-800 text-xs text-slate-400 hover:text-slate-200 rounded transition-colors font-typewriter uppercase"
                >
                  {topic}
                </button>
              ))}
            </div>

            {searching ? (
              <div className="flex flex-col items-center justify-center py-24 opacity-70">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-slate-800 border-t-red-700 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-red-700">
                     <Search size={20} />
                  </div>
                </div>
                <p className="mt-4 font-typewriter text-red-500 tracking-widest animate-pulse">COLETANDO PISTAS...</p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-2">
                  <AlertTriangle size={18} className="text-yellow-600" />
                  <h2 className="text-lg font-bold text-slate-300 font-typewriter uppercase">
                    {cases.length > 0 ? "Arquivos Principais" : "Nenhum caso localizado"}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {gridCases.map((crimeCase, index) => (
                    <CaseCard 
                      key={crimeCase.id || `grid-${index}`} 
                      data={crimeCase} 
                      onClick={setSelectedCase} 
                    />
                  ))}
                </div>

                {/* Carousel for extra cases */}
                {showCarousel && carouselCases.length > 0 && (
                  <CaseCarousel 
                    title="Evidências Relacionadas" 
                    cases={carouselCases} 
                    onCaseClick={setSelectedCase} 
                  />
                )}

                {cases.length === 0 && !searching && (
                  <div className="text-center py-20 text-slate-600 font-typewriter">
                    <p>O banco de dados está silencioso.</p>
                    <p className="text-sm mt-2">Tente pesquisar por um nome, local ou tipo de crime.</p>
                  </div>
                )}
              </>
            )}
          </main>

          {/* Footer */}
          <footer className="border-t border-slate-900 py-8 mt-12 text-center text-slate-600 text-xs font-typewriter">
            <p>&copy; {new Date().getFullYear()} ARQUIVO CRIMINAL. ACESSO RESTRITO.</p>
            <p className="mt-1 text-slate-700">Desenvolvido com Gemini AI. Verifique os fatos de forma independente.</p>
          </footer>

          {/* Modal */}
          <CaseModal 
            caseData={selectedCase} 
            onClose={() => setSelectedCase(null)} 
          />

        </div>
      )}
    </>
  );
}
