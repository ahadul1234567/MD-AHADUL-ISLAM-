import React from 'react';
import { Home, MessageSquare, Bell, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { ScreenState } from '../App';

interface BottomNavProps {
  currentScreen: ScreenState;
  navigate: (screen: ScreenState) => void;
}

export default function BottomNav({ currentScreen, navigate }: BottomNavProps) {
  const { t } = useAppContext();

  const navItems = [
    { id: 'home', icon: Home, labelBn: 'হোম', labelEn: 'Home' },
    { id: 'contact', icon: MessageSquare, labelBn: 'যোগাযোগ', labelEn: 'Contact' },
    { id: 'notifications', icon: Bell, labelBn: 'নোটিশ', labelEn: 'Notice' },
    { id: 'account', icon: User, labelBn: 'প্রোফাইল', labelEn: 'Profile' },
  ] as const;

  return (
    <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[60px] bg-[var(--color-card-bg)] flex justify-around items-center shadow-[0_-4px_12px_rgba(0,0,0,0.04)] z-[100] border-t border-[var(--color-border)]">
      {navItems.map((item) => {
        const isActive = currentScreen === item.id || (item.id === 'home' && (currentScreen === 'sub-category' || currentScreen === 'data-view'));
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => navigate(item.id)}
            className={`flex flex-col items-center justify-center w-1/4 h-full gap-1 transition-colors ${
              isActive ? 'text-[var(--color-primary-green)]' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-400'
            }`}
          >
            <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
            <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>
              {t(item.labelBn, item.labelEn)}
            </span>
          </button>
        )
      })}
    </footer>
  );
}
