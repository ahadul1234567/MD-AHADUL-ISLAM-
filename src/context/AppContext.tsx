import React, { createContext, useContext, useState, useEffect } from 'react';
import { defaultData } from '../lib/data';

type User = {
  name: string;
  email: string;
  pass: string;
  img: string;
};

type AppContextType = {
  lang: 'bn' | 'en';
  theme: 'light' | 'dark';
  isAdminMode: boolean;
  currentUser: User | null;
  users: User[];
  permissionsOk: boolean;
  appData: typeof defaultData;
  setLang: (l: 'bn' | 'en') => void;
  setTheme: (t: 'light' | 'dark') => void;
  setIsAdminMode: (m: boolean) => void;
  setCurrentUser: (u: User | null) => void;
  setUsers: (u: User[]) => void;
  setPermissionsOk: (ok: boolean) => void;
  setAppData: (data: typeof defaultData) => void;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  t: (bn: string, en: string) => string;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<'bn' | 'en'>('bn');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [permissionsOk, setPermissionsOk] = useState(false);
  
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [appData, setAppData] = useState<typeof defaultData>(defaultData);

  useEffect(() => {
    // Load from local storage
    const storedLang = localStorage.getItem('kalkini_lang');
    if (storedLang === 'bn' || storedLang === 'en') setLang(storedLang);

    const storedTheme = localStorage.getItem('kalkini_theme');
    if (storedTheme === 'light' || storedTheme === 'dark') setTheme(storedTheme);

    const storedPerms = localStorage.getItem('kalkini_permissions_ok');
    if (storedPerms === 'true') setPermissionsOk(true);

    const storedUsers = localStorage.getItem('kalkini_users');
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      const defaultUsers = [{ name: "Admin", email: "admin@gmail.com", pass: "123456", img: "" }];
      setUsers(defaultUsers);
      localStorage.setItem('kalkini_users', JSON.stringify(defaultUsers));
    }

    const storedCurrentUser = localStorage.getItem('kalkini_current_user');
    if (storedCurrentUser) setCurrentUser(JSON.parse(storedCurrentUser));

    const storedData = localStorage.getItem('kalkini_v3_db');
    if (storedData) setAppData(JSON.parse(storedData));
  }, []);

  useEffect(() => {
    localStorage.setItem('kalkini_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('kalkini_theme', theme);
    if (theme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('kalkini_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('kalkini_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('kalkini_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('kalkini_v3_db', JSON.stringify(appData));
  }, [appData]);

  const login = (email: string, pass: string) => {
    const user = users.find(u => u.email === email && u.pass === pass);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const t = (bn: string, en: string) => {
    return lang === 'bn' ? bn : en;
  };

  return (
    <AppContext.Provider value={{
      lang, theme, isAdminMode, currentUser, users, permissionsOk, appData,
      setLang, setTheme, setIsAdminMode, setCurrentUser, setUsers, setPermissionsOk, setAppData,
      login, logout, t
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
