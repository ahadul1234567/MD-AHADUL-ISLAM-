import React from 'react';
import { useAppContext } from '../context/AppContext';

export default function NoticeScreen() {
  const { t } = useAppContext();

  return (
    <div className="bg-[var(--color-card-bg)] p-4 rounded-xl shadow border border-[var(--color-border)]">
      <h2 className="text-xl font-bold text-[var(--color-primary-green)] mb-3">{t("নোটিফিকেশন বোর্ড", "Notification Board")}</h2>
      <p className="font-medium text-[var(--color-text-light)]">🔔 {t("আজ কালকিনিতে কোনো নতুন নোটিশ নেই।", "No new notifications.")}</p>
    </div>
  );
}
