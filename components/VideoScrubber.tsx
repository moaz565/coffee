
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SCROLL_STEPS } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const VideoScrubber: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Safety timeout: if video doesn't load in 4 seconds, show the section anyway
    const fallbackTimeout = setTimeout(() => {
      if (!isVideoLoaded) {
        console.warn("Video load timeout - forcing display");
        setIsVideoLoaded(true);
      }
    }, 4000);

    const initAnimations = () => {
      if (!video || !sectionRef.current) return;

      setIsVideoLoaded(true);
      clearTimeout(fallbackTimeout);

      const duration = video.duration || 10; // Fallback duration if metadata fails

      const ctx = gsap.context(() => {
        const scrollPos = { time: 0 };

        // Use GSAP's native ScrollTrigger on the video object directly where possible, 
        // or stick to the proxy for smoother frame-stepping.
        gsap.to(scrollPos, {
          time: duration - 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: (self) => {
              if (video && !isNaN(video.duration)) {
                // Ensure we don't seek past duration or into negative
                const targetTime = Math.max(0, Math.min(scrollPos.time, video.duration - 0.1));
                video.currentTime = targetTime;
              }
            }
          }
        });

        // Text Overlay Logic
        SCROLL_STEPS.forEach((step, index) => {
          const className = `.step-${index}`;
          gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `${step.start}% top`,
              end: `${step.end}% top`,
              scrub: 1,
            }
          })
            .fromTo(className, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1 })
            .to(className, { opacity: 0, y: -40, duration: 1, delay: 0.5 });
        });
      }, sectionRef);

      return () => ctx.revert();
    };

    const onVideoReady = () => {
      // Force a tiny seek to ensure the first frame is rendered
      video.currentTime = 0.01;
      initAnimations();
    };

    // Error handling
    const onVideoError = () => {
      console.error("Video failed to load");
      setLoadError(true);
      setIsVideoLoaded(true); // Show the section anyway (black background/text only fallback)
    };

    video.addEventListener('loadedmetadata', onVideoReady);
    video.addEventListener('canplay', onVideoReady);
    video.addEventListener('error', onVideoError);

    // If already ready
    if (video.readyState >= 2) {
      onVideoReady();
    }

    return () => {
      clearTimeout(fallbackTimeout);
      video.removeEventListener('loadedmetadata', onVideoReady);
      video.removeEventListener('canplay', onVideoReady);
      video.removeEventListener('error', onVideoError);
    };
  }, [isVideoLoaded]);

  return (
    <div ref={sectionRef} className="relative h-[400vh] bg-[#1a1512]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

        {/* Loading placeholder */}
        {!isVideoLoaded && !loadError && (
          <div className="absolute inset-0 flex items-center justify-center z-50 bg-[#1a1512]">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 border-2 border-[#d4a574]/20 border-t-[#d4a574] rounded-full animate-spin"></div>
              <p className="mt-6 text-[#d4a574] serif italic text-xl tracking-widest animate-pulse">Preparing the brew...</p>
            </div>
          </div>
        )}

        <video
          ref={videoRef}
          src="https://videos.pexels.com/video-files/4782135/4782135-hd_1920_1080_30fps.mp4"
          className={`w-full h-full object-cover pointer-events-none transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-80' : 'opacity-0'}`}
          playsInline
          muted
          loop={false}
          preload="auto"
          crossOrigin="anonymous"
        />

        {/* Lighter overlays for better visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/70"></div>

        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="max-w-4xl w-full relative h-64">
            {SCROLL_STEPS.map((step, idx) => (
              <div key={idx} className={`step-${idx} absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full opacity-0 pointer-events-none px-6`}>
                <h2 className="text-6xl md:text-9xl serif text-white mb-6 drop-shadow-2xl tracking-tight leading-none">
                  {step.title}
                </h2>
                <div className="w-24 h-1.5 bg-[#d4a574] mx-auto mb-10 shadow-lg"></div>
                <p className="text-2xl md:text-4xl text-[#d4a574] font-light italic leading-relaxed max-w-2xl mx-auto drop-shadow-md">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Helper */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-40">
          <span className="text-[9px] text-white uppercase tracking-[0.6em] font-bold mb-4">Slowly scroll to extract</span>
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </div>
    </div>
  );
};

export default VideoScrubber;
