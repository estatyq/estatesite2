
import React, { useRef, useState } from 'react';
import { Property } from '../types';
import { ChevronRight, Maximize2, BedDouble } from 'lucide-react';

interface CardProps {
  property: Property;
}

const Card: React.FC<CardProps> = ({ property }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;

    const div = divRef.current;
    const rect = div.getBoundingClientRect();

    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div 
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col bg-[#0a0a0a] rounded-[2.5rem] overflow-hidden transition-all duration-500 w-full border border-white/5 hover:border-white/10"
    >
      {/* Spotlight Effect */}
      <div 
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 opacity-0 group-hover:opacity-100 z-10 rounded-[2.5rem]"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255, 255, 255, 0.03), transparent 40%)`
        }}
      />
      
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden bg-[#050505] m-2 mb-0 rounded-[2rem]">
        <img 
          src={property.imageUrl} 
          alt={property.title} 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60"></div>
        
        {/* Floating Price Tag */}
        <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
          <p className="text-white font-medium tracking-tight">{property.price}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1 relative z-20">
        
        <div className="mb-6">
          <div className="flex justify-between items-start mb-2">
             <p className="text-neutral-500 text-[10px] font-bold uppercase tracking-widest bg-white/5 px-2 py-1 rounded-md w-fit">{property.type}</p>
          </div>
          <h3 className="text-xl font-medium text-gray-200 group-hover:text-white transition-colors duration-300 leading-snug">{property.title}</h3>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5 group-hover:border-white/10 transition-colors">
             <div className="flex items-center gap-5 text-neutral-400 text-sm">
                 <span className="flex items-center gap-2"><Maximize2 size={14} /> {property.area}</span>
                 <span className="flex items-center gap-2"><BedDouble size={14} /> {property.rooms}</span>
             </div>
             
             <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
               <ChevronRight size={16} />
             </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
