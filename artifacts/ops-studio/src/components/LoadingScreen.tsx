import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [showTagline, setShowTagline] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(newProgress);

      if (newProgress >= 60 && !showTagline) {
        setShowTagline(true);
      }

      if (elapsed >= duration) {
        clearInterval(interval);
        setTimeout(() => onComplete(), 400); // Wait for fade out
      }
    }, 16);

    return () => clearInterval(interval);
  }, [onComplete, showTagline]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#13120F] text-white"
        data-testid="loading-screen"
      >
        <div className="flex flex-col items-center justify-center flex-1">
          <motion.div
            initial={{ scale: 0.88 }}
            animate={{ scale: 1.0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center space-y-2"
          >
            <h1 className="font-sans text-[13px] font-semibold uppercase tracking-[0.3em] text-white">
              Ops Studio
            </h1>
            <p className="font-sans text-[11px] text-white/50 tracking-wider uppercase">
              HotelHub / OperationsHub
            </p>
          </motion.div>

          <AnimatePresence>
            {showTagline && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute mt-24"
              >
                <p className="font-serif text-[18px] text-white/70">
                  Operational intelligence. Governance intact.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="w-full h-1 bg-white/10 absolute bottom-0">
          <div
            className="h-full bg-accent-blue transition-all duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
