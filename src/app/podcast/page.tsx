
'use client';

import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Podcast, Play, Pause, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect } from 'react';

const PODCAST_AUDIO_URL = "https://stream.adilo.com/adilo-encoding/e2XTsDTKHxJfxI45/RrlsRnQA/mp3_256k.mp3";
const PODCAST_COVER_ART = "https://i.ibb.co/tPDWyjWd/Screenshot-2025-07-25-at-10-01-10-AM.png";


const FancyAudioPlayer = ({ src, coverArt }: { src: string; coverArt: string }) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [volume, setVolume] = useState(0.75);
    const [isMuted, setIsMuted] = useState(false);
    const [colors, setColors] = useState({ primary: '#E0007F', accent: '#7C00F3'});

    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
    const animationFrameRef = useRef<number>();

     useEffect(() => {
        if (typeof window !== 'undefined') {
            const computedStyle = getComputedStyle(document.documentElement);
            const primaryColor = computedStyle.getPropertyValue('--primary').trim();
            const accentColor = computedStyle.getPropertyValue('--accent').trim();

            // HSL colors need to be converted to something the canvas understands if they are in var() form
            // This is a simple fix assuming they are in HSL format like `326 100% 45%`
            const resolveColor = (colorStr: string) => {
                if (colorStr.includes('var')) return '#FFFFFF'; // fallback
                return `hsl(${colorStr})`
            }
            
            setColors({
                primary: primaryColor.startsWith('hsl') ? primaryColor : resolveColor(primaryColor),
                accent: accentColor.startsWith('hsl') ? accentColor : resolveColor(accentColor)
            });
        }
    }, []);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const setAudioData = () => {
            setDuration(audio.duration);
            setCurrentTime(audio.currentTime);
        };

        const setAudioTime = () => setCurrentTime(audio.currentTime);
        
        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);

        audio.addEventListener("loadeddata", setAudioData);
        audio.addEventListener("timeupdate", setAudioTime);
        audio.addEventListener('play', handlePlay);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('ended', handlePause);


        return () => {
            audio.removeEventListener("loadeddata", setAudioData);
            audio.removeEventListener("timeupdate", setAudioTime);
            audio.removeEventListener('play', handlePlay);
            audio.removeEventListener('pause', handlePause);
            audio.removeEventListener('ended', handlePause);

            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
             if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
                audioContextRef.current.close();
            }
        };
    }, []);

    const setupAudioContext = () => {
        if (!audioRef.current) return;
        if (!audioContextRef.current) {
            const context = new (window.AudioContext || (window as any).webkitAudioContext)();
            audioContextRef.current = context;
        }
        if (!analyserRef.current) {
             const analyser = audioContextRef.current.createAnalyser();
             analyser.fftSize = 256;
             analyserRef.current = analyser;
        }
        if(!sourceRef.current) {
            const source = audioContextRef.current.createMediaElementSource(audioRef.current);
            sourceRef.current = source;
            source.connect(analyserRef.current);
            analyserRef.current.connect(audioContextRef.current.destination);
        }
    };
    
    const visualize = () => {
        const canvas = canvasRef.current;
        const analyser = analyserRef.current;
        if (!canvas || !analyser) return;

        const canvasCtx = canvas.getContext('2d');
        if (!canvasCtx) return;

        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const draw = () => {
            animationFrameRef.current = requestAnimationFrame(draw);
            analyser.getByteFrequencyData(dataArray);

            canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Exaggerated soft glow effect
            canvasCtx.shadowColor = 'rgba(255, 255, 255, 1)';
            canvasCtx.shadowBlur = 25; // Increased blur for more glow
            canvasCtx.fillStyle = 'rgba(255, 255, 255, 0.75)'; // Softer, semi-transparent bars

            const barWidth = (canvas.width / bufferLength) * 1.5;
            let barHeight;
            let x = 0;

            for (let i = 0; i < bufferLength; i++) {
                barHeight = dataArray[i];
                
                canvasCtx.fillRect(x, canvas.height - barHeight / 2, barWidth, barHeight / 2);
                
                x += barWidth + 1;
            }
        };
        draw();
    };

    const togglePlayPause = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (!audioContextRef.current || audioContextRef.current.state === 'suspended') {
           setupAudioContext();
           audioContextRef.current?.resume();
        }

        if (isPlaying) {
            audio.pause();
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        } else {
            audio.play();
            visualize();
        }
    };

    const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.currentTime = Number(e.target.value);
        setCurrentTime(audio.currentTime);
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = Number(e.target.value);
        setVolume(newVolume);
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
        if(newVolume > 0) setIsMuted(false);
    };
    
    const toggleMute = () => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.muted = !isMuted;
        setIsMuted(!isMuted);
    };

    const formatTime = (time: number) => {
        if (isNaN(time) || time < 0) return '00:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    return (
        <Card className="bg-card/50 shadow-2xl shadow-primary/20 border-border/20 backdrop-blur-xl overflow-hidden">
            <div className="relative">
                <Image 
                    src={coverArt} 
                    alt="Podcast cover art" 
                    data-ai-hint="abstract music"
                    width={600}
                    height={600}
                    className="w-full h-auto object-cover opacity-30 scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent"></div>
                
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                    <div className="text-white">
                        <CardTitle className="font-headline text-2xl drop-shadow-lg">Episode 1: The Hit-Making Machine</CardTitle>
                        <CardDescription className="text-white/80 drop-shadow-md">The Focus Group Podcast</CardDescription>
                    </div>

                    <div className="space-y-4">
                        <canvas ref={canvasRef} width="600" height="100" className="w-full h-24"></canvas>
                        
                        <div className="space-y-2">
                             <input
                                type="range"
                                min="0"
                                max={duration}
                                value={currentTime}
                                onChange={handleProgressChange}
                                className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer range-lg accent-primary"
                                style={{
                                     background: `linear-gradient(to right, ${colors.primary} 0%, ${colors.primary} ${(currentTime / duration) * 100}%, #ffffff33 ${(currentTime / duration) * 100}%, #ffffff33 100%)`
                                }}
                            />
                            <div className="flex justify-between text-xs font-mono text-white/70">
                                <span>{formatTime(currentTime)}</span>
                                <span>-{formatTime(duration - currentTime)}</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-6 bg-black/30 backdrop-blur-sm p-3 rounded-full">
                           <button onClick={togglePlayPause} className="bg-primary/90 text-primary-foreground rounded-full p-5 hover:bg-primary hover:scale-110 transition-all duration-300 shadow-lg shadow-primary/50 animate-pulse-slow">
                                {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                            </button>
                            <div className="flex items-center gap-2 w-28">
                                <button onClick={toggleMute}>
                                    {isMuted || volume === 0 ? <VolumeX className="h-6 w-6 text-white/80 hover:text-white" /> : <Volume2 className="h-6 w-6 text-white/80 hover:text-white" />}
                                </button>
                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.01"
                                    value={isMuted ? 0 : volume}
                                    onChange={handleVolumeChange}
                                    className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer range-sm accent-white/80"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <audio ref={audioRef} src={src} preload="metadata" crossOrigin="anonymous"></audio>
            </div>
        </Card>
    );
};


export default function PodcastPage() {
  return (
    <AppLayout>
      <div className="max-w-xl mx-auto space-y-8">
        <section className="text-center">
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4 flex items-center justify-center gap-3">
            <Podcast className="h-8 w-8 text-accent" /> The Focus Group Podcast
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Go behind the scenes and learn the secrets of the music industry. An insider's guide to how major labels turn songs into global hits using the power of focus groups.
          </p>
        </section>
        
        <FancyAudioPlayer src={PODCAST_AUDIO_URL} coverArt={PODCAST_COVER_ART} />
        
        <Card className="bg-card/80">
            <CardHeader>
                <CardTitle>About This Episode</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">In this inaugural episode, we pull back the curtain on the single most important tool in the modern music industry. Learn why data-driven feedback is no longer optional and how you can apply these principles to your own music. Understand the process, the psychology, and the power of a real focus group.</p>
            </CardContent>
        </Card>

      </div>
    </AppLayout>
  );
}
