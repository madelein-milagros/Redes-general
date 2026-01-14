
import React from 'react';
import { ItemType, RoadmapItem } from '../types';

interface RoadmapNodeProps {
  item: RoadmapItem;
  onClick: (item: RoadmapItem) => void;
  isCompleted?: boolean;
}

const RoadmapNode: React.FC<RoadmapNodeProps> = ({ item, onClick, isCompleted }) => {
  const isTech = item.type === ItemType.TECH;
  
  return (
    <div 
      onClick={() => onClick(item)}
      className={`
        relative group cursor-pointer p-5 rounded-xl shadow-md border-2 transition-all duration-300 
        w-full max-w-sm mx-auto flex items-center justify-center text-center
        ${isTech 
          ? 'bg-[#6a041a] border-[#6a041a] text-white hover:bg-[#800520]' 
          : 'bg-[#9a0526] border-[#9a0526] text-white hover:bg-[#b0062d]'}
        ${isCompleted ? 'opacity-80 scale-95 ring-2 ring-green-400' : 'hover:-translate-y-1 hover:shadow-xl'}
      `}
    >
      <span className="font-bold text-sm md:text-base select-none uppercase tracking-wide">
        {item.title}
      </span>
      {isCompleted && (
        <div className="absolute -top-3 -right-3 bg-green-500 text-white rounded-full p-1.5 shadow-lg z-10">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}
    </div>
  );
};

export default RoadmapNode;
