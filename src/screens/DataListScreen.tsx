import React, { useState } from 'react';
import { ChevronLeft, GraduationCap, MapPin, Phone, Edit, Trash, Info, Map as MapIcon, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { subCategoryMap } from '../lib/data';

interface DataListScreenProps {
  mainKey: string;
  subKey: string;
  onBack: () => void;
  onChangeSubKey: (sq: string) => void;
}

export default function DataListScreen({ mainKey, subKey, onBack, onChangeSubKey }: DataListScreenProps) {
  const { t, appData, setAppData, isAdminMode } = useAppContext();
  
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  
  // Admin form state
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [adminForm, setAdminForm] = useState({
    title_bn: '', title_en: '',
    degree_bn: '', degree_en: '',
    location_bn: '', location_en: '',
    map_url: '', contact: '', img: ''
  });

  const subs = subCategoryMap[mainKey] || [];
  const currentSubObj = subs.find(s => s.id === subKey);
  const list = (appData[mainKey] && appData[mainKey][subKey]) ? appData[mainKey][subKey] : [];

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem = {
      img: adminForm.img,
      title_bn: adminForm.title_bn.trim(),
      title_en: adminForm.title_en.trim(),
      degree_bn: adminForm.degree_bn.trim(),
      degree_en: adminForm.degree_en.trim(),
      location_bn: adminForm.location_bn.trim(),
      location_en: adminForm.location_en.trim(),
      map_url: adminForm.map_url.trim() || 'https://maps.google.com',
      contact: adminForm.contact.trim()
    };

    const newData = { ...appData };
    if (!newData[mainKey]) newData[mainKey] = {};
    if (!newData[mainKey][subKey]) newData[mainKey][subKey] = [];

    if (editIndex !== null) {
      newData[mainKey][subKey][editIndex] = newItem;
    } else {
      newData[mainKey][subKey].push(newItem);
    }
    
    setAppData(newData);
    setEditIndex(null);
    setAdminForm({ title_bn: '', title_en: '', degree_bn: '', degree_en: '', location_bn: '', location_en: '', map_url: '', contact: '', img: '' });
  };

  const handleEdit = (idx: number) => {
    const item = list[idx];
    setEditIndex(idx);
    setAdminForm({ ...item, map_url: item.map_url || '', degree_bn: item.degree_bn || '', degree_en: item.degree_en || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (idx: number) => {
    if (confirm("ডিলিট করতে নিশ্চিত?")) {
      const newData = { ...appData };
      newData[mainKey][subKey].splice(idx, 1);
      setAppData(newData);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const r = new FileReader();
      r.onload = (ev) => {
        if (ev.target?.result) setAdminForm(prev => ({ ...prev, img: ev.target!.result as string }));
      };
      r.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col relative w-full h-full">
      <button onClick={onBack} className="self-start flex items-center gap-1.5 px-3 py-2 bg-slate-500 text-white rounded-lg text-xs font-bold hover:bg-slate-600 mb-3 transition-colors">
        <ChevronLeft className="w-4 h-4" />
        <span>{t("পেছনে", "Back")}</span>
      </button>

      <h2 className="text-[17px] font-bold text-[var(--color-primary-green)] mb-3">
        {currentSubObj ? t(currentSubObj.bn, currentSubObj.en) : ''}
      </h2>

      {/* Admin Panel */}
      {isAdminMode && (
        <div className="border-2 border-dashed border-[var(--color-primary-green)] bg-[var(--color-card-bg)] p-4 rounded-xl mb-4">
          <h4 className="font-bold text-sm mb-3">➕ {t("নতুন তথ্য যোগ/সম্পাদনা", "Add/Edit Data")}</h4>
          <form onSubmit={handleAdminSubmit} className="flex flex-col gap-3">
            <div>
              <label className="text-[11px] font-semibold text-[var(--color-text-light)] block mb-1">📁 {t("নির্দিষ্ট সাব-ক্যাটাগরি", "Target Sub-Category")}</label>
              <select value={subKey} onChange={e => onChangeSubKey(e.target.value)} className="w-full p-2 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-[13px] outline-none">
                {subs.map(s => <option key={s.id} value={s.id}>{t(s.bn, s.en)}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[var(--color-text-light)] block mb-1">📸 {t("গ্যালারি থেকে ছবি সিলেক্ট করুন", "Photo from Gallery")}</label>
              <input type="file" accept="image/*" onChange={handleFileChange} className="gallery-input text-sm p-2 w-full" />
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-[11px] font-semibold text-[var(--color-text-light)] block mb-1">{t("নাম/টাইটেল (বাংলা)", "Title (BN)")}</label>
                <input required value={adminForm.title_bn} onChange={e => setAdminForm(prev => ({...prev, title_bn: e.target.value}))} className="w-full p-2 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-[13px] outline-none" />
              </div>
              <div className="flex-1">
                <label className="text-[11px] font-semibold text-[var(--color-text-light)] block mb-1">{t("নাম/টাইটেল (ইংরেজি)", "Title (EN)")}</label>
                <input required value={adminForm.title_en} onChange={e => setAdminForm(prev => ({...prev, title_en: e.target.value}))} className="w-full p-2 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-[13px] outline-none" />
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="text-[11px] font-semibold text-[var(--color-text-light)] block mb-1">{t("ডিগ্রি/পাস (বাংলা)", "Qualifications (BN)")}</label>
                <input value={adminForm.degree_bn} onChange={e => setAdminForm(prev => ({...prev, degree_bn: e.target.value}))} className="w-full p-2 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-[13px] outline-none" />
              </div>
              <div className="flex-1">
                <label className="text-[11px] font-semibold text-[var(--color-text-light)] block mb-1">{t("ডিগ্রি/পাস (ইংরেজি)", "Qualifications (EN)")}</label>
                <input value={adminForm.degree_en} onChange={e => setAdminForm(prev => ({...prev, degree_en: e.target.value}))} className="w-full p-2 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-[13px] outline-none" />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[var(--color-text-light)] block mb-1">{t("লোকেশন/ঠিকানা (বাংলা)", "Location (BN)")}</label>
              <input required value={adminForm.location_bn} onChange={e => setAdminForm(prev => ({...prev, location_bn: e.target.value}))} className="w-full p-2 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-[13px] outline-none" />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[var(--color-text-light)] block mb-1">{t("লোকেশন/ঠিকানা (ইংরেজি)", "Location (EN)")}</label>
              <input required value={adminForm.location_en} onChange={e => setAdminForm(prev => ({...prev, location_en: e.target.value}))} className="w-full p-2 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-[13px] outline-none" />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[var(--color-text-light)] block mb-1">{t("গুগল ম্যাপ লিংক (URL)", "Google Map Link (URL)")}</label>
              <input type="url" value={adminForm.map_url} onChange={e => setAdminForm(prev => ({...prev, map_url: e.target.value}))} className="w-full p-2 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-[13px] outline-none" />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[var(--color-text-light)] block mb-1">{t("মোবাইল/যোগাযোগ নম্বর", "Contact Number")}</label>
              <input required value={adminForm.contact} onChange={e => setAdminForm(prev => ({...prev, contact: e.target.value}))} className="w-full p-2 bg-[var(--color-app-bg)] border border-[var(--color-border)] rounded-lg text-[13px] outline-none" />
            </div>
            <button type="submit" className="w-full bg-[var(--color-primary-green)] text-white font-bold py-2.5 rounded-lg text-[13px]">{t("সংরক্ষণ করুন", "Save Data")}</button>
          </form>
        </div>
      )}

      {/* List */}
      {list.length === 0 ? (
        <p className="text-center p-8 text-[var(--color-text-light)]">{t("কোনো তথ্য পাওয়া যায়নি।", "No data found.")}</p>
      ) : (
        <div className="flex flex-col gap-4">
          {list.map((item, idx) => {
            const title = t(item.title_bn, item.title_en);
            const degree = t(item.degree_bn, item.degree_en);
            const loc = t(item.location_bn, item.location_en);
            const img = item.img || "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=150";
            
            return (
              <div key={idx} className="bg-[var(--color-card-bg)] rounded-[1.5rem] p-5 shadow-lg border-2 border-[var(--color-border)] relative">
                {isAdminMode && (
                  <div className="absolute top-3 right-3 flex gap-2 z-10">
                    <button onClick={() => handleEdit(idx)} className="bg-orange-500 text-white p-1.5 rounded"><Edit className="w-3.5 h-3.5" /></button>
                    <button onClick={() => handleDelete(idx)} className="bg-red-500 text-white p-1.5 rounded"><Trash className="w-3.5 h-3.5" /></button>
                  </div>
                )}
                
                <div className="flex gap-4 items-start mb-3">
                  <img src={img} alt="" className="w-[75px] h-[75px] rounded-xl object-cover bg-slate-200 shrink-0" />
                  <div className="flex-1">
                    <h4 className="text-[15px] font-bold text-[var(--color-text-dark)] leading-tight mb-1 pr-14">{title}</h4>
                    {degree && (
                      <div className="text-[12px] text-[var(--color-primary-green)] font-semibold mb-1 flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 shrink-0" /> <span className="line-clamp-1">{degree}</span>
                      </div>
                    )}
                    <div className="text-[12px] text-[var(--color-text-light)] flex items-start gap-1.5 leading-snug">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" /> <span>{loc}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 border-t border-[var(--color-border)] pt-3">
                  <a href={`tel:${item.contact}`} className="flex items-center justify-center gap-1.5 bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 py-2 rounded-lg text-[11px] font-bold transition-colors hover:bg-green-100">
                    <Phone className="w-3.5 h-3.5" /> <span>{t("কল করুন", "Call")}</span>
                  </a>
                  <a href={item.map_url || "https://maps.google.com"} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-1.5 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 py-2 rounded-lg text-[11px] font-bold transition-colors hover:bg-blue-100">
                    <MapIcon className="w-3.5 h-3.5" /> <span>{t("ম্যাপ খুলুন", "Maps")}</span>
                  </a>
                  <button onClick={() => setSelectedItem(item)} className="flex items-center justify-center gap-1.5 bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400 py-2 rounded-lg text-[11px] font-bold transition-colors hover:bg-teal-100">
                    <Info className="w-3.5 h-3.5" /> <span>{t("বিস্তারিত", "Details")}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Details Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/60 z-[2000] flex items-center justify-center p-4">
          <div className="w-full max-w-[420px] bg-[var(--color-card-bg)] rounded-2xl overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button onClick={() => setSelectedItem(null)} className="absolute top-3 right-3 bg-black/50 text-white p-1.5 rounded-full z-10 hover:bg-black/70">
              <X className="w-5 h-5" />
            </button>
            <img src={selectedItem.img || "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=150"} className="w-full h-[180px] object-cover bg-slate-200" alt="" />
            
            <div className="p-4">
              <h3 className="text-lg font-bold text-[var(--color-text-dark)] mb-2">{t(selectedItem.title_bn, selectedItem.title_en)}</h3>
              
              {t(selectedItem.degree_bn, selectedItem.degree_en) && (
                <div className="inline-flex items-center gap-1.5 bg-green-50 dark:bg-green-900/40 text-[var(--color-primary-green)] dark:text-green-400 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>{t(selectedItem.degree_bn, selectedItem.degree_en)}</span>
                </div>
              )}
              
              <div className="text-[13px] text-[var(--color-text-dark)] mb-2 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[var(--color-primary-green)] shrink-0" />
                <div>
                  <strong>{t("ঠিকানা:", "Location:")}</strong> {t(selectedItem.location_bn, selectedItem.location_en)}
                </div>
              </div>
              <div className="text-[13px] text-[var(--color-text-dark)] flex items-start gap-2 mb-4">
                <Phone className="w-4 h-4 text-[var(--color-primary-green)] shrink-0" />
                <div>
                  <strong>{t("যোগাযোগ:", "Contact:")}</strong> {selectedItem.contact}
                </div>
              </div>
            </div>

            <div className="flex gap-2 p-3 bg-[var(--color-app-bg)] border-t border-[var(--color-border)]">
              <a href={`tel:${selectedItem.contact}`} className="flex-1 bg-green-700 text-white py-2.5 rounded-lg flex items-center justify-center gap-2 text-[13px] font-bold transition-colors hover:bg-green-800">
                <Phone className="w-4 h-4" /> <span>{t("কল করুন", "Call Now")}</span>
              </a>
              <a href={selectedItem.map_url || "https://maps.google.com"} target="_blank" rel="noreferrer" className="flex-1 bg-blue-700 text-white py-2.5 rounded-lg flex items-center justify-center gap-2 text-[13px] font-bold transition-colors hover:bg-blue-800">
                <MapIcon className="w-4 h-4" /> <span>{t("ম্যাপ", "Map")}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
