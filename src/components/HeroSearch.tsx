import React, { useEffect, useState } from 'react';
import { Search, Sparkles, Command, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
interface HeroSearchProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearch: (query: string) => void;
}
const PLACEHOLDERS = [
'How do I reset my password?',
'Why is my game crashing?',
'How to link my console account?',
'Refund policy for DLC',
'Server status check'];

const SUGGESTIONS = [
{
  id: 's1',
  text: 'How do I reset my password?',
  type: 'ai'
},
{
  id: 's2',
  text: 'Game crashing on startup',
  type: 'ai'
},
{
  id: 's3',
  text: 'Account hacked recovery',
  type: 'history'
},
{
  id: 's4',
  text: 'Change display name',
  type: 'ai'
}];

export function HeroSearch({
  searchQuery,
  setSearchQuery,
  onSearch
}: HeroSearchProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  // Cycling placeholder effect
  useEffect(() => {
    if (isFocused || searchQuery) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isFocused, searchQuery]);
  // Mock loading simulation
  useEffect(() => {
    if (searchQuery.length > 1 && isFocused) {
      setIsLoading(true);
      setShowSuggestions(true);
      const timer = setTimeout(() => setIsLoading(false), 800);
      return () => clearTimeout(timer);
    } else {
      setShowSuggestions(false);
    }
  }, [searchQuery, isFocused]);
  return (
    <div className="relative w-full max-w-2xl mx-auto z-30">
      <div className="relative group">
        {/* Glow effect behind search */}
        <div
          className={`absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-500 ${isFocused ? 'opacity-60 blur-md' : ''}`} />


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
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              onKeyDown={(e) => { if (e.key === 'Enter' && searchQuery.trim()) { onSearch(searchQuery.trim()); setShowSuggestions(false); } }}
              className="w-full h-full bg-transparent text-white placeholder-transparent focus:outline-none font-medium text-lg" />


            {/* Animated Placeholder */}
            <AnimatePresence mode="wait">
              {!searchQuery &&
              <motion.span
                key={placeholderIndex}
                initial={{
                  y: 10,
                  opacity: 0
                }}
                animate={{
                  y: 0,
                  opacity: 0.5
                }}
                exit={{
                  y: -10,
                  opacity: 0
                }}
                transition={{
                  duration: 0.2
                }}
                className="absolute left-0 top-3 pointer-events-none text-gray-400 text-lg">

                  {PLACEHOLDERS[placeholderIndex]}
                </motion.span>
              }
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
        {showSuggestions &&
        <motion.div
          initial={{
            opacity: 0,
            y: -10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -10
          }}
          className="absolute top-full left-0 right-0 mt-2 bg-[#12121a] border border-white/10 rounded-lg shadow-2xl overflow-hidden backdrop-blur-xl">

            {isLoading ?
          <div className="p-4 space-y-3">
                <div className="flex items-center gap-2 text-cyan-400 text-sm font-mono animate-pulse">
                  <Sparkles className="w-4 h-4" />
                  AI is analyzing your request...
                </div>
                {[1, 2, 3].map((i) =>
            <div
              key={i}
              className="h-8 bg-white/5 rounded animate-pulse w-full" />

            )}
              </div> :

          <div className="py-2">
                <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  AI Suggestions
                </div>
                {SUGGESTIONS.map((suggestion, idx) =>
            <motion.button
              key={suggestion.id}
              initial={{
                opacity: 0,
                x: -10
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: idx * 0.05
              }}
              onClick={() => { onSearch(suggestion.text); setShowSuggestions(false); }}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-white/5 text-left group transition-colors">

                    <div className="p-1.5 rounded bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:scale-110 transition-all">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="text-gray-300 group-hover:text-white flex-1">
                      {suggestion.text}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-cyan-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                  </motion.button>
            )}
              </div>
          }
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}