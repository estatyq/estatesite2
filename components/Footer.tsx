
import React from 'react';
import { Search } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#0a0a0a] rounded-[2.5rem] border border-white/5 py-12 px-6 flex flex-col items-center justify-center relative z-10">
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-3 group cursor-pointer">
           <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors">
             <Search size={20} className="text-lamp-400" />
           </div>
           <span className="text-2xl font-bold tracking-widest text-white">ESTATYQ</span>
        </div>
        
        <div className="flex gap-8 text-neutral-500 text-xs font-medium uppercase tracking-widest">
           <a href="#" className="hover:text-white transition-colors">Instagram</a>
           <a href="#" className="hover:text-white transition-colors">Telegram</a>
           <a href="#" className="hover:text-white transition-colors">Email</a>
        </div>

        <p className="text-neutral-700 text-[10px] mt-4">© 2024 ESTATYQ. Premium Real Estate.</p>
      </div>
    </footer>
  );
};

export default Footer;
