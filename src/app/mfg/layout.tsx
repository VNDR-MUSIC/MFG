
import { VideoBackground } from '@/components/layout/VideoBackground';

const VIDEO_URL = "https://videos.pexels.com/video-files/8088615/8088615-uhd_2732_1440_25fps.mp4";

export default function MfgLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <VideoBackground videoUrl={VIDEO_URL}>
        {children}
    </VideoBackground>
  );
}
