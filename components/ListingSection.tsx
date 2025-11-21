
import React from 'react';
import Card from './Card';
import { Property } from '../types';

// Pool of reliable Unsplash images for variation
const propertyImages = [
  "https://images.unsplash.com/photo-1600596542815-2255c3056284?q=80&w=2072&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512918760532-3ed862d89916?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=2070&auto=format&fit=crop"
];

const generateProperties = (count: number): Property[] => {
  return Array.from({ length: count }, (_, i) => {
    const typeOptions = ["Вторинний ринок", "Будинок", "Пентхаус", "Комерція", "Вілла"];
    const type = typeOptions[Math.floor(Math.random() * typeOptions.length)];
    const area = Math.floor(Math.random() * 400 + 50);
    const price = Math.floor(Math.random() * 2000 + 100);
    const rooms = Math.floor(Math.random() * 6) + 1;
    
    return {
      id: i + 1,
      title: `Об'єкт №${i + 1}: ${type} Premium Class`,
      type: type,
      price: `$${price.toLocaleString()},000`,
      area: `${area} м²`,
      rooms: rooms,
      imageUrl: propertyImages[i % propertyImages.length],
      description: "Вишукана нерухомість з сучасним ремонтом та панорамними вікнами."
    };
  });
};

const sampleProperties: Property[] = generateProperties(50);

const ListingSection: React.FC = () => {
  return (
    <section id="catalog" className="px-4 md:px-20 pb-24 relative z-10">
      <div className="flex items-center gap-4 mb-12">
         <div className="h-px bg-white/10 flex-1"></div>
         <span className="text-neutral-500 uppercase tracking-widest text-xs font-bold">Актуальні Пропозиції ({sampleProperties.length})</span>
         <div className="h-px bg-white/10 flex-1"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {sampleProperties.map((prop) => (
          <Card key={prop.id} property={prop} />
        ))}
      </div>

      <div className="mt-16 flex justify-center">
         <button className="px-8 py-4 rounded-full border border-white/10 bg-white/5 hover:bg-white hover:text-black transition-all duration-300 text-sm font-bold uppercase tracking-widest">
            Завантажити ще
         </button>
      </div>
    </section>
  );
};

export default ListingSection;
