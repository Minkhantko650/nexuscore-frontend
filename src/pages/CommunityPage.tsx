import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { MobileMenu } from '../components/MobileMenu';
import { motion } from 'framer-motion';
import { Flag, MessageSquare, Trophy, BookOpen, Users, ChevronRight, Shield, Zap } from 'lucide-react';

const FORUMS = [
  { id: '1', title: 'General Discussion', category: 'general', posts: '12.4K', members: '8.2K', icon: MessageSquare, color: 'text-cyan-400' },
  { id: '2', title: 'Bug Reports', category: 'bug_reports', posts: '3.1K', members: '2.4K', icon: Flag, color: 'text-red-400' },
  { id: '3', title: 'Guides & Tips', category: 'guides', posts: '5.8K', members: '4.1K', icon: BookOpen, color: 'text-green-400' },
  { id: '4', title: 'Tournaments', category: 'tournaments', posts: '1.9K', members: '1.2K', icon: Trophy, color: 'text-yellow-400' },
];

const TOURNAMENTS = [
  { id: '1', name: 'NexusCore World Cup', prize: '$50,000', status: 'Live', teams: '128', date: 'Apr 1 – Apr 15' },
  { id: '2', name: 'Void Sector Champions', prize: '$10,000', status: 'Upcoming', teams: '64', date: 'Apr 20 – Apr 25' },
  { id: '3', name: 'Community Clash #12', prize: '$2,500', status: 'Upcoming', teams: '32', date: 'May 3 – May 5' },
];

const STATS = [
  { label: 'Active Players', value: '4.8M', icon: Users },
  { label: 'Forum Posts', value: '23.2K', icon: MessageSquare },
  { label: 'Tournaments Held', value: '142', icon: Trophy },
  { label: 'Reports Resolved', value: '98%', icon: Shield },
];

export function CommunityPage() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [reportForm, setReportForm] = useState({ player: '', reason: '', description: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleReport = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setReportForm({ player: '', reason: '', description: '' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-200 font-sans">
      <div className="bg-grid-pattern fixed inset-0 pointer-events-none opacity-40" />
      <div className="scanlines" />
      <Header onMobileMenuOpen={() => setIsMobileMenuOpen(true)} />
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="relative pt-28 pb-20 px-4 max-w-7xl mx-auto z-10 space-y-16">

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
            Community{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Hub
            </span>
          </h1>
          <p className="text-gray-400 text-lg">Connect, compete, and stay safe with fellow players.</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {STATS.map((stat, idx) => (
            <div key={idx} className="bg-[#12121a]/80 border border-white/5 rounded-xl p-5 flex flex-col items-center text-center">
              <stat.icon className="w-6 h-6 text-cyan-400 mb-2" />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Forums */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-cyan-500 rounded-full" />
            Forums
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FORUMS.map((forum) => (
              <div
                key={forum.id}
                onClick={() => navigate(`/community/forum/${forum.category}`)}
                className="group flex items-center justify-between p-5 bg-[#12121a]/80 border border-white/5 hover:border-cyan-500/30 rounded-xl cursor-pointer transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg bg-white/5 ${forum.color}`}>
                    <forum.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white group-hover:text-cyan-400 transition-colors">{forum.title}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{forum.posts} posts · {forum.members} members</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-cyan-400 transition-colors" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tournaments */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-yellow-500 rounded-full" />
            Tournaments
          </h2>
          <div className="space-y-4">
            {TOURNAMENTS.map((t) => (
              <div key={t.id} className="flex flex-col md:flex-row md:items-center justify-between p-5 bg-[#12121a]/80 border border-white/5 hover:border-yellow-500/30 rounded-xl gap-4 transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-yellow-500/10 text-yellow-400">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{t.date} · {t.teams} teams</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-lg font-bold text-yellow-400">{t.prize}</div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${t.status === 'Live' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'}`}>
                    {t.status}
                  </span>
                  <button className="px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm font-semibold rounded-lg hover:bg-yellow-500/20 transition-colors">
                    {t.status === 'Live' ? 'Watch' : 'Register'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Report a Player */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-red-500 rounded-full" />
            Report a Player
          </h2>
          <div className="bg-[#12121a]/80 border border-white/5 rounded-2xl p-6 max-w-2xl">
            {submitted ? (
              <div className="flex items-center gap-3 text-green-400 py-4">
                <Zap className="w-5 h-5" />
                <span className="font-semibold">Report submitted. Our moderation team will review it shortly.</span>
              </div>
            ) : (
              <form onSubmit={handleReport} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Player Username</label>
                  <input
                    type="text"
                    value={reportForm.player}
                    onChange={(e) => setReportForm({ ...reportForm, player: e.target.value })}
                    className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="Enter username"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Reason</label>
                  <select
                    value={reportForm.reason}
                    onChange={(e) => setReportForm({ ...reportForm, reason: e.target.value })}
                    className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                    required
                  >
                    <option value="">Select a reason</option>
                    <option value="cheating">Cheating / Hacking</option>
                    <option value="harassment">Harassment</option>
                    <option value="griefing">Griefing</option>
                    <option value="hate_speech">Hate Speech</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                  <textarea
                    value={reportForm.description}
                    onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                    className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                    rows={3}
                    placeholder="Describe what happened..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-5 py-2 bg-red-500/10 border border-red-500/30 text-red-400 font-semibold rounded-lg hover:bg-red-500/20 transition-colors"
                >
                  <Flag className="w-4 h-4" />
                  Submit Report
                </button>
              </form>
            )}
          </div>
        </motion.div>

      </main>
    </div>
  );
}
