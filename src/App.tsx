/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAppContext, AppProvider } from './context/AppContext';
import AuthScreen from './screens/AuthScreen';
import MainLayout from './components/MainLayout';
import PermissionModal from './components/PermissionModal';
import HomeScreen from './screens/HomeScreen';
import SubCategoryScreen from './screens/SubCategoryScreen';
import DataListScreen from './screens/DataListScreen';
import ProfileScreen from './screens/ProfileScreen';
import ContactScreen from './screens/ContactScreen';
import NoticeScreen from './screens/NoticeScreen';

export type ScreenState = 'auth' | 'home' | 'sub-category' | 'data-view' | 'contact' | 'notifications' | 'account';

const NavigationRouter = () => {
  const { currentUser, permissionsOk } = useAppContext();
  const [currentScreen, setCurrentScreen] = useState<ScreenState>(currentUser ? 'home' : 'auth');
  const [activeMainKey, setActiveMainKey] = useState<string>('');
  const [activeSubKey, setActiveSubKey] = useState<string>('');

  // Handle auth flow
  if (!currentUser) {
    if (currentScreen !== 'auth') setCurrentScreen('auth');
  } else if (currentScreen === 'auth') {
    setCurrentScreen('home');
  }

  const navigate = (screen: ScreenState) => setCurrentScreen(screen);

  return (
    <>
      {!permissionsOk && <PermissionModal />}
      {currentScreen === 'auth' ? (
        <AuthScreen />
      ) : (
        <MainLayout currentScreen={currentScreen} navigate={navigate}>
          {currentScreen === 'home' && (
            <HomeScreen 
              onSelectCategory={(mainKey) => {
                setActiveMainKey(mainKey);
                navigate('sub-category');
              }} 
            />
          )}
          {currentScreen === 'sub-category' && (
            <SubCategoryScreen 
              mainKey={activeMainKey} 
              onBack={() => navigate('home')}
              onSelectSub={(subKey) => {
                setActiveSubKey(subKey);
                navigate('data-view');
              }}
            />
          )}
          {currentScreen === 'data-view' && (
            <DataListScreen 
              mainKey={activeMainKey} 
              subKey={activeSubKey} 
              onBack={() => navigate('sub-category')} 
              onChangeSubKey={setActiveSubKey}
            />
          )}
          {currentScreen === 'account' && <ProfileScreen />}
          {currentScreen === 'contact' && <ContactScreen />}
          {currentScreen === 'notifications' && <NoticeScreen />}
        </MainLayout>
      )}
    </>
  );
};

export default function App() {
  return (
    <AppProvider>
      <div className="font-sans min-h-screen">
        <NavigationRouter />
      </div>
    </AppProvider>
  );
}
