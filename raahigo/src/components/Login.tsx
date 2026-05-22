import React from 'react';
import { motion } from 'motion/react';
import { Language, Role, User } from '../types';
import { TRANSLATIONS } from '../data';

interface LoginProps {
  lang: Language;
  initialRole: Role;
  onLoginSuccess: (user: User, finalRole: Role) => void;
}

export default function Login({ lang, initialRole, onLoginSuccess }: LoginProps) {
  const [step, setStep] = React.useState<'phone' | 'otp' | 'kyc'>('phone');
  const [phoneNumber, setPhoneNumber] = React.useState('');
  const [otpCode, setOtpCode] = React.useState('');
  const [aadhaar, setAadhaar] = React.useState('');
  const [name, setName] = React.useState('');
  const [vehicleModel, setVehicleModel] = React.useState('');
  const [vehicleNo, setVehicleNo] = React.useState('');
  const [vehicleType, setVehicleType] = React.useState<'car' | 'bike'>('car');
  const [activeRole, setActiveRole] = React.useState<Role>(initialRole);

  const t = TRANSLATIONS[lang];

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length >= 10) {
      setStep('otp');
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length === 4) {
      setStep('kyc');
    }
  };

  const handleRegisterDetail = (e: React.FormEvent) => {
    e.preventDefault();
    const finalUser: User = {
      id: 'custom_user_' + Date.now(),
      name: name || 'Raahi Commuter',
      phone: phoneNumber,
      avatar: activeRole === 'driver' 
        ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeXtSjEGJfMj2X_bESmkbeHfxtICM9PcF4ri3GLEjQgFf43pGYjefF-kHJZDB0U5iEvYOfhzy08kGvKildYGb8zeSyJLFxGQbGofBN8U4FAOFyBKe2LqpEq4pIO93wrmuwnmjjFKxA-vJycmk78Y7huIFuOaZRlAaSEFa_HKELLersiJl69HGjCRMNDyFxm8ZwsyzE8X3OuMLKlYbBRDe6dbzDPM2Yp3pNnwsrZck4tOhpPfxyHtjve_xBZYy4okdmjwDCoicKvQ'
        : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
      rating: 5.0,
      tripsCount: 0,
      isVerified: !!aadhaar,
      kycStatus: aadhaar ? 'verified' : 'unverified',
      vehicle: activeRole === 'driver' && vehicleModel ? {
        model: vehicleModel,
        number: vehicleNo || 'DL-TEMP-0001',
        color: 'White',
        type: vehicleType
      } : undefined
    };
    onLoginSuccess(finalUser, activeRole);
  };

  return (
    <div id="login_screen" className="min-h-screen bg-[#f8f9ff] flex flex-col justify-between p-6 max-w-lg mx-auto">
      {/* Top Header */}
      <div className="flex items-center gap-2 pt-4">
        <span className="material-symbols-outlined text-[#0040a1] text-2xl">location_on</span>
        <span className="font-bold text-xl text-[#0040a1]">{t.appName}</span>
      </div>

      <div className="my-auto">
        {step === 'phone' && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {lang === 'en' ? 'Welcome & Secure Login' : 'स्वागतम और सुरक्षित लॉगिन'}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {lang === 'en' ? 'Enter physical phone to receive OTP verification' : 'सत्यापन के लिए अपना मोबाइल नंबर दर्ज करें'}
              </p>
            </div>

            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm flex items-center gap-3 focus-within:border-[#0040a1] transition-all">
                <span className="text-gray-500 font-semibold font-mono text-sm border-r pr-3 border-gray-200">
                  +91
                </span>
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  maxLength={10}
                  placeholder="98765 43210"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  className="w-full bg-transparent border-none p-0 focus:ring-0 font-semibold text-gray-900 placeholder-gray-300 tracking-wider text-base"
                />
              </div>

              <button
                type="submit"
                disabled={phoneNumber.length < 10}
                className="w-full bg-[#0040a1] text-white py-3.5 rounded-xl font-semibold shadow-md active:scale-95 transition-all hover:bg-[#003585] disabled:bg-gray-300 disabled:scale-100"
              >
                {lang === 'en' ? 'Send OTP Code' : 'ओटीपी कोड भेजें'}
              </button>
            </form>
          </motion.div>
        )}

        {step === 'otp' && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {lang === 'en' ? 'Enter 4-Digit OTP' : '४-अंकों का ओटीपी दर्ज करें'}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {lang === 'en' ? `Sent successfully to +91 ${phoneNumber}` : `मोबाइल +91 ${phoneNumber} पर भेजा गया कोड`}
              </p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm flex items-center justify-center gap-3 focus-within:border-[#0040a1] transition-all max-w-sm mx-auto">
                <input
                  type="text"
                  required
                  maxLength={4}
                  placeholder="1 2 3 4"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  className="bg-transparent border-none p-0 focus:ring-0 text-center font-bold text-2xl tracking-[1.5em] text-[#0040a1] placeholder-gray-200 w-full"
                />
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-400">
                  {lang === 'en' ? "Didn't receive any code?" : 'ओटीपी कोड नहीं मिला?'}
                </span>
                <button type="button" onClick={() => setStep('phone')} className="text-[#0040a1] font-semibold">
                  {lang === 'en' ? 'Resend' : 'पुनः भेजें'}
                </button>
              </div>

              <button
                type="submit"
                disabled={otpCode.length < 4}
                className="w-full bg-[#0040a1] text-white py-3.5 rounded-xl font-semibold shadow-md active:scale-95 transition-all hover:bg-[#003585] disabled:bg-gray-300 disabled:scale-100"
              >
                {lang === 'en' ? 'Verify & Proceed' : 'सत्यापित करें और आगे बढ़ें'}
              </button>
            </form>
          </motion.div>
        )}

        {step === 'kyc' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-5"
          >
            <div>
              <div className="inline-flex bg-green-100 text-green-800 text-xs px-2.5 py-1 rounded-full font-semibold items-center gap-1 mb-2">
                <span className="material-symbols-outlined text-[14px]">done_all</span>
                <span>{lang === 'en' ? 'OTP Verified' : 'ओटीपी सत्यापित'}</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {lang === 'en' ? 'Setup Your Profile' : 'अपनी प्रोफ़ाइल सेट करें'}
              </h2>
              <p className="text-gray-500 text-xs">
                {lang === 'en' ? 'Connecting rurals with secure digital identifiers.' : 'सुरक्षित पहचान के साथ ग्रामीण कनेक्टिविटी को बढ़ावा देना।'}
              </p>
            </div>

            <form onSubmit={handleRegisterDetail} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600 block">{lang === 'en' ? 'Your Full Name' : 'आपका पूरा नाम'}</label>
                <input
                  type="text"
                  required
                  placeholder={lang === 'en' ? 'Aarav Kumar' : 'आरव कुमार'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-[#0040a1]"
                />
              </div>

              {/* Aadhaar (KYC Setup) */}
              <div className="bg-[#f0f4ff] rounded-xl border border-blue-100 p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0040a1]">
                  <span className="material-symbols-outlined text-[20px]">verified_user</span>
                  <span>{t.kycVerification}</span>
                </div>
                <p className="text-[11px] text-gray-400">
                  {lang === 'en' ? 'Adding Aadhaar establishes trust with local commuters.' : 'आधार नंबर जोड़ने से कम्युनिटी में सुरक्षा व भरोसा बढ़ता है।'}
                </p>
                <input
                  type="text"
                  maxLength={12}
                  placeholder="1234 5678 9012"
                  value={aadhaar}
                  onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))}
                  className="w-full bg-white rounded-lg border border-gray-200 px-3 py-2 text-xs focus:outline-none focus:border-[#0040a1] font-mono tracking-widest text-center"
                />
              </div>

              {/* Commute Role Dynamic details (If driver, registry car) */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 space-y-3">
                <div className="flex justify-between items-center pb-2 border-b">
                  <span className="text-xs font-semibold text-gray-600">{lang === 'en' ? 'Are you offering rides?' : 'क्या आपके पास मार्ग पर गाड़ी/बाइक है?'}</span>
                  <div className="flex bg-gray-200 p-0.5 rounded-lg text-[10px] font-bold">
                    <button
                      type="button"
                      onClick={() => setActiveRole('passenger')}
                      className={`px-2.5 py-1 rounded-md transition-all ${activeRole === 'passenger' ? 'bg-white shadow-sm text-blue-900' : 'text-gray-500'}`}
                    >
                      {lang === 'en' ? 'No' : 'नहीं'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveRole('driver')}
                      className={`px-2.5 py-1 rounded-md transition-all ${activeRole === 'driver' ? 'bg-[#006c49] text-white shadow-sm' : 'text-gray-500'}`}
                    >
                      {lang === 'en' ? 'Yes (Driver)' : 'हाँ (चालक)'}
                    </button>
                  </div>
                </div>

                {activeRole === 'driver' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-2 pt-1"
                  >
                    <div className="grid grid-cols-2 gap-2 text-[11px] mb-2">
                      <button
                        type="button"
                        onClick={() => setVehicleType('car')}
                        className={`py-1.5 rounded-lg border text-center font-semibold transition-all ${
                          vehicleType === 'car' ? 'bg-[#0040a1] text-white border-[#0040a1]' : 'bg-white text-gray-600 border-gray-200'
                        }`}
                      >
                        {t.car}
                      </button>
                      <button
                        type="button"
                        onClick={() => setVehicleType('bike')}
                        className={`py-1.5 rounded-lg border text-center font-semibold transition-all ${
                          vehicleType === 'bike' ? 'bg-[#006c49] text-white border-[#006c49]' : 'bg-white text-gray-600 border-gray-200'
                        }`}
                      >
                        {t.bike}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        required={activeRole === 'driver'}
                        placeholder={vehicleType === 'car' ? 'Maruti Swift, i20' : 'Splendor, Pulsar'}
                        value={vehicleModel}
                        onChange={(e) => setVehicleModel(e.target.value)}
                        className="bg-white rounded-lg border border-gray-200 px-3 py-2 text-xs focus:outline-none focus:border-[#0040a1]"
                      />
                      <input
                        type="text"
                        required={activeRole === 'driver'}
                        placeholder="DL 4C AB 1234"
                        value={vehicleNo}
                        onChange={(e) => setVehicleNo(e.target.value.toUpperCase())}
                        className="bg-white rounded-lg border border-gray-200 px-3 py-2 text-xs focus:outline-none focus:border-[#0040a1] font-mono"
                      />
                    </div>
                  </motion.div>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-[#0040a1] text-white py-3.5 rounded-xl font-semibold shadow-md active:scale-95 transition-all hover:bg-[#003585]"
              >
                {lang === 'en' ? 'Complete Profile Setup' : 'प्रोफ़ाइल सेटअप पूरा करें'}
              </button>
            </form>
          </motion.div>
        )}
      </div>

      <div className="text-center text-xs text-gray-400 py-3">
        {lang === 'en' ? 'Secured by UIDAI Aadhaar Vault Routing' : 'भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI) द्वारा सुरक्षित'}
      </div>
    </div>
  );
}
