import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, Transaction, User } from '../types';

interface WalletProps {
  lang: Language;
  user: User;
  balance: number;
  transactions: Transaction[];
  onAddBalance: (amount: number) => void;
  onBack: () => void;
}

export default function Wallet({ 
  lang, 
  user,
  balance, 
  transactions, 
  onAddBalance,
  onBack
}: WalletProps) {
  const [showAddModal, setShowAddModal] = React.useState(false);
  const [addAmount, setAddAmount] = React.useState('200');
  const [customInput, setCustomInput] = React.useState('');
  const [paymentSuccess, setPaymentSuccess] = React.useState(false);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sum = customInput ? Number(customInput) : Number(addAmount);
    if (sum <= 0) return;

    setPaymentSuccess(true);
    setTimeout(() => {
      onAddBalance(sum);
      setPaymentSuccess(false);
      setShowAddModal(false);
      setCustomInput('');
    }, 1500);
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
          {lang === 'en' ? 'RaahiGo Digital Wallet' : 'राहीगो डिजिटल वॉलेट'}
        </span>
      </header>

      {/* Credit balance visualizer card */}
      <motion.section 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gradient-to-br from-blue-600 to-slate-900 hover:scale-[1.01] border border-blue-700/20 shadow-lg rounded-2xl p-5 text-white relative overflow-hidden mt-2"
      >
        <div className="absolute top-0 right-0 p-5 opacity-10">
          <span className="material-symbols-outlined text-[100px] font-bold">account_balance_wallet</span>
        </div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-blue-100">
          {lang === 'en' ? 'AVAILABLE WALLET BALANCE' : 'उपलब्ध वॉलेट बैलेंस'}
        </p>
        <h2 className="text-3.5xl font-black mt-1.5 tracking-tight">₹{balance}</h2>
        <div className="flex justify-between items-center text-xs mt-4 bg-white/10 p-2.5 rounded-xl border border-white/5 backdrop-blur-xs">
          <p className="opacity-95 text-[10px] font-mono"><strong>UPI LINK:</strong> {user.phone}@ybl</p>
          <span className="text-[9px] bg-green-500 text-white font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">Active</span>
        </div>
      </motion.section>

      {/* Quick top actions */}
      <section className="grid grid-cols-2 gap-3.5 mt-5">
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-white hover:bg-slate-50 text-blue-600 font-bold text-xs py-3.5 rounded-2xl border border-slate-200 flex items-center justify-center gap-2 shadow-sm active:scale-95 duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg font-bold">add_box</span>
          <span>{lang === 'en' ? 'Add Money' : 'पैसे जोड़ें'}</span>
        </button>

        <button 
          onClick={() => alert(lang === 'en' ? 'Withdrawal requests will reach your linked bank within 24 hours.' : 'निकासी अनुरोध आपके लिंक बैंक में 24 घंटे में पहुंच जाएगा।')}
          className="bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs py-3.5 rounded-2xl border border-slate-200 flex items-center justify-center gap-2 shadow-sm active:scale-95 duration-100 cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg font-bold">bank_transfer</span>
          <span>{lang === 'en' ? 'Bank Cashout' : 'बैंक में ट्रांसफर'}</span>
        </button>
      </section>

      {/* Driver earnings sub-section display */}
      {user.vehicle && (
        <section className="bg-white border border-slate-200 rounded-2xl p-4.5 mt-5 text-left text-xs text-slate-900 shadow-sm">
          <div className="flex items-center gap-2 font-bold mb-1 text-green-700">
            <span className="material-symbols-outlined text-[18px] font-bold">payments</span>
            <span>{lang === 'en' ? 'Driver Partner Status' : 'चालक पार्टनर डैशबोर्ड स्थिति'}</span>
          </div>
          <p className="text-[10px] text-slate-500 leading-relaxed font-bold">
            {lang === 'en' 
              ? 'Excellent trust score! Commissions are capped at 0% for village-to-city commuter runs.'
              : 'शानदार ट्रस्ट स्कोर! गांव से शहर की कम्यूटर सवारी के लिए कमीशन 0% सीमित है।'}
          </p>
          <div className="grid grid-cols-2 gap-4 mt-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div>
              <p className="text-slate-400 font-bold text-[9px] uppercase tracking-wider">{lang === 'en' ? 'TOTAL EARNINGS' : 'कुल कमाई'}</p>
              <p className="text-base font-extrabold text-green-700 mt-0.5">₹4,820</p>
            </div>
            <div>
              <p className="text-slate-400 font-bold text-[9px] uppercase tracking-wider">{lang === 'en' ? 'COMMISSIONS PAID' : 'भुगतान किया गया कमीशन'}</p>
              <p className="text-base font-extrabold text-slate-900 mt-0.5">₹0 (Free)</p>
            </div>
          </div>
        </section>
      )}

      {/* Historic Logs logs */}
      <section className="mt-6 text-left">
        <h3 className="font-extrabold text-xs text-slate-800 mb-3 uppercase tracking-wider">{lang === 'en' ? 'Transaction Logs' : 'लेनदेन विवरण समूह'}</h3>
        <div className="space-y-3">
          {transactions.map((tx) => {
            const isAdd = tx.type === 'credit';
            return (
              <div 
                key={tx.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-center justify-between hover:border-slate-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`rounded-xl p-2 flex items-center justify-center border ${
                    isAdd ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'
                  }`}>
                    <span className="material-symbols-outlined text-[20px] font-bold">
                      {isAdd ? 'download' : 'upload'}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-xs text-slate-800">
                      {lang === 'en' ? tx.titleEn : tx.titleHi}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 font-bold">{tx.date}</p>
                  </div>
                </div>

                <div className="text-right">
                  <p className={`font-mono font-black text-xs ${isAdd ? 'text-green-700' : 'text-slate-900'}`}>
                    {isAdd ? '+' : '-'}₹{tx.amount}
                  </p>
                  <span className="text-[9px] bg-slate-100 text-slate-500 py-0.5 px-2 rounded-md font-bold mt-1 inline-block">
                    Completed
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dynamic Popups modal for wallet loading */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-5 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full border border-slate-200 text-center shadow-2xl"
            >
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                {lang === 'en' ? 'Quick Add Money (UPI)' : 'वॉलेट में पैसे लोड करें (UPI)'}
              </h3>
              <p className="text-[10px] text-slate-400 font-semibold mt-1">
                {lang === 'en' ? 'Powered by safe Bharat Payment Gateway integrations.' : 'भारत पेमेंट गेटवे के साथ पूरी तरह सुरक्षित।'}
              </p>

              {paymentSuccess ? (
                <div className="py-10 flex flex-col items-center justify-center space-y-2">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-700 animate-bounce">
                    <span className="material-symbols-outlined text-3xl font-bold">done</span>
                  </div>
                  <p className="text-xs font-bold text-green-800">{lang === 'en' ? 'Payment Approved!' : 'भुगतान स्वीकृत हुआ!'}</p>
                </div>
              ) : (
                <form onSubmit={handleAddSubmit} className="space-y-4 mt-4">
                  {/* Quick Selectors */}
                  <div className="grid grid-cols-3 gap-2">
                    {['100', '200', '500'].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => {
                          setAddAmount(val);
                          setCustomInput('');
                        }}
                        className={`py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                          addAmount === val && !customInput
                            ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        +₹{val}
                      </button>
                    ))}
                  </div>

                  {/* Manual Input */}
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 focus-within:border-blue-600 flex items-center gap-1.5 shadow-inner">
                    <span className="text-sm font-bold text-slate-400 select-none">₹</span>
                    <input
                      type="number"
                      placeholder={lang === 'en' ? 'Custom price (e.g. 150)' : 'अन्य राशि'}
                      value={customInput}
                      onChange={(e) => {
                        setCustomInput(e.target.value);
                        setAddAmount('');
                      }}
                      className="bg-transparent border-none p-0 outline-none focus:ring-0 text-left w-full text-xs font-bold text-slate-900"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="flex-1 py-3 border border-slate-200 rounded-xl text-xs font-bold text-slate-500 bg-white hover:bg-slate-50 cursor-pointer"
                    >
                      {lang === 'en' ? 'Close' : 'बंद करें'}
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md cursor-pointer"
                    >
                      {lang === 'en' ? 'Pay Now' : 'तुरंत भुगतान करें'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
