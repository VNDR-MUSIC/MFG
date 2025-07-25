
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { VideoBackground } from '@/components/layout/VideoBackground';
import { AuthProvider } from '@/context/AuthContext';
import { Web3Providers } from '@/components/providers/Web3Providers';

export const metadata: Metadata = {
  title: 'SongSmith Analytics - Your Hit Song is One Focus Group Away',
  description: 'The secret weapon of major labels is now yours. Get data-driven feedback on your music from a real audience.',
};

const VIDEO_URL = "https://videos.pexels.com/video-files/8088615/8088615-uhd_2732_1440_25fps.mp4";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Open+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning={true}>
        <AuthProvider>
          <Web3Providers>
            <VideoBackground videoUrl={VIDEO_URL}>
              {children}
            </VideoBackground>
          </Web3Providers>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
