import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  Copy,
  RefreshCw,
  ArrowLeft,
  ExternalLink,
  Send } from
'lucide-react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
interface YouTubeVideo {
  title: string;
  url: string;
  thumbnail: string;
  channel: string;
}

interface AIAnswerPanelProps {
  question: string;
  answer: string;
  onClose: () => void;
  onFollowUp?: (question: string) => void;
  isLoading?: boolean;
  videos?: YouTubeVideo[];
}
export function AIAnswerPanel({
  question,
  answer,
  onClose,
  onFollowUp,
  isLoading,
  videos = [],
}: AIAnswerPanelProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [followUpInput, setFollowUpInput] = useState('');
  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText((prev) => {
        if (i >= answer.length) {
          clearInterval(interval);
          setIsTyping(false);
          return prev;
        }
        i++;
        return answer.slice(0, i);
      });
    }, 15); // Typing speed
    return () => clearInterval(interval);
  }, [answer]);
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      exit={{
        opacity: 0,
        y: 20
      }}
      className="w-full bg-[#12121a]/90 border border-cyan-500/30 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,229,255,0.1)] backdrop-blur-xl">

      {/* Header */}
      <div className="p-6 border-b border-white/10 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              AI Generated Answer
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white leading-tight">
            {question}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">

          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <div className="prose prose-invert max-w-none text-sm md:text-base min-h-[100px]
          [&_h2]:text-white [&_h2]:text-lg [&_h2]:font-bold [&_h2]:mt-5 [&_h2]:mb-2
          [&_h3]:text-gray-200 [&_h3]:font-semibold [&_h3]:mt-4 [&_h3]:mb-1
          [&_p]:text-gray-300 [&_p]:leading-relaxed [&_p]:mb-3
          [&_ul]:text-gray-300 [&_ul]:pl-5 [&_ul]:mb-3 [&_ul>li]:mb-1 [&_ul>li]:list-disc
          [&_ol]:text-gray-300 [&_ol]:pl-5 [&_ol]:mb-3 [&_ol>li]:mb-1 [&_ol>li]:list-decimal
          [&_strong]:text-cyan-400 [&_strong]:font-semibold
          [&_code]:text-cyan-300 [&_code]:bg-white/5 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs
          [&_hr]:border-white/10 [&_hr]:my-4">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {displayedText}
          </ReactMarkdown>
          {isTyping &&
          <span className="inline-block w-2 h-4 bg-cyan-400 ml-1 animate-pulse align-middle" />
          }
        </div>

        {/* YouTube Videos */}
        {!isTyping && videos.length > 0 &&
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6">
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-red-600 inline-block" />
            Related Videos
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {videos.map((v, i) =>
            <a
              key={i}
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex gap-3 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-red-500/30 hover:bg-white/10 transition-all">
              <img
                src={v.thumbnail}
                alt={v.title}
                className="w-24 h-14 object-cover rounded-lg flex-shrink-0 group-hover:opacity-90 transition-opacity" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-200 font-medium line-clamp-2 group-hover:text-white transition-colors">
                  {v.title}
                </p>
                <p className="text-xs text-gray-500 mt-1 truncate">{v.channel}</p>
              </div>
            </a>
            )}
          </div>
        </motion.div>
        }

        {/* Sources */}
        {!isTyping &&
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.5
          }}
          className="mt-8 pt-6 border-t border-white/10">

            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Sources & References
            </h4>
            <div className="flex flex-wrap gap-3">
              {[
            'Knowledge Base v4.2',
            'Community Forums',
            'Patch Notes 2.1'].
            map((source) =>
            <div
              key={source}
              className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded border border-white/5 text-xs text-gray-400 hover:border-cyan-500/30 hover:text-cyan-400 transition-colors cursor-pointer">

                  <ExternalLink className="w-3 h-3" />
                  {source}
                </div>
            )}
            </div>
          </motion.div>
        }
      </div>

      {/* Follow-up input */}
      {onFollowUp && (
        <div className="p-4 border-t border-white/10">
          <div className="flex gap-2 bg-white/5 border border-white/10 rounded-xl p-1.5 focus-within:border-cyan-500/40 transition-colors">
            <input
              type="text"
              value={followUpInput}
              onChange={e => setFollowUpInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && followUpInput.trim() && !isLoading) {
                  onFollowUp(followUpInput.trim());
                  setFollowUpInput('');
                }
              }}
              placeholder="Ask a follow-up question..."
              className="flex-1 bg-transparent px-2 py-1.5 text-sm text-white placeholder-gray-600 outline-none"
            />
            <button
              onClick={() => {
                if (followUpInput.trim() && !isLoading) {
                  onFollowUp(followUpInput.trim());
                  setFollowUpInput('');
                }
              }}
              disabled={!followUpInput.trim() || isLoading}
              className="px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Footer Actions */}
      <div className="bg-black/20 p-4 flex items-center justify-between border-t border-white/5">
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-white/5 text-gray-400 hover:text-green-400 transition-colors text-sm">
            <ThumbsUp className="w-4 h-4" />
            Helpful
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-white/5 text-gray-400 hover:text-red-400 transition-colors text-sm">
            <ThumbsDown className="w-4 h-4" />
            Not Helpful
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="p-2 text-gray-500 hover:text-white transition-colors"
            title="Copy Answer">
            <Copy className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>);

}