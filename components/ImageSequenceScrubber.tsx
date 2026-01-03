import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface VideoScrubberProps {
    videoSrc: string;
    className?: string;
    playbackSpeed?: number; // Optional speed multiplier
}

const ImageSequenceScrubber: React.FC<VideoScrubberProps> = ({
    videoSrc,
    className,
    playbackSpeed = 1,
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video || !containerRef.current) return;

        const onLoadedMetadata = () => {
            setIsVideoLoaded(true);

            // Ensure specific aspect ratio or fit
            // video.currentTime = 0; // Reset
        };

        video.addEventListener('loadedmetadata', onLoadedMetadata);

        // Fallback if already loaded
        if (video.readyState >= 1) {
            onLoadedMetadata();
        }

        const ctx = gsap.context(() => {
            // Create a proxy object for smooth value interpolation
            const scrubProxy = { time: 0 };

            const anim = gsap.to(scrubProxy, {
                time: video.duration || 10, // Target value (video end)
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top center",   // Adjust start/end to control when animation happens relative to viewport
                    end: "bottom center",
                    scrub: 1, // Smoothing Factor (seconds)
                },
                onUpdate: () => {
                    if (video && !isNaN(video.duration)) {
                        // Keep strictly within duration bounds to avoid glitches
                        const t = Math.max(0, Math.min(scrubProxy.time, video.duration));
                        video.currentTime = t;
                    }
                }
            });
        }, containerRef);

        return () => {
            video.removeEventListener('loadedmetadata', onLoadedMetadata);
            ctx.revert();
        };
    }, [videoSrc]); // Re-run if src changes

    return (
        <div ref={containerRef} className={`relative overflow-hidden bg-[#1a1512] ${className}`}>
            {!isVideoLoaded && (
                <div className="absolute inset-0 flex items-center justify-center text-[#d4a574] z-10 bg-black/50">
                    <div className="w-8 h-8 border-2 border-t-[#d4a574] border-white/20 rounded-full animate-spin"></div>
                </div>
            )}
            <video
                ref={videoRef}
                src={videoSrc}
                className="w-full h-full object-cover block"
                muted
                playsInline
                preload="auto"
            // No 'loop', no 'autoplay'. We control safely via JS.
            />
            {/* Optional Overlay to obscure video compression artifacts if needed */}
            <div className="absolute inset-0 pointer-events-none bg-noise opacity-5"></div>
        </div>
    );
};

export default ImageSequenceScrubber;
