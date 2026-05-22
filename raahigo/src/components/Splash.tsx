import React from 'react';
import { motion } from 'motion/react';
import { Language, Role } from '../types';
import { HERO_IMAGE, TRANSLATIONS } from '../data';

interface SplashProps {
  onContinue: (lang: Language, role: Role) => void;
}

export default function Splash({ onContinue }: SplashProps) {
  const [lang, setLang] = React.useState<Language>('en');
  const [role, setRole] = React.useState<Role>('passenger');

  const t = TRANSLATIONS[lang];

  return (
    <div id="splash_screen" className="min-h-screen bg-[#f8f9ff] flex flex-col justify-between p-6 max-w-lg mx-auto">
      {/* Upper Logo Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center mt-6"
      >
        <div className="w-16 h-16 bg-[#0040a1] text-white rounded-full flex items-center justify-center shadow-md mb-2">
          <span className="material-symbols-outlined text-[36px]">location_on</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[#0040a1]">{t.appName}</h1>
        <p className="text-sm font-medium text-gray-500">{lang === 'en' ? 'Smart Village Connectivity' : 'स्मार्ट ग्रामीण संपर्क'}</p>
      </motion.div>

      {/* Center Onboarding Image & Promo */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="my-auto flex flex-col items-center"
      >
        <div className="relative w-full h-48 rounded-2xl overflow-hidden shadow-lg mb-6">
          <img 
            src={HERO_IMAGE} 
            alt="Rural journey path" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
            <h2 className="text-lg font-bold text-white">{t.tagline}</h2>
            <p className="text-xs text-blue-200">{t.subtagline}</p>
          </div>
        </div>

        {/* Language Selection */}
        <div className="w-full bg-white rounded-xl p-4 border border-blue-100 shadow-sm mb-4">
          <p className="text-xs font-semibold text-gray-400 mb-3 text-center uppercase tracking-wider">
            {lang === 'en' ? 'Select Language / भाषा चुनें' : 'भाषा चुनें / Select Language'}
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setLang('en')}
              className={`py-2 rounded-lg font-medium text-sm transition-all border ${
                lang === 'en'
                  ? 'bg-[#0040a1] text-white border-[#0040a1] shadow-sm'
                  : 'bg-[#f8f9ff] text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang('hi')}
              className={`py-2 rounded-lg font-medium text-sm transition-all border ${
                lang === 'hi'
                  ? 'bg-[#0040a1] text-white border-[#0040a1] shadow-sm'
                  : 'bg-[#f8f9ff] text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              हिन्दी (Hindi)
            </button>
          </div>
        </div>

        {/* Main Intent Role Card */}
        <div className="w-full bg-white rounded-xl p-4 border border-blue-100 shadow-sm">
          <p className="text-xs font-semibold text-gray-400 mb-3 text-center uppercase tracking-wider">
            {t.chooseRole}
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setRole('passenger')}
              className={`py-3 rounded-xl flex flex-col items-center justify-center border transition-all ${
                role === 'passenger'
                  ? 'border-[#0040a1] bg-[#0040a1]/5 text-[#0040a1] font-semibold'
                  : 'border-gray-200 bg-white text-gray-500'
              }`}
            >
              <span className="material-symbols-outlined text-[24px] mb-1">map</span>
              <span className="text-xs">{t.passenger}</span>
              <span className="text-[10px] opacity-75 font-normal mt-0.5">सवारी चाहिए</span>
            </button>
            <button
              onClick={() => setRole('driver')}
              className={`py-3 rounded-xl flex flex-col items-center justify-center border transition-all ${
                role === 'driver'
                  ? 'border-[#006c49] bg-[#006c49]/5 text-[#006c49] font-semibold'
                  : 'border-gray-200 bg-white text-gray-500'
              }`}
            >
              <span className="material-symbols-outlined text-[24px] mb-1">directions_car</span>
              <span className="text-xs">{t.driver}</span>
              <span className="text-[10px] opacity-75 font-normal mt-0.5">सवारी देनी है</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Continue Action */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6"
      >
        <button
          onClick={() => onContinue(lang, role)}
          className="w-full bg-[#0040a1] text-white py-3.5 rounded-xl font-semibold shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2 hover:bg-[#003585]"
        >
          <span>{lang === 'en' ? 'Get Started' : 'सफर शुरू करें'}</span>
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
      </motion.div>
    </div>
  );
}
