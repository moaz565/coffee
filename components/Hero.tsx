
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: 'power4.out', delay: 0.5 }
      );
      gsap.fromTo(subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: 'power4.out', delay: 0.8 }
      );
      gsap.to('.scroll-indicator-arrow', {
        y: 10,
        repeat: -1,
        yoyo: true,
        duration: 1.5,
        ease: 'power1.inOut'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center text-center bg-[#1a1512] text-[#f3e9dc] overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop"
          className="w-full h-full object-cover opacity-70 scale-105"
          alt="Coffee Hero"
        />
      </div>

      {/* Main Content - Pushed to center via flex-grow */}
      <div className="relative z-20 flex-grow flex flex-col justify-center px-6 max-w-5xl py-20">
        <h1 ref={titleRef} className="text-6xl md:text-9xl serif mb-8 leading-tight drop-shadow-2xl">
          The Art of <span className="italic text-[#d4a574]">Perfect</span> extraction
        </h1>
        <p ref={subtitleRef} className="text-xl md:text-3xl font-light tracking-wide text-[#d4a574] max-w-3xl mx-auto italic">
          Every bean tells a story. Journey through the mechanics of a perfect pour.
        </p>
      </div>

      {/* Scroll Indicator - Natural flow at the bottom */}
      <div className="relative z-20 flex flex-col items-center pb-12 shrink-0">
        <span className="text-[10px] uppercase tracking-[0.4em] mb-6 text-[#d4a574] font-bold opacity-60">Begin the journey</span>
        <div className="scroll-indicator-arrow w-8 h-8 flex items-center justify-center">
          <svg className="w-6 h-6 text-[#d4a574]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
