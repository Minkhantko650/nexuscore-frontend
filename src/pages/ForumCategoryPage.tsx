import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { MobileMenu } from '../components/MobileMenu';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Eye, ChevronRight, Plus, X, Loader2 } from 'lucide-react';
import { getForumPosts, createForumPost } from '../api';

interface Post {
  id: number;
  title: string;
  category: string;
  author: string;
  created_at: string;
  views: number;
  reply_count: number;
}

const CATEGORY_LABELS: Record<string, string> = {
  general: 'General Discussion',
  bug_reports: 'Bug Reports',
  guides: 'Guides & Tips',
  tournaments: 'Tournaments',
};

export function ForumCategoryPage() {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNewPost, setShowNewPost] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchPosts = () => {
    setLoading(true);
    getForumPosts(category).then((data) => {
      setPosts(Array.isArray(data) ? data : []);
      setLoading(false);
    });
  };

  useEffect(() => { fetchPosts(); }, [category]);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    setSubmitting(true);
    await createForumPost(newTitle, newContent, category!);
    setNewTitle('');
    setNewContent('');
    setShowNewPost(false);
    setSubmitting(false);
    fetchPosts();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-200 font-sans">
      <div className="bg-grid-pattern fixed inset-0 pointer-events-none opacity-40" />
      <div className="scanlines" />
      <Header onMobileMenuOpen={() => setIsMobileMenuOpen(true)} />
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <main className="relative pt-28 pb-20 px-4 max-w-4xl mx-auto z-10">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <button
            onClick={() => navigate('/community')}
            className="text-sm text-gray-500 hover:text-cyan-400 transition-colors mb-4 flex items-center gap-1"
          >
            ← Back to Community
          </button>
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-white">
              {CATEGORY_LABELS[category!] || category}
            </h1>
            <button
              onClick={() => setShowNewPost(true)}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg hover:bg-cyan-500/20 transition-colors font-semibold text-sm"
            >
              <Plus className="w-4 h-4" /> New Post
            </button>
          </div>
        </motion.div>

        {/* New Post Form */}
        <AnimatePresence>
          {showNewPost && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8 bg-[#12121a]/90 border border-cyan-500/30 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-white text-lg">Create New Post</h3>
                <button onClick={() => setShowNewPost(false)} className="text-gray-500 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleCreatePost} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Title</label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="Post title..."
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Content</label>
                  <textarea
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    className="w-full bg-[#0a0a0f] border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
                    rows={5}
                    placeholder="Write your post..."
                    required
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex items-center gap-2 px-5 py-2 bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-500/30 transition-colors disabled:opacity-50"
                  >
                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                    Post
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowNewPost(false)}
                    className="px-5 py-2 text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Posts List */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-7 h-7 text-cyan-400 animate-spin" />
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p>No posts yet. Be the first to post!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {posts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                onClick={() => navigate(`/community/forum/thread/${post.id}`)}
                className="group flex items-center justify-between p-5 bg-[#12121a]/80 border border-white/5 hover:border-cyan-500/30 rounded-xl cursor-pointer transition-all"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white group-hover:text-cyan-400 transition-colors truncate">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                    <span>by <span className="text-gray-400">{post.author}</span></span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{post.views}</span>
                    <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" />{post.reply_count}</span>
                    <span>{new Date(post.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-cyan-400 transition-colors ml-4 shrink-0" />
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
