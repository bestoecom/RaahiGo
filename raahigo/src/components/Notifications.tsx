import React from 'react';
import { motion } from 'motion/react';
import { Language, Notification } from '../types';

interface NotificationsProps {
  lang: Language;
  notifications: Notification[];
  onMarkAllRead: () => void;
  onClearAll: () => void;
  onBack: () => void;
}

export default function Notifications({
  lang,
  notifications,
  onMarkAllRead,
  onClearAll,
  onBack
}: NotificationsProps) {
  return (
    <div className="flex-grow pt-16 px-5 pb-24 max-w-lg mx-auto w-full text-left">
      {/* Header toolbar */}
      <header className="fixed top-0 inset-x-0 w-full z-50 bg-white border-b border-gray-100 flex items-center px-4 h-16 max-w-lg mx-auto">
        <button 
          onClick={onBack}
          className="w-8 h-8 flex items-center justify-center rounded-full text-[#0040a1] mr-2"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <span className="font-bold text-sm text-gray-950 flex-grow text-center pr-10">
          {lang === 'en' ? 'Alerts & Messages' : 'अलर्ट और संदेश'}
        </span>
      </header>

      {/* Options tools bar */}
      <div className="flex justify-between items-center text-xs mt-4 pb-2 border-b">
        <button 
          onClick={onMarkAllRead}
          className="text-blue-900 font-bold hover:underline"
        >
          {lang === 'en' ? 'Mark All Read' : 'सभी को पढ़ा हुआ मानें'}
        </button>

        <button 
          onClick={onClearAll}
          className="text-gray-400 font-semibold hover:underline"
        >
          {lang === 'en' ? 'Clear All Logs' : 'सभी अलर्ट हटाएं'}
        </button>
      </div>

      {/* Notifications Trays list */}
      <div className="mt-4 space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <span className="material-symbols-outlined text-gray-300 text-5xl">notifications_off</span>
            <p className="text-xs font-semibold mt-2">{lang === 'en' ? 'All caught up' : 'सभी अलर्ट खाली हैं'}</p>
            <p className="text-[10px] text-gray-400 mt-1">{lang === 'en' ? "We'll notify you on booking reviews or chat logs status." : 'बुकिंग या चैट से जुड़े नया अपडेट यहाँ दिखेगा।'}</p>
          </div>
        ) : (
          notifications.map((not) => {
            const isSystem = not.type === 'system';
            return (
              <div 
                key={not.id}
                className={`p-4 rounded-xl border flex gap-3 shadow-sm transition-all text-left ${
                  not.read 
                    ? 'bg-white border-gray-100' 
                    : 'bg-blue-50/50 border-blue-100'
                }`}
              >
                <div className={`rounded-xl p-2.5 flex items-center justify-center flex-shrink-0 leading-none h-10 w-10 ${
                  isSystem ? 'bg-blue-50 text-[#0040a1]' : 'bg-green-50 text-[#006c49]'
                }`}>
                  <span className="material-symbols-outlined text-[18px]">
                    {isSystem ? 'verified_user' : 'directions_run'}
                  </span>
                </div>
                <div className="text-left w-full">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-xs text-gray-800">
                      {lang === 'en' ? not.titleEn : not.titleHi}
                    </h3>
                    <span className="text-[8px] text-gray-400 font-bold whitespace-nowrap pl-2">
                      {not.time}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed mt-1">
                    {lang === 'en' ? not.descEn : not.descHi}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
