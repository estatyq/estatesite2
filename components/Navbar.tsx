
import React from 'react';
import { Search, Menu } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <header className="sticky top-6 z-50 w-full">
      <nav className="w-full bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/5 rounded-[2rem] px-6 py-4 flex justify-between items-center shadow-2xl shadow-black/50">
        
        {/* Logo Section */}
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="relative">
             <div className="absolute inset-0 bg-lamp-500/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center bg-black/40 backdrop-blur-md relative z-10">
               <Search size={18} className="text-lamp-400" />
             </div>
          </div>
          <span className="text-lg font-semibold tracking-wider text-white group-hover:text-lamp-100 transition-colors">ESTATYQ</span>
        </div>

        {/* Links - Desktop - Pill shape container */}
        <div className="hidden md:flex items-center bg-white/5 rounded-full px-2 p-1.5 border border-white/5">
          {['Купити', 'Оренда', 'Новобудови', 'Комерція'].map((link) => (
            <a 
              key={link} 
              href="#" 
              className="px-6 py-2 rounded-full text-xs font-medium uppercase tracking-widest text-neutral-400 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button className="hidden md:block bg-white text-black px-6 py-3 rounded-full text-xs font-bold tracking-wide hover:bg-neutral-200 transition-colors">
            Зв'язатися
          </button>
          
          {/* Mobile Menu Icon */}
          <button className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/5 text-white">
            <Menu size={20} />
          </button>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;
