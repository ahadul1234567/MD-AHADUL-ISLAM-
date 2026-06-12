import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Edit } from 'lucide-react';

export default function ProfileScreen() {
  const { t, currentUser, logout, setUsers, users, setCurrentUser } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editImg, setEditImg] = useState('');

  if (!currentUser) return null;

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;

    const newImg = editImg || currentUser.img;
    const updatedUser = { ...currentUser, name: editName.trim(), img: newImg };
    
    // Update global users list
    const updatedUsers = users.map(u => u.email === updatedUser.email ? updatedUser : u);
    setUsers(updatedUsers);
    
    // Update current user
    setCurrentUser(updatedUser);
    
    setIsEditing(false);
    alert(t("প্রোফাইল সফলভাবে আপডেট হয়েছে!", "Profile updated successfully!"));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) setEditImg(ev.target.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-[var(--color-card-bg)] p-6 rounded-xl shadow border border-[var(--color-border)] flex flex-col items-center text-center">
      {!isEditing ? (
        <div className="w-full flex flex-col items-center">
          <img 
            src={currentUser.img || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"} 
            alt="Avatar" 
            className="w-[85px] h-[85px] rounded-full border-4 border-[var(--color-primary-green)] object-cover mb-3 shadow-md"
          />
          <h3 className="text-lg font-bold text-[var(--color-text-dark)]">{currentUser.name}</h3>
          <p className="text-[13px] text-[var(--color-text-light)] mb-5">{currentUser.email}</p>
          
          <div className="w-full flex gap-3">
            <button 
              onClick={() => setIsEditing(true)} 
              className="flex-1 py-2 px-3 flex items-center justify-center gap-2 bg-[var(--color-primary-green)] text-white rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <Edit className="w-4 h-4" />
              <span>{t("প্রোফাইল পরিবর্তন", "Edit Profile")}</span>
            </button>
            <button 
              onClick={() => logout()} 
              className="flex-1 py-2 px-3 bg-red-500 text-white rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              {t("লগআউট করুন", "Logout")}
            </button>
          </div>
        </div>
      ) : (
        <div className="w-full border-2 border-dashed border-[var(--color-primary-green)] rounded-xl p-4 text-left bg-[var(--color-app-bg)]">
          <h4 className="font-bold text-sm mb-3">✏️ {t("প্রোফাইল তথ্য আপডেট", "Update Profile Info")}</h4>
          <form onSubmit={handleUpdate} className="flex flex-col gap-3">
            <div>
              <label className="text-xs font-semibold text-[var(--color-text-light)] block mb-1">{t("আপনার নাম", "Your Name")}</label>
              <input type="text" required value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full p-2.5 bg-[var(--color-card-bg)] border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:border-[var(--color-primary-green)]" />
            </div>
            <div>
              <label className="text-xs font-semibold text-[var(--color-text-light)] block mb-1">📸 {t("নতুন প্রোফাইল ছবি", "New Profile Photo")}</label>
              <input type="file" accept="image/*" onChange={handleFileChange} className="gallery-input text-sm" />
            </div>
            <div className="flex gap-2 mt-2">
              <button type="submit" className="flex-[2] py-2.5 bg-[var(--color-primary-green)] text-white font-bold rounded-lg text-sm">{t("হালনাগাদ করুন", "Update")}</button>
              <button type="button" onClick={() => setIsEditing(false)} className="flex-[1] py-2.5 bg-slate-400 text-white font-bold rounded-lg text-sm">{t("বাতিল", "Cancel")}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
