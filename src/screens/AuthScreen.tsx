import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

type AuthView = 'login' | 'register' | 'forgot' | 'otp' | 'new-password';

export default function AuthScreen() {
  const { t, login, setUsers, users } = useAppContext();
  const [view, setView] = useState<AuthView>('login');
  const [errorMsg, setErrorMsg] = useState('');
  
  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Register State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regImg, setRegImg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(loginEmail.toLowerCase(), loginPass)) {
      setErrorMsg(t("ভুল ইমেইল বা পাসওয়ার্ড!", "Invalid email or password!"));
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const email = regEmail.toLowerCase();
    if (users.find(u => u.email === email)) {
      setErrorMsg(t("এই ইমেইলটি আগে থেকেই ব্যবহৃত।", "Email already in use."));
      return;
    }
    const newUser = {
      name: regName,
      email,
      pass: regPass,
      img: regImg || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
    };
    setUsers([...users, newUser]);
    setErrorMsg('');
    setView('login');
    // Pre-fill login
    setLoginEmail(email);
    setLoginPass('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) setRegImg(ev.target.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-[var(--color-app-bg)] flex items-center justify-center p-4 z-[999] overflow-y-auto">
      <div className="w-full max-w-[400px] bg-[var(--color-card-bg)] p-8 rounded-[2rem] shadow-xl border-2 border-[var(--color-border)] my-auto relative">
        <div className="flex flex-col text-center mb-6">
          <span className="text-[14px] font-semibold text-green-500">{t("আমার", "Amar")}</span>
          <span className="text-[32px] font-bold text-[var(--color-primary-green)]">{t("কালকিনি", "Kalkini")}</span>
        </div>

        {errorMsg && (
          <div className="p-3 mb-4 rounded-lg text-sm text-center bg-red-50 text-red-600 border border-red-100">
            {errorMsg}
          </div>
        )}

        {view === 'login' && (
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <h3 className="text-xl text-center text-[var(--color-primary-green)] font-bold mb-2">{t("লগইন করুন", "Login to Account")}</h3>
            <div className="flex flex-col gap-3">
              <input type="email" required placeholder="ইমেইল (Email)" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} className="w-full p-3 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary-green)]" />
              <input type="password" required placeholder="পাসওয়ার্ড (Password)" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} className="w-full p-3 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary-green)]" />
            </div>
            <button type="submit" className="w-full py-3 bg-[var(--color-primary-green)] text-white font-bold rounded-lg mt-2">
              {t("প্রবেশ করুন", "Login")}
            </button>
            <div className="flex flex-col gap-3 text-sm mt-3 text-center">
              <a href="#" onClick={(e) => { e.preventDefault(); setView('forgot'); setErrorMsg(''); }} className="text-[var(--color-primary-green)] font-semibold">
                {t("পাসওয়ার্ড ভুলে গেছেন?", "Forgot Password?")}
              </a>
              <p className="text-[var(--color-text-light)]">
                {t("নতুন অ্যাকাউন্ট চান?", "Need an account?")}{' '}
                <a href="#" onClick={(e) => { e.preventDefault(); setView('register'); setErrorMsg(''); }} className="text-[var(--color-primary-green)] font-semibold">
                  {t("রেজিস্ট্রেশন", "Register")}
                </a>
              </p>
            </div>
          </form>
        )}

        {view === 'register' && (
          <form onSubmit={handleRegister} className="flex flex-col gap-3">
            <h3 className="text-xl text-center text-[var(--color-primary-green)] font-bold mb-2">{t("নতুন অ্যাকাউন্ট তৈরি", "Create Account")}</h3>
            <input type="text" required placeholder="আপনার নাম (Full Name)" value={regName} onChange={(e) => setRegName(e.target.value)} className="w-full p-3 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary-green)]" />
            <input type="email" required placeholder="ইমেইল এড্রেস (Email)" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} className="w-full p-3 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary-green)]" />
            <input type="password" required placeholder="পাসওয়ার্ড (Password)" value={regPass} onChange={(e) => setRegPass(e.target.value)} className="w-full p-3 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary-green)]" />
            <div className="mt-2">
              <label className="text-xs font-semibold text-[var(--color-text-light)] block mb-1">📸 {t("প্রোফাইল ছবি আপলোড করুন", "Upload Profile Photo")}</label>
              <input type="file" accept="image/*" onChange={handleFileChange} className="gallery-input text-sm" />
            </div>
            <button type="submit" className="w-full py-3 bg-[var(--color-primary-green)] text-white font-bold rounded-lg mt-2">
              {t("রেজিস্টার করুন", "Register Now")}
            </button>
            <div className="text-sm mt-3 text-center">
              <p className="text-[var(--color-text-light)]">
                {t("আগে থেকেই অ্যাকাউন্ট আছে?", "Already have an account?")}{' '}
                <a href="#" onClick={(e) => { e.preventDefault(); setView('login'); setErrorMsg(''); }} className="text-[var(--color-primary-green)] font-semibold">
                  {t("লগইন", "Login")}
                </a>
              </p>
            </div>
          </form>
        )}

        {view === 'forgot' && (
          <form onSubmit={(e) => { e.preventDefault(); setView('otp'); setErrorMsg(''); }} className="flex flex-col gap-4">
             <h3 className="text-xl text-center text-[var(--color-primary-green)] font-bold mb-2">{t("পাসওয়ার্ড রিসেট", "Reset Password")}</h3>
             <input type="email" required placeholder="আপনার অ্যাকাউন্ট ইমেইল" className="w-full p-3 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary-green)]" />
             <button type="submit" className="w-full py-3 bg-[var(--color-primary-green)] text-white font-bold rounded-lg mt-2">
                {t("কোড পাঠান", "Send Code")}
             </button>
             <div className="text-sm text-center">
               <a href="#" onClick={(e) => { e.preventDefault(); setView('login'); }} className="text-[var(--color-primary-green)] font-semibold">
                  {t("লগইন পেজে ফিরুন", "Back to Login")}
               </a>
             </div>
          </form>
        )}

        {/* Keeping flow simple, returning to login after setting new pass */}
        {view === 'otp' && (
          <form onSubmit={(e) => { e.preventDefault(); setView('new-password'); setErrorMsg(''); }} className="flex flex-col gap-4">
            <h3 className="text-xl text-center text-[var(--color-primary-green)] font-bold mb-2">{t("কোড যাচাইকরণ", "Verify Code")}</h3>
            <input type="number" required placeholder="৪ ডিজিটের কোড" className="w-full p-3 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary-green)]" />
            <button type="submit" className="w-full py-3 bg-[var(--color-primary-green)] text-white font-bold rounded-lg mt-2">
              {t("কোড যাচাই করুন", "Verify OTP")}
            </button>
          </form>
        )}

        {view === 'new-password' && (
          <form onSubmit={(e) => { e.preventDefault(); setView('login'); setErrorMsg(''); }} className="flex flex-col gap-4">
            <h3 className="text-xl text-center text-[var(--color-primary-green)] font-bold mb-2">{t("নতুন পাসওয়ার্ড", "Set New Password")}</h3>
            <input type="password" required placeholder="নতুন পাসওয়ার্ড" className="w-full p-3 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary-green)]" />
            <input type="password" required placeholder="পুনরায় পাসওয়ার্ড দিন" className="w-full p-3 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary-green)]" />
            <button type="submit" className="w-full py-3 bg-[var(--color-primary-green)] text-white font-bold rounded-lg mt-2">
              {t("পাসওয়ার্ড আপডেট করুন", "Update Password")}
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
