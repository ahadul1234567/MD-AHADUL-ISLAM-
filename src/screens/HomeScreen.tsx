import React, { useState, useEffect } from 'react';
import { Moon, Globe, ShieldAlert, SlidersHorizontal, Stethoscope, Hospital, BusFront, Landmark, Home, Droplet, FireExtinguisher } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface HomeScreenProps {
  onSelectCategory: (mainKey: string) => void;
}

export default function HomeScreen({ onSelectCategory }: HomeScreenProps) {
  const { t, theme, setTheme, lang, setLang, isAdminMode, setIsAdminMode } = useAppContext();
  
  // Banner slides logic
  const [slideIdx, setSlideIdx] = useState(0);
  const slides = [
    "https://images.unsplash.com/photo-1546484475-7f7bd55792da?w=800",
    "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="flex flex-col gap-4">
      {/* Top Banner */}
      <div 
        className="w-full h-[145px] rounded-xl bg-cover bg-center shadow relative overflow-hidden"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1624314138470-5a2f24623f10?w=800')" }}
      />

      {/* Control Box */}
      <section className="bg-[var(--color-card-bg)] rounded-xl p-3 shadow-sm border border-[var(--color-border)]">
        <div className="flex items-center gap-2 text-xs font-bold text-[var(--color-text-light)] mb-2">
          <SlidersHorizontal className="w-4 h-4" />
          <span>{t("অ্যাপ্লিকেশন কন্ট্রোল প্যানেল", "Control Panel")}</span>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} 
            className="flex-1 py-2 px-1 flex flex-col sm:flex-row items-center justify-center gap-1.5 text-[11px] font-semibold bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Moon className="w-4 h-4" />
            <span>{t("ডার্ক মোড", "Dark Mode")}</span>
          </button>
          <button 
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            className="flex-1 py-2 px-1 flex flex-col sm:flex-row items-center justify-center gap-1.5 text-[11px] font-semibold bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>
          <button 
            onClick={() => setIsAdminMode(!isAdminMode)}
            className={`flex-1 py-2 px-1 flex flex-col sm:flex-row items-center justify-center gap-1.5 text-[11px] font-semibold bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg transition-colors ${isAdminMode ? 'bg-red-50 border-red-200 text-red-600 dark:bg-red-900/30' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>{isAdminMode ? t("অ্যাডমিন: চালু", "Admin: ON") : t("অ্যাডমিন: বন্ধ", "Admin: OFF")}</span>
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <div className="grid grid-cols-4 gap-2">
        <ServiceCard icon={Stethoscope} bgClass="bg-teal-500" colorClass="text-teal-600" labelBn="ডাক্তার" labelEn="Doctors" onClick={() => onSelectCategory("doctor")} />
        <ServiceCard icon={Hospital} bgClass="bg-indigo-500" colorClass="text-blue-500" labelBn="হাসপাতাল" labelEn="Hospitals" onClick={() => onSelectCategory("hospital")} />
        <ServiceCard icon={BusFront} bgClass="bg-cyan-500" colorClass="text-sky-500" labelBn="বাস" labelEn="Bus" onClick={() => onSelectCategory("bus")} />
        <ServiceCard icon={Landmark} bgClass="bg-orange-500" colorClass="text-orange-500" labelBn="দর্শনীয় স্থান" labelEn="Sights" onClick={() => onSelectCategory("places")} />
        <ServiceCard icon={Home} bgClass="bg-emerald-500" colorClass="text-green-500" labelBn="বাসা ভাড়া" labelEn="House Rent" onClick={() => onSelectCategory("rent")} />
        <ServiceCard icon={Droplet} bgClass="bg-red-500" colorClass="text-red-500" labelBn="রক্ত" labelEn="Blood" onClick={() => onSelectCategory("blood")} />
        <ServiceCard icon={FireExtinguisher} bgClass="bg-rose-600" colorClass="text-red-800 dark:text-red-600" labelBn="ফায়ার সার্ভিস" labelEn="Fire Service" onClick={() => onSelectCategory("fire")} />
      </div>

      {/* Bottom Slider */}
      <div className="w-full h-[145px] rounded-xl bg-slate-200 shadow relative overflow-hidden mt-2">
        {slides.map((url, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out ${idx === slideIdx ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundImage: `url('${url}')` }}
          />
        ))}
      </div>
    </div>
  );
}

function ServiceCard({ icon: Icon, bgClass, colorClass, labelBn, labelEn, onClick }: { icon: any, colorClass: string, bgClass?: string, labelBn: string, labelEn: string, onClick: () => void }) {
  const { t } = useAppContext();

  return (
    <div onClick={onClick} className="bg-[var(--color-card-bg)] rounded-[1.5rem] py-3 text-center shadow-md border-[2px] border-[var(--color-border)] cursor-pointer hover:border-indigo-300 transition-colors flex flex-col items-center justify-center h-full">
      <div className={`w-12 h-12 rounded-xl mb-2 flex items-center justify-center text-white ${bgClass || 'bg-indigo-500'} shadow-sm`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-[11px] font-bold text-slate-800 leading-tight dark:text-[var(--color-text-dark)]">{t(labelBn, labelEn)}</h3>
    </div>
  )
}
