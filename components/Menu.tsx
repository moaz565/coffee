
import React from 'react';
import { MENU_ITEMS } from '../constants';

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-24 px-8 bg-[#f3e9dc]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-sm uppercase tracking-widest text-[#d4a574] font-bold mb-4 block">Our Daily Selection</span>
          <h2 className="text-5xl serif text-[#3c2a20]">The Curated Brew</h2>
          <div className="w-24 h-px bg-[#3c2a20]/20 mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {MENU_ITEMS.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-xl font-bold text-[#3c2a20] group-hover:text-[#d4a574] transition-colors">
                  {item.name}
                  {item.category === 'Pastry' && <span className="ml-2 text-[10px] bg-[#d4a574] text-white px-2 py-0.5 rounded-full">Fresh</span>}
                </h3>
                <span className="text-[#d4a574] font-medium">{item.price}</span>
              </div>
              <div className="w-full h-px border-t border-dashed border-stone-300 mb-2"></div>
              <p className="text-stone-500 italic font-light">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
            <button className="border-b-2 border-[#d4a574] text-[#3c2a20] font-bold pb-1 hover:text-[#d4a574] transition-colors tracking-widest uppercase text-xs">
                View Full Experience Menu
            </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
