
import React, { useState, useCallback } from 'react';
import { ROADMAP_DATA } from './constants';
import { RoadmapItem } from './types';
import RoadmapNode from './components/RoadmapNode';
import Modal from './components/Modal';
import { getTopicInsight } from './services/geminiService';

const App: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<RoadmapItem | null>(null);
  const [insight, setInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState<boolean>(false);
  const [completedItems] = useState<Set<string>>(new Set());

  const handleNodeClick = useCallback(async (item: RoadmapItem) => {
    setSelectedItem(item);
    setLoadingInsight(true);
    setInsight('');
    const aiText = await getTopicInsight(item.title);
    setInsight(aiText);
    setLoadingInsight(false);
  }, []);

  const closeModal = () => {
    setSelectedItem(null);
    setInsight('');
  };

  return (
    <div className="min-h-screen bg-[#fafafa] pb-24 selection:bg-[#ab022f] selection:text-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#6a041a] rounded-xl flex items-center justify-center font-black text-2xl text-white shadow-xl rotate-3">N</div>
            <div>
              <h1 className="text-xl font-black text-gray-900 leading-none tracking-tight">CARRERA DE REDES</h1>
              <p className="text-xs text-[#ab022f] font-bold uppercase tracking-widest mt-1">Roadmap Académico</p>
            </div>
          </div>
          <div className="hidden md:block">
            <span className="px-4 py-1.5 bg-gray-100 rounded-full text-[10px] font-black text-gray-500 uppercase tracking-widest border border-gray-200">
              Guía de Aprendizaje v2.0
            </span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-6 pt-16 pb-12 text-center">
        <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 tracking-tighter">
          Trazando tu <span className="text-[#6a041a]">Éxito</span>
        </h2>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-10 font-medium">
          Un flujo lógico diseñado para llevarte desde el soporte básico hasta la arquitectura de redes industriales y nube.
        </p>
        
        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-8 py-6 px-8 bg-white rounded-2xl shadow-sm border border-gray-100 inline-flex mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-md bg-[#6a041a]"></div>
            <span className="text-xs font-black text-gray-600 uppercase tracking-wider">Cursos / Tecnologías</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-md bg-[#9a0526]"></div>
            <span className="text-xs font-black text-gray-600 uppercase tracking-wider">Hito / Checkpoint</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-1 bg-[#ab022f] rounded-full"></div>
            <span className="text-xs font-black text-gray-600 uppercase tracking-wider">Conexión</span>
          </div>
        </div>
      </div>

      {/* Roadmap Flow */}
      <main className="max-w-xl mx-auto px-6 relative mt-10">
        {/* Main central vertical fucsia line */}
        <div className="absolute left-1/2 top-10 bottom-0 w-1 bg-[#ab022f] -translate-x-1/2 opacity-20 hidden md:block"></div>

        {ROADMAP_DATA.map((cycle, cycleIdx) => (
          <section key={cycle.number} className="mb-24 relative">
            {/* Cycle Badge */}
            <div className="flex justify-center mb-12 relative z-10">
              <div className="bg-white border-2 border-[#ab022f] px-8 py-3 rounded-2xl shadow-xl transform -rotate-1">
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#ab022f]">
                  Ciclo {cycle.number}: <span className="text-gray-900 ml-2">{cycle.title}</span>
                </h3>
              </div>
            </div>

            {/* Nodes Container */}
            <div className="flex flex-col gap-8 items-center relative">
              {cycle.items.map((item, idx) => (
                <div key={item.id} className="w-full flex justify-center relative group">
                  {/* Vertical connector line */}
                  <div className={`absolute top-full h-8 w-1 bg-[#ab022f] left-1/2 -translate-x-1/2 z-0 ${idx === cycle.items.length - 1 ? 'hidden' : 'block'}`}></div>
                  
                  <RoadmapNode 
                    item={item} 
                    onClick={handleNodeClick} 
                    isCompleted={completedItems.has(item.id)} 
                  />
                </div>
              ))}
            </div>

            {/* Inter-cycle connector line */}
            {cycleIdx < ROADMAP_DATA.length - 1 && (
              <div className="flex justify-center mt-12">
                <div className="w-1 h-20 bg-[#ab022f] opacity-50 border-dotted border-l-4"></div>
              </div>
            )}
          </section>
        ))}
      </main>

      {/* Scroll to top */}
      <div className="fixed bottom-8 right-8 z-40">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-white p-4 rounded-2xl shadow-2xl border border-gray-100 hover:scale-110 transition-transform active:scale-95 group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#ab022f] group-hover:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>

      {/* Detail Modal */}
      <Modal 
        item={selectedItem} 
        onClose={closeModal} 
        insight={insight}
        loadingInsight={loadingInsight}
      />

      <footer className="max-w-4xl mx-auto border-t border-gray-200 mt-20 pt-12 pb-20 text-center">
        <div className="flex justify-center gap-6 mb-6">
           <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
           <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
           <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
        </div>
        <p className="text-gray-400 text-xs font-black uppercase tracking-widest">
          Diseño Educativo Avanzado • {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

export default App;
