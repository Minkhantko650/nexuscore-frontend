import React, { useEffect, useRef, useState } from 'react';
import { Search, Sparkles, Command, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getTrending } from '../api';

interface SuggestionPost {
  title: string;
  score: number;
  url: string;
  num_comments: number;
  selftext: string;
}

interface HeroSearchProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearch: (query: string) => void;
  selectedCategory?: string | null;
  onSelectSuggestion?: (game: string, post: SuggestionPost) => void;
}

const PLACEHOLDERS = [
  'Search for a game, issue or question...',
  'e.g. Witcher 3',
  'e.g. Elden Ring',
  'e.g. Cyberpunk 2077',
  'e.g. Dark Souls 3',
];

export function HeroSearch({
  searchQuery,
  setSearchQuery,
  onSearch,
  selectedCategory,
  onSelectSuggestion,
}: HeroSearchProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestionPost[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Cycle placeholder when idle
  useEffect(() => {
    if (isFocused || searchQuery) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isFocused, searchQuery]);

  // Fetch Reddit suggestions debounced as user types
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (searchQuery.trim().length < 3 || !isFocused) {
      setShowSuggestions(false);
      setSuggestions([]);
      return;
    }

    setIsLoading(true);
    setShowSuggestions(true);

    debounceRef.current = setTimeout(async () => {
      try {
        const category = selectedCategory || 'general';
        const data = await getTrending(searchQuery.trim(), category, true, true);
        setSuggestions((data.posts || []).slice(0, 5) as SuggestionPost[]);
      } catch {
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 600);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [searchQuery, selectedCategory, isFocused]);

  const handleSelect = (post: SuggestionPost) => {
    setShowSuggestions(false);
    if (onSelectSuggestion) {
      onSelectSuggestion(searchQuery.trim(), post);
    } else {
      onSearch(searchQuery.trim());
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto z-30">
      <div className="relative group">
        <div
          className={`absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-500 ${isFocused ? 'opacity-60 blur-md' : ''}`}
        />

        <div className="relative flex items-center bg-[#0a0a0f] border border-white/10 rounded-lg p-1">
          <div className="pl-4 pr-2 text-gray-400">
            <Search className={`w-5 h-5 ${isFocused ? 'text-cyan-400' : ''}`} />
          </div>

          <div className="flex-1 relative h-12">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => { setIsFocused(false); setShowSuggestions(false); }, 200)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  onSearch(searchQuery.trim());
                  setShowSuggestions(false);
                }
              }}
              className="w-full h-full bg-transparent text-white placeholder-transparent focus:outline-none font-medium text-lg"
            />

            <AnimatePresence mode="wait">
              {!searchQuery && (
                <motion.span
                  key={placeholderIndex}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 0.5 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-3 pointer-events-none text-gray-400 text-lg"
                >
                  {PLACEHOLDERS[placeholderIndex]}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="hidden md:flex items-center pr-4 gap-2">
            <kbd className="hidden md:inline-flex items-center gap-1 px-2 py-1 bg-white/5 border border-white/10 rounded text-xs text-gray-400 font-mono">
              <Command className="w-3 h-3" /> K
            </kbd>
          </div>
        </div>
      </div>

      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-[#12121a] border border-white/10 rounded-lg shadow-2xl overflow-hidden backdrop-blur-xl"
          >
            {isLoading ? (
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-2 text-cyan-400 text-sm font-mono animate-pulse">
                  <Sparkles className="w-4 h-4" />
                  Fetching trending {selectedCategory || 'general'} posts...
                </div>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-8 bg-white/5 rounded animate-pulse w-full" />
                ))}
              </div>
            ) : suggestions.length > 0 ? (
              <div className="py-2">
                <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Trending · {selectedCategory || 'general'}
                </div>
                {suggestions.map((post, idx) => (
                  <motion.button
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => handleSelect(post)}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-white/5 text-left group transition-colors"
                  >
                    <div className="p-1.5 rounded bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:scale-110 transition-all flex-shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="text-gray-300 group-hover:text-white flex-1 text-sm line-clamp-1">
                      {post.title}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-cyan-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0 flex-shrink-0" />
                  </motion.button>
                ))}
              </div>
            ) : (
              <div className="px-4 py-6 text-sm text-gray-500 text-center">
                No trending posts found for "{searchQuery}"
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
