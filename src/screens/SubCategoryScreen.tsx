import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { subCategoryMap } from '../lib/data';

interface SubCategoryScreenProps {
  mainKey: string;
  onBack: () => void;
  onSelectSub: (subKey: string) => void;
}

export default function SubCategoryScreen({ mainKey, onBack, onSelectSub }: SubCategoryScreenProps) {
  const { t, appData } = useAppContext();

  const titleMapBn: Record<string, string> = { doctor: "ডাক্তার স্পেশালিটি", hospital: "হাসপাতাল ও ক্লিনিক", bus: "বাস কাউন্টার ও রুট", places: "দর্শনীয় স্থান", rent: "বাসা ও মেস ভাড়া", blood: "রক্তের গ্রুপ", fire: "ফায়ার সার্ভিস স্টেশন" };
  const titleMapEn: Record<string, string> = { doctor: "Doctor Specialties", hospital: "Hospitals & Clinics", bus: "Bus Stations", places: "Sights & Tourism", rent: "Rentals", blood: "Blood Banks", fire: "Fire Department" };

  const subs = subCategoryMap[mainKey] || [];

  return (
    <div className="flex flex-col">
      <button onClick={onBack} className="self-start flex items-center gap-1.5 px-3 py-2 bg-slate-500 text-white rounded-lg text-xs font-bold hover:bg-slate-600 mb-3 transition-colors">
        <ChevronLeft className="w-4 h-4" />
        <span>{t("প্রধান মেনু", "Main Menu")}</span>
      </button>

      <h2 className="text-[15px] font-bold text-[var(--color-primary-green)] mb-3">
        {t(titleMapBn[mainKey] || mainKey, titleMapEn[mainKey] || mainKey)}
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {subs.map((sub) => {
          const count = (appData[mainKey] && appData[mainKey][sub.id]) ? appData[mainKey][sub.id].length : 0;
          const Icon = sub.icon;
          return (
            <div 
              key={sub.id} 
              onClick={() => onSelectSub(sub.id)}
              className="bg-[var(--color-card-bg)] border-2 border-[var(--color-border)] rounded-[1.5rem] p-5 text-center shadow-sm cursor-pointer hover:shadow-lg hover:border-indigo-200 transition-all flex flex-col items-center"
            >
              <Icon className="w-6 h-6 text-[var(--color-primary-green)] mb-2" />
              <h4 className="text-[13px] font-bold mb-1 leading-tight">{t(sub.bn, sub.en)}</h4>
              <span className="text-[11px] text-[var(--color-text-light)]">({count} এন্ট্রি)</span>
            </div>
          )
        })}
      </div>
    </div>
  );
}
