
'use client';

import React, { useState, useEffect } from 'react';
import ReactConfetti from 'react-confetti';
import { useWindowSize } from '@/hooks/use-window-size';

interface ConfettiProps {
  recycle?: boolean;
  numberOfPieces?: number;
  run: boolean;
}

export default function Confetti({ run, recycle = false, numberOfPieces = 500 }: ConfettiProps) {
  const { width, height } = useWindowSize();
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (run) {
      setIsRunning(true);
    }
  }, [run]);

  if (!isRunning) {
    return null;
  }
  
  return (
    <ReactConfetti
      width={width}
      height={height}
      recycle={recycle}
      numberOfPieces={numberOfPieces}
      onConfettiComplete={() => setIsRunning(false)}
    />
  );
}
