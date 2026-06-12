import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

export default function ContactScreen() {
  const { t } = useAppContext();

  return (
    <div className="bg-[var(--color-card-bg)] p-4 rounded-xl shadow border border-[var(--color-border)]">
      <h2 className="text-xl font-bold text-[var(--color-primary-green)] mb-3">{t("যোগাযোগ ব্যবস্থা", "Contact Us")}</h2>
      <p className="font-medium">{t("হেল্পলাইন: ০১৭১০৩৯৭০৬৬", "Helpline: 01710397066")}</p>
    </div>
  );
}
