
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { X } from 'lucide-react';
import { MIULogo } from './MIULogo';

const MIU_LOGO_WT_URL = "https://i.ibb.co/4gJqBfM8/MIU-logo-wt.png";
const MIU_VIDEO_URL = "https://adilo.bigcommand.com/4fb160c8-0a0d-442f-9de9-c9bed5dbe6d2.mp4";

export function MIUPromo() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <motion.div
                onClick={() => setIsOpen(true)}
                className="fixed bottom-4 right-4 z-40 w-14 h-14 cursor-pointer"
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
            >
                <motion.div
                    className="absolute inset-0 rounded-full"
                    animate={{
                        scale: [1, 1.05, 1],
                        filter: ['drop-shadow(0 0 2px hsl(var(--primary)))', 'drop-shadow(0 0 5px hsl(var(--primary)))', 'drop-shadow(0 0 2px hsl(var(--primary)))'],
                    }}
                    transition={{
                        duration: 3,
                        ease: "easeInOut",
                        repeat: Infinity,
                    }}
                >
                    <Image
                        src={MIU_LOGO_WT_URL}
                        alt="Music Industry University Logo"
                        fill
                        className="object-contain"
                        sizes="80px"
                    />
                </motion.div>
            </motion.div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
                    >
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0, borderRadius: "50%" }}
                            animate={{ scale: 1, opacity: 1, borderRadius: "var(--radius)" }}
                            exit={{ scale: 0.5, opacity: 0, borderRadius: "50%" }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            className="relative w-full h-full overflow-hidden flex flex-col items-center justify-center p-4"
                        >
                             <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="absolute top-0 left-0 w-full h-full object-cover z-0"
                                src={MIU_VIDEO_URL}
                            />
                             <div className="absolute inset-0 bg-black/70 z-10"></div>
                            
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.5 }}
                                className="relative z-20 text-center max-w-3xl"
                            >
                                <MIULogo className="w-48 h-48 md:w-64 md:h-64 mx-auto mb-6"/>
                                <h2 className="font-headline text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-400 mb-4">
                                    Talent Gets You in the Door.<br />Knowledge Opens Every Lock.
                                </h2>
                                <p className="text-base md:text-lg text-gray-300 max-w-xl mx-auto mb-8">
                                    MIU is a digital-first platform for artists and producers, focusing on real-world application. We provide hands-on feedback, industry-ready courses, and community networking—no massive tuition required.
                                </p>
                                <Button asChild size="lg" variant="secondary" className="bg-white/10 hover:bg-white/20 text-white border border-white/20">
                                    <Link href="https://musicindustry.university" target="_blank">Learn More</Link>
                                </Button>
                            </motion.div>
                            
                             <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                onClick={() => setIsOpen(false)}
                                className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors z-20"
                            >
                                <X className="w-8 h-8" />
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
