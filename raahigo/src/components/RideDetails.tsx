import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, Ride, User } from '../types';
import { MAP_IMAGE, TRANSLATIONS } from '../data';

interface RideDetailsProps {
  lang: Language;
  ride: Ride;
  user: User;
  onBack: () => void;
  onJoinSuccess: (ride: Ride) => void;
  onOpenChat: (rideId: string) => void;
  hasJoined: boolean;
}

export default function RideDetails({ 
  lang, 
  ride, 
  user,
  onBack, 
  onJoinSuccess, 
  onOpenChat,
  hasJoined
}: RideDetailsProps) {
  const [showSosModal, setShowSosModal] = React.useState(false);
  const [showShareNotification, setShowShareNotification] = React.useState(false);
  const [joiningState, setJoiningState] = React.useState<'idle' | 'loading' | 'success'>('idle');

  const t = TRANSLATIONS[lang];

  const handleJoinRequest = () => {
    setJoiningState('loading');
    setTimeout(() => {
      setJoiningState('success');
      setTimeout(() => {
        onJoinSuccess(ride);
      }, 1000);
    }, 1200);
  };

  const handleSosTrigger = () => {
    setShowSosModal(true);
  };

  const handleShare = () => {
    setShowShareNotification(true);
    setTimeout(() => setShowShareNotification(false), 2000);
  };

  return (
    <div className="flex-grow bg-[#f1f5f9] text-[#0f172a] antialiased pb-28 max-w-lg mx-auto w-full text-left relative min-h-screen">
      {/* Top Header */}
      <header className="fixed top-0 inset-x-0 w-full z-50 bg-white border-b border-slate-200 flex items-center px-4 h-16 max-w-lg mx-auto shadow-sm">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 hover:bg-slate-100 text-blue-600 border border-slate-200 mr-3 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined font-bold">arrow_back</span>
        </button>
        <span className="font-bold text-base text-slate-800 flex-grow text-center pr-10">{lang === 'en' ? 'Ride Details' : 'सवारी विवरण'}</span>
      </header>

      <div className="pt-16">
        {/* Map View Area matches 4th mockup screenshot perfectly */}
        <div className="relative w-full h-64 bg-slate-100 overflow-hidden shadow-inner z-0 border-b border-slate-200">
          <img 
            src={MAP_IMAGE} 
            alt="Simulated live path layout" 
            className="w-full h-full object-cover"
          />
          {/* Map Overlay Stats */}
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-white/95 to-transparent">
            <div className="flex justify-between items-end">
              <div className="bg-white rounded-2xl py-2 px-3.5 shadow-sm flex items-center gap-2 border border-slate-200">
                <span className="material-symbols-outlined text-green-600 font-bold">schedule</span>
                <div className="text-left leading-none">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{lang === 'en' ? 'Est. Time' : 'अनुमानित समय'}</p>
                  <p className="text-xs font-bold text-slate-800 mt-1">{ride.durationMin} min</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl py-2 px-3.5 shadow-sm flex items-center gap-2 border border-slate-200">
                <span className="material-symbols-outlined text-blue-600 font-bold">route</span>
                <div className="text-left leading-none">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{lang === 'en' ? 'Distance' : 'कुल दूरी'}</p>
                  <p className="text-xs font-bold text-slate-800 mt-1">{ride.distanceKm} km</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Content Card container */}
        <div className="px-5 py-4 space-y-4 relative -mt-3.5 bg-[#f1f5f9] rounded-t-2xl z-10">
          
          {/* Route Details list Card with dashed vertical line */}
          <section className="bg-white rounded-2xl p-4.5 shadow-sm border border-slate-200 text-left">
            <div className="relative pl-7">
              {/* Timeline Connector Line */}
              <div className="absolute left-2.5 top-3 bottom-3 w-[2px] bg-slate-200 border-dashed border-l"></div>
              
              {/* Pickup location */}
              <div className="mb-5 relative text-left">
                <div className="absolute -left-[1.25rem] top-1 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-50"></div>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{lang === 'en' ? `Pickup • ${ride.time}` : `पिकअप • ${ride.time}`}</p>
                <h3 className="text-sm font-bold text-slate-800 mt-0.5">{lang === 'en' ? ride.fromEn : ride.fromHi}</h3>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5 max-w-xs">{lang === 'en' ? 'Village Square main bus stand crossing point.' : 'विलेज स्क्वायर मुख्य बस स्टैंड क्रॉसिंग पॉइंट।'}</p>
              </div>

              {/* Dropoff location */}
              <div className="relative text-left">
                <div className="absolute -left-[1.25rem] top-1 w-3 h-3 rounded-full bg-green-600 ring-4 ring-green-50"></div>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                  {lang === 'en' ? `Dropoff • ~${ride.time}` : `ड्रॉपऑफ़ • ~${ride.time}`}
                </p>
                <h3 className="text-sm font-bold text-slate-800 mt-0.5">{lang === 'en' ? ride.toEn : ride.toHi}</h3>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5 max-w-xs">{lang === 'en' ? 'City outskirts highway cross terminal block C.' : 'शहर की सीमा पर मुख्य राजमार्ग टर्मिनल ब्लॉक सी।'}</p>
              </div>
            </div>
          </section>

          {/* Driver Profile & Vehicle matches spec details */}
          <section className="bg-white rounded-2xl p-4.5 shadow-sm border border-slate-200 flex items-start gap-4">
            <div className="relative flex-shrink-0">
              {ride.driverAvatar ? (
                <img 
                  src={ride.driverAvatar} 
                  alt={ride.driverName}
                  className="w-14 h-14 rounded-full object-cover border border-slate-200 shadow-sm"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 font-bold text-lg flex items-center justify-center border border-slate-200 shadow-sm">
                  {ride.driverName.charAt(0)}
                </div>
              )}
              {ride.driverIsVerified && (
                <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center border-2 border-white shadow-sm" title={t.verifiedDriver}>
                  <span className="material-symbols-outlined text-[12px] font-bold">verified</span>
                </div>
              )}
            </div>

            <div className="flex-grow text-left">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-base font-bold text-slate-900 leading-tight">{ride.driverName}</h2>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="material-symbols-outlined text-amber-500 text-[14px] filled">star</span>
                    <span className="text-xs font-bold text-slate-700">{ride.driverRating}</span>
                    <span className="text-slate-300 text-xs">•</span>
                    <span className="text-[10px] text-slate-400 font-bold">{ride.driverTripsCount} {lang === 'en' ? 'shared rides' : 'साझा यात्राएं'}</span>
                  </div>
                </div>

                <div className="bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded-lg font-bold text-[10px] flex items-center gap-0.5">
                  <span className="material-symbols-outlined text-[13px] font-bold">shield_person</span>
                  <span>{t.kycDone}</span>
                </div>
              </div>

              {/* Vehicle Sub-alignment */}
              <div className="mt-3.5 border-t border-slate-100 pt-3 flex items-center justify-between text-xs text-slate-500">
                <div>
                  <p className="font-bold text-slate-800 text-[11px]">{ride.vehicleModel}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">{ride.vehicleColor} • {ride.vehicleNumber}</p>
                </div>
                <div className="bg-slate-50 border border-slate-200 text-slate-600 p-1.5 rounded-lg flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-lg font-bold">
                    {ride.vehicleType === 'bike' ? 'two_wheeler' : 'directions_car'}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Ride Features checklist & Safety block */}
          <section className="grid grid-cols-2 gap-3.5 text-left">
            <div className="bg-white rounded-2xl p-4.5 border border-slate-200 shadow-sm space-y-2.5">
              <h3 className="text-xs font-bold text-slate-800 border-b border-slate-100 pb-1.5">
                {lang === 'en' ? 'Ride Features' : 'राइड की विशेषताएं'}
              </h3>
              
              {/* Feature AC */}
              <div className="flex items-center gap-2 text-slate-500 font-semibold">
                <span className="material-symbols-outlined text-blue-600 text-lg font-bold">
                  {ride.vehicleType === 'bike' ? 'sports_motorsports' : 'ac_unit'}
                </span>
                <span className="text-[11px]">
                  {ride.vehicleType === 'bike' 
                    ? (ride.extraHelmet ? t.extraHelmet : (lang === 'en' ? 'Helmet Required' : 'हेलमेट आवश्यक'))
                    : (ride.acAvailable ? (lang === 'en' ? 'AC Available' : 'एसी उपलब्ध') : (lang === 'en' ? 'No AC' : 'एसी नहीं है'))}
                </span>
              </div>

              {/* Feature Luggage */}
              <div className="flex items-center gap-2 text-slate-500 font-semibold">
                <span className="material-symbols-outlined text-blue-600 text-lg font-bold">luggage</span>
                <span className="text-[11px]">
                  {ride.largeLuggage ? t.largeLuggage : (lang === 'en' ? 'Small Handbag only' : 'छोटा बैग केवल')}
                </span>
              </div>

              {/* Feature music */}
              <div className="flex items-center gap-2 text-slate-500 font-semibold">
                <span className="material-symbols-outlined text-blue-600 text-lg font-bold">
                  {ride.vehicleType === 'bike' ? 'payments' : 'music_note'}
                </span>
                <span className="text-[11px]">
                  {ride.vehicleType === 'bike' 
                    ? (lang === 'en' ? 'Affordable Rural Sharing' : 'किफायती ग्रामीण साझा')
                    : (ride.musicSystem ? (lang === 'en' ? 'Audio Music System' : 'ऑडियो साउंड सिस्टम') : (lang === 'en' ? 'Quite Journey' : 'शांत यात्रा'))}
                </span>
              </div>
            </div>

            {/* Safety Block */}
            <div className="space-y-3">
              {/* Emergency SOS Button */}
              <button 
                onClick={handleSosTrigger}
                className="w-full bg-red-50 text-red-700 hover:bg-red-100 transition-colors rounded-2xl p-4 flex flex-col items-center justify-center gap-1 shadow-sm border border-red-200 active:scale-95 duration-155 cursor-pointer"
              >
                <span className="material-symbols-outlined text-red-650 fill-icon text-3 animate-pulse">emergency</span>
                <span className="font-bold text-xs">{lang === 'en' ? 'SOS Help' : 'एसओएस हेल्प'}</span>
              </button>

              {/* Share details */}
              <button 
                onClick={handleShare}
                className="w-full bg-white text-blue-600 hover:bg-slate-50 transition-colors rounded-2xl p-3 flex items-center justify-center gap-2 shadow-sm border border-slate-200 active:scale-95 duration-155 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">share</span>
                <span className="font-bold text-xs">{lang === 'en' ? 'Share Details' : 'विवरण शेयर करें'}</span>
              </button>
            </div>
          </section>

          {/* Pricing & Contribution card */}
          <section className="bg-white rounded-2xl p-4.5 flex justify-between items-center border border-slate-200 shadow-sm text-left">
            <div>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{lang === 'en' ? 'PASSENGER CONTRIBUTION' : 'यात्री किराया योगदान'}</p>
              <p className="text-2xl font-black text-slate-900 mt-1">₹{ride.price}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-green-700 font-bold bg-green-50 border border-green-150 px-2 py-0.5 rounded-lg flex items-center gap-0.5 inline-flex shadow-sm">
                <span className="material-symbols-outlined text-[13px] font-bold">eco</span>
                <span>{t.ecoFriendly}</span>
              </span>
              <p className="text-[10px] text-slate-400 mt-1.5 font-bold">{t.cashOrUpi}</p>
            </div>
          </section>
        </div>
      </div>

      {/* Share Toast Banner Overlay */}
      <AnimatePresence>
        {showShareNotification && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 border border-gray-805 text-white py-2.5 px-5 rounded-full text-xs font-semibold shadow-xl z-50 flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-green-400 text-sm">check_circle</span>
            <span>{lang === 'en' ? 'Ride Details copied to clipboard!' : 'सवारी का विवरण क्लिपबोर्ड पर कॉपी किया गया!'}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SOS Alert Modal */}
      <AnimatePresence>
        {showSosModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-sm w-full border border-red-100 text-center space-y-4"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 mx-auto">
                <span className="material-symbols-outlined text-4xl animate-ping">emergency</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-red-950">{lang === 'en' ? 'SOS Emergency Triggered' : 'आपातकालीन एसओएस ट्रिगर सूची'}</h3>
                <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
                  {lang === 'en'
                    ? 'This will instantly share your GPS coordinates and driver info with community admin and local help centers.'
                    : 'यह तुरंत आपकी लाइव जीपीएस स्थिति और चालक का विवरण स्थानीय सुरक्षा केंद्रों और एडमिन को भेजेगा।'}
                </p>
              </div>
              <div className="bg-red-50 p-3 rounded-xl border border-red-100 text-left text-xs text-red-900 font-mono space-y-1">
                <p><strong>GPS:</strong> 28.5355° N, 77.3910° E</p>
                <p><strong>Driver:</strong> {ride.driverName}</p>
                <p><strong>License:</strong> {ride.vehicleNumber}</p>
              </div>
              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setShowSosModal(false)}
                  className="flex-1 py-2 rounded-xl text-gray-500 border border-gray-200 text-xs font-semibold"
                >
                  {lang === 'en' ? 'Cancel' : 'रद्द करें'}
                </button>
                <button 
                  onClick={() => {
                    setShowSosModal(false);
                    alert(lang === 'en' ? 'Simulating urgent call to local helpline...' : 'स्थानीय हेल्प डेस्क सेवा को डायल किया जा रहा है...');
                  }}
                  className="flex-1 bg-red-600 text-white rounded-xl py-2 text-xs font-bold shadow-md hover:bg-red-700"
                >
                  {lang === 'en' ? 'Call Authorities' : 'कॉल करें'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Fixed Bottom Action Joining Bar to match 4th mockup exactly */}
      <div className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 px-5 py-4 shadow-xl z-50 max-w-lg mx-auto">
        <div className="flex items-center gap-4">
          
          {/* Chat Button */}
          <button 
            type="button"
            onClick={() => onOpenChat(ride.id)}
            className="w-14 h-14 rounded-2xl bg-slate-50 text-blue-600 flex items-center justify-center flex-shrink-0 hover:bg-slate-100 border border-slate-200 active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[28px] font-bold">chat</span>
          </button>

          {/* Join CTA */}
          {hasJoined ? (
            <div className="flex-grow bg-green-50 text-green-850 font-bold text-center py-4 rounded-2xl border border-green-100 flex items-center justify-center gap-2 text-xs">
              <span className="material-symbols-outlined text-lg font-bold">check_circle</span>
              <span>{lang === 'en' ? 'You Joined this Ride!' : 'आप इस राइड में शामिल हो चुके हैं!'}</span>
            </div>
          ) : (
            <button 
              onClick={handleJoinRequest}
              disabled={joiningState !== 'idle' || ride.seatsAvailable <= 0}
              className="flex-grow bg-blue-600 text-white font-bold rounded-2xl h-14 flex items-center justify-center shadow-md active:scale-95 transition-all hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:scale-100 text-xs cursor-pointer border border-blue-700/20"
            >
              {joiningState === 'loading' ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : ride.seatsAvailable <= 0 ? (
                <span>{lang === 'en' ? 'Full Booked' : 'पूर्ण बुक हो गया'}</span>
              ) : (
                <span>{t.requestJoin}</span>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
