'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { X } from 'lucide-react';

const MIU_LOGO_URL = "https://i.ibb.co/4gJqBfM/MIU-logo-wt.png";

export function MIUPromo() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <motion.div
                onClick={() => setIsOpen(true)}
                className="relative w-10 h-10 cursor-pointer"
                whileHover={{ scale: 1.2 }}
                transition={{ type: 'spring', stiffness: 300 }}
            >
                <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-accent to-primary"
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                        duration: 3,
                        ease: "easeInOut",
                        repeat: Infinity,
                    }}
                />
                <div className="absolute inset-0 rounded-full blur-sm bg-gradient-to-br from-primary via-accent to-primary opacity-50" />
            </motion.div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xl"
                    >
                        <motion.div
                            initial={{ scale: 0, borderRadius: "50%" }}
                            animate={{ scale: 1, borderRadius: "0%" }}
                            exit={{ scale: 0, borderRadius: "50%" }}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                            className="relative w-full h-full bg-gradient-to-br from-background via-[#1a0c24] to-background flex flex-col items-center justify-center p-4"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.5 }}
                                className="text-center"
                            >
                                <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-6">
                                    <Image
                                        src={MIU_LOGO_URL}
                                        alt="Music Industry University Logo"
                                        fill
                                        className="object-contain"
                                        sizes="(max-width: 768px) 50vw, 33vw"
                                    />
                                </div>
                                <h2 className="font-headline text-2xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-400 mb-4">
                                    Talent Gets You in the Door.<br />Knowledge Opens Every Lock.
                                </h2>
                                <Button asChild size="lg" variant="secondary" className="bg-white/10 hover:bg-white/20 text-white border border-white/20">
                                    <Link href="https://vsd.network" target="_blank">Learn More</Link>
                                </Button>
                            </motion.div>
                            
                             <motion.button
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                onClick={() => setIsOpen(false)}
                                className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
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
