import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { MobileMenu } from '../components/MobileMenu';
import { motion } from 'framer-motion';
import { Eye, MessageSquare, Send, Loader2, User } from 'lucide-react';
import { getForumThread, createReply } from '../api';

interface Reply {
  id: number;
  content: string;
  author: string;
  created_at: string;
}

interface Thread {
  id: number;
  title: string;
  content: string;
  category: string;
  author: string;
  created_at: string;
  views: number;
  replies: Reply[];
}

export function ForumThreadPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [thread, setThread] = useState<Thread | null>(null);
  const [loading, setLoading] = useState(true);
  const [replyContent, setReplyContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const fetchThread = () => {
    getForumThread(Number(id)).then((data) => {
      setThread(data);
      setLoading(false);
    });
  };

  useEffect(() => { fetchThread(); }, [id]);

  const handleReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyContent.trim()) return;
    setSubmitting(true);
    await createReply(Number(id), replyContent);
    setReplyContent('');
    setSubmitting(false);
    fetchThread();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-200 font-sans">
      <div className="bg-grid-pattern fixed inset-0 pointer-events-none opacity-40" />
      <div className="scanlines" />
      <Header onMobileMenuOpen={() => setIsMobileMenuOpen(true)} />
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="relative pt-28 pb-20 px-4 max-w-4xl mx-auto z-10">
        {loading ? (
          <div className="flex justify-center py-32">
            <Loader2 className="w-7 h-7 text-cyan-400 animate-spin" />
          </div>
        ) : !thread ? (
          <div className="text-center py-32 text-gray-500">Thread not found.</div>
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

            {/* Back */}
            <button
              onClick={() => navigate(`/community/forum/${thread.category}`)}
              className="text-sm text-gray-500 hover:text-cyan-400 transition-colors flex items-center gap-1"
            >
              ← Back to {thread.category}
            </button>

            {/* Original Post */}
            <div className="bg-[#12121a]/90 border border-cyan-500/20 rounded-2xl p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h1 className="text-2xl font-bold text-white leading-tight">{thread.title}</h1>
                <span className="shrink-0 text-xs px-2 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  {thread.category}
                </span>
              </div>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap mb-6">{thread.content}</p>
              <div className="flex items-center gap-4 text-xs text-gray-500 border-t border-white/5 pt-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-6 rounded bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                    <User className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-gray-400 font-medium">{thread.author}</span>
                </div>
                <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{thread.views} views</span>
                <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" />{thread.replies.length} replies</span>
                <span>{new Date(thread.created_at).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Replies */}
            {thread.replies.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                  {thread.replies.length} {thread.replies.length === 1 ? 'Reply' : 'Replies'}
                </h2>
                {thread.replies.map((reply, idx) => (
                  <motion.div
                    key={reply.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-[#12121a]/60 border border-white/5 rounded-xl p-5"
                  >
                    <p className="text-gray-300 leading-relaxed whitespace-pre-wrap mb-4">{reply.content}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                          <User className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-gray-400">{reply.author}</span>
                      </div>
                      <span>{new Date(reply.created_at).toLocaleDateString()}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Reply Form */}
            <div className="bg-[#12121a]/80 border border-white/5 rounded-2xl p-6">
              <h3 className="font-semibold text-white mb-4">Post a Reply</h3>
              <form onSubmit={handleReply} className="space-y-3">
                <textarea
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
                  rows={4}
                  placeholder="Write your reply..."
                  required
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center gap-2 px-5 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-500/20 transition-colors disabled:opacity-50"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  Reply
                </button>
              </form>
            </div>

          </motion.div>
        )}
      </main>
    </div>
  );
}
