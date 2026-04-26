import React from 'react';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
interface FAQItemProps {
  id: string;
  question: string;
  category: string;
  views: number;
  onClick: () => void;
}
export function FAQItem({ question, category, views, onClick }: FAQItemProps) {
  return (
    <motion.div
      layout
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      exit={{
        opacity: 0
      }}
      onClick={onClick}
      className="group cursor-pointer bg-[#12121a]/40 border border-white/5 hover:border-cyan-500/30 hover:bg-[#12121a]/80 rounded-lg p-4 transition-all duration-300">

      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-500/80 bg-cyan-500/10 px-2 py-0.5 rounded">
              {category}
            </span>
            <span className="flex items-center gap-1 text-[10px] text-gray-500">
              <MessageSquare className="w-3 h-3" />
              {views.toLocaleString()} views
            </span>
          </div>
          <h3 className="text-gray-200 font-medium group-hover:text-cyan-400 transition-colors">
            {question}
          </h3>
        </div>
        <div className="mt-1 text-gray-600 group-hover:text-cyan-400 transition-colors">
          <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
        </div>
      </div>
    </motion.div>);

}