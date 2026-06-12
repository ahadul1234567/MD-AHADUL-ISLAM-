import React from 'react';
import { Shield, Image as ImageIcon, Bell, MapPin } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function PermissionModal() {
  const { t, setPermissionsOk } = useAppContext();

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[1000] p-5 backdrop-blur-sm">
      <div className="w-full max-w-[360px] bg-[var(--color-card-bg)] rounded-2xl p-6 text-center shadow-xl transform transition-all">
        <Shield className="w-12 h-12 text-[var(--color-primary-green)] mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2">
          {t("অ্যাপ পারমিশন প্রয়োজন", "App Permissions Required")}
        </h3>
        <p className="text-sm text-[var(--color-text-light)] mb-4">
          {t("অ্যাপ্লিকেশনটি সঠিকভাবে পরিচালনার জন্য নিচের পারমিশনগুলো অন করুন:", "Please allow the following permissions for smooth application workflow:")}
        </p>
        <ul className="text-left text-sm space-y-3 mb-6">
          <li className="flex items-center gap-3 border-b border-[var(--color-border)] pb-2">
            <ImageIcon className="w-5 h-5 text-blue-500" />
            <span>{t("গ্যালারি ও মিডিয়া স্টোরেজ", "Gallery & Media Storage")}</span>
          </li>
          <li className="flex items-center gap-3 border-b border-[var(--color-border)] pb-2">
            <Bell className="w-5 h-5 text-orange-500" />
            <span>{t("পুশ নোটিফিকেশন অ্যালার্ট", "Push Notification Alerts")}</span>
          </li>
          <li className="flex items-center gap-3 border-b border-[var(--color-border)] pb-2">
            <MapPin className="w-5 h-5 text-green-500" />
            <span>{t("ডিভাইস লাইভ লোকেশন ট্র্যাকিং", "Device Live Location Tracking")}</span>
          </li>
        </ul>
        <button 
          onClick={() => setPermissionsOk(true)}
          className="w-full py-3 bg-[var(--color-primary-green)] text-white rounded-lg font-bold hover:bg-green-800 transition-colors"
        >
          {t("পারমিশন দিন", "Allow Access")}
        </button>
      </div>
    </div>
  );
}
