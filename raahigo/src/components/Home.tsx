import React from 'react';
import { motion } from 'motion/react';
import { Language, Role, User } from '../types';
import { HERO_IMAGE, TRANSLATIONS } from '../data';

interface HomeProps {
  lang: Language;
  user: User;
  onNavigate: (tab: string, searchParams?: { from: string; to: string }) => void;
  unreadNotifications: number;
}

export default function Home({ lang, user, onNavigate, unreadNotifications }: HomeProps) {
  const t = TRANSLATIONS[lang];

  return (
    <div className="flex-grow pt-16 px-5 pb-24 max-w-lg mx-auto w-full">
      {/* Top Header Panel */}
      <header className="fixed top-0 inset-x-0 w-full z-50 bg-white border-b border-slate-200 flex justify-between items-center h-16 px-5 max-w-lg mx-auto shadow-sm">
        <button 
          onClick={() => onNavigate('profile')}
          className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 shadow-sm active:scale-95 transition-transform"
        >
          <img 
            src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120'} 
            alt="Profile Avatar" 
            className="w-full h-full object-cover"
          />
        </button>
        <div className="font-sans text-2xl font-bold text-blue-900 tracking-tight flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-lg font-bold">location_on</span>
          </div>
          <span>{t.appName}</span>
        </div>
        <button 
          onClick={() => onNavigate('notifications')}
          className="relative flex items-center justify-center w-10 h-10 text-slate-600 hover:bg-slate-100/50 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-[24px]">notifications</span>
          {unreadNotifications > 0 && (
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-655 rounded-full border border-white animate-pulse"></span>
          )}
        </button>
      </header>

      {/* Main Promo card matching the 3rd mockup photo exactly */}
      <motion.section 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 mb-5 rounded-2xl overflow-hidden shadow-sm border border-slate-200 relative h-48 bg-gradient-to-t from-black/85 to-black/10 text-white"
      >
        <img 
          src={HERO_IMAGE} 
          alt="Rural road connecting to city skyline" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-90"
        />
        <div className="absolute inset-0 p-5 flex flex-col justify-end">
          <div className="flex gap-2 mb-1.5">
            <span className="px-2 py-0.5 bg-green-600 text-white text-[9px] font-bold rounded uppercase tracking-wider">Live Network</span>
          </div>
          <h2 className="text-xl font-bold tracking-wide leading-snug drop-shadow-sm">
            {lang === 'en' ? 'Your trusted journey' : 'आपका विश्वसनीय सफर'}
          </h2>
          <p className="text-xs text-blue-100 font-medium drop-shadow-sm opacity-90">
            {t.subtagline}
          </p>
        </div>
      </motion.section>

      {/* Verified Community secure banner with blue badge */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-5 bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md hover:border-slate-300 transition-all cursor-pointer"
        onClick={() => onNavigate('profile')}
      >
        <div className="bg-blue-600 text-white rounded-lg p-2.5 flex-shrink-0 flex items-center justify-center shadow-lg shadow-blue-100">
          <span className="material-symbols-outlined text-[20px] font-bold">verified</span>
        </div>
        <div className="text-left">
          <p className="font-bold text-sm text-blue-900">{t.verifiedBadge}</p>
          <p className="text-[11px] text-slate-500 font-medium mt-0.5">{t.aadhaarKyc}</p>
        </div>
        <span className="material-symbols-outlined text-slate-300 ml-auto text-lg">chevron_right</span>
      </motion.div>

      {/* Dual action cards grid to matching the mockup */}
      <section className="grid grid-cols-2 gap-4 mb-6">
        {/* Find a Ride Card */}
        <button 
          onClick={() => onNavigate('search')}
          className="bg-blue-600 text-white rounded-2xl p-5 flex flex-col items-center justify-center gap-3.5 shadow-lg shadow-blue-100 active:scale-95 transition-transform text-center hover:bg-blue-700 min-h-[145px] border border-blue-700/10 cursor-pointer"
        >
          <div className="flex gap-2 text-white">
            <span className="material-symbols-outlined text-[28px]">directions_car</span>
            <span className="material-symbols-outlined text-[28px]">two_wheeler</span>
          </div>
          <div>
            <p className="text-sm font-bold leading-tight">{t.findRide}</p>
            <p className="text-[10px] text-blue-100 mt-1.5 opacity-90 font-medium tracking-wide">सवारी खोजें</p>
          </div>
        </button>

        {/* Offer a Ride Card */}
        <button 
          onClick={() => onNavigate('offer')}
          className="bg-green-600 text-white rounded-2xl p-5 flex flex-col items-center justify-center gap-3.5 shadow-lg shadow-green-100 active:scale-95 transition-transform text-center hover:bg-green-700 min-h-[145px] border border-green-700/10 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[30px] text-white">add_circle</span>
          <div>
            <p className="text-sm font-bold leading-tight">{t.offerRide}</p>
            <p className="text-[10px] text-green-100 mt-1.5 opacity-90 font-medium tracking-wide">सवारी दें</p>
          </div>
        </button>
      </section>

      {/* Recent Routes section layout matches the 3rd mockup exactly */}
      <section className="mb-6 text-left">
        <div className="flex justify-between items-end mb-3">
          <h3 className="font-bold text-sm text-slate-800 tracking-tight uppercase tracking-wider text-xs">{t.recentRoutes}</h3>
          <button 
            type="button"
            onClick={() => onNavigate('search')}
            className="text-xs text-blue-600 font-bold hover:underline"
          >
            {t.viewAll}
          </button>
        </div>

        <div className="space-y-3">
          {/* Card 1: Home to City Office */}
          <div 
            onClick={() => onNavigate('search', { from: 'Village Square', to: 'City Center Mall' })}
            className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between hover:bg-slate-50/50 hover:border-slate-300 cursor-pointer transition-all active:scale-[0.98]"
          >
            <div className="flex items-center gap-35 flex-row">
              <div className="bg-blue-50 text-blue-600 rounded-xl p-3 flex items-center justify-center border border-blue-100">
                <span className="material-symbols-outlined text-[20px] font-bold">commute</span>
              </div>
              <div className="text-left ml-3">
                <p className="text-xs font-bold text-slate-900">
                  {lang === 'en' ? 'Village Square to City Center' : 'विलेज स्क्वायर से सिटी सेंटर'}
                </p>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium mt-1">
                  <span className="material-symbols-outlined text-[13px] text-slate-400">schedule</span>
                  <span>{lang === 'en' ? 'Usually 08:30 AM' : 'अकसर सुबह 08:30 बजे'}</span>
                </div>
              </div>
            </div>
            <span className="material-symbols-outlined text-slate-400 text-lg">chevron_right</span>
          </div>

          {/* Card 2: Market Square */}
          <div 
            onClick={() => onNavigate('search', { from: 'Main Clinic Rd', to: 'Tech Park Main Gate' })}
            className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between hover:bg-slate-50/50 hover:border-slate-300 cursor-pointer transition-all active:scale-[0.98]"
          >
            <div className="flex items-center gap-35 flex-row">
              <div className="bg-green-50 text-green-700 rounded-xl p-3 flex items-center justify-center border border-green-100">
                <span className="material-symbols-outlined text-[20px] font-bold">shopping_basket</span>
              </div>
              <div className="text-left ml-3">
                <p className="text-xs font-bold text-slate-900">
                  {lang === 'en' ? 'Main Clinic to Tech Park' : 'मुख्य क्लिनिक से टेक पार्क'}
                </p>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium mt-1">
                  <span className="material-symbols-outlined text-[13px] text-slate-400">schedule</span>
                  <span>{lang === 'en' ? 'Usually Weekends' : 'अकसर सप्ताहांत पर'}</span>
                </div>
              </div>
            </div>
            <span className="material-symbols-outlined text-slate-400 text-lg">chevron_right</span>
          </div>
        </div>
      </section>

      {/* Daily Commuter Tip banner */}
      <section className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 text-left">
        <span className="material-symbols-outlined text-amber-700 text-[20px] pt-0.5">lightbulb</span>
        <div>
          <h4 className="font-bold text-xs text-amber-950">
            {lang === 'en' ? 'Did you know?' : 'क्या आप जानते हैं?'}
          </h4>
          <p className="text-[10px] text-amber-800 mt-1 leading-relaxed font-medium">
            {lang === 'en' 
              ? 'Carpooling reduces daily connectivity expenses by up to 60% compared to local taxis.'
              : 'कारपूल करने से स्थानीय टैक्सी की तुलना में दैनिक यात्रा खर्च 60% तक कम हो जाता है।'}
          </p>
        </div>
      </section>
    </div>
  );
}
