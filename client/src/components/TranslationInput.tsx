import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { ChechiaIcon } from './ChechiaIcon';
import { Button } from './ui/button';

// Mock translation function
// const mockTranslate = async (text: string): Promise<string> => {
//   // Simulate API call
//   await new Promise(resolve => setTimeout(resolve, 3000));
  
//   // Simple mock translations
//   const translations: { [key: string]: string } = {
//     'aslema': 'hello',
//     'chkoun': 'who',
//     'kifech': 'how',
//     'winek': 'where are you',
//     'barcha': 'a lot',
//     'mela': 'so/well',
//     'behi': 'good/okay',
//     'yezzi': 'enough/stop',
//   };
  
//   const lowerText = text.toLowerCase().trim();
//   return translations[lowerText] || `Translation of "${text}" (mock result)`;
// };
const translateText = async (text: string): Promise<string> => {
  const response = await fetch("http://127.0.0.1:8000/translate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  const data = await response.json();

  if (data.english_translation) {
    return data.english_translation;
  } else if (data.error) {
    throw new Error(data.error);
  } else {
    throw new Error("Unexpected response from server");
  }
};


export function TranslationInput() {
  const [input, setInput] = useState('');
  const [translation, setTranslation] = useState('');
  const [loading, setLoading] = useState(false);
  const [rating, setRating] = useState(0);
  const [hasTranslated, setHasTranslated] = useState(false);

  const handleTranslate = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setHasTranslated(false);
    setRating(0);

    try {
      const result = await translateText(input);
      setTranslation(result);
      setHasTranslated(true);
    } catch (error) {
      setTranslation('Translation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      handleTranslate();
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Loading Overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 z-30 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-4"
            >
              <Loader2 className="w-16 h-16 text-[#72d4ff] animate-spin" />
              <p className="text-white">Translating...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Container */}
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="relative flex items-center bg-white dark:bg-[#033a61] rounded-full shadow-2xl border-2 border-[#72d4ff]/20 hover:border-[#72d4ff]/50 transition-colors">
          <ArrowRight className="absolute left-6 w-5 h-5 text-[#87ba51]" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter Tunisian text (e.g., 'aslema', 'behi')..."
            className="w-full pl-16 pr-6 py-5 bg-transparent outline-none text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 rounded-full"
          />
          <Button
            onClick={handleTranslate}
            disabled={loading || !input.trim()}
            className="absolute right-2 rounded-full bg-gradient-to-r from-[#72d4ff] to-[#87ba51] hover:from-[#72d4ff]/90 hover:to-[#87ba51]/90 text-white px-8"
          >
            Translate
          </Button>
        </div>
      </motion.div>

      {/* Translation Result */}
      <AnimatePresence>
        {hasTranslated && translation && (
          <motion.div
            className="mt-8 p-6 bg-white dark:bg-[#033a61] rounded-3xl shadow-xl border border-[#87ba51]/20"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-4">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Translation:</p>
              <p className="text-2xl text-gray-800 dark:text-white">{translation}</p>
            </div>

            {/* Rating System */}
            <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
              <span className="text-sm text-gray-600 dark:text-gray-400">Rate this translation:</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="transition-all hover:scale-110"
                  >
                    <ChechiaIcon
                      filled={star <= rating}
                      className={`w-6 h-6 ${
                        star <= rating
                          ? 'text-[#87ba51]'
                          : 'text-gray-300 dark:text-gray-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-sm text-[#87ba51] ml-2"
                >
                  Thanks for rating!
                </motion.span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


