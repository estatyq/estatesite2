
import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Building2, ArrowUpRight, Map as MapIcon, Maximize2, Minimize2, Home, DollarSign, ChevronLeft, ChevronRight, ImageIcon, CheckCircle2, ChevronDown } from 'lucide-react';
import { TransactionType, PropertyType } from '../types';

// Declare Leaflet globally
declare const L: any;

const Hero: React.FC = () => {
  // --- State Management ---
  const [transaction, setTransaction] = useState<TransactionType>('sale');
  const [propertyType, setPropertyType] = useState<PropertyType>('apartment');
  const [location, setLocation] = useState<string>('kyiv');
  
  // Filters State
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [areaRange, setAreaRange] = useState({ min: '', max: '' });

  // --- Visual & Interaction State ---
  const [isExpanded, setIsExpanded] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);

  // Map Ref
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  // Slideshow Data - Curated for visual consistency and lighting adaptation
  const slides = [
    {
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop",
      label: "Stone Residence",
      color: "#d6d3d1", // Warm Gray - Matches stone/concrete
    },
    {
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop",
      label: "Azure Villa",
      color: "#0ea5e9", // Sky Blue - Matches pool/water
    },
    {
      url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop",
      label: "Emerald Night",
      color: "#10b981", // Emerald - Matches garden/vegetation
    },
    {
      url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2000&auto=format&fit=crop",
      label: "Amber Lounge",
      color: "#f59e0b", // Amber - Matches warm interior light
    },
    {
      url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2000&auto=format&fit=crop",
      label: "Autumn Estate",
      color: "#f97316", // Orange - Matches sunset/brick
    }
  ];

  const activeTheme = slides[currentSlide];

  // Auto-play slideshow (pauses on map or expanded)
  useEffect(() => {
    if (showMap || isExpanded) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [showMap, isExpanded]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // --- Data Definitions ---
  const transactions: { id: TransactionType; label: string }[] = [
    { id: 'sale', label: 'Купити' },
    { id: 'rent', label: 'Оренда' },
    { id: 'daily', label: 'Подобово' },
  ];

  const properties: { id: PropertyType; label: string }[] = [
    { id: 'apartment', label: 'Квартира' },
    { id: 'house', label: 'Будинок' },
    { id: 'commercial', label: 'Комерція' },
    { id: 'land', label: 'Земля' },
    { id: 'garage', label: 'Гараж' },
  ];

  const locations = [
      { id: 'kyiv', label: 'Київ', coords: [50.4501, 30.5234] },
      { id: 'lviv', label: 'Львів', coords: [49.8397, 24.0297] },
      { id: 'odesa', label: 'Одеса', coords: [46.4825, 30.7233] },
      { id: 'dnipro', label: 'Дніпро', coords: [48.4647, 35.0462] },
      { id: 'bukovel', label: 'Буковель', coords: [48.3574, 24.4064] }
  ];

  const availableProperties = properties.filter(p => {
    if (transaction === 'daily') return ['apartment', 'house'].includes(p.id);
    return true;
  });

  useEffect(() => {
    const valid = availableProperties.find(p => p.id === propertyType);
    if (!valid) setPropertyType(availableProperties[0].id);
  }, [transaction]);


  // --- Leaflet Map Initialization ---
  useEffect(() => {
    if (showMap && !mapInstanceRef.current && mapContainerRef.current && typeof L !== 'undefined') {
      const selectedLoc = locations.find(l => l.id === location) || locations[0];
      
      const map = L.map(mapContainerRef.current, {
        center: selectedLoc.coords,
        zoom: 13,
        zoomControl: false,
        attributionControl: false
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(map);
      
      L.control.zoom({ position: 'bottomright' }).addTo(map);

      mapInstanceRef.current = map;
      
      // Add initial dummy markers
      addRandomMarkers(map, selectedLoc.coords);
    }
  }, [showMap]);

  // Update map view when location changes
  useEffect(() => {
    if (mapInstanceRef.current) {
      const selectedLoc = locations.find(l => l.id === location);
      if (selectedLoc) {
        mapInstanceRef.current.flyTo(selectedLoc.coords, 13, { duration: 1.5 });
        addRandomMarkers(mapInstanceRef.current, selectedLoc.coords);
      }
    }
  }, [location]);

  const addRandomMarkers = (map: any, center: number[]) => {
    // Clear existing markers
    markersRef.current.forEach(m => map.removeLayer(m));
    markersRef.current = [];

    // Custom Icon
    const customIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div class="w-8 h-8 bg-amber-500 rounded-full border-2 border-black shadow-lg flex items-center justify-center transform hover:scale-110 transition-transform">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="text-black"><path d="M3 21h18"/><path d="M5 21V7l8-4 8 4v14"/><path d="M17 21v-8H7v8"/></svg>
             </div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32]
    });

    // Add 5 random markers around center
    for (let i = 0; i < 5; i++) {
      const lat = center[0] + (Math.random() - 0.5) * 0.04;
      const lng = center[1] + (Math.random() - 0.5) * 0.04;
      const price = `$${(200 + Math.random() * 500).toFixed(0)}k`;
      
      const marker = L.marker([lat, lng], { icon: customIcon })
        .addTo(map)
        .bindPopup(`
          <div class="font-sans">
            <div class="text-xs font-bold text-gray-400 uppercase mb-1">Apartment</div>
            <div class="text-lg font-bold text-white mb-1">${price}</div>
            <div class="text-sm text-gray-300">Premium view, 3 rooms</div>
          </div>
        `);
      
      markersRef.current.push(marker);
    }
  };


  return (
    <section className="w-full flex flex-col gap-6">
      <style>{`
        @keyframes pulseGlow {
          0% { opacity: 0.3; filter: blur(60px); transform: scale(1); }
          50% { opacity: 0.5; filter: blur(80px); transform: scale(1.05); }
          100% { opacity: 0.3; filter: blur(60px); transform: scale(1); }
        }
        .smooth-transition {
          transition-timing-function: cubic-bezier(0.76, 0, 0.24, 1);
          transition-duration: 800ms;
        }
      `}</style>

      {/* ==========================================
          MAIN MERGED BLOCK
          Architecture: Flexbox (Desktop) / Column (Mobile)
          Animation Strategy: Width manipulation instead of Grid columns/Order swapping for smoothness.
         ========================================== */}
      <div 
        className="relative w-full bg-[#0a0a0a] border rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row smooth-transition shadow-2xl"
        style={{
          boxShadow: `0 0 120px -40px ${activeTheme.color}30`,
          borderColor: `${activeTheme.color}40`,
          height: isExpanded ? '85vh' : '600px', // Synchronized height transition
          minHeight: '600px'
        }}
      >
        
        {/* --- LEFT PANEL: Text & Controls --- 
            Logic: Width shrinks to 0 when expanded, opacity fades out.
        */}
        <div 
          className={`
            relative z-10 flex flex-col justify-center bg-[#0a0a0a] smooth-transition overflow-hidden
            ${isExpanded ? 'lg:w-0 lg:opacity-0 pointer-events-none' : 'lg:w-[45%] opacity-100'}
            order-2 lg:order-1
            w-full border-t lg:border-t-0 lg:border-r border-white/5
          `}
        >
           {/* Inner content wrapper with fixed width to prevent text reflow during shrink animation */}
           <div className="w-full lg:w-[500px] xl:w-[600px] p-8 md:p-12 flex flex-col h-full justify-center relative">
               
               {/* Ambient backlight for text */}
               <div 
                 className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none"
                 style={{ background: `radial-gradient(circle at 0% 0%, ${activeTheme.color}40 0%, transparent 60%)` }}
               ></div>

               <div className="flex flex-col gap-8 relative z-10">
                   {/* Header Tag */}
                   <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 w-fit">
                      <div 
                        className="w-2 h-2 rounded-full animate-pulse shadow-[0_0_10px]"
                        style={{ backgroundColor: activeTheme.color, boxShadow: `0 0 10px ${activeTheme.color}` }}
                      ></div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">Premium Real Estate</span>
                   </div>

                   <div className="space-y-6">
                     <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] text-white tracking-tight">
                        Знайдіть свій <br />
                        <span 
                          style={{ color: activeTheme.color, textShadow: `0 0 40px ${activeTheme.color}60` }} 
                          className="transition-colors duration-700"
                        >
                          ідеал.
                        </span>
                     </h1>

                     {/* LIST STYLE DESCRIPTION */}
                     <div className="w-full flex flex-col border-t border-white/5">
                        {[
                          { 
                              text: "Оберіть бажаний тип нерухомості", 
                              icon: Building2, 
                              action: () => document.getElementById('property-types')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                          },
                          { 
                              text: "Перегляньте локації на мапі", 
                              icon: MapPin,
                              action: () => {
                                  setShowMap(true);
                                  document.getElementById('hero-map-panel')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                              }
                          },
                          { 
                              text: "Знайдіть варіанти у каталозі", 
                              icon: Home,
                              action: () => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                          }
                        ].map((item, i) => (
                          <button 
                            key={i} 
                            onClick={item.action}
                            className="group flex items-center gap-4 py-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors cursor-pointer text-left w-full outline-none"
                          >
                             <div 
                               className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 text-neutral-500 group-hover:text-white group-hover:bg-white/10 transition-all"
                             >
                                <item.icon size={14} />
                             </div>
                             <span className="text-neutral-400 text-sm group-hover:text-neutral-200 transition-colors flex-1">
                               {item.text}
                             </span>
                             <ChevronRight size={14} className="text-neutral-600 group-hover:text-white opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                          </button>
                        ))}
                     </div>
                   </div>

                   {/* Interactive Filters */}
                   <div className="flex flex-col gap-5 pt-4">
                      {/* Transaction Tabs */}
                      <div className="flex p-1 bg-white/5 rounded-full border border-white/5 w-fit">
                          {transactions.map((t) => (
                            <button
                              key={t.id}
                              onClick={() => setTransaction(t.id)}
                              className={`relative px-6 py-2.5 rounded-full text-xs font-bold tracking-wide uppercase transition-all duration-500 z-10 ${transaction === t.id ? 'text-black' : 'text-neutral-400 hover:text-white'}`}
                            >
                              {t.label}
                              {transaction === t.id && (
                                <div className="absolute inset-0 bg-white rounded-full -z-10 shadow-[0_0_20px_rgba(255,255,255,0.3)]"></div>
                              )}
                            </button>
                          ))}
                      </div>

                      {/* Property Pills */}
                      <div id="property-types" className="flex flex-wrap gap-2">
                         {availableProperties.map(p => (
                           <button
                             key={p.id}
                             onClick={() => setPropertyType(p.id)}
                             style={{ 
                               color: propertyType === p.id ? activeTheme.color : undefined,
                               borderColor: propertyType === p.id ? `${activeTheme.color}40` : 'rgba(255,255,255,0.1)',
                               backgroundColor: propertyType === p.id ? `${activeTheme.color}10` : 'transparent',
                             }}
                             className={`
                               px-4 py-2 rounded-xl text-xs font-medium border transition-all duration-300 hover:bg-white/5
                               ${propertyType === p.id ? 'shadow-[0_0_15px_-5px_rgba(0,0,0,0.5)]' : 'text-neutral-500 hover:text-neutral-300 hover:border-white/20'}
                             `}
                           >
                             {p.label}
                           </button>
                         ))}
                      </div>
                   </div>
               </div>
           </div>
        </div>

        {/* --- RIGHT PANEL: Image & Map --- 
            Logic: Width expands to 100% when expanded.
        */}
        <div 
          id="hero-map-panel"
          className={`
             relative group smooth-transition overflow-hidden
             ${isExpanded ? 'lg:w-full h-[60vh] lg:h-full' : 'lg:w-[55%] h-[400px] lg:h-auto'}
             order-1 lg:order-2 w-full
          `}
        >
             {/* "Pulse" Light Effect */}
             <div 
                className="absolute top-1/2 -left-[20%] -translate-y-1/2 w-[60%] h-[120%] rounded-full pointer-events-none z-20 mix-blend-screen transition-colors duration-1000"
                style={{ 
                  background: `radial-gradient(circle, ${activeTheme.color}, transparent 70%)`,
                  animation: 'pulseGlow 6s infinite ease-in-out',
                  opacity: isExpanded ? 0.3 : 0.6 
                }}
             ></div>

             {/* Slideshow Images */}
             {slides.map((slide, index) => (
               <div 
                 key={index}
                 className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${currentSlide === index ? 'opacity-100' : 'opacity-0'}`}
               >
                  <img 
                    src={slide.url} 
                    alt={slide.label} 
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[10s] ease-linear ${currentSlide === index && !showMap ? 'scale-110' : 'scale-100'}`}
                  />
                  {/* Tints */}
                  <div 
                    className="absolute inset-0 mix-blend-soft-light transition-colors duration-1000"
                    style={{ backgroundColor: `${slide.color}40` }} 
                  ></div>
                  <div className="absolute inset-0 bg-black/10"></div>
                  
                  {/* Gradient Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-80"></div>
               </div>
             ))}

             {/* Map Overlay (Leaflet) */}
             <div 
                className={`
                  absolute inset-0 bg-[#111] smooth-transition z-30
                  ${showMap ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'}
                `}
             >
                <div ref={mapContainerRef} className="w-full h-full z-0"></div>
             </div>

             {/* Top Controls */}
             <div className="absolute top-0 left-0 right-0 p-6 md:p-8 flex justify-between items-start z-40 pointer-events-none">
                {/* City Selection Dropdown - Now Visible on Map */}
                <div className="relative transition-all duration-500 pointer-events-auto">
                    <button 
                        onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                        className="bg-black/40 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full flex items-center gap-2 hover:bg-black/60 transition-all group shadow-xl"
                    >
                        <MapPin size={14} className="text-white group-hover:text-lamp-400 transition-colors" />
                        <span className="text-white text-xs font-bold uppercase tracking-wider">
                            {locations.find(l => l.id === location)?.label || 'Київ'}
                        </span>
                        <ChevronDown size={12} className={`text-white/70 transition-transform duration-300 ${isLocationDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isLocationDropdownOpen && (
                        <div className="absolute top-full left-0 mt-2 w-48 bg-[#0a0a0a]/95 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden py-2 shadow-2xl flex flex-col animate-in fade-in slide-in-from-top-2 duration-200 origin-top-left z-50">
                            {locations.map(loc => (
                                <button
                                    key={loc.id}
                                    onClick={() => {
                                        setLocation(loc.id);
                                        setIsLocationDropdownOpen(false);
                                    }}
                                    className={`
                                        px-4 py-2.5 text-left text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-between
                                        ${location === loc.id ? 'text-white bg-white/10' : 'text-neutral-400 hover:text-white hover:bg-white/5'}
                                    `}
                                >
                                    <span>{loc.label}</span>
                                    {location === loc.id && <CheckCircle2 size={12} className="text-lamp-400" />}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex gap-2 pointer-events-auto">
                    <button 
                        onClick={() => setShowMap(!showMap)}
                        className={`
                           px-4 py-2 rounded-full flex items-center gap-2 backdrop-blur-md border smooth-transition shadow-lg
                           ${showMap 
                             ? 'bg-white text-black border-white hover:bg-neutral-200' 
                             : 'bg-black/30 text-white border-white/10 hover:bg-white hover:text-black'
                           }
                        `}
                    >
                        {showMap ? (
                           <>
                             <ImageIcon size={14} />
                             <span className="text-xs font-bold uppercase tracking-wider">Фото</span>
                           </>
                        ) : (
                           <>
                             <span className="text-xs font-bold uppercase tracking-wider">Мапа</span>
                             <MapIcon size={14} />
                           </>
                        )}
                    </button>
                    
                    <button 
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="w-10 h-10 bg-black/30 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all shadow-lg"
                        aria-label="Toggle Expand"
                    >
                        {isExpanded ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                    </button>
                </div>
             </div>

             {/* Navigation (Hidden on Map) */}
             {!showMap && (
               <>
                 <button 
                   onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                   className="absolute top-1/2 left-4 md:left-8 -translate-y-1/2 w-12 h-12 rounded-full bg-black/10 hover:bg-black/40 backdrop-blur-sm border border-white/5 hover:border-white/20 flex items-center justify-center text-white/70 hover:text-white transition-all z-20 opacity-0 group-hover:opacity-100"
                 >
                    <ChevronLeft size={24} />
                 </button>
                 <button 
                   onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                   className="absolute top-1/2 right-4 md:right-8 -translate-y-1/2 w-12 h-12 rounded-full bg-black/10 hover:bg-black/40 backdrop-blur-sm border border-white/5 hover:border-white/20 flex items-center justify-center text-white/70 hover:text-white transition-all z-20 opacity-0 group-hover:opacity-100"
                 >
                    <ChevronRight size={24} />
                 </button>
               </>
             )}

             {/* Bottom Info Label */}
             <div className={`absolute bottom-0 left-0 right-0 p-6 md:p-8 flex items-end justify-between smooth-transition z-20 ${showMap ? 'translate-y-10 opacity-0' : 'translate-y-0 opacity-100'}`}>
                   <div>
                      <p className="text-xs font-bold uppercase tracking-widest mb-2 opacity-80 text-white/70">Featured</p>
                      <p className="text-3xl font-light tracking-wide text-white drop-shadow-md">{activeTheme.label}</p>
                   </div>
                   <div className="flex gap-1.5">
                      {slides.map((_, i) => (
                        <button 
                          key={i}
                          onClick={() => setCurrentSlide(i)}
                          className={`h-1 rounded-full smooth-transition ${currentSlide === i ? 'w-8 bg-white' : 'w-2 bg-white/30 hover:bg-white/60'}`}
                          style={{ boxShadow: currentSlide === i ? `0 0 10px ${activeTheme.color}` : 'none' }}
                        />
                      ))}
                   </div>
             </div>
        </div>
      </div>

      {/* ==========================================
          ROW 2: LOCATION & FILTERS
         ========================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Location Block */}
          <div 
            className="lg:col-span-4 bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] p-8 flex flex-col gap-6 group hover:border-white/10 transition-all duration-500"
          >
              <div className="flex items-center gap-3 text-white/50 mb-2">
                  <MapPin size={20} style={{ color: activeTheme.color }} className="transition-colors duration-700" />
                  <span className="uppercase tracking-widest text-xs font-bold">Локація</span>
              </div>
              
              <div className="flex flex-wrap gap-2 content-start">
                  {locations.map(loc => (
                    <button
                      key={loc.id}
                      onClick={() => setLocation(loc.id)}
                      className={`
                        px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wide border transition-all duration-300
                        ${location === loc.id 
                           ? 'bg-white text-black border-white' 
                           : 'bg-white/5 text-neutral-400 border-transparent hover:bg-white/10 hover:text-white'
                        }
                      `}
                    >
                      {loc.label}
                    </button>
                  ))}
              </div>
          </div>

          {/* Filtration Block */}
          <div className="lg:col-span-8 bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] p-8 flex flex-col justify-center gap-6">
              <div className="flex items-center gap-3 text-white/50 mb-2">
                  <CheckCircle2 size={20} style={{ color: activeTheme.color }} className="transition-colors duration-700" />
                  <span className="uppercase tracking-widest text-xs font-bold">Параметри</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Price */}
                  <div className="bg-[#050505] border border-white/10 rounded-2xl px-4 py-3 flex flex-col justify-center group focus-within:border-white/30 transition-colors">
                      <label className="text-[10px] uppercase tracking-widest text-neutral-500 mb-1 flex items-center gap-1">
                        <DollarSign size={10} /> Ціна ($)
                      </label>
                      <div className="flex items-center gap-2 text-sm">
                        <input 
                          type="number" 
                          placeholder="Min" 
                          className="bg-transparent w-full outline-none text-white placeholder-neutral-700 text-xs font-mono"
                          onChange={(e) => setPriceRange({...priceRange, min: e.target.value})}
                        />
                        <span className="text-neutral-600">-</span>
                        <input 
                          type="number" 
                          placeholder="Max" 
                          className="bg-transparent w-full outline-none text-white placeholder-neutral-700 text-xs font-mono"
                          onChange={(e) => setPriceRange({...priceRange, max: e.target.value})}
                        />
                      </div>
                  </div>

                  {/* Area */}
                  <div className="bg-[#050505] border border-white/10 rounded-2xl px-4 py-3 flex flex-col justify-center group focus-within:border-white/30 transition-colors">
                      <label className="text-[10px] uppercase tracking-widest text-neutral-500 mb-1 flex items-center gap-1">
                        <Home size={10} /> Площа (м²)
                      </label>
                      <div className="flex items-center gap-2 text-sm">
                        <input 
                          type="number" 
                          placeholder="Min" 
                          className="bg-transparent w-full outline-none text-white placeholder-neutral-700 text-xs font-mono"
                          onChange={(e) => setAreaRange({...areaRange, min: e.target.value})}
                        />
                        <span className="text-neutral-600">-</span>
                        <input 
                          type="number" 
                          placeholder="Max" 
                          className="bg-transparent w-full outline-none text-white placeholder-neutral-700 text-xs font-mono"
                          onChange={(e) => setAreaRange({...areaRange, max: e.target.value})}
                        />
                      </div>
                  </div>

                  {/* Submit */}
                  <button 
                    className="bg-white rounded-2xl flex items-center justify-center gap-2 text-black font-bold hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg"
                    style={{ 
                      boxShadow: `0 8px 30px -10px ${activeTheme.color}40` 
                    }}
                  >
                     <span className="uppercase tracking-wider text-xs">Пошук</span>
                     <ArrowUpRight size={18} />
                  </button>
              </div>
          </div>

      </div>
    </section>
  );
};

export default Hero;
