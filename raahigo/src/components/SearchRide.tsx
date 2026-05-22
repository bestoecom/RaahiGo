import React from 'react';
import { motion } from 'motion/react';
import { Language, Ride } from '../types';
import { TRANSLATIONS } from '../data';

interface SearchRideProps {
  lang: Language;
  onSelectRide: (ride: Ride) => void;
  availableRides: Ride[];
  initialFrom?: string;
  initialTo?: string;
}

export default function SearchRide({ lang, onSelectRide, availableRides, initialFrom = 'Current Location', initialTo = '' }: SearchRideProps) {
  const [fromLoc, setFromLoc] = React.useState(initialFrom);
  const [toLoc, setToLoc] = React.useState(initialTo);
  const [filterType, setFilterType] = React.useState<'all' | 'bike' | 'car'>('all');
  const [filterWomenOnly, setFilterWomenOnly] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<'time' | 'price'>('time');
  const [searchTriggered, setSearchTriggered] = React.useState(toLoc !== '');

  const t = TRANSLATIONS[lang];

  // Sync with initial props if they update (e.g. from Home page list selection)
  React.useEffect(() => {
    if (initialFrom) setFromLoc(initialFrom);
    if (initialTo) {
      setToLoc(initialTo);
      setSearchTriggered(true);
    }
  }, [initialFrom, initialTo]);

  // Filters the list of available rides dynamically based on settings
  const filteredRides = React.useMemo(() => {
    return availableRides.filter((ride) => {
      // Vehicle filter
      if (filterType !== 'all' && ride.vehicleType !== filterType) return false;
      // Women Only filter
      if (filterWomenOnly && !ride.womenOnly) return false;
      
      // Text matching (if search triggers)
      if (searchTriggered) {
        const fromQuery = fromLoc.toLowerCase().trim();
        const toQuery = toLoc.toLowerCase().trim();

        const fromMatches = 
          fromQuery === '' || 
          fromQuery === 'current location' || 
          fromQuery === 'वर्तमान स्थान' ||
          ride.fromEn.toLowerCase().includes(fromQuery) || 
          ride.fromHi.toLowerCase().includes(fromQuery);

        const toMatches = 
          toQuery === '' || 
          ride.toEn.toLowerCase().includes(toQuery) || 
          ride.toHi.toLowerCase().includes(toQuery);

        return fromMatches && toMatches;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price;
      // Default time string sorting
      return a.time.localeCompare(b.time);
    });
  }, [availableRides, fromLoc, toLoc, filterType, filterWomenOnly, sortBy, searchTriggered]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchTriggered(true);
  };

  return (
    <div className="flex-grow pt-4 px-5 pb-24 max-w-lg mx-auto w-full">
      {/* Search Input Section matches card styling from 1st mockup */}
      <section className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm mb-4 relative z-10 text-left">
        <form onSubmit={handleSearch} className="space-y-3">
          {/* Leaving From */}
          <div className="relative flex items-center bg-slate-50 rounded-xl p-2.5 border border-transparent focus-within:border-blue-500 focus-within:bg-white transition-all">
            <div className="w-8 flex justify-center items-center text-blue-600">
              <span className="material-symbols-outlined filled text-[20px] font-bold">trip_origin</span>
            </div>
            <div className="flex-grow px-2">
              <label className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">
                {t.leavingFrom}
              </label>
              <input
                type="text"
                placeholder={t.currentLocation}
                value={fromLoc}
                onChange={(e) => setFromLoc(e.target.value)}
                className="bg-transparent border-none p-0 m-0 text-slate-800 text-sm focus:ring-0 w-full placeholder-gray-300 font-semibold"
              />
            </div>
          </div>

          {/* Going To */}
          <div className="relative flex items-center bg-slate-50 rounded-xl p-2.5 border border-transparent focus-within:border-green-600 focus-within:bg-white transition-all">
            <div className="w-8 flex justify-center items-center text-green-600">
              <span className="material-symbols-outlined text-[20px] font-bold">location_on</span>
            </div>
            <div className="flex-grow px-2">
              <label className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">
                {t.goingTo}
              </label>
              <input
                type="text"
                required
                placeholder={lang === 'en' ? 'Where are you headed?' : 'अपनी मंजिल दर्ज करें'}
                value={toLoc}
                onChange={(e) => {
                  setToLoc(e.target.value);
                  if (e.target.value === '') setSearchTriggered(false);
                }}
                className="bg-transparent border-none p-0 m-0 text-slate-800 text-sm focus:ring-0 w-full placeholder-gray-300 font-semibold"
              />
            </div>
          </div>

          {/* Search Action CTA */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold text-sm rounded-xl py-3 mt-1 shadow-lg shadow-blue-100 active:scale-95 transition-transform flex justify-center items-center gap-2 hover:bg-blue-700 cursor-pointer"
          >
            <span>{t.searchButton}</span>
            <span className="material-symbols-outlined text-[18px] font-bold">search</span>
          </button>
        </form>
      </section>

      {/* Quick Filters Horizontal Scrolling matches 1st mockup */}
      <section className="mb-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 pt-1 -mx-5 px-5">
          {/* Bike Filter Toggle */}
          <button
            onClick={() => setFilterType(filterType === 'bike' ? 'all' : 'bike')}
            className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-bold transition-all cursor-pointer ${
              filterType === 'bike'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">two_wheeler</span>
            <span>{t.bike}</span>
          </button>

          {/* Car Filter Toggle */}
          <button
            onClick={() => setFilterType(filterType === 'car' ? 'all' : 'car')}
            className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-bold transition-all cursor-pointer ${
              filterType === 'car'
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">directions_car</span>
            <span>{t.car}</span>
          </button>

          {/* Women Only Filter */}
          <button
            onClick={() => setFilterWomenOnly(!filterWomenOnly)}
            className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-bold transition-all cursor-pointer ${
              filterWomenOnly
                ? 'bg-purple-650 text-white border-purple-650 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">female</span>
            <span>{t.womenOnly}</span>
          </button>

          {/* Dynamic Sorting Selection triggers */}
          <button
            onClick={() => setSortBy(sortBy === 'time' ? 'price' : 'time')}
            className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-bold bg-white text-slate-600 border-slate-200 hover:bg-slate-50 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">swap_vert</span>
            <span>{sortBy === 'time' ? `${t.time} ↑` : `${t.price} ↑`}</span>
          </button>
        </div>
      </section>

      {/* Nearby Pickups Horizontal scroll slider matches 1st mockup */}
      <section className="mb-5 text-left">
        <h2 className="font-bold text-xs uppercase tracking-wider text-slate-800 mb-2.5">{t.nearbyPickups}</h2>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5">
          {/* Pickup Card 1 */}
          <div 
            onClick={() => setFromLoc('Village Square')}
            className="flex-shrink-0 bg-white rounded-2xl border border-slate-200 p-3.5 flex items-center gap-2.5 min-w-[160px] shadow-sm hover:border-blue-300 cursor-pointer transition-all active:scale-[0.98]"
          >
            <div className="bg-blue-50 text-blue-600 rounded-xl p-2 flex items-center justify-center border border-blue-100">
              <span className="material-symbols-outlined text-xl font-bold">storefront</span>
            </div>
            <div>
              <p className="font-bold text-xs text-slate-900">
                {lang === 'en' ? 'Village Square' : 'ग्राम चौराहा'}
              </p>
              <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                {lang === 'en' ? '0.2 miles away' : '0.2 मील दूर'}
              </p>
            </div>
          </div>

          {/* Pickup Card 2 */}
          <div 
            onClick={() => setFromLoc('Main Clinic Rd')}
            className="flex-shrink-0 bg-white rounded-2xl border border-slate-200 p-3.5 flex items-center gap-2.5 min-w-[160px] shadow-sm hover:border-blue-300 cursor-pointer transition-all active:scale-[0.98]"
          >
            <div className="bg-green-50 text-green-700 rounded-xl p-2 flex items-center justify-center border border-green-100">
              <span className="material-symbols-outlined text-xl font-bold">local_hospital</span>
            </div>
            <div>
              <p className="font-bold text-xs text-slate-900">
                {lang === 'en' ? 'Main Clinic' : 'मुख्य क्लिनिक'}
              </p>
              <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                {lang === 'en' ? '0.5 miles away' : '0.5 मील दूर'}
              </p>
            </div>
          </div>

          {/* Pickup Card 3 */}
          <div 
            onClick={() => setFromLoc('Khed Village Square')}
            className="flex-shrink-0 bg-white rounded-2xl border border-slate-200 p-3.5 flex items-center gap-2.5 min-w-[160px] shadow-sm hover:border-blue-300 cursor-pointer transition-all active:scale-[0.98]"
          >
            <div className="bg-orange-50 text-orange-700 rounded-xl p-2 flex items-center justify-center border border-orange-100">
              <span className="material-symbols-outlined text-xl font-bold">holiday_village</span>
            </div>
            <div>
              <p className="font-bold text-xs text-slate-900">
                {lang === 'en' ? 'Khed Panchayat' : 'खेड पंचायत'}
              </p>
              <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                {lang === 'en' ? '1.2 miles away' : '1.2 मील दूर'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Available Rides Results matches available card styling */}
      <section className="flex flex-col gap-4 text-left">
        <div className="flex justify-between items-center">
          <h2 className="font-bold text-xs uppercase tracking-wider text-slate-800">{t.availableRides}</h2>
          <span className="text-[11px] text-slate-500 font-bold bg-slate-200/60 px-2 py-0.5 rounded-md">
            {filteredRides.length} {lang === 'en' ? 'rides' : 'सवारियां'}
          </span>
        </div>

        {filteredRides.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <span className="material-symbols-outlined text-slate-300 text-5xl">route_off</span>
            <p className="text-sm font-bold text-slate-500 mt-2">
              {lang === 'en' ? 'No rides matching criteria' : 'कोई सवारी उपलब्ध नहीं है'}
            </p>
            <p className="text-xs text-slate-400 mt-1 font-medium">
              {lang === 'en' ? 'Try clearing your filters or changing route targets.' : 'प्राथमिकताएं बदलें या अन्य स्थान खोजें।'}
            </p>
            {searchTriggered && (
              <button 
                onClick={() => {
                  setFromLoc('Current Location');
                  setToLoc('');
                  setFilterType('all');
                  setFilterWomenOnly(false);
                  setSearchTriggered(false);
                }}
                className="mt-3.5 bg-blue-50 text-blue-600 outline-none hover:bg-blue-100 text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer border border-blue-100"
              >
                {lang === 'en' ? 'Show All Rides' : 'सभी सवारी देखें'}
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredRides.map((ride) => {
              const isWomen = ride.womenOnly;
              return (
                <motion.article 
                  key={ride.id}
                  onClick={() => onSelectRide(ride)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`bg-white rounded-2xl p-4.5 shadow-sm border border-slate-200 flex flex-col gap-3 relative overflow-hidden cursor-pointer hover:shadow-md hover:border-slate-300 transition-all ${
                    isWomen ? 'border-l-4 border-l-purple-500' : ''
                  }`}
                >
                  {/* Women Only Badge overlays exactly like 1st mockup */}
                  {isWomen && (
                    <div className="absolute top-0 right-0 bg-purple-100 text-purple-700 font-bold text-[9px] px-2.5 py-1 rounded-bl-xl flex items-center gap-0.5 tracking-wider">
                      <span className="material-symbols-outlined text-[12px] font-bold">female</span>
                      <span>WOMEN ONLY</span>
                    </div>
                  )}

                  {/* Top Row: Time, Price, Vehicle Type */}
                  <div className="flex justify-between items-start mt-1">
                    <div className="flex flex-col gap-1.5 text-left">
                      <span className="text-xl font-extrabold text-slate-900 tracking-tight">{ride.time}</span>
                      <div className="space-y-1">
                        <span className="text-xs text-slate-700 font-bold flex items-center gap-1.5 leading-none">
                          <span className="material-symbols-outlined text-xs text-blue-600 font-bold">trip_origin</span>
                          <span>{lang === 'en' ? ride.fromEn : ride.fromHi}</span>
                        </span>
                        <span className="text-xs text-slate-500 font-semibold flex items-center gap-1.5 leading-none mt-1">
                          <span className="material-symbols-outlined text-xs text-green-600 font-bold">location_on</span>
                          <span>{lang === 'en' ? ride.toEn : ride.toHi}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="text-xl font-extrabold text-blue-600">₹{ride.price}</span>
                      <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 flex items-center justify-center mt-2.5 shadow-sm">
                        <span className="material-symbols-outlined text-lg leading-none font-bold">
                          {ride.vehicleType === 'bike' ? 'two_wheeler' : 'directions_car'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Driver Profile & Availability Sub-section matches 1st mockup layout */}
                  <div className="flex justify-between items-center bg-slate-50 rounded-xl p-3.5 mt-1 border border-slate-200/60">
                    <div className="flex items-center gap-3">
                      {/* Avatar or dynamic Letter Card if image doesn't load/matches mock */}
                      {ride.driverAvatar ? (
                        <img 
                          src={ride.driverAvatar} 
                          alt={ride.driverName}
                          className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-sm"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center border border-slate-200 shadow-sm">
                          {ride.driverName.charAt(0)}
                        </div>
                      )}

                      <div className="flex flex-col text-left">
                        <span className="text-xs font-bold text-slate-900 flex items-center gap-1">
                          {ride.driverName.split(' ')[0]} {ride.driverName.split(' ')[1] ? ride.driverName.split(' ')[1].charAt(0) + '.' : ''}
                          {ride.driverIsVerified && (
                            <span className="material-symbols-outlined filled text-blue-600 text-[14px] font-bold">verified</span>
                          )}
                        </span>
                        <span className="text-[10px] text-slate-500 font-bold flex items-center gap-0.5 mt-0.5">
                          <span className="material-symbols-outlined text-[12px] text-amber-500 filled">star</span>
                          <span>{ride.driverRating} ({ride.driverTripsCount})</span>
                        </span>
                      </div>
                    </div>

                    <div>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border ${
                        ride.seatsAvailable === 1 
                          ? 'bg-red-50 text-red-700 border-red-100' 
                          : 'bg-green-50 text-green-800 border-green-100'
                      }`}>
                        {ride.seatsAvailable} {ride.seatsAvailable === 1 ? t.seatLeft : t.seats}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
