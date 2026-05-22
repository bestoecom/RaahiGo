import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, Role, User } from '../types';
import { TRANSLATIONS } from '../data';

interface ProfileProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  role: Role;
  onRoleChange: (role: Role) => void;
  onBack: () => void;
}

export default function Profile({
  lang,
  onLangChange,
  user,
  onUpdateUser,
  role,
  onRoleChange,
  onBack
}: ProfileProps) {
  const [aadhaarInput, setAadhaarInput] = React.useState('');
  const [isDriverSetup, setIsDriverSetup] = React.useState(!!user.vehicle);
  const [vehicleModel, setVehicleModel] = React.useState(user.vehicle?.model || '');
  const [vehicleNo, setVehicleNo] = React.useState(user.vehicle?.number || '');
  const [vehicleColor, setVehicleColor] = React.useState(user.vehicle?.color || '');
  const [vehicleType, setVehicleType] = React.useState<'car' | 'bike'>(user.vehicle?.type || 'car');
  
  const [sosContacts, setSosContacts] = React.useState<string[]>(['112 (National Emergency Helpline)', 'Local Control Desk']);
  const [newSosContact, setNewSosContact] = React.useState('');
  const [showNotification, setShowNotification] = React.useState(false);

  const t = TRANSLATIONS[lang];

  const handleKycVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (aadhaarInput.length === 12) {
      onUpdateUser({
        ...user,
        isVerified: true,
        kycStatus: 'verified'
      });
      setAadhaarInput('');
      triggerToast();
    }
  };

  const handleVehicleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      vehicle: {
        model: vehicleModel,
        number: vehicleNo,
        color: vehicleColor || 'White',
        type: vehicleType
      }
    });
    triggerToast();
  };

  const handleAddSos = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSosContact.trim()) {
      setSosContacts([...sosContacts, newSosContact.trim()]);
      setNewSosContact('');
      triggerToast();
    }
  };

  const triggerToast = () => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  return (
    <div className="flex-grow pt-20 px-5 pb-24 max-w-lg mx-auto w-full text-left bg-[#f1f5f9] min-h-screen">
      {/* Header toolbar */}
      <header className="fixed top-0 inset-x-0 w-full z-50 bg-white border-b border-slate-200 flex items-center px-4 h-16 max-w-lg mx-auto shadow-sm">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 text-blue-600 mr-2 active:scale-95 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined font-bold">arrow_back</span>
        </button>
        <span className="font-bold text-base text-slate-900 flex-grow text-center pr-10">
          {t.profileSettings}
        </span>
      </header>

      {/* User Avatar & KYC Badge matches layout */}
      <section className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col items-center text-center mt-2 relative overflow-hidden">
        <div className="relative w-20 h-20 rounded-full border-4 border-blue-50 overflow-hidden mb-3 shadow-md">
          <img 
            src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120'} 
            alt="profile" 
            className="w-full h-full object-cover"
          />
        </div>
        <h2 className="font-sans text-lg font-black text-slate-800">{user.name}</h2>
        <p className="text-[11px] text-slate-400 font-bold mt-0.5">Mobile: +91 {user.phone}</p>

        {/* Verification indicator */}
        <div className="mt-3">
          {user.isVerified ? (
            <span className="bg-green-50 text-green-700 border border-green-150 font-bold text-[10px] px-3.5 py-1.5 rounded-lg flex items-center gap-1 shadow-xs">
              <span className="material-symbols-outlined text-xs font-bold leading-none filled text-green-600">verified</span>
              <span>AADHAAR VERIFIED MEMBER</span>
            </span>
          ) : (
            <span className="bg-amber-50 text-amber-800 border border-amber-200 font-bold text-[10px] px-3.5 py-1.5 rounded-lg uppercase tracking-wider">
              Profile KYC Pending
            </span>
          )}
        </div>
      </section>

      {/* Dual Language Selector Swappable */}
      <section className="bg-white rounded-2xl p-4.5 border border-slate-200 shadow-sm mt-4 space-y-3">
        <h3 className="font-extrabold text-[10px] text-slate-400 uppercase tracking-widest">
          {lang === 'en' ? 'App Display Language' : 'एप की भाषा बदलें'}
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onLangChange('en')}
            className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
              lang === 'en'
                ? 'bg-blue-600 text-white border-blue-650 shadow-sm'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            English
          </button>
          <button
            onClick={() => onLangChange('hi')}
            className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
              lang === 'hi'
                ? 'bg-blue-600 text-white border-blue-650 shadow-sm'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            हिन्दी (Hindi)
          </button>
        </div>
      </section>

      {/* Choose active Commute Role */}
      <section className="bg-white rounded-2xl p-4.5 border border-slate-200 shadow-sm mt-4 space-y-3">
        <h3 className="font-extrabold text-[10px] text-slate-400 uppercase tracking-widest">{t.chooseRole}</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onRoleChange('passenger')}
            className={`py-3.5 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-1 cursor-pointer ${
              role === 'passenger'
                ? 'border-blue-600 bg-blue-50 text-blue-700 font-extrabold shadow-inner'
                : 'border-slate-200 bg-white text-slate-400 hover:bg-slate-50'
            }`}
          >
            <span className="material-symbols-outlined text-[20px] font-bold">map</span>
            <span>{t.passenger}</span>
          </button>
          <button
            onClick={() => onRoleChange('driver')}
            className={`py-3.5 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-1 cursor-pointer ${
              role === 'driver'
                ? 'border-green-605 bg-green-50 text-green-700 font-extrabold shadow-inner'
                : 'border-slate-200 bg-white text-slate-400 hover:bg-slate-50'
            }`}
          >
            <span className="material-symbols-outlined text-[20px] font-bold">directions_car</span>
            <span>{t.driver}</span>
          </button>
        </div>
      </section>

      {/* Aadhaar input form if unverified */}
      {!user.isVerified && (
        <section className="bg-white rounded-2xl p-4.5 border border-slate-200 shadow-sm mt-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-extrabold text-blue-650 uppercase tracking-wider">
            <span className="material-symbols-outlined font-bold text-blue-600">badge</span>
            <span>Submit Verification Check</span>
          </div>
          <p className="text-[10px] text-slate-500 leading-relaxed font-bold">
            {lang === 'en' 
              ? 'To keep village & small town journeys secure, we require a persistent Aadhaar validation check.' 
              : 'सभी यात्राओं को पूरी तरह सुरक्षित रखने के लिए हम आधार नंबर से सत्यापन अनिवार्य करते हैं।'}
          </p>
          <form onSubmit={handleKycVerify} className="space-y-3">
            <input
              type="text"
              maxLength={12}
              required
              placeholder="12-digit Aadhaar (1234 5678 9012)"
              value={aadhaarInput}
              onChange={(e) => setAadhaarInput(e.target.value.replace(/\D/g, ''))}
              className="bg-slate-50 rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-center font-mono tracking-widest focus:outline-none focus:bg-white w-full text-slate-900 font-black outline-none focus:border-blue-600"
            />
            <button
              type="submit"
              disabled={aadhaarInput.length < 12}
              className="w-full bg-blue-600 text-white py-3 rounded-xl text-xs font-extrabold shadow-md disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer"
            >
              Verify Securely
            </button>
          </form>
        </section>
      )}

      {/* Vehicle Registry Parameters if Driver role is selected/enabled */}
      {(role === 'driver' || isDriverSetup) && (
        <section className="bg-white rounded-2xl p-4.5 border border-slate-200 shadow-sm mt-4 space-y-3 text-left">
          <h3 className="font-extrabold text-[10px] text-slate-400 uppercase tracking-widest">{t.registerVehicle}</h3>
          
          <div className="flex gap-2.5 text-[10px] pb-1">
            <button
              onClick={() => setVehicleType('car')}
              className={`flex-1 py-1.5 px-3 border rounded-lg font-bold text-center cursor-pointer ${
                vehicleType === 'car' ? 'bg-blue-600 border-blue-600 text-white shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
              }`}
            >
              Four-Wheeler (Car)
            </button>
            <button
              onClick={() => setVehicleType('bike')}
              className={`flex-1 py-1.5 px-3 border rounded-lg font-bold text-center cursor-pointer ${
                vehicleType === 'bike' ? 'bg-green-600 border-green-655 text-white shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
              }`}
            >
              Two-Wheeler (Bike)
            </button>
          </div>

          <form onSubmit={handleVehicleSubmit} className="space-y-3 text-left">
            <div>
              <label className="text-[10px] text-slate-400 font-bold block mb-1">{lang === 'en' ? 'Vehicle Make & Model' : 'वाहन का नाम और मॉडल'}</label>
              <input
                type="text"
                required
                placeholder={vehicleType === 'car' ? 'Maruti Swift LDI, Hyundai i10' : 'Hero Splendor, Bajaj Pulsar'}
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:bg-white text-slate-900 font-bold outline-none focus:border-blue-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-1">{lang === 'en' ? 'License Number' : 'लाइसेंस नंबर / वाहन संख्या'}</label>
                <input
                  type="text"
                  required
                  placeholder="DL 4C AB 1234"
                  value={vehicleNo}
                  onChange={(e) => setVehicleNo(e.target.value.toUpperCase())}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:bg-white font-mono text-slate-900 font-bold outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-1">{lang === 'en' ? 'Vehicle Color' : 'वाहन का रंग'}</label>
                <input
                  type="text"
                  placeholder="White"
                  value={vehicleColor}
                  onChange={(e) => setVehicleColor(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:bg-white text-slate-900 font-bold outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white font-bold py-2.5 rounded-xl text-xs shadow-md hover:bg-green-700 cursor-pointer border border-green-700/20"
            >
              Save Register Parameters
            </button>
          </form>
        </section>
      )}

      {/* SOS Directory Panel settings */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4.5 mt-4 space-y-3">
        <div className="flex items-center gap-2 text-xs font-extrabold text-red-700 uppercase tracking-wider">
          <span className="material-symbols-outlined text-red-600 font-bold">sos</span>
          <span>Emergency SOS Speed Dialers</span>
        </div>
        <p className="text-[10px] text-slate-500 leading-relaxed font-bold">
          {lang === 'en' 
            ? 'These contacts will automatically receive your live ride telemetry reports if you tap the SOS Help button.'
            : 'जब आप एसओएस हेल्प बटन दबाएंगे तो इन नंबरों पर लाइव सवारी की रिपोर्ट और लोकेशन जाएगी।'}
        </p>
        <div className="space-y-1.5 pl-1.5">
          {sosContacts.map((contact, i) => (
            <div key={i} className="flex justify-between items-center text-xs font-bold text-slate-800 py-2 border-b border-slate-100">
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-red-500 text-base font-bold">phone_in_talk</span>
                <span>{contact}</span>
              </span>
              <button 
                onClick={() => setSosContacts(sosContacts.filter((_, idx) => idx !== i))}
                className="text-red-650 font-bold text-[11px] hover:underline cursor-pointer bg-red-50 px-2 py-0.5 rounded-md border border-red-100"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddSos} className="flex gap-2 pt-1.5">
          <input
            type="text"
            required
            placeholder={lang === 'en' ? 'Family Mobile number' : 'पारिवारिक मोबाइल नम्बर'}
            value={newSosContact}
            onChange={(e) => setNewSosContact(e.target.value)}
            className="flex-grow bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-900 font-bold outline-none focus:border-red-600"
          />
          <button 
            type="submit"
            className="bg-red-600 text-white rounded-xl px-4 py-1.5 font-bold text-xs cursor-pointer hover:bg-red-750 shadow-sm"
          >
            Add
          </button>
        </form>
      </section>

      {/* Admin Panel Direct Entry point for demo workspace evaluation */}
      <section className="mt-5 border-t border-slate-200 pt-5">
        <button
          onClick={() => onRoleChange('admin')}
          className="w-full bg-slate-900 text-white font-bold text-xs py-3.5 rounded-xl hover:bg-slate-800 transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
        >
          <span className="material-symbols-outlined text-base font-bold">dashboard_customize</span>
          <span>Open Demo Admin Dashboard Portal</span>
        </button>
      </section>

      {/* Action success Toast */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-800 text-white py-2.5 px-5 rounded-full text-xs font-semibold shadow-xl z-50 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-blue-400 text-sm">notifications_active</span>
            <span>{lang === 'en' ? 'Setting parameters updated successfully!' : 'सेटिंग मापदंडों को सफलतापूर्वक अपडेट किया गया!'}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
