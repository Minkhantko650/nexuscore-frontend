import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { MobileMenu } from '../components/MobileMenu';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ArrowLeft, MessageSquare, ExternalLink, Loader2, User, Bot } from 'lucide-react';
import { communityChat } from '../api';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface RedditPost {
  title: string;
  url: string;
  subreddit: string;
  score: number;
  num_comments: number;
  selftext?: string;
}

interface YouTubeVideo {
  title: string;
  url: string;
  thumbnail: string;
  channel: string;
}

interface Message {
  id: number;
  type: 'user' | 'bot';
  text: string;
  posts?: RedditPost[];
  videos?: YouTubeVideo[];
}

export function GameSupportPage() {
  const { gameName } = useParams<{ gameName: string }>();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const CATEGORIES = [
    { id: 'gameplay',  label: 'Gameplay',  color: 'text-purple-400 border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20' },
    { id: 'technical', label: 'Technical', color: 'text-cyan-400   border-cyan-500/30   bg-cyan-500/10   hover:bg-cyan-500/20'   },
    { id: 'account',   label: 'Account',   color: 'text-blue-400   border-blue-500/30   bg-blue-500/10   hover:bg-blue-500/20'   },
    { id: 'billing',   label: 'Billing',   color: 'text-green-400  border-green-500/30  bg-green-500/10  hover:bg-green-500/20'  },
    { id: 'community', label: 'Community', color: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10 hover:bg-yellow-500/20' },
    { id: 'updates',   label: 'Updates',   color: 'text-pink-400   border-pink-500/30   bg-pink-500/10   hover:bg-pink-500/20'   },
  ];

  const decodedGameName = decodeURIComponent(gameName || '');

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function handleSend() {
    if (!input.trim() || loading) return;
    const question = input.trim();
    setInput('');

    const userMsg: Message = { id: Date.now(), type: 'user', text: question };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const history = messages.flatMap(m => m.type === 'user'
        ? [{ role: 'user', content: m.text }]
        : [{ role: 'assistant', content: m.text }]
      );
      const data = await communityChat(question, decodedGameName, category || undefined, history);
      const botMsg: Message = {
        id: Date.now() + 1,
        type: 'bot',
        text: data.answer,
        posts: data.posts || [],
        videos: data.videos || [],
      };
      setMessages(prev => [...prev, botMsg]);
    } catch {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        type: 'bot',
        text: 'Something went wrong. Please try again.',
      }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-200 font-sans flex flex-col">
      <div className="bg-grid-pattern fixed inset-0 pointer-events-none opacity-40" />
      <div className="scanlines" />
      <Header onMobileMenuOpen={() => setIsMobileMenuOpen(true)} />
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="relative flex flex-col flex-1 pt-24 pb-0 max-w-4xl mx-auto w-full px-4 z-10">
        {/* Top bar */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate('/games')}
            className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Games
          </button>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <span className="text-white font-semibold">{decodedGameName}</span>
            <span className="text-gray-500 text-sm">— Community Support</span>
          </div>
        </div>

        {/* Category chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategory(category === cat.id ? null : cat.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${cat.color} ${
                category === cat.id ? 'ring-1 ring-offset-1 ring-offset-[#0a0a0f] ring-current opacity-100' : 'opacity-60'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div
          className="flex-1 overflow-y-auto space-y-6 pb-4"
          style={{ maxHeight: 'calc(100vh - 280px)' }}
        >
          {messages.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-24 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
                <MessageSquare className="w-8 h-8 text-cyan-400" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">
                Ask anything about {decodedGameName}
              </h2>
              <p className="text-gray-500 text-sm max-w-sm">
                Powered by Reddit community discussions. Ask about tips, bugs, story, mechanics — anything.
              </p>
            </motion.div>
          )}

          <AnimatePresence>
            {messages.map(msg => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.type === 'bot' && (
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-4 h-4 text-cyan-400" />
                  </div>
                )}

                <div className={`max-w-[80%] flex flex-col gap-3 ${msg.type === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.type === 'user'
                      ? 'bg-cyan-500/20 border border-cyan-500/30 text-white rounded-tr-sm whitespace-pre-wrap'
                      : 'bg-[#12121a] border border-white/5 text-gray-200 rounded-tl-sm'
                  }`}>
                    {msg.type === 'user' ? msg.text : (
                      <div className="
                        [&_h2]:text-white [&_h2]:text-base [&_h2]:font-bold [&_h2]:mt-4 [&_h2]:mb-1
                        [&_h3]:text-gray-200 [&_h3]:font-semibold [&_h3]:mt-3 [&_h3]:mb-1
                        [&_p]:text-gray-200 [&_p]:leading-relaxed [&_p]:mb-2 [&_p:last-child]:mb-0
                        [&_ul]:pl-4 [&_ul]:mb-2 [&_ul>li]:mb-0.5 [&_ul>li]:list-disc
                        [&_ol]:pl-4 [&_ol]:mb-2 [&_ol>li]:mb-0.5 [&_ol>li]:list-decimal
                        [&_strong]:text-cyan-400 [&_strong]:font-semibold
                        [&_code]:text-cyan-300 [&_code]:bg-white/5 [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs
                        [&_hr]:border-white/10 [&_hr]:my-3">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.text}</ReactMarkdown>
                      </div>
                    )}
                  </div>

                  {msg.videos && msg.videos.length > 0 && (
                    <div className="w-full space-y-2">
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wider flex items-center gap-2">
                        <span className="w-3 h-3 rounded-sm bg-red-600 inline-block" />
                        Related Videos
                      </p>
                      {msg.videos.map((v, i) => (
                        <a
                          key={i}
                          href={v.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex gap-3 p-2 rounded-xl bg-[#12121a]/80 border border-white/5 hover:border-red-500/30 transition-colors group"
                        >
                          <img src={v.thumbnail} alt={v.title} className="w-24 h-14 object-cover rounded-lg flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-gray-300 font-medium line-clamp-2 group-hover:text-white transition-colors">{v.title}</p>
                            <p className="text-xs text-gray-500 mt-1 truncate">{v.channel}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}

                  {msg.posts && msg.posts.length > 0 && (
                    <div className="w-full space-y-2">
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Reddit Sources</p>
                      {msg.posts.slice(0, 3).map((post, i) => (
                        <a
                          key={i}
                          href={post.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start gap-3 p-3 rounded-xl bg-[#12121a]/80 border border-white/5 hover:border-cyan-500/30 transition-colors group"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-cyan-400 mb-1">r/{post.subreddit}</p>
                            <p className="text-xs text-gray-300 line-clamp-2 group-hover:text-white transition-colors font-medium">
                              {post.title}
                            </p>
                            {post.selftext && (
                              <p className="text-xs text-gray-500 mt-1 line-clamp-6">
                                {post.selftext}
                              </p>
                            )}
                            <p className="text-xs text-gray-600 mt-1">
                              ↑ {post.score} · {post.num_comments} comments
                            </p>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 text-gray-600 group-hover:text-cyan-400 transition-colors flex-shrink-0 mt-0.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {msg.type === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-4 h-4 text-purple-400" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="bg-[#12121a] border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                <span className="text-sm text-gray-500">Searching Reddit...</span>
              </div>
            </motion.div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="sticky bottom-0 pb-6 pt-4 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f] to-transparent">
          <div className="flex gap-3 bg-[#12121a] border border-white/10 rounded-2xl p-2 focus-within:border-cyan-500/40 transition-colors">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Ask about ${decodedGameName}...`}
              className="flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder-gray-600 outline-none"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-sm font-semibold hover:bg-cyan-500/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
