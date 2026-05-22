import React from 'react';
import { motion } from 'motion/react';
import { Language, Ride, User } from '../types';

interface HistoryProps {
  lang: Language;
  user: User;
  rides: Ride[];
  joinedRideIds: string[];
  onCancelJoinedRide: (rideId: string) => void;
  onCancelPublishedRide: (rideId: string) => void;
  onCompletePublishedRide: (rideId: string) => void;
  onBack: () => void;
}

export default function History({ 
  lang, 
  user, 
  rides, 
  joinedRideIds,
  onCancelJoinedRide,
  onCancelPublishedRide,
  onCompletePublishedRide,
  onBack
}: HistoryProps) {
  const [activeTab, setActiveTab] = React.useState<'passenger' | 'driver'>('passenger');

  // Booked Passenger Rides filter
  const bookedRides = React.useMemo(() => {
    return rides.filter((ride) => joinedRideIds.includes(ride.id));
  }, [rides, joinedRideIds]);

  // Driver Offered Rides filter
  const offeredRides = React.useMemo(() => {
    return rides.filter((ride) => ride.driverId === 'current_user_1');
  }, [rides]);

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
          {lang === 'en' ? 'Your Shared Ride History' : 'मेरा साझा यात्रा इतिहास'}
        </span>
      </header>

      {/* Tabs list navigation */}
      <div className="grid grid-cols-2 gap-2 mt-4 bg-gray-100 p-1.5 rounded-xl border">
        <button
          onClick={() => setActiveTab('passenger')}
          className={`py-2 rounded-lg text-xs font-bold transition-all text-center ${
            activeTab === 'passenger' ? 'bg-[#0040a1] text-white shadow-sm' : 'text-gray-500'
          }`}
        >
          {lang === 'en' ? 'Booked/Joined Runs' : 'यात्री बुकिंग समूह'}
        </button>
        <button
          onClick={() => setActiveTab('driver')}
          className={`py-2 rounded-lg text-xs font-bold transition-all text-center ${
            activeTab === 'driver' ? 'bg-[#006c49] text-white shadow-sm' : 'text-gray-500'
          }`}
        >
          {lang === 'en' ? 'My Published Offers' : 'प्रदान की गई सवारी'}
        </button>
      </div>

      {/* Lists of items based on selection */}
      <div className="mt-5 space-y-4">
        {activeTab === 'passenger' ? (
          bookedRides.length === 0 ? (
            <div className="text-center py-16 text-gray-400 bg-white border rounded-xl p-5">
              <span className="material-symbols-outlined text-4xl">travel_explore</span>
              <p className="text-xs font-semibold mt-2">{lang === 'en' ? 'No booked rides yet' : 'कोई बुक सवारी नहीं है'}</p>
              <p className="text-[10px] text-gray-400 mt-1">{lang === 'en' ? 'Go to Search and request join on village-to-city routes.' : 'सवारी ढूंढें और शामिल होने का अनुरोध करें।'}</p>
            </div>
          ) : (
            bookedRides.map((ride) => (
              <div 
                key={ride.id}
                className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] bg-blue-50 text-[#0040a1] font-bold py-0.5 px-2.5 rounded-lg">
                      {ride.status === 'completed' ? 'Completed' : 'Active Seat Assigned'}
                    </span>
                    <h3 className="text-xs font-bold text-gray-800 tracking-tight mt-1">
                      {lang === 'en' ? `${ride.fromEn} → ${ride.toEn}` : `${ride.fromHi} → ${ride.toHi}`}
                    </h3>
                  </div>
                  <span className="text-xs font-black text-[#0040a1]">₹{ride.price}</span>
                </div>

                <div className="text-[11px] text-gray-400 font-bold border-t border-gray-50 pt-2.5 flex justify-between items-center">
                  <p>Driver: {ride.driverName} • Route: {ride.time}</p>
                  {ride.status !== 'completed' && (
                    <button 
                      onClick={() => onCancelJoinedRide(ride.id)}
                      className="text-red-650 hover:underline font-bold"
                    >
                      {lang === 'en' ? 'Cancel Seats' : 'रद्द करें'}
                    </button>
                  )}
                </div>
              </div>
            ))
          )
        ) : (
          offeredRides.length === 0 ? (
            <div className="text-center py-16 text-gray-400 bg-white border rounded-xl p-5">
              <span className="material-symbols-outlined text-4xl">commute</span>
              <p className="text-xs font-semibold mt-2">{lang === 'en' ? 'No offered rides published' : 'कोई राइड प्रकाशित नहीं है'}</p>
              <p className="text-[10px] text-gray-400 mt-1">{lang === 'en' ? 'Tap on "Offer" at bottom to schedule a driver route.' : 'ड्राइवर मार्ग शेड्यूल करने के लिए नीचे दिए "ऑफर" पर टैप करें।'}</p>
            </div>
          ) : (
            offeredRides.map((ride) => (
              <div 
                key={ride.id}
                className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className={`text-[9px] font-bold py-0.5 px-2.5 rounded-lg ${
                      ride.status === 'completed' 
                        ? 'bg-gray-100 text-gray-500' 
                        : 'bg-emerald-50 text-[#006c49]'
                    }`}>
                      {ride.status === 'completed' ? 'Completed Successfully' : 'Commute Active'}
                    </span>
                    <h3 className="text-xs font-bold text-gray-850 tracking-tight mt-1">
                      {lang === 'en' ? `${ride.fromEn} → ${ride.toEn}` : `${ride.fromHi} → ${ride.toHi}`}
                    </h3>
                  </div>
                  <span className="text-xs font-black text-[#006c49]">₹{ride.price}</span>
                </div>

                <div className="text-[10px] text-gray-400 font-bold border-t border-gray-50 pt-2.5 flex justify-between items-center">
                  <div>
                    <p>{ride.date} • {ride.time}</p>
                    <p className="text-emerald-700 font-semibold mt-0.5">{ride.seatsAvailable} of {ride.seatsTotal} seats free</p>
                  </div>
                  
                  {ride.status !== 'completed' && (
                    <div className="flex gap-2.5">
                      <button 
                        onClick={() => onCancelPublishedRide(ride.id)}
                        className="text-red-650 hover:underline font-bold"
                      >
                        {lang === 'en' ? 'Abort' : 'रद्द करें'}
                      </button>
                      <button 
                        onClick={() => onCompletePublishedRide(ride.id)}
                        className="text-[#006c49] hover:underline font-bold bg-[#006c49]/5 py-1 px-2.5 rounded-lg"
                      >
                        {lang === 'en' ? 'Complete' : 'पूरा करें'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )
        )}
      </div>
    </div>
  );
}
