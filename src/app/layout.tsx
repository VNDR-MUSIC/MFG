
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { VideoBackground } from '@/components/layout/VideoBackground';
import { AuthProvider } from '@/context/AuthContext';
// import { Web3Providers } from '@/components/providers/Web3Providers';
import { config } from 'dotenv';

config(); // Load environment variables at the very top

export const metadata: Metadata = {
  title: 'MusicFocus.Group - AI & Human Focus Groups for Your Music',
  description: 'Get your music market-tested. MusicFocus.Group (MFG) provides AI-powered critiques and real listener feedback to help independent artists and labels release hit songs.',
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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning={true}>
        <AuthProvider>
          {/* <Web3Providers> */}
            <VideoBackground videoUrl={VIDEO_URL}>
              {children}
            </VideoBackground>
          {/* </Web3Providers> */}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
