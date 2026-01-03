
import React from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

import OriginVideoScrubber from './components/OriginVideoScrubber';
import Menu from './components/Menu';


const App: React.FC = () => {

  // Initialize Lenis for smooth scrolling
  React.useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#f3e9dc]">
      <Navbar />

      <main>
        <Hero />

        <OriginVideoScrubber />

        <Menu />

        <section className="bg-[#3c2a20] py-20 px-8 text-center">
          <h2 className="text-3xl md:text-5xl serif text-[#f3e9dc] mb-8">Want to learn how we roast?</h2>
          <p className="text-[#d4a574] mb-12 max-w-xl mx-auto text-lg italic">Join our weekend workshop and become a master of the brew.</p>
          <button className="bg-white text-[#3c2a20] px-10 py-4 rounded-full font-bold hover:bg-[#d4a574] hover:text-white transition transform hover:scale-105">
            Book a Workshop
          </button>
        </section>
      </main>

      <footer className="bg-white py-12 px-8 border-t border-stone-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 text-stone-400 text-sm">
          <div className="text-[#3c2a20] font-bold tracking-widest uppercase text-xl serif">Artisan Roast</div>
          <div className="flex space-x-10">
            <a href="#" className="hover:text-[#d4a574]">Privacy</a>
            <a href="#" className="hover:text-[#d4a574]">Terms</a>
            <a href="#" className="hover:text-[#d4a574]">Contact</a>
          </div>
          <div>© 2024 Artisan Roast. Crafted with precision.</div>
        </div>
      </footer>


    </div>
  );
};

export default App;
