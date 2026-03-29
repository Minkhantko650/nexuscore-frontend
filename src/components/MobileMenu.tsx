import React from 'react';
import { X, ChevronRight, Gamepad2, Users, LifeBuoy, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}
export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Gamepad2, label: 'Games', path: '/games' },
    { icon: LifeBuoy, label: 'Support', path: '/' },
    { icon: Users, label: 'Community', path: '/community' },
  ];

  return (
    <AnimatePresence>
      {isOpen &&
      <>
          {/* Backdrop */}
          <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />


          {/* Drawer */}
          <motion.div
          initial={{
            x: '100%'
          }}
          animate={{
            x: 0
          }}
          exit={{
            x: '100%'
          }}
          transition={{
            type: 'spring',
            damping: 25,
            stiffness: 200
          }}
          className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-[#0a0a0f] border-l border-white/10 z-50 shadow-2xl shadow-cyan-900/20">

            <div className="p-5 flex flex-col h-full">
              <div className="flex justify-between items-center mb-8">
                <span className="font-bold text-xl text-white">
                  NEXUS<span className="text-cyan-400">CORE</span>
                </span>
                <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">

                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex-1 space-y-2">
                {menuItems.map((item) => {
                const isActive = location.pathname === item.path && item.label !== 'Home' || (item.label === 'Support' && location.pathname === '/');
                return (
                  <button
                    key={item.label}
                    onClick={() => { navigate(item.path); onClose(); }}
                    className={`w-full flex items-center justify-between p-3 rounded-lg group transition-all ${isActive ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                    <div className="flex items-center gap-3">
                      <item.icon className={`w-5 h-5 ${isActive ? 'text-cyan-400' : 'text-gray-500 group-hover:text-white'}`} />
                      <span className="font-medium">{item.label}</span>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity`} />
                  </button>
                );
              })}
              </nav>

              <div className="pt-6 border-t border-white/10">
                <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 p-4 rounded-lg border border-white/5">
                  <h4 className="text-sm font-semibold text-white mb-1">
                    Need urgent help?
                  </h4>
                  <p className="text-xs text-gray-400 mb-3">
                    Our AI agents are online 24/7.
                  </p>
                  <button className="w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-sm rounded transition-colors">
                    Start Live Chat
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}