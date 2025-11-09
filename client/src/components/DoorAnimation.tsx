import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import chechiaImage from 'figma:asset/9cdcf5b18a3c8e449e847273ee81300883c37789.png';

interface DoorAnimationProps {
  onComplete: () => void;
}

export function DoorAnimation({ onComplete }: DoorAnimationProps) {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Show "عسلامة" text after doors open
    const timer = setTimeout(() => {
      setShowText(true);
    }, 1500);

    // Complete animation and show main page
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3500);

    return () => {
      clearTimeout(timer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-white">
      {/* Left Door */}
      <motion.div
        className="absolute top-0 left-0 h-full w-1/2 shadow-2xl"
        initial={{ x: 0 }}
        animate={{ x: '-100%' }}
        transition={{ duration: 1.5, ease: [0.43, 0.13, 0.23, 0.96] }}
        style={{
          background: '#72d4ff',
        }}
      >
        {/* Ornamental Islamic pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="islamic-pattern-left" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="2" fill="#033a61" />
              <path d="M 40 20 Q 50 30 40 40 Q 30 30 40 20 Z" fill="none" stroke="#033a61" strokeWidth="1.5" />
              <path d="M 20 40 Q 30 50 40 40 Q 30 30 20 40 Z" fill="none" stroke="#033a61" strokeWidth="1.5" />
              <path d="M 40 60 Q 50 50 40 40 Q 30 50 40 60 Z" fill="none" stroke="#033a61" strokeWidth="1.5" />
              <path d="M 60 40 Q 50 30 40 40 Q 50 50 60 40 Z" fill="none" stroke="#033a61" strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#islamic-pattern-left)" />
        </svg>

        {/* Decorative studs */}
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-12 p-8 gap-4">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="w-2 h-2 bg-[#033a61] rounded-full" />
          ))}
        </div>

        {/* Door handle */}
        <div className="absolute top-1/2 right-8 w-16 h-4 bg-[#5b4233] rounded-full shadow-lg transform -translate-y-1/2" />
      </motion.div>

      {/* Right Door */}
      <motion.div
        className="absolute top-0 right-0 h-full w-1/2 shadow-2xl"
        initial={{ x: 0 }}
        animate={{ x: '100%' }}
        transition={{ duration: 1.5, ease: [0.43, 0.13, 0.23, 0.96] }}
        style={{
          background: '#72d4ff',
        }}
      >
        {/* Ornamental Islamic pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="islamic-pattern-right" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="2" fill="#033a61" />
              <path d="M 40 20 Q 50 30 40 40 Q 30 30 40 20 Z" fill="none" stroke="#033a61" strokeWidth="1.5" />
              <path d="M 20 40 Q 30 50 40 40 Q 30 30 20 40 Z" fill="none" stroke="#033a61" strokeWidth="1.5" />
              <path d="M 40 60 Q 50 50 40 40 Q 30 50 40 60 Z" fill="none" stroke="#033a61" strokeWidth="1.5" />
              <path d="M 60 40 Q 50 30 40 40 Q 50 50 60 40 Z" fill="none" stroke="#033a61" strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#islamic-pattern-right)" />
        </svg>

        {/* Decorative studs */}
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-12 p-8 gap-4">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="w-2 h-2 bg-[#033a61] rounded-full" />
          ))}
        </div>

        {/* Door handle */}
        <div className="absolute top-1/2 left-8 w-16 h-4 bg-[#5b4233] rounded-full shadow-lg transform -translate-y-1/2" />
      </motion.div>

      {/* "عسلامة" Text with Chechia */}
      {showText && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="relative">
            <h1 
              className="text-9xl text-[#033a61]" 
              style={{ 
                fontFamily: "'Amiri', 'Scheherazade New', 'Arabic Typesetting', serif",
                direction: 'rtl',
              }}
            >
              عسلامة
            </h1>
            {/* Chechia on top of ع */}
            <motion.img
              src={chechiaImage}
              alt="Chechia"
              className="absolute w-20 h-20"
              style={{
                top: '-40px',
                right: '10px',
              }}
              initial={{ y: -50, opacity: 0, rotate: -10 }}
              animate={{ y: 0, opacity: 1, rotate: 5 }}
              transition={{ delay: 0.3, duration: 0.5, type: 'spring', bounce: 0.5 }}
            />
          </div>
        </motion.div>
      )}

      {/* Import Google Fonts for Arabic */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Scheherazade+New:wght@400;700&display=swap');
      `}</style>
    </div>
  );
}
