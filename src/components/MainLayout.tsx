import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import { ScreenState } from '../App';

interface MainLayoutProps {
  children: React.ReactNode;
  currentScreen: ScreenState;
  navigate: (screen: ScreenState) => void;
}

export default function MainLayout({ children, currentScreen, navigate }: MainLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="app-container pt-16 pb-20 relative overflow-hidden">
      <Header toggleSidebar={() => setIsSidebarOpen(true)} navigate={navigate} />
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        close={() => setIsSidebarOpen(false)} 
        navigate={(screen) => { navigate(screen); setIsSidebarOpen(false); }} 
      />

      <main className="w-full h-full p-3">
        {children}
      </main>

      <BottomNav currentScreen={currentScreen} navigate={navigate} />
    </div>
  );
}
