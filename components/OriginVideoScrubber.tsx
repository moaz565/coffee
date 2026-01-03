
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ORIGIN_STEPS = [
    {
        title: "Direct Trade",
        subtitle: "The Ethical Choice",
        description: "Infinite Character. Sourced directly from high-altitude farmers in Ethiopia and Colombia.",
        start: 10,
        end: 35
    },
    {
        title: "Fairness",
        subtitle: "Rooted in Respect",
        description: "We believe the best coffee comes from the best relationships. Every bean is paid for with fairness.",
        start: 45,
        end: 65
    },
    {
        title: "Precision",
        subtitle: "Small Batch",
        description: "100% Arabica varietals. Roasted in 12kg drums to highlight unique flavor profiles.",
        start: 75,
        end: 95
    }
];

const FRAME_COUNT = 191;

const OriginVideoScrubber: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [imagesLoaded, setImagesLoaded] = useState(0);
    const [isReady, setIsReady] = useState(false);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const frameRef = useRef<{ index: number }>({ index: 0 }); // Use ref for frame to stay consistent

    // Preload images
    useEffect(() => {
        const images: HTMLImageElement[] = [];
        let loadedCount = 0;

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            const frameNumber = i.toString().padStart(4, '0');
            img.src = `/sequences/origin/frame_${frameNumber}.jpg`;
            img.onload = () => {
                loadedCount++;
                setImagesLoaded(loadedCount);
                if (loadedCount > 20) setIsReady(true); // Early ready
            };
            images.push(img);
        }
        imagesRef.current = images;
    }, []);

    useEffect(() => {
        if (!sectionRef.current || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        if (!context) return;

        // Render logic
        const renderFrame = (index: number) => {
            if (!context || !imagesRef.current[index]) return;
            const img = imagesRef.current[index];
            if (!img || !img.complete) return;

            const w = canvas.width;
            const h = canvas.height;
            const imgW = img.naturalWidth;
            const imgH = img.naturalHeight;

            const scale = Math.max(w / imgW, h / imgH);
            const x = (w - imgW * scale) / 2;
            const y = (h - imgH * scale) / 2;

            context.drawImage(img, x, y, imgW * scale, imgH * scale);
        };

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            renderFrame(Math.round(frameRef.current.index));
        };

        // Initial setup
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        window.addEventListener('resize', resizeCanvas);

        // GSAP
        const ctx = gsap.context(() => {
            gsap.to(frameRef.current, {
                index: FRAME_COUNT - 1,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 0, // We rely on Lenis for the smooth scroll physics now, so scrub 0 is most responsive
                },
                onUpdate: () => {
                    renderFrame(Math.round(frameRef.current.index));
                }
            });

            // Text Animations
            ORIGIN_STEPS.forEach((step, index) => {
                const className = `.origin-step-${index}`;
                gsap.timeline({
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: `${step.start}% top`,
                        end: `${step.end}% top`,
                        scrub: 1,
                    }
                })
                    .fromTo(className, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 })
                    .to(className, { opacity: 0, y: -50, duration: 1, delay: 0.5 });
            });

        }, sectionRef);

        // Initial render loop to catch first frames loading
        const initialRenderInterval = setInterval(() => {
            if (imagesRef.current[0] && imagesRef.current[0].complete) {
                renderFrame(0);
                clearInterval(initialRenderInterval);
            }
        }, 100);

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            ctx.revert();
            clearInterval(initialRenderInterval);
        };
    }, []);

    const progress = Math.min(100, Math.round((imagesLoaded / FRAME_COUNT) * 100));

    return (
        <div ref={sectionRef} className="relative h-[400vh] bg-[#3c2a20]" id="origins">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

                {/* Loader */}
                {!isReady && (
                    <div className="absolute inset-0 flex items-center justify-center z-50 bg-[#3c2a20] text-white flex-col space-y-4">
                        <div className="w-12 h-12 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                        <p className="text-xs uppercase tracking-widest opacity-50">Loading Assets {progress}%</p>
                    </div>
                )}

                <canvas
                    ref={canvasRef}
                    className="w-full h-full object-cover"
                    style={{ willChange: 'transform' }} // Optimization
                />

                <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>

                {/* Text Content */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {ORIGIN_STEPS.map((step, idx) => (
                        <div key={idx} className={`origin-step-${idx} absolute px-6 text-center max-w-4xl opacity-0`}>
                            <span className="block text-[#d4a574] text-sm md:text-base tracking-[0.3em] uppercase font-bold mb-4">
                                {step.subtitle}
                            </span>
                            <h2 className="text-5xl md:text-7xl serif text-[#f3e9dc] mb-8 leading-tight">
                                {step.title}
                            </h2>
                            <p className="text-xl md:text-2xl text-white/80 font-light leading-relaxed max-w-2xl mx-auto">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-60 pointer-events-none">
                    <span className="text-[10px] text-white/70 uppercase tracking-[0.4em] mb-3">Scroll to Explore</span>
                    <div className="h-12 w-px bg-gradient-to-b from-white to-transparent"></div>
                </div>
            </div>
        </div>
    );
};

export default OriginVideoScrubber;
