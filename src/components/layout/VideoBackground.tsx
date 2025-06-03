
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
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-[-2]"
        src={videoUrl}
      >
        Your browser does not support the video tag.
      </video>
      <div className="fixed top-0 left-0 w-full h-full bg-black/80 z-[-1]" />
      {children}
    </>
  );
}
