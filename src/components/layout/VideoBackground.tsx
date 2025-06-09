
import type { ReactNode } from 'react';

interface VideoBackgroundProps {
  videoUrl: string;
  children: ReactNode;
}

export function VideoBackground({ videoUrl, children }: VideoBackgroundProps) {
  return (
    <>
      <video
        autoPlay
        loop
        muted
        playsInline // Important for mobile browsers and autoplay policies
        className="fixed top-0 left-0 w-full h-full object-cover z-[-2]" // z-index to be behind overlay and content
        src={videoUrl}
      >
        Your browser does not support the video tag.
      </video>
      <div className="fixed top-0 left-0 w-full h-full bg-black/80 z-[-1]" /> {/* Dark overlay, z-index between video and content */}
      {children} {/* Content will be rendered on top */}
    </>
  );
}
