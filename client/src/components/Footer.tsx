import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative mt-auto py-8 px-4 border-t border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-[#033a61]/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for Tunisia
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © 2025 Derja Translator. Bridging cultures, one word at a time.
          </p>
        </div>
      </div>
    </footer>
  );
}
