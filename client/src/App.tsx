import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { DoorAnimation } from './components/DoorAnimation';
import { Navbar } from './components/Navbar';
import { TranslationInput } from './components/TranslationInput';
import { Footer } from './components/Footer';

export default function App() {
  const [showDoorAnimation, setShowDoorAnimation] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Apply dark mode class to document
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  if (showDoorAnimation) {
    return <DoorAnimation onComplete={() => setShowDoorAnimation(false)} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#e9ebec] via-white to-[#e9ebec] dark:from-[#033a61] dark:via-[#033a61] dark:to-[#5b4233] transition-colors duration-500">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 pt-24 pb-12">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-12 max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h1 className="text-6xl sm:text-7xl mb-4 bg-gradient-to-r from-[#72d4ff] via-[#87ba51] to-[#72d4ff] bg-clip-text text-transparent animate-gradient">
            Derja Translator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Experience the beauty of Tunisian dialect translated to English
          </p>
        </motion.div>

        {/* Translation Input */}
        <TranslationInput />

        {/* Decorative Elements */}
        <motion.div
          className="absolute top-32 left-10 w-32 h-32 bg-[#72d4ff]/10 dark:bg-[#72d4ff]/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-32 right-10 w-40 h-40 bg-[#87ba51]/10 dark:bg-[#87ba51]/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </main>

      <Footer />

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
}
