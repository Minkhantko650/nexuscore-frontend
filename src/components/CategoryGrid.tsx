import React, { Children } from 'react';
import {
  Gamepad2,
  Monitor,
  UserCircle,
  CreditCard,
  Users,
  RefreshCw,
  BoxIcon } from
'lucide-react';
import { motion } from 'framer-motion';
interface Category {
  id: string;
  name: string;
  icon: BoxIcon;
  color: string;
}
const CATEGORIES: Category[] = [
{
  id: 'gameplay',
  name: 'Gameplay',
  icon: Gamepad2,
  color: 'text-purple-400'
},
{
  id: 'technical',
  name: 'Technical',
  icon: Monitor,
  color: 'text-cyan-400'
},
{
  id: 'account',
  name: 'Account',
  icon: UserCircle,
  color: 'text-blue-400'
},
{
  id: 'billing',
  name: 'Billing',
  icon: CreditCard,
  color: 'text-green-400'
},
{
  id: 'community',
  name: 'Community',
  icon: Users,
  color: 'text-yellow-400'
},
{
  id: 'updates',
  name: 'Updates',
  icon: RefreshCw,
  color: 'text-pink-400'
}];

interface CategoryGridProps {
  selectedCategory: string | null;
  onSelectCategory: (id: string) => void;
}
export function CategoryGrid({
  selectedCategory,
  onSelectCategory
}: CategoryGridProps) {
  const container = {
    hidden: {
      opacity: 0
    },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const item = {
    hidden: {
      opacity: 0,
      y: 20
    },
    show: {
      opacity: 1,
      y: 0
    }
  };
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

      {CATEGORIES.map((cat) =>
      <motion.button
        key={cat.id}
        variants={item}
        onClick={() =>
        onSelectCategory(cat.id === selectedCategory ? '' : cat.id)
        }
        className={`relative group flex flex-col items-center justify-center p-6 rounded-xl border transition-all duration-300 ${selectedCategory === cat.id ? 'bg-white/10 border-cyan-500/50 shadow-[0_0_20px_rgba(0,229,255,0.15)]' : 'bg-[#12121a]/60 border-white/5 hover:border-white/20 hover:bg-[#12121a]'}`}>

          <div
          className={`mb-3 p-3 rounded-lg bg-white/5 group-hover:scale-110 transition-transform duration-300 ${cat.color}`}>

            <cat.icon className="w-6 h-6" />
          </div>
          <span
          className={`text-sm font-medium transition-colors ${selectedCategory === cat.id ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>

            {cat.name}
          </span>

          {/* Active Indicator */}
          {selectedCategory === cat.id &&
        <motion.div
          layoutId="activeCategory"
          className="absolute inset-0 border-2 border-cyan-500/30 rounded-xl"
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30
          }} />

        }
        </motion.button>
      )}
    </motion.div>);

}