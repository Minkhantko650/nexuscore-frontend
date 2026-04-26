import React, { useState, useEffect } from 'react';
import { Menu, Bell, User, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { getMe } from '../api';
interface HeaderProps {
  onMobileMenuOpen: () => void;
}
export function Header({ onMobileMenuOpen }: HeaderProps) {
  const [username, setUsername] = useState('...');
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    getMe().then((data) => { if (data.username) setUsername(data.username); });
  }, []);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Games', path: '/games' },
    { label: 'Support', path: '/' },
    { label: 'Community', path: '/community' },
  ];
  return (
    <motion.header
      initial={{
        y: -100
      }}
      animate={{
        y: 0
      }}
      transition={{
        duration: 0.5,
        ease: 'easeOut'
      }}
      className="fixed top-0 left-0 right-0 z-40 h-16 border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-md">

      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="relative w-8 h-8 flex items-center justify-center bg-cyan-500/10 rounded border border-cyan-500/30 group-hover:border-cyan-400 transition-colors">
            <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400/20" />
            <div className="absolute inset-0 bg-cyan-400/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">
            NEXUS<span className="text-cyan-400">CORE</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path && item.label !== 'Home' || (item.label === 'Support' && location.pathname === '/');
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={`text-sm font-medium transition-colors hover:text-cyan-400 ${isActive ? 'text-cyan-400' : 'text-gray-400'}`}>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center justify-center w-9 h-9 rounded-full hover:bg-white/5 text-gray-400 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
          </button>

          <div className="hidden md:flex items-center gap-3 pl-4 border-l border-white/10">
            <div className="text-right">
              <div className="text-xs text-gray-400">Commander</div>
              <div className="text-sm font-bold text-white leading-none">
                {username}
              </div>
            </div>
            <div className="w-9 h-9 rounded bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center ring-2 ring-black">
              <User className="w-5 h-5 text-white" />
            </div>
            <button
              onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }}
              className="text-xs text-gray-400 hover:text-red-400 transition-colors">
              Logout
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={onMobileMenuOpen}
            className="md:hidden p-2 text-gray-400 hover:text-white">

            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </motion.header>);

}