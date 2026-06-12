import React from 'react';
import { Home, Phone, Bell, LogOut, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { ScreenState } from '../App';

interface SidebarProps {
  isOpen: boolean;
  close: () => void;
  navigate: (screen: ScreenState) => void;
}

export default function Sidebar({ isOpen, close, navigate }: SidebarProps) {
  const { t, logout } = useAppContext();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-[150]" onClick={close} />
      )}
      
      {/* Sidebar Content */}
      <div className={`fixed top-0 left-0 lg:left-[calc(50%-300px)] h-full w-[280px] bg-[var(--color-card-bg)] shadow-[4px_0_15px_rgba(0,0,0,0.1)] z-[200] transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="bg-[var(--color-primary-green)] text-white p-4 flex justify-between items-center">
          <h3 className="font-bold text-lg">{t("মেনু অপশন", "Menu Options")}</h3>
          <button onClick={close} className="p-1 hover:bg-white/20 rounded-full transition-colors text-xl leading-none">
            <X className="w-6 h-6" />
          </button>
        </div>
        <ul className="py-5">
          <li>
            <button onClick={() => navigate('home')} className="w-full text-left px-5 py-3 flex items-center gap-3 font-semibold text-[var(--color-text-dark)] hover:bg-[var(--color-app-bg)] transition-colors">
              <Home className="w-5 h-5 text-[var(--color-text-light)]" />
              <span>{t("হোম পেজ", "Home Page")}</span>
            </button>
          </li>
          <li>
            <button onClick={() => navigate('contact')} className="w-full text-left px-5 py-3 flex items-center gap-3 font-semibold text-[var(--color-text-dark)] hover:bg-[var(--color-app-bg)] transition-colors">
              <Phone className="w-5 h-5 text-[var(--color-text-light)]" />
              <span>{t("যোগাযোগ", "Contact")}</span>
            </button>
          </li>
          <li>
            <button onClick={() => navigate('notifications')} className="w-full text-left px-5 py-3 flex items-center gap-3 font-semibold text-[var(--color-text-dark)] hover:bg-[var(--color-app-bg)] transition-colors">
              <Bell className="w-5 h-5 text-[var(--color-text-light)]" />
              <span>{t("নোটিফিকেশন", "Notifications")}</span>
            </button>
          </li>
          <hr className="my-2 border-[var(--color-border)]" />
          <li>
            <button 
              onClick={() => { logout(); close(); }} 
              className="w-full text-left px-5 py-3 flex items-center gap-3 font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>{t("লগআউট করুন", "Logout")}</span>
            </button>
          </li>
        </ul>
      </div>
    </>
  );
}
