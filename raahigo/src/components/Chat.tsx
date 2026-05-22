import React from 'react';
import { motion } from 'motion/react';
import { Language, Message, ChatThread, Ride, User } from '../types';

interface ChatProps {
  lang: Language;
  user: User;
  activeRideId?: string;
  threads: ChatThread[];
  onSendMessage: (threadId: string, text: string) => void;
  onBack: () => void;
  rides: Ride[];
}

export default function Chat({ 
  lang, 
  user, 
  activeRideId, 
  threads, 
  onSendMessage, 
  onBack,
  rides
}: ChatProps) {
  const [selectedThreadId, setSelectedThreadId] = React.useState<string | null>(null);
  const [inputText, setInputText] = React.useState('');

  // Auto-select thread if activeRideId is provided
  React.useEffect(() => {
    if (activeRideId) {
      const match = threads.find(t => t.rideId === activeRideId);
      if (match) {
        setSelectedThreadId(match.id);
      }
    }
  }, [activeRideId, threads]);

  const activeThread = threads.find(t => t.id === selectedThreadId);
  const matchedRide = activeThread ? rides.find(r => r.id === activeThread.rideId) : null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedThreadId) return;

    onSendMessage(selectedThreadId, inputText.trim());
    setInputText('');
  };

  return (
    <div className="flex-grow pt-16 pb-20 max-w-lg mx-auto w-full flex flex-col h-screen text-left">
      {/* Dynamic Header */}
      <header className="fixed top-0 inset-x-0 w-full z-50 bg-white border-b border-gray-100 flex items-center px-4 h-16 max-w-lg mx-auto">
        {selectedThreadId ? (
          <button 
            onClick={() => setSelectedThreadId(null)}
            className="w-8 h-8 flex items-center justify-center rounded-full text-[#0040a1] mr-2"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        ) : (
          <button 
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center rounded-full text-[#0040a1] mr-2"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        )}
        <h1 className="font-bold text-sm text-gray-900 flex-grow text-center">
          {selectedThreadId && activeThread 
            ? activeThread.driverName 
            : (lang === 'en' ? 'Ride Conversations' : 'सवारी संदेश वार्तालाप')}
        </h1>
        {selectedThreadId && activeThread && (
          <div className="w-8 h-8 rounded-full overflow-hidden border border-blue-100">
            <img 
              src={activeThread.driverAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120'} 
              alt="driver" 
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </header>

      {/* Main Conversation Thread selector list when no thread is selected */}
      {!selectedThreadId ? (
        <div className="flex-grow overflow-y-auto p-4 space-y-3 pt-6">
          {threads.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <span className="material-symbols-outlined text-gray-300 text-5xl">chat_bubble_outline</span>
              <p className="text-sm font-semibold mt-2">{lang === 'en' ? 'No active messages' : 'कोई संदेश वार्तालाप नहीं है'}</p>
              <p className="text-xs text-gray-400 mt-1">{lang === 'en' ? 'Join a ride or offer a ride to start chat.' : 'चैट शुरू करने के लिए सवारी चुनें या प्रदान करें।'}</p>
            </div>
          ) : (
            threads.map((thread) => {
              const lastMessage = thread.messages[thread.messages.length - 1];
              return (
                <div 
                  key={thread.id}
                  onClick={() => setSelectedThreadId(thread.id)}
                  className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex items-center justify-between hover:bg-gray-50/50 cursor-pointer transition-all active:scale-[0.98]"
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={thread.driverAvatar} 
                      alt={thread.driverName} 
                      className="w-11 h-11 rounded-full object-cover border border-blue-50"
                    />
                    <div className="text-left">
                      <h3 className="font-bold text-xs text-gray-900">{thread.driverName}</h3>
                      <p className="text-[10px] text-gray-400 font-medium truncate max-w-xs mt-0.5">
                        {lastMessage ? lastMessage.text : (lang === 'en' ? 'Start conversation' : 'चैट शुरू करें')}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold">
                    {lastMessage ? lastMessage.timestamp : ''}
                  </span>
                </div>
              );
            })
          )}
        </div>
      ) : (
        /* Conversation detail screen when activeThread exists */
        <div className="flex-grow flex flex-col h-full bg-[#f8f9ff] pt-4">
          
          {/* Linked Ride Reference banner */}
          {matchedRide && (
            <div className="mx-4 my-2 p-2.5 bg-blue-50 border border-blue-100 rounded-xl flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-[#0040a1]">
                  {lang === 'en' ? `${matchedRide.fromEn} → ${matchedRide.toEn}` : `${matchedRide.fromHi} → ${matchedRide.toHi}`}
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5">{matchedRide.date} • {matchedRide.time}</p>
              </div>
              <span className="font-mono font-bold text-blue-900">₹{matchedRide.price}</span>
            </div>
          )}

          {/* Messages Log area */}
          <div className="flex-grow overflow-y-auto p-4 space-y-3.5">
            {activeThread?.messages.map((msg) => {
              const isMe = msg.senderId === user.id;
              return (
                <div 
                  key={msg.id} 
                  className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs rounded-2xl px-4 py-2 text-xs shadow-sm ${
                    isMe 
                      ? 'bg-[#0040a1] text-white rounded-br-none' 
                      : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
                  }`}>
                    <p className="leading-relaxed font-semibold">{msg.text}</p>
                    <p className={`text-[8px] mt-1 text-right font-medium opacity-75`}>
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Fixed Typing Form Area */}
          <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100 flex gap-2.5 items-center">
            <input
              type="text"
              required
              placeholder={lang === 'en' ? 'Type message...' : 'यहाँ लिखना शुरू करें...'}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-grow bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#0040a1] focus:bg-white text-gray-950 font-medium"
            />
            <button
              type="submit"
              className="w-11 h-11 bg-[#0040a1] hover:bg-[#003585] text-white rounded-xl flex items-center justify-center shadow-md active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[20px] font-bold">send</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
