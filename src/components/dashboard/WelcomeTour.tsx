
'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface WelcomeTourProps {
  userRole: 'artist' | 'listener';
  title: string;
  description: string;
  knowledgeBaseLink: string;
}

export function WelcomeTour({ userRole, title, description, knowledgeBaseLink }: WelcomeTourProps) {
  const [isVisible, setIsVisible] = useState(false);
  const storageKey = `welcome-tour-dismissed-${userRole}`;

  useEffect(() => {
    // Check if the tour has been dismissed before
    const hasDismissed = localStorage.getItem(storageKey);
    if (!hasDismissed) {
      // Use a timeout to avoid layout shift and make it appear after the initial load
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [storageKey]);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem(storageKey, 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -20, height: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <Card className="relative bg-card/50 backdrop-blur-lg border-2 border-primary/30 shadow-2xl shadow-primary/20">
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Dismiss welcome message"
            >
              <X className="h-5 w-5" />
            </button>
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">{title}</CardTitle>
              <CardDescription className="text-base text-muted-foreground">{description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild>
                <Link href={knowledgeBaseLink}>
                  <BookOpen className="mr-2 h-4 w-4" />
                  Start Learning: Visit Knowledge Base
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
