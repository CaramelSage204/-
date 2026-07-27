import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from '../../types';
import { 
  Home, 
  MessageSquare, 
  User, 
  Wallet, 
  Calendar, 
  HelpCircle, 
  Star, 
  LogOut, 
  X,
  Sun,
  Moon
} from 'lucide-react';

interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onLogout: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function SidebarMenu({ 
  isOpen, 
  onClose, 
  user, 
  currentTab, 
  onSelectTab, 
  onLogout,
  isDarkMode,
  onToggleDarkMode
}: SidebarMenuProps) {
  
  if (!isOpen) return null;

  const handleItemClick = (tab: string) => {
    onSelectTab(tab);
    onClose();
  };

  const getAvatarLetter = () => {
    return user.name ? user.name.charAt(0).toUpperCase() : 'U';
  };

  const isPsychologist = user.role === 'Psycholog' || user.role === 'Student';

  return (
    <div className="absolute inset-0 z-40 flex">
      {/* Dark backdrop overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black"
      />

      {/* Sidebar drawer card */}
      <motion.div 
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-[80%] max-w-[320px] h-full bg-brand-card border-r border-brand-border flex flex-col justify-between p-6 shadow-2xl z-10 overflow-y-auto"
      >
        <div className="space-y-6">
          {/* Top Row: User Avatar & Profile details */}
          <div className="flex items-start justify-between">
            <div className="space-y-3">
              {/* Profile Avatar circle */}
              <div className="w-14 h-14 rounded-full bg-brand-accent/20 border-2 border-brand-accent flex items-center justify-center text-brand-accent font-display text-2xl font-bold shadow-lg">
                {getAvatarLetter()}
              </div>

              <div>
                <h3 className="text-lg font-display font-bold text-brand-text flex items-center space-x-1.5">
                  <span>{user.name} {user.surname}</span>
                  {isPsychologist && <span className="text-xs">✔️</span>}
                </h3>
                <p className="text-xs text-brand-accent font-semibold tracking-wide mt-0.5">
                  {user.role === 'Student' ? 'Student Psychologii' : user.role}
                </p>
                <p className="text-xs text-brand-text-muted/70 mt-0.5 font-mono">
                  {user.email}
                </p>
              </div>

              {/* Wallet Balance widget inside sidebar */}
              <button
                id="sidebar_wallet_btn"
                onClick={() => handleItemClick('wallet')}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 font-mono text-sm font-bold hover:bg-yellow-500/20 transition-all cursor-pointer"
              >
                <span>🪙 {user.balance} WKT</span>
              </button>
            </div>

            {/* Close button */}
            <button 
              id="sidebar_close_btn"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-brand-bg text-brand-text-muted hover:text-brand-text transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="border-t border-brand-border/60 pt-4" />

          {/* Navigation Links */}
          <nav className="space-y-2">
            {/* Pulpit Główny */}
            <button
              id="nav_dashboard"
              onClick={() => handleItemClick('dashboard')}
              className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl transition-all ${
                currentTab === 'dashboard'
                  ? 'bg-brand-accent text-brand-dark font-bold'
                  : 'text-brand-text-muted hover:text-brand-text hover:bg-brand-bg/50'
              }`}
            >
              <Home className="w-5 h-5 shrink-0" />
              <span className="text-sm font-display">Pulpit Główny</span>
            </button>

            {/* Moje Oceny i Opinie (Psychologist only) */}
            {isPsychologist && (
              <button
                id="nav_reviews"
                onClick={() => handleItemClick('reviews')}
                className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl transition-all ${
                  currentTab === 'reviews'
                    ? 'bg-brand-accent text-brand-dark font-bold'
                    : 'text-brand-text-muted hover:text-brand-text hover:bg-brand-bg/50'
                }`}
              >
                <Star className="w-5 h-5 shrink-0" />
                <span className="text-sm font-display">Moje Oceny i Opinie</span>
              </button>
            )}

            {/* Moje Czaty i Psycholodzy / Klienci */}
            <button
              id="nav_chats"
              onClick={() => handleItemClick('chats')}
              className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl transition-all ${
                currentTab === 'chats'
                  ? 'bg-brand-accent text-brand-dark font-bold'
                  : 'text-brand-text-muted hover:text-brand-text hover:bg-brand-bg/50'
              }`}
            >
              <MessageSquare className="w-5 h-5 shrink-0" />
              <span className="text-sm font-display">
                {isPsychologist ? 'Moje Czaty i Klienci' : 'Moje Czaty i Psycholodzy'}
              </span>
            </button>

            {/* Mój Profil */}
            <button
              id="nav_profile"
              onClick={() => handleItemClick('profile')}
              className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl transition-all ${
                currentTab === 'profile'
                  ? 'bg-brand-accent text-brand-dark font-bold'
                  : 'text-brand-text-muted hover:text-brand-text hover:bg-brand-bg/50'
              }`}
            >
              <User className="w-5 h-5 shrink-0" />
              <span className="text-sm font-display">Mój Profil</span>
            </button>

            {/* Mój Portfel monet */}
            <button
              id="nav_wallet"
              onClick={() => handleItemClick('wallet')}
              className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl transition-all ${
                currentTab === 'wallet'
                  ? 'bg-brand-accent text-brand-dark font-bold'
                  : 'text-brand-text-muted hover:text-brand-text hover:bg-brand-bg/50'
              }`}
            >
              <Wallet className="w-5 h-5 shrink-0" />
              <span className="text-sm font-display">Mój Portfel monet</span>
            </button>

            {/* Mój Kalendarz i Wizyty */}
            <button
              id="nav_calendar"
              onClick={() => handleItemClick('calendar')}
              className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl transition-all ${
                currentTab === 'calendar'
                  ? 'bg-brand-accent text-brand-dark font-bold'
                  : 'text-brand-text-muted hover:text-brand-text hover:bg-brand-bg/50'
              }`}
            >
              <Calendar className="w-5 h-5 shrink-0" />
              <span className="text-sm font-display">Mój Kalendarz i Wizyty</span>
            </button>

            {/* Zalety i FAQ Wektor */}
            <button
              id="nav_faq"
              onClick={() => handleItemClick('faq')}
              className={`w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl transition-all ${
                currentTab === 'faq'
                  ? 'bg-brand-accent text-brand-dark font-bold'
                  : 'text-brand-text-muted hover:text-brand-text hover:bg-brand-bg/50'
              }`}
            >
              <HelpCircle className="w-5 h-5 shrink-0" />
              <span className="text-sm font-display">Zalety i FAQ Wektor</span>
            </button>
          </nav>
        </div>

        {/* Bottom logout row */}
        <div className="pt-4 border-t border-brand-border/60 space-y-3">
          {/* Theme Toggle Switch */}
          <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-brand-bg/50 border border-brand-border/40">
            <div className="flex items-center space-x-3 text-brand-text">
              {isDarkMode ? (
                <Moon className="w-5 h-5 text-brand-accent shrink-0" />
              ) : (
                <Sun className="w-5 h-5 text-yellow-500 shrink-0" />
              )}
              <span className="text-xs font-display font-bold tracking-wide uppercase text-brand-text">Tryb ciemny</span>
            </div>
            
            {/* Toggle Switch */}
            <button
              id="theme_toggle_switch"
              onClick={onToggleDarkMode}
              className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-300 focus:outline-none cursor-pointer ${
                isDarkMode ? 'bg-brand-accent' : 'bg-brand-border'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                  isDarkMode ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <button
            id="nav_logout"
            onClick={onLogout}
            className="w-full flex items-center space-x-3.5 px-4 py-3.5 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all text-left font-display font-medium text-sm cursor-pointer"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span>Wyloguj Się</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
