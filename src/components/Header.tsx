import React from 'react';
import { Menu } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { ScreenState } from '../App';

interface HeaderProps {
  toggleSidebar: () => void;
  navigate: (screen: ScreenState) => void;
}

export default function Header({ toggleSidebar, navigate }: HeaderProps) {
  const { currentUser, t } = useAppContext();

  return (
    <header className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-16 bg-[var(--color-card-bg)] flex justify-between items-center px-4 shadow z-50 border-b border-[var(--color-border)]">
      <button onClick={toggleSidebar} className="p-2 text-[var(--color-text-dark)] hover:bg-[var(--color-app-bg)] rounded-full transition-colors">
        <Menu className="w-6 h-6" />
      </button>

      <div className="flex flex-col items-center cursor-pointer" onClick={() => navigate('home')}>
        <span className="text-[11px] font-semibold text-green-500 leading-tight">
          {t("আমার", "Amar")}
        </span>
        <span className="text-xl font-bold tracking-tight text-[var(--color-primary-green)] leading-tight">
          {t("কালকিনি", "Kalkini")}
        </span>
      </div>

      <img 
        src={currentUser?.img || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"} 
        className="w-9 h-9 rounded-full object-cover border-2 border-[var(--color-primary-green)] cursor-pointer"
        alt="User"
        onClick={() => navigate('account')}
      />
    </header>
  );
}
