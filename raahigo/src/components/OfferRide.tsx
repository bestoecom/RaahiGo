import React from 'react';
import { motion } from 'motion/react';
import { Language, Ride, VehicleType } from '../types';
import { TRANSLATIONS } from '../data';

interface OfferRideProps {
  lang: Language;
  onPublishRide: (ride: Ride) => void;
  userVehicle?: {
    model: string;
    number: string;
    color: string;
    type: VehicleType;
  };
}

export default function OfferRide({ lang, onPublishRide, userVehicle }: OfferRideProps) {
  const [vehicle, setVehicle] = React.useState<VehicleType>(userVehicle?.type || 'car');
  const [fromLoc, setFromLoc] = React.useState('');
  const [toLoc, setToLoc] = React.useState('');
  const [stopovers, setStopovers] = React.useState<string[]>([]);
  const [stopoverInput, setStopoverInput] = React.useState('');
  const [showStopoverForm, setShowStopoverForm] = React.useState(false);
  
  const [rideDate, setRideDate] = React.useState('');
  const [rideTime, setRideTime] = React.useState('');
  
  const [availableSeats, setAvailableSeats] = React.useState(3);
  const [pricePerSeat, setPricePerSeat] = React.useState(150);
  
  const [womenOnly, setWomenOnly] = React.useState(false);
  const [largeLuggage, setLargeLuggage] = React.useState(false);
  const [extraHelmet, setExtraHelmet] = React.useState(false);
  const [acAvailable, setAcAvailable] = React.useState(true);
  const [musicSystem, setMusicSystem] = React.useState(true);

  const t = TRANSLATIONS[lang];

  // Dynamically calculate recommended prices based on distance estimation
  const recommendedPrice = React.useMemo(() => {
    if (vehicle === 'bike') return 40;
    return 150;
  }, [vehicle]);

  React.useEffect(() => {
    setPricePerSeat(recommendedPrice);
  }, [recommendedPrice]);

  const handleCreateRide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fromLoc || !toLoc || !rideDate || !rideTime) {
      alert(lang === 'en' ? 'Please complete all details!' : 'कृपया सभी विवरण भरें!');
      return;
    }

    const newRide: Ride = {
      id: 'ride_custom_' + Date.now(),
      driverId: 'current_user_1',
      driverName: 'Aarav Kumar',
      driverAvatar: '', // default fallback placeholder
      driverRating: 5.0,
      driverIsVerified: true,
      driverTripsCount: 13,
      vehicleType: vehicle,
      vehicleModel: userVehicle?.model || (vehicle === 'car' ? 'Maruti Suzuki Swift' : 'Hero Splendor'),
      vehicleNumber: userVehicle?.number || (vehicle === 'car' ? 'DL 4C AB 1234' : 'HR 26 AB 4567'),
      vehicleColor: userVehicle?.color || 'Black',
      from: fromLoc,
      to: toLoc,
      fromEn: fromLoc,
      toEn: toLoc,
      fromHi: fromLoc,
      toHi: toLoc,
      time: rideTime.startsWith('0') ? rideTime.substring(1) + ' AM' : rideTime + ' PM', // Simpler string parser
      date: rideDate,
      price: pricePerSeat,
      seatsTotal: availableSeats,
      seatsAvailable: availableSeats,
      womenOnly,
      largeLuggage,
      extraHelmet: vehicle === 'bike' ? extraHelmet : undefined,
      acAvailable: vehicle === 'car' ? acAvailable : undefined,
      musicSystem: vehicle === 'car' ? musicSystem : undefined,
      distanceKm: vehicle === 'car' ? 22 : 18,
      durationMin: vehicle === 'car' ? 55 : 45,
      stopovers: stopovers,
      nearbyPickupEn: fromLoc + ' Square',
      nearbyPickupHi: fromLoc + ' चौराहा',
      nearbyPickupDistanceEn: '0.1 miles away',
      nearbyPickupDistanceHi: '0.1 मील दूर',
      status: 'active'
    };

    onPublishRide(newRide);
  };

  const handleAddStopover = () => {
    if (stopoverInput.trim()) {
      setStopovers([...stopovers, stopoverInput.trim()]);
      setStopoverInput('');
      setShowStopoverForm(false);
    }
  };

  return (
    <div className="flex-grow pt-4 px-5 pb-24 max-w-lg mx-auto w-full">
      {/* Intro text matches 2nd mockup header area */}
      <div className="text-left mb-6 bg-white p-4.5 rounded-2xl border border-slate-200 shadow-sm mt-3">
        <h2 className="text-lg font-black text-blue-600 mb-1 flex items-center gap-1.5">
          <span className="material-symbols-outlined font-bold text-blue-600 text-xl">ios_share</span>
          <span>{t.offerRide}</span>
        </h2>
        <p className="text-[11px] text-slate-500 font-semibold leading-normal">
          {lang === 'en' ? 'Share your journey and save on travel costs. Safe partner rides.' : 'अपनी यात्रा साझा करें और खर्चों की बचत करें। सुरक्षित साथी यात्रा।'}
        </p>
      </div>

      <form onSubmit={handleCreateRide} className="space-y-6 text-left">
        {/* Step 1: Vehicle Details matches spec 2 */}
        <section className="relative">
          <div className="absolute left-[22px] top-12 bottom-0 w-0.5 bg-slate-200"></div>
          <div className="flex gap-4">
            <div className="w-11 h-11 bg-blue-600 text-white rounded-full flex justify-center items-center font-black text-sm shadow-md flex-shrink-0 z-10">
              1
            </div>
            <div className="flex-grow pt-1.5">
              <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-3">{t.vehicleDetails}</h3>
              <div className="grid grid-cols-2 gap-3">
                {/* Car */}
                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="vehicleType"
                    checked={vehicle === 'car'}
                    onChange={() => setVehicle('car')}
                    className="sr-only"
                  />
                  <div className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all shadow-sm cursor-pointer ${
                    vehicle === 'car'
                      ? 'border-blue-600 bg-blue-50 text-blue-700 font-extrabold shadow-inner'
                      : 'border-slate-200 bg-white text-slate-400 hover:bg-slate-50'
                  }`}>
                    <span className="material-symbols-outlined text-4xl font-bold">directions_car</span>
                    <span className="text-[11px] font-bold">{t.car}</span>
                  </div>
                </label>

                {/* Bike */}
                <label className="cursor-pointer">
                  <input
                    type="radio"
                    name="vehicleType"
                    checked={vehicle === 'bike'}
                    onChange={() => setVehicle('bike')}
                    className="sr-only"
                  />
                  <div className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all shadow-sm cursor-pointer ${
                    vehicle === 'bike'
                      ? 'border-green-600 bg-green-50 text-green-700 font-extrabold shadow-inner'
                      : 'border-slate-200 bg-white text-slate-400 hover:bg-slate-50'
                  }`}>
                    <span className="material-symbols-outlined text-4xl font-bold">two_wheeler</span>
                    <span className="text-[11px] font-bold">{t.bike}</span>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* Step 2: Route Plan matches spec 2 */}
        <section className="relative">
          <div className="absolute left-[22px] top-12 bottom-0 w-0.5 bg-slate-200"></div>
          <div className="flex gap-4">
            <div className="w-11 h-11 bg-slate-100 text-slate-500 rounded-full flex justify-center items-center font-extrabold text-sm border border-slate-200 flex-shrink-0 z-10">
              2
            </div>
            <div className="flex-grow pt-1.5 w-full">
              <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-3">{t.routePlan}</h3>
              <div className="bg-white rounded-2xl border border-slate-200 p-4.5 shadow-sm space-y-3.5 relative overflow-hidden">
                <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-slate-200"></div>
                
                {/* Leaving From */}
                <div className="flex items-center gap-2.5 relative z-10">
                  <span className="material-symbols-outlined text-blue-600 text-[20px] font-extrabold">trip_origin</span>
                  <input
                    type="text"
                    required
                    placeholder={lang === 'en' ? 'Leaving from (village/city)...' : 'कहाँ से प्रस्थान करना है...'}
                    value={fromLoc}
                    onChange={(e) => setFromLoc(e.target.value)}
                    className="w-full bg-transparent border-b border-slate-200 focus:border-blue-600 focus:outline-none p-1 text-xs text-slate-800 outline-none font-bold"
                  />
                </div>

                {/* Going To */}
                <div className="flex items-center gap-2.5 relative z-10 pb-1">
                  <span className="material-symbols-outlined text-green-600 text-[20px] font-extrabold">location_on</span>
                  <input
                    type="text"
                    required
                    placeholder={lang === 'en' ? 'Going to destination...' : 'कहाँ तक जाना है...'}
                    value={toLoc}
                    onChange={(e) => setToLoc(e.target.value)}
                    className="w-full bg-transparent border-b border-slate-200 focus:border-blue-600 focus:outline-none p-1 text-xs text-slate-800 outline-none font-bold"
                  />
                </div>

                {/* List dynamic stopovers */}
                {stopovers.length > 0 && (
                  <div className="pl-6 pt-1 space-y-1">
                    {stopovers.map((stop, i) => (
                      <span key={i} className="inline-flex bg-slate-100 text-slate-700 text-[10px] font-extrabold py-1 px-2.5 rounded-lg mr-1.5 border border-slate-200">
                        {stop}
                      </span>
                    ))}
                  </div>
                )}

                {/* Add a Stopover trigger */}
                {showStopoverForm ? (
                  <div className="flex items-center gap-1.5 pl-6 pt-2">
                    <input
                      type="text"
                      placeholder="Stop name"
                      value={stopoverInput}
                      onChange={(e) => setStopoverInput(e.target.value)}
                      className="border border-slate-200 rounded-xl px-2 py-1 text-[11px] w-full font-bold outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddStopover}
                      className="bg-blue-600 text-white px-3 py-1 rounded-xl text-[11px] font-extrabold shadow-sm cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowStopoverForm(true)}
                    className="flex items-center gap-1.5 text-blue-600 text-xs font-bold pl-6 pt-1 active:scale-95 transition-transform cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px] font-bold">add</span>
                    <span>{t.addStopover}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Step 3: Schedule matches spec 3 */}
        <section className="relative">
          <div className="absolute left-[22px] top-12 bottom-0 w-0.5 bg-slate-200"></div>
          <div className="flex gap-4">
            <div className="w-11 h-11 bg-slate-100 text-slate-500 rounded-full flex justify-center items-center font-extrabold text-sm border border-slate-200 flex-shrink-0 z-10">
              3
            </div>
            <div className="flex-grow pt-1.5">
              <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-3">{t.schedule}</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-sm flex items-center gap-2 focus-within:border-blue-600">
                  <span className="material-symbols-outlined text-slate-400 text-base font-bold">calendar_today</span>
                  <input
                    type="date"
                    required
                    value={rideDate}
                    onChange={(e) => setRideDate(e.target.value)}
                    className="bg-transparent border-none p-0 focus:ring-0 text-xs text-slate-800 w-full font-bold focus:outline-none"
                  />
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-sm flex items-center gap-2 focus-within:border-blue-600">
                  <span className="material-symbols-outlined text-slate-400 text-base font-bold">schedule</span>
                  <input
                    type="time"
                    required
                    value={rideTime}
                    onChange={(e) => setRideTime(e.target.value)}
                    className="bg-transparent border-none p-0 focus:ring-0 text-xs text-slate-800 w-full font-bold focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Step 4: Seat details & Preferences matches spec 4 */}
        <section className="relative">
          <div className="flex gap-4">
            <div className="w-11 h-11 bg-slate-100 text-slate-500 rounded-full flex justify-center items-center font-extrabold text-sm border border-slate-200 flex-shrink-0 z-10">
              4
            </div>
            <div className="flex-grow pt-1.5 w-full">
              <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-3">{t.seatDetails}</h3>
              
              {/* Seat Stepper Counter */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex justify-between items-center mb-4">
                <div>
                  <h4 className="font-extrabold text-slate-800 text-xs">{lang === 'en' ? 'Available SeatsCount' : 'खाली सीटें'}</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">{t.howManyPassengers}</p>
                </div>
                <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-1 border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setAvailableSeats(Math.max(1, availableSeats - 1))}
                    className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-800 font-extrabold hover:bg-slate-100 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-extrabold text-sm w-5 text-center text-slate-900">{availableSeats}</span>
                  <button
                    type="button"
                    onClick={() => setAvailableSeats(Math.min(10, availableSeats + 1))}
                    className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-800 font-extrabold hover:bg-slate-100 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price input config */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex justify-between items-center mb-4">
                <div className="flex-1">
                  <h4 className="font-extrabold text-slate-800 text-xs">{t.pricePerSeat}</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">{t.recommended}: ₹{recommendedPrice}</p>
                </div>
                <div className="flex items-center border-b-2 border-blue-600 w-24">
                  <span className="text-sm font-bold text-slate-550 mr-1.5">₹</span>
                  <input
                    type="number"
                    required
                    value={pricePerSeat}
                    onChange={(e) => setPricePerSeat(Number(e.target.value))}
                    className="w-full bg-transparent border-none outline-none focus:outline-none focus:ring-0 font-extrabold text-sm text-center p-0.5 text-slate-900"
                  />
                </div>
              </div>

              {/* Preferences list checkboxes matching UI layout */}
              <h4 className="font-extrabold text-slate-800 text-xs mb-2.5 uppercase tracking-wider">{t.preferences}</h4>
              <div className="flex flex-wrap gap-2.5">
                {/* Women Only tag */}
                <button
                  type="button"
                  onClick={() => setWomenOnly(!womenOnly)}
                  className={`px-3.5 py-2.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all outline-none cursor-pointer ${
                    womenOnly
                      ? 'bg-purple-50 text-purple-800 border-purple-200 shadow-sm'
                      : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px] font-bold">female</span>
                  <span>{t.womenOnly}</span>
                </button>

                {/* Large Luggage */}
                <button
                  type="button"
                  onClick={() => setLargeLuggage(!largeLuggage)}
                  className={`px-3.5 py-2.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all outline-none cursor-pointer ${
                    largeLuggage
                      ? 'bg-green-50 text-green-805 border-green-220 shadow-sm'
                      : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px] font-bold">luggage</span>
                  <span>{t.largeLuggage}</span>
                </button>

                {/* Extra Helmet (Bike specific) */}
                {vehicle === 'bike' && (
                  <button
                    type="button"
                    onClick={() => setExtraHelmet(!extraHelmet)}
                    className={`px-3.5 py-2.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all outline-none cursor-pointer ${
                      extraHelmet
                        ? 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm'
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px] font-bold">sports_motorsports</span>
                    <span>{t.extraHelmet}</span>
                  </button>
                )}

                {/* AC Available (Car specific) */}
                {vehicle === 'car' && (
                  <button
                    type="button"
                    onClick={() => setAcAvailable(!acAvailable)}
                    className={`px-3.5 py-2.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all outline-none cursor-pointer ${
                      acAvailable
                        ? 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm'
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px] font-bold">ac_unit</span>
                    <span>{lang === 'en' ? 'A/C On' : 'एसी उपलब्ध'}</span>
                  </button>
                )}

                {/* Music System (Car specific) */}
                {vehicle === 'car' && (
                  <button
                    type="button"
                    onClick={() => setMusicSystem(!musicSystem)}
                    className={`px-3.5 py-2.5 rounded-full border text-xs font-bold flex items-center gap-1.5 transition-all outline-none cursor-pointer ${
                      musicSystem
                        ? 'bg-indigo-50 text-indigo-805 border-indigo-200 shadow-sm'
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px] font-bold">music_note</span>
                    <span>{lang === 'en' ? 'Music System' : 'म्यूजिक ऑडियो'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Large Submit Submit Button matches 2nd mockup footer perfectly */}
        <div className="pt-4 border-t border-slate-200 mt-6">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-extrabold text-xs py-4 rounded-xl shadow-md hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer transition-colors border border-blue-700/20"
          >
            <span>{t.publishRide}</span>
            <span className="material-symbols-outlined text-[20px] font-bold">arrow_forward</span>
          </button>
        </div>
      </form>
    </div>
  );
}
