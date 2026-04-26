import React, { Children } from 'react';
import { FAQItem } from './FAQItem';
import { motion } from 'framer-motion';
interface Question {
  id: string;
  question: string;
  answer: string;
  category: string;
  views: number;
}
interface PopularQuestionsProps {
  questions: Question[];
  onSelectQuestion: (question: Question) => void;
  title?: string;
  onViewAll?: () => void;
  isViewAll?: boolean;
}
export function PopularQuestions({
  questions,
  onSelectQuestion,
  title = 'Trending Issues',
  onViewAll,
  isViewAll = false,
}: PopularQuestionsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="w-1 h-6 bg-purple-500 rounded-full" />
          {title}
        </h2>
        {onViewAll && (
          <button
            onClick={onViewAll}
            className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
          >
            {isViewAll ? 'View recent' : 'View all'}
          </button>
        )}
      </div>

      <motion.div
        className="grid gap-3"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {
            opacity: 0
          },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1
            }
          }
        }}>

        {questions.map((q) =>
        <FAQItem
          key={q.id}
          id={q.id}
          question={q.question}
          category={q.category}
          views={q.views}
          onClick={() => onSelectQuestion(q)} />

        )}
      </motion.div>
    </div>);

}