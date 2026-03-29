import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { MobileMenu } from '../components/MobileMenu';
import { motion } from 'framer-motion';
import { Star, Users, ChevronRight, Loader2 } from 'lucide-react';

const RAWG_KEY = import.meta.env.VITE_RAWG_API_KEY;

interface Game {
  id: number;
  name: string;
  background_image: string;
  rating: number;
  ratings_count: number;
  genres: { id: number; name: string }[];
  released: string;
}

export function GamesPage() {
  const navigate = useNavigate();
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetch(`https://api.rawg.io/api/games?key=${RAWG_KEY}&page_size=18&ordering=-rating&metacritic=80,100`)
      .then((res) => res.json())
      .then((data) => {
        setGames(data.results || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-200 font-sans">
      <div className="bg-grid-pattern fixed inset-0 pointer-events-none opacity-40" />
      <div className="scanlines" />
      <Header onMobileMenuOpen={() => setIsMobileMenuOpen(true)} />
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="relative pt-28 pb-20 px-4 max-w-7xl mx-auto z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Games
            </span>
          </h1>
          <p className="text-gray-400 text-lg">Select a game to get AI-powered support.</p>
        </motion.div>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game, idx) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="group bg-[#12121a]/80 border border-white/5 hover:border-cyan-500/30 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.08)] cursor-pointer"
                onClick={() => navigate(`/games/${encodeURIComponent(game.name)}/support`)}
              >
                {/* Cover Image */}
                <div className="h-40 relative overflow-hidden">
                  {game.background_image ? (
                    <img
                      src={game.background_image}
                      alt={game.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-cyan-900/40 to-purple-900/40" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12121a] via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors line-clamp-1">
                    {game.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-4">
                    {game.genres.slice(0, 2).map((g) => g.name).join(' / ') || 'Game'}
                  </p>

                  <div className="flex items-center justify-between text-sm mb-4">
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Users className="w-4 h-4" />
                      <span>{game.ratings_count.toLocaleString()} ratings</span>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star className="w-4 h-4 fill-yellow-400" />
                      <span className="font-semibold">{game.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <button className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-semibold hover:bg-cyan-500/20 transition-colors group-hover:border-cyan-500/50">
                    Get Support <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
