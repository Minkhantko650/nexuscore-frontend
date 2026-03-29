import React, { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { MobileMenu } from '../components/MobileMenu';
import { HeroSearch } from '../components/HeroSearch';
import { CategoryGrid } from '../components/CategoryGrid';
import { PopularQuestions } from '../components/PopularQuestions';
import { AIAnswerPanel } from '../components/AIAnswerPanel';
import { motion, AnimatePresence } from 'framer-motion';
import { chat } from '../api';
// Mock Data
const MOCK_QUESTIONS = [
{
  id: '1',
  category: 'technical',
  question: 'Why does my game crash on the loading screen?',
  answer:
  'Based on recent telemetry, crashes during loading are often caused by outdated GPU drivers or corrupted shader caches. \n\nHere is the recommended fix:\n1. Update your NVIDIA/AMD drivers to the latest version.\n2. Clear the DirectX Shader Cache in Windows Disk Cleanup.\n3. Verify game file integrity through the launcher.\n\nIf the issue persists, check if your firewall is blocking the anti-cheat service.',
  views: 12450
},
{
  id: '2',
  category: 'account',
  question: 'How do I enable 2FA on my account?',
  answer:
  "To enable Two-Factor Authentication (2FA):\n\n1. Log in to your NexusCore account dashboard.\n2. Navigate to 'Security & Privacy'.\n3. Click 'Enable 2FA' and choose between Email or Authenticator App.\n4. Scan the QR code or enter the verification code sent to your email.\n\nWe highly recommend using an Authenticator App for better security.",
  views: 8900
},
{
  id: '3',
  category: 'billing',
  question: 'Can I get a refund for a DLC purchase?',
  answer:
  'Refunds for DLC content are available within 14 days of purchase, provided the content has not been played for more than 2 hours. \n\nPlease note that consumable items (like in-game currency) are non-refundable once used. Visit the Billing Support page to submit a request.',
  views: 5600
},
{
  id: '4',
  category: 'gameplay',
  question: 'Where can I find the legendary plasma rifle?',
  answer:
  "The Legendary Plasma Rifle is a rare drop located in the 'Sector 7 Ruins'. \n\nYou must defeat the Cyber-Lich boss on Hard difficulty or higher. The drop rate is approximately 5%. Alternatively, you can craft it using 50 Void Shards at the Master Smith.",
  views: 21000
},
{
  id: '5',
  category: 'updates',
  question: 'When is the next season starting?',
  answer:
  "Season 5: 'Neon Horizon' is scheduled to launch on October 15th. \n\nExpected downtime is 4 hours starting at 08:00 UTC. The new season brings a new map, 3 new operators, and a battle pass overhaul.",
  views: 34000
},
{
  id: '6',
  category: 'community',
  question: 'How do I report a toxic player?',
  answer:
  'To report a player:\n1. Open the scoreboard during or after the match.\n2. Click the warning icon next to their name.\n3. Select the violation category (Harassment, Cheating, Griefing).\n4. Add a brief description if possible.\n\nOur AI moderation system reviews reports in real-time.',
  views: 4500
}];

export function FAQPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedQuestion, setSelectedQuestion] = useState<
    (typeof MOCK_QUESTIONS)[0] | null>(
    null);
  const [filteredQuestions, setFilteredQuestions] = useState(MOCK_QUESTIONS);
  const [aiAnswer, setAiAnswer] = useState('');
  const [isLoadingAnswer, setIsLoadingAnswer] = useState(false);
  const [chatHistory, setChatHistory] = useState<{ role: string; content: string }[]>([]);

  // Filter logic
  useEffect(() => {
    let result = MOCK_QUESTIONS;
    if (selectedCategory) {
      result = result.filter((q) => q.category === selectedCategory);
    }
    if (searchQuery) {
      result = result.filter((q) =>
      q.question.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredQuestions(result);
  }, [selectedCategory, searchQuery]);

  const askBackend = async (question: string, category?: string | null, history: { role: string; content: string }[] = []) => {
    setAiAnswer('');
    setIsLoadingAnswer(true);
    const res = await chat(question, category ?? selectedCategory ?? undefined, history);
    const answer = res.answer ?? 'No answer returned.';
    setAiAnswer(answer);
    setChatHistory(prev => [
      ...prev,
      { role: 'user', content: question },
      { role: 'assistant', content: answer },
    ]);
    setIsLoadingAnswer(false);
  };

  // Re-ask with new category when user clicks a category chip
  useEffect(() => {
    if (selectedQuestion) {
      setChatHistory([]);
      askBackend(selectedQuestion.question, selectedCategory, []);
    }
  }, [selectedCategory]);

  // Handle search selection
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const found = MOCK_QUESTIONS.find((q) =>
    q.question.toLowerCase().includes(query.toLowerCase())
    );
    if (found) {
      setChatHistory([]);
      setSelectedQuestion(found);
      askBackend(found.question, selectedCategory, []);
    } else if (query.trim()) {
      setChatHistory([]);
      setSelectedQuestion({ id: 'ai', category: 'ai', question: query, answer: '', views: 0 });
      askBackend(query, selectedCategory, []);
    }
  };
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-200 font-sans selection:bg-cyan-500/30">
      <div className="bg-grid-pattern fixed inset-0 pointer-events-none opacity-40" />
      <div className="scanlines" />

      <Header onMobileMenuOpen={() => setIsMobileMenuOpen(true)} />
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)} />


      <main className="relative pt-24 pb-20 px-4 max-w-7xl mx-auto z-10">
        {/* Hero Section */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="text-center mb-12 md:mb-16">

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            How can we help you,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Commander?
            </span>
          </h1>
          <HeroSearch
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSearch={handleSearch} />

        </motion.div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Categories & List */}
          <div
            className={`transition-all duration-500 ${selectedQuestion ? 'lg:col-span-5' : 'lg:col-span-12'}`}>

            {/* Categories */}
            <div className="mb-10">
              <CategoryGrid
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory} />

            </div>

            {/* Questions List */}
            <PopularQuestions
              questions={filteredQuestions}
              onSelectQuestion={(q) => { setChatHistory([]); setSelectedQuestion(q); askBackend(q.question, selectedCategory, []); }} />

          </div>

          {/* Right Column: AI Answer Panel (Conditional) */}
          <AnimatePresence>
            {selectedQuestion &&
            <motion.div
              initial={{
                opacity: 0,
                x: 50
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              exit={{
                opacity: 0,
                x: 50
              }}
              className="lg:col-span-7 lg:sticky lg:top-24 h-fit">

                <AIAnswerPanel
                question={selectedQuestion.question}
                answer={isLoadingAnswer ? 'Thinking...' : aiAnswer}
                onClose={() => { setSelectedQuestion(null); setChatHistory([]); }}
                isLoading={isLoadingAnswer}
                onFollowUp={(q) => askBackend(q, selectedCategory, chatHistory)} />


                {/* Related Questions (Mock) */}
                <motion.div
                initial={{
                  opacity: 0
                }}
                animate={{
                  opacity: 1
                }}
                transition={{
                  delay: 0.3
                }}
                className="mt-6">

                  <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">
                    Related Topics
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {MOCK_QUESTIONS.filter((q) => q.id !== selectedQuestion.id).
                  slice(0, 2).
                  map((q) =>
                  <button
                    key={q.id}
                    onClick={() => setSelectedQuestion(q)}
                    className="text-left p-3 rounded bg-white/5 border border-white/5 hover:border-cyan-500/30 hover:bg-white/10 transition-colors text-sm text-gray-400 hover:text-white">

                          {q.question}
                        </button>
                  )}
                  </div>
                </motion.div>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </main>
    </div>);

}