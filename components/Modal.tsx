
import React from 'react';
import { RoadmapItem } from '../types';

interface ModalProps {
  item: RoadmapItem | null;
  onClose: () => void;
  insight: string;
  loadingInsight: boolean;
}

const Modal: React.FC<ModalProps> = ({ item, onClose, insight, loadingInsight }) => {
  if (!item) return null;

  const headerColor = item.type === 'TECH' ? 'bg-[#6a041a]' : 'bg-[#9a0526]';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-200">
        <div className={`p-6 ${headerColor} text-white flex justify-between items-center`}>
          <h2 className="text-xl font-bold uppercase tracking-widest">{item.title}</h2>
          <button onClick={onClose} className="hover:rotate-90 transition-transform duration-200 bg-white bg-opacity-20 p-1 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-8">
          <div className="mb-6">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Descripción del módulo</h3>
            <p className="text-gray-800 leading-relaxed text-sm md:text-base">{item.description}</p>
          </div>
          
          <div className="mt-8 border-t border-gray-100 pt-6">
            <h3 className="text-xs font-black text-[#ab022f] uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Perspectiva Técnica IA
            </h3>
            {loadingInsight ? (
              <div className="flex items-center gap-3 text-gray-400 italic py-2">
                <div className="animate-spin h-5 w-5 border-2 border-[#ab022f] border-t-transparent rounded-full"></div>
                <span className="text-sm">Generando guía académica...</span>
              </div>
            ) : (
              <p className="text-gray-600 text-sm leading-relaxed italic bg-gray-50 p-4 rounded-lg border-l-4 border-[#ab022f]">
                {insight}
              </p>
            )}
          </div>
        </div>
        <div className="p-4 bg-gray-50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-8 py-2.5 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-all shadow-md active:scale-95"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
