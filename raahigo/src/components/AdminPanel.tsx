import React from 'react';
import { motion } from 'motion/react';
import { Language, Ride, User } from '../types';

interface AdminPanelProps {
  lang: Language;
  rides: Ride[];
  onBack: () => void;
}

export default function AdminPanel({ lang, rides, onBack }: AdminPanelProps) {
  const [commission, setCommission] = React.useState(0);
  const [fraudAudit, setFraudAudit] = React.useState<string[]>([
    'Ride #ride_3 is running on abnormal detour speeds (+30min delay). Auditing coordinates.',
    'User #9876543210 is registering on multiple simultaneous device nodes. Verification pending.'
  ]);
  const [systemFeeOn, setSystemFeeOn] = React.useState(false);

  return (
    <div className="flex-grow pt-16 px-5 pb-24 max-w-lg mx-auto w-full text-left bg-gray-50 min-h-screen">
      <header className="fixed top-0 inset-x-0 w-full z-50 bg-slate-900 text-white flex items-center px-4 h-16 max-w-lg mx-auto shadow-md">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-full text-gray-300 hover:text-white mr-2"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <span className="font-bold text-sm text-gray-100 flex-grow text-center pr-10">
          RaahiGo Admin Operations Panel
        </span>
      </header>

      {/* Numerical Indicators */}
      <section className="grid grid-cols-2 gap-3.5 mt-5 text-left">
        <div className="bg-white p-4 rounded-xl border border-gray-120 shadow-sm leading-none">
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">TOTAL ACTIVE COMMUTES</p>
          <h3 className="text-xl font-black text-slate-805 mt-2">{rides.length} Runs</h3>
          <p className="text-[9px] text-gray-400 mt-1 font-semibold">Real-time GPS monitored</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-120 shadow-sm leading-none">
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">ACTIVE SYSTEM TRUST RATE</p>
          <h3 className="text-xl font-black text-blue-900 mt-2">100% Secure</h3>
          <p className="text-[9px] text-gray-400 mt-1 font-semibold">Aadhaar verified users only</p>
        </div>
      </section>

      {/* Commissions Control Panel */}
      <section className="bg-white rounded-2xl p-5 border border-gray-200 mt-4 text-left shadow-sm space-y-3.5">
        <div>
          <h3 className="font-bold text-xs text-gray-805 uppercase tracking-wide">Platform Commission Fee Settings</h3>
          <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">
            Configure system fee margins. To support poor rural connectivity commutes, RaahiGo recommends capping commissions at 0%.
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-bold text-slate-800">
            <span>Commission Margin:</span>
            <span className="bg-blue-50 text-[#0040a1] py-0.5 px-2.5 rounded-md font-mono">{commission}% per Seat</span>
          </div>
          <input 
            type="range"
            min="0"
            max="15"
            step="1"
            value={commission}
            onChange={(e) => {
              setCommission(Number(e.target.value));
              if (Number(e.target.value) > 0) setSystemFeeOn(true);
              else setSystemFeeOn(false);
            }}
            className="w-full accent-blue-900"
          />
          <p className="text-[9px] text-gray-400 font-medium">Cap values range between 0% to 15% maximum.</p>
        </div>
      </section>

      {/* Fraud Detection & Safety Audit Triggers */}
      <section className="bg-white rounded-2xl p-5 border border-gray-200 mt-4 text-left shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-red-750">
          <span className="material-symbols-outlined text-red-650 font-bold animate-pulse">security</span>
          <span>Fraud Prevention Telemetry Console</span>
        </div>
        <p className="text-[10px] text-gray-450 leading-relaxed font-semibold">
          AI-driven live auditing alerts for abnormal commuter speeds, detour deviations, or suspicious registration nodes.
        </p>

        <div className="space-y-2.5 pt-1.5">
          {fraudAudit.map((alertMessage, i) => (
            <div key={i} className="p-3 bg-red-50 border border-red-100 rounded-xl text-[10px] font-mono text-red-900 leading-normal relative">
              <p><strong>ALERT LOG #{i+1}:</strong> {alertMessage}</p>
              <button 
                onClick={() => setFraudAudit(fraudAudit.filter((_, idx) => idx !== i))}
                className="absolute top-2 right-2 text-red-650 hover:underline font-bold"
              >
                Dismiss
              </button>
            </div>
          ))}
          {fraudAudit.length === 0 && (
            <div className="text-center py-4 bg-green-50 text-green-800 rounded-xl text-xs font-semibold">
              ✔ No suspicious telemetry signals found. Platform is secure.
            </div>
          )}
        </div>
      </section>

      {/* Current Active Rides List */}
      <section className="bg-white rounded-2xl p-5 border border-gray-200 mt-4 text-left shadow-sm space-y-3">
        <h3 className="font-bold text-xs text-gray-805 uppercase tracking-wide">Global Rides Registries</h3>
        <div className="space-y-2">
          {rides.map((ride) => (
            <div 
              key={ride.id}
              className="p-3 bg-gray-50 border border-gray-100 rounded-xl flex justify-between items-center text-[10px] font-medium"
            >
              <div>
                <p className="font-bold text-gray-800">{ride.fromEn} → {ride.toEn}</p>
                <p className="text-gray-400 mt-0.5 font-bold">Driver: {ride.driverName} • Vehicle: {ride.vehicleModel}</p>
              </div>
              <div className="text-right leading-none">
                <span className="font-mono font-bold text-blue-900">₹{ride.price}</span>
                <p className="text-[8px] text-gray-400 mt-1 font-bold">{ride.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
