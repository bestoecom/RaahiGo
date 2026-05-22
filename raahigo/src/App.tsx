import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Ride, 
  Language, 
  Role, 
  ChatThread, 
  Transaction, 
  Notification,
  Message
} from './types';
import { 
  LOCAL_STORAGE_KEYS, 
  INITIAL_USER, 
  INITIAL_RIDES, 
  INITIAL_TRANSACTIONS, 
  INITIAL_NOTIFICATIONS, 
  TRANSLATIONS 
} from './data';

// Component imports
import Splash from './components/Splash';
import Login from './components/Login';
import Home from './components/Home';
import SearchRide from './components/SearchRide';
import OfferRide from './components/OfferRide';
import RideDetails from './components/RideDetails';
import Chat from './components/Chat';
import Wallet from './components/Wallet';
import Profile from './components/Profile';
import AdminPanel from './components/AdminPanel';
import History from './components/History';
import Notifications from './components/Notifications';

export default function App() {
  // State Initialization from LocalStorage or Defaults
  const [lang, setLang] = React.useState<Language>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.LANGUAGE);
    return (saved as Language) || 'en';
  });

  const [role, setRole] = React.useState<Role>(() => {
    const saved = localStorage.getItem('raahigo_active_role');
    return (saved as Role) || 'passenger';
  });

  const [hasCompletedSplash, setHasCompletedSplash] = React.useState<boolean>(() => {
    return localStorage.getItem('raahigo_splash_done') === 'true';
  });

  const [currentUser, setCurrentUser] = React.useState<User | null>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.CURRENT_USER);
    return saved ? JSON.parse(saved) : null;
  });

  const [currentTab, setCurrentTab] = React.useState<string>(() => {
    return localStorage.getItem(LOCAL_STORAGE_KEYS.ACTIVE_NAV) || 'home';
  });

  const [rides, setRides] = React.useState<Ride[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.RIDES);
    return saved ? JSON.parse(saved) : INITIAL_RIDES;
  });

  const [joinedRideIds, setJoinedRideIds] = React.useState<string[]>(() => {
    const saved = localStorage.getItem('raahigo_joined_rides');
    return saved ? JSON.parse(saved) : [];
  });

  const [chats, setChats] = React.useState<ChatThread[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.CHATS);
    if (saved) return JSON.parse(saved);
    
    // Create initial threads matching INITIAL_RIDES
    return [
      {
        id: 'thread_1',
        rideId: 'ride_1',
        driverId: 'driver_rahul',
        passengerId: 'current_user_1',
        driverName: 'Rahul Sharma',
        driverAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMpeM4IGSFkmHCALXw3KUMC6onSepz3BXADCXHFG5THphBX0uKYYzEy9iEy-vrZnuB81nDnHAbaG4MNWzNOwQSkhJH5SWsnqTG2V4c_vMExmvO1-tlTeph4G2t-5qCtheYfpX6nglCgHeqJ9hCOoBlQEoJvBxDLJGSRUWqF1g4DpLuAuJbs-Wt8MD6CBTrdbypt5U7oRo6ZOrmp2TORC-MjCy4kmTym3GydUgnTRjiK3r2rLBvuUcdswZ2Zdasfm0kZK2y02uQyA',
        passengerName: 'Aarav Kumar',
        messages: [
          {
            id: 'm_1',
            senderId: 'driver_rahul',
            text: 'Hello Aarav, looking forward to travel together tomorrow morning. Please let me know if you need helmet details.',
            timestamp: '07:30 PM'
          }
        ]
      },
      {
        id: 'thread_2',
        rideId: 'ride_2',
        driverId: 'driver_priya',
        passengerId: 'current_user_1',
        driverName: 'Priya Mishra',
        driverAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeXtSjEGJfMj2X_bESmkbeHfxtICM9PcF4ri3GLEjQgFf43pGYjefF-kHJZDB0U5iEvYOfhzy08kGvKildYGb8zeSyJLFxGQbGofBN8U4FAOFyBKe2LqpEq4pIO93wrmuwnmjjFKxA-vJycmk78Y7huIFuOaZRlAaSEFa_HKELLersiJl69HGjCRMNDyFxm8ZwsyzE8X3OuMLKlYbBRDe6dbzDPM2Yp3pNnwsrZck4tOhpPfxyHtjve_xBZYy4okdmjwDCoicKvQ',
        passengerName: 'Aarav Kumar',
        messages: [
          {
            id: 'm_2',
            senderId: 'driver_priya',
            text: 'Hi Aarav, ride is scheduled at 09:15 AM from Main Clinic. Safe travels!',
            timestamp: '08:00 PM'
          }
        ]
      }
    ];
  });

  const [walletBalance, setWalletBalance] = React.useState<number>(() => {
    const saved = localStorage.getItem('raahigo_wallet_balance');
    return saved ? Number(saved) : 640;
  });

  const [transactions, setTransactions] = React.useState<Transaction[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.TRANSACTIONS);
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [notifications, setNotifications] = React.useState<Notification[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  // Routing parameter holders for deep selections
  const [selectedRide, setSelectedRide] = React.useState<Ride | null>(null);
  const [activeChatRideId, setActiveChatRideId] = React.useState<string | undefined>(undefined);
  const [searchPresets, setSearchPresets] = React.useState<{ from: string; to: string } | undefined>(undefined);

  // Sync state modifications to LocalStorage to ensure full persistence on reload!
  React.useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.LANGUAGE, lang);
    localStorage.setItem('raahigo_active_role', role);
    localStorage.setItem('raahigo_splash_done', String(hasCompletedSplash));
    localStorage.setItem(LOCAL_STORAGE_KEYS.ACTIVE_NAV, currentTab);
    localStorage.setItem(LOCAL_STORAGE_KEYS.RIDES, JSON.stringify(rides));
    localStorage.setItem('raahigo_joined_rides', JSON.stringify(joinedRideIds));
    localStorage.setItem(LOCAL_STORAGE_KEYS.CHATS, JSON.stringify(chats));
    localStorage.setItem('raahigo_wallet_balance', String(walletBalance));
    localStorage.setItem(LOCAL_STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    localStorage.setItem(LOCAL_STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
    if (currentUser) {
      localStorage.setItem(LOCAL_STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(LOCAL_STORAGE_KEYS.CURRENT_USER);
    }
  }, [lang, role, hasCompletedSplash, currentTab, rides, joinedRideIds, chats, walletBalance, transactions, notifications, currentUser]);

  const t = TRANSLATIONS[lang];

  // Derive unread alerts count
  const unreadCount = React.useMemo(() => {
    return notifications.filter(n => !n.read).length;
  }, [notifications]);

  // Handle Splash flow completed
  const handleSplashDone = (selectedLang: Language, selectedRole: Role) => {
    setLang(selectedLang);
    setRole(selectedRole);
    setHasCompletedSplash(true);
  };

  // Handle successful login/signups
  const handleLoginSuccess = (userObj: User, finalRole: Role) => {
    setCurrentUser(userObj);
    setRole(finalRole);
    setCurrentTab('home');
  };

  // Navigations dispatcher helper
  const handleNavigate = (tabName: string, queryPresets?: { from: string; to: string }) => {
    // Reset secondary views
    setSelectedRide(null);
    setActiveChatRideId(undefined);

    if (queryPresets) {
      setSearchPresets(queryPresets);
      setCurrentTab('search');
    } else {
      setSearchPresets(undefined);
      setCurrentTab(tabName);
    }
  };

  // Booking ride action processor: integrates wallet, notifies driver and updates lists
  const handleJoinRide = (ride: Ride) => {
    if (joinedRideIds.includes(ride.id)) return;

    // Check if wallet balance is sufficient
    if (walletBalance < ride.price) {
      alert(lang === 'en' 
        ? `Insufficient wallet balance! Please add minimum ₹${ride.price - walletBalance} to complete your book contribution.`
        : `कंजूस! अपर्याप्त वॉलेट बैलेंस। बुकिंग पूरी करने के लिए न्यूनतम ₹${ride.price - walletBalance} जोड़ें।`);
      setCurrentTab('wallet');
      setSelectedRide(null);
      return;
    }

    // Deduct seat price
    setWalletBalance(prev => prev - ride.price);

    // Record seat debit transaction log
    const newTx: Transaction = {
      id: 'tx_sub_' + Date.now(),
      type: 'debit',
      amount: ride.price,
      titleEn: `Contributed for Ride to ${ride.toEn}`,
      titleHi: `${ride.toHi} की सवारी में भागीदारी योगदान`,
      date: new Date().toISOString().split('T')[0],
      status: 'success'
    };
    setTransactions(prev => [newTx, ...prev]);

    // Book seat
    setJoinedRideIds(prev => [...prev, ride.id]);

    // Update seating available count dynamic
    setRides(prev => prev.map(r => {
      if (r.id === ride.id) {
        return { ...r, seatsAvailable: Math.max(0, r.seatsAvailable - 1) };
      }
      return r;
    }));

    // Trigger Success Notification Alert
    const newAlert: Notification = {
      id: 'not_booking_' + Date.now(),
      titleEn: 'Seat Booking Success!',
      titleHi: 'सीट की बुकिंग सफल!',
      descEn: `Your request containing seat contribution of ₹${ride.price} is confirmed by ${ride.driverName}.`,
      descHi: `₹${ride.price} के सीट योगदान के साथ आपके सफर की पुष्टि ${ride.driverName} द्वारा की गई है।`,
      time: 'Just now',
      read: false,
      type: 'booking'
    };
    setNotifications(prev => [newAlert, ...prev]);

    // Create / ensure conversational chat thread setup is ready
    const existingThread = chats.find(t => t.rideId === ride.id);
    if (!existingThread) {
      const newThread: ChatThread = {
        id: 'thread_custom_' + Date.now(),
        rideId: ride.id,
        driverId: ride.driverId,
        passengerId: currentUser?.id || 'current_user_1',
        driverName: ride.driverName,
        driverAvatar: ride.driverAvatar,
        passengerName: currentUser?.name || 'Aarav Kumar',
        messages: [
          {
            id: 'm_init_' + Date.now(),
            senderId: ride.driverId,
            text: lang === 'en'
              ? `Thanks for joining! We depart from ${ride.fromEn} at ${ride.time}. Please reach on time.`
              : `जुड़ने के लिए धन्यवाद! हम सुबह ${ride.time} बजे ${ride.fromHi} से रवाना होंगे। समय पर पहुंचें।`,
            timestamp: 'Just now'
          }
        ]
      };
      setChats(prev => [newThread, ...prev]);
    }

    // Set status
    if (selectedRide) {
      setSelectedRide({ ...ride, seatsAvailable: Math.max(0, ride.seatsAvailable - 1) });
    }
  };

  // Message dispatcher & driver automated bot responder simulation
  const handleSendMessage = (threadId: string, text: string) => {
    const newMessage: Message = {
      id: 'm_user_' + Date.now(),
      senderId: currentUser?.id || 'current_user_1',
      text,
      timestamp: 'Just now'
    };

    setChats(prev => prev.map(t => {
      if (t.id === threadId) {
        return {
          ...t,
          messages: [...t.messages, newMessage]
        };
      }
      return t;
    }));

    // Detect active driver thread to initiate bot response simulation
    const activeThread = chats.find(t => t.id === threadId);
    if (!activeThread) return;

    const driverName = activeThread.driverName;
    const driverId = activeThread.driverId;

    setTimeout(() => {
      let botText = '';
      if (lang === 'en') {
        if (driverName.includes('Rahul')) {
          botText = "Sure, got it! Please arrive 5 minutes early so we can start on time. Safe travels!";
        } else if (driverName.includes('Priya')) {
          botText = "Yes, room for medium luggage is available inside the vehicle trunk. See you tomorrow!";
        } else {
          botText = "Hello! Checked your message. No problem, I will coordinate with you near the pickup point.";
        }
      } else {
        if (driverName.includes('Rahul')) {
          botText = "जी बिल्कुल, समझ गया! बस 5 मिनट पहले आ जाइएगा ताकि हम समय पर प्रस्थान कर सकें। सुरक्षित सफर!";
        } else if (driverName.includes('Priya')) {
          botText = "हाँ, गाड़ी की डिक्की में मध्यम आकार का सामान रखने की जगह उपलब्ध है। कल मिलते हैं!";
        } else {
          botText = "नमस्कार! आपका संदेश प्राप्त हुआ। कोई बात नहीं, मैं पिकअप स्थान के पास आपसे संपर्क करूँगा।";
        }
      }

      const botMessage: Message = {
        id: 'm_bot_' + Date.now(),
        senderId: driverId,
        text: botText,
        timestamp: 'Just now'
      };

      setChats(prev => prev.map(t => {
        if (t.id === threadId) {
          // Push notification alert
          const botAlert: Notification = {
            id: 'not_chat_' + Date.now(),
            titleEn: `New Chat from ${driverName}`,
            titleHi: `${driverName} का नया संदेश`,
            descEn: botText,
            descHi: botText,
            time: 'Just now',
            read: false,
            type: 'chat'
          };
          setNotifications(n => [botAlert, ...n]);

          return {
            ...t,
            messages: [...t.messages, botMessage]
          };
        }
        return t;
      }));
    }, 1500);
  };

  // Cancel book seats action
  const handleCancelJoinedRide = (rideId: string) => {
    const targetRide = rides.find(r => r.id === rideId);
    if (!targetRide) return;

    // Refund capital back to wallet
    setWalletBalance(prev => prev + targetRide.price);

    // Record credit refund txn log
    const refundTx: Transaction = {
      id: 'tx_refund_' + Date.now(),
      type: 'credit',
      amount: targetRide.price,
      titleEn: `Refund for Ride to ${targetRide.toEn}`,
      titleHi: `${targetRide.toHi} की सवारी का रिफंड वापस मिला`,
      date: new Date().toISOString().split('T')[0],
      status: 'success'
    };
    setTransactions(prev => [refundTx, ...prev]);

    // Unjoin lists
    setJoinedRideIds(prev => prev.filter(id => id !== rideId));

    // Restore seating vacancy count
    setRides(prev => prev.map(r => {
      if (r.id === rideId) {
        return { ...r, seatsAvailable: r.seatsAvailable + 1 };
      }
      return r;
    }));

    // Notified alert
    const cancelAlert: Notification = {
      id: 'not_cancel_' + Date.now(),
      titleEn: 'Ride Booking Refund Issued',
      titleHi: 'राईड बुकिंग रिफंड जारी किया गया',
      descEn: `Your ride booking is cancelled. ₹${targetRide.price} refund added back to your wallet.`,
      descHi: `आपकी बुकिंग निरस्त कर दी गई है। ₹${targetRide.price} रिफंड आपके वॉलेट में जोड़ दिया गया है।`,
      time: 'Just now',
      read: false,
      type: 'payment'
    };
    setNotifications(prev => [cancelAlert, ...prev]);
  };

  // Driver offered publish cancel/aborts
  const handleCancelPublishedRide = (rideId: string) => {
    setRides(prev => prev.filter(r => r.id !== rideId));
    alert(lang === 'en' ? 'Offer Aborted & Deleted successfully!' : 'प्रकाशित ऑफर निरस्त व डिलीट कर दिया गया!');
  };

  // Driver completes active trips runs
  const handleCompletePublishedRide = (rideId: string) => {
    setRides(prev => prev.map(r => {
      if (r.id === rideId) {
        return { ...r, status: 'completed' as const };
      }
      return r;
    }));
    alert(lang === 'en' ? 'Congratulations on completed shared route commute!' : 'यात्रा पूरी करने पर बधाई!');
  };

  // Publisher Form flow dispatch actions
  const handlePublishNewOffer = (newRide: Ride) => {
    setRides(prev => [newRide, ...prev]);
    
    // Add success notification
    const publishAlert: Notification = {
      id: 'not_pub_' + Date.now(),
      titleEn: 'Ride Shared & Live Now',
      titleHi: 'सवारी प्रकाशित और लाइव है',
      descEn: `Your vehicle is published from ${newRide.fromEn} to ${newRide.toEn} at ${newRide.time}.`,
      descHi: `आपका वाहन सुबह ${newRide.time} बजे ${newRide.fromHi} से ${newRide.toHi} के लिए प्रकाशित किया गया है।`,
      time: 'Just now',
      read: false,
      type: 'booking'
    };
    setNotifications(prev => [publishAlert, ...prev]);

    setCurrentTab('home');
    alert(lang === 'en' 
      ? `Ride code published successfully! Dynamic routes match suggestions are now active.` 
      : `राइड सफलतापूर्वक प्रकाशित हो गई है! आस-पास के पिकअप विकल्प लाइव हैं।`);
  };

  const handleWalletRecharge = (amount: number) => {
    setWalletBalance(prev => prev + amount);
    
    // Log credit log
    const addTx: Transaction = {
      id: 'tx_add_' + Date.now(),
      type: 'credit',
      amount,
      titleEn: 'Wallet Loaded (UPI)',
      titleHi: 'वॉलेट में पैसे जोड़े गए (UPI)',
      date: new Date().toISOString().split('T')[0],
      status: 'success'
    };
    setTransactions(prev => [addTx, ...prev]);

    // Notification alert
    const loadAlert: Notification = {
      id: 'not_load_' + Date.now(),
      titleEn: 'UPI Recharge Completed',
      titleHi: 'UPI रिचार्ज पूरा हुआ',
      descEn: `₹${amount} loaded successfully to your RaahiGo wallet context.`,
      descHi: `आपके राहीगो वॉलेट में ₹${amount} सफलतापूर्वक जोड़ दिए गए हैं।`,
      time: 'Just now',
      read: false,
      type: 'payment'
    };
    setNotifications(prev => [loadAlert, ...prev]);
  };

  // Layout View selection matching routing states
  const renderTabContent = () => {
    if (selectedRide) {
      return (
        <RideDetails
          lang={lang}
          ride={selectedRide}
          user={currentUser || INITIAL_USER}
          onBack={() => setSelectedRide(null)}
          onJoinSuccess={handleJoinRide}
          onOpenChat={(rideId) => {
            setActiveChatRideId(rideId);
            setSelectedRide(null);
            setCurrentTab('chat');
          }}
          hasJoined={joinedRideIds.includes(selectedRide.id)}
        />
      );
    }

    switch (currentTab) {
      case 'home':
        return (
          <Home
            lang={lang}
            user={currentUser || INITIAL_USER}
            onNavigate={handleNavigate}
            unreadNotifications={unreadCount}
          />
        );
      case 'search':
        return (
          <SearchRide
            lang={lang}
            availableRides={rides.filter(r => r.status === 'active')}
            onSelectRide={setSelectedRide}
            initialFrom={searchPresets?.from}
            initialTo={searchPresets?.to}
          />
        );
      case 'offer':
        return (
          <OfferRide
            lang={lang}
            onPublishRide={handlePublishNewOffer}
            userVehicle={currentUser?.vehicle}
          />
        );
      case 'chat':
        return (
          <Chat
            lang={lang}
            user={currentUser || INITIAL_USER}
            activeRideId={activeChatRideId}
            threads={chats}
            onSendMessage={handleSendMessage}
            onBack={() => {
              setActiveChatRideId(undefined);
              setCurrentTab('home');
            }}
            rides={rides}
          />
        );
      case 'wallet':
        return (
          <Wallet
            lang={lang}
            user={currentUser || INITIAL_USER}
            balance={walletBalance}
            transactions={transactions}
            onAddBalance={handleWalletRecharge}
            onBack={() => setCurrentTab('home')}
          />
        );
      case 'profile':
        return (
          <Profile
            lang={lang}
            onLangChange={setLang}
            user={currentUser || INITIAL_USER}
            onUpdateUser={setCurrentUser}
            role={role}
            onRoleChange={setRole}
            onBack={() => setCurrentTab('home')}
          />
        );
      case 'history':
        return (
          <History
            lang={lang}
            user={currentUser || INITIAL_USER}
            rides={rides}
            joinedRideIds={joinedRideIds}
            onCancelJoinedRide={handleCancelJoinedRide}
            onCancelPublishedRide={handleCancelPublishedRide}
            onCompletePublishedRide={handleCompletePublishedRide}
            onBack={() => setCurrentTab('home')}
          />
        );
      case 'notifications':
        return (
          <Notifications
            lang={lang}
            notifications={notifications}
            onMarkAllRead={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
            onClearAll={() => setNotifications([])}
            onBack={() => setCurrentTab('home')}
          />
        );
      case 'admin':
        return (
          <AdminPanel
            lang={lang}
            rides={rides}
            onBack={() => setCurrentTab('home')}
          />
        );
      default:
        return <Home lang={lang} user={currentUser || INITIAL_USER} onNavigate={handleNavigate} unreadNotifications={unreadCount} />;
    }
  };

  // Pre-onboarding Splash selection
  if (!hasCompletedSplash) {
    return <Splash onContinue={handleSplashDone} />;
  }

  // Pre-login entry points phone verified login
  if (!currentUser) {
    return (
      <Login
        lang={lang}
        initialRole={role}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f9ff] text-[#0b1c30] relative overflow-x-hidden font-sans">
      {/* Top Header Panel (for tabs that are not Home/RideDetails) */}
      {currentTab !== 'home' && currentTab !== 'admin' && !selectedRide && (
        <header className="fixed top-0 inset-x-0 w-full z-45 bg-white/95 backdrop-blur-md border-b border-gray-100 flex justify-between items-center h-16 px-5 max-w-lg mx-auto">
          <div className="font-sans text-xl font-bold text-[#0040a1] tracking-tight flex items-center gap-1">
            <span className="material-symbols-outlined text-[#0040a1] text-2xl font-bold">location_on</span>
            <span>{t.appName}</span>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setCurrentTab('wallet')}
              className="bg-blue-50 hover:bg-blue-100/50 text-[#0040a1] px-2.5 py-1 rounded-lg text-xs font-bold transition-all"
            >
              ₹{walletBalance}
            </button>
            <button 
              onClick={() => handleNavigate('notifications')}
              className="relative w-8 h-8 flex items-center justify-center text-gray-600 rounded-full"
            >
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full border border-white"></span>
              )}
            </button>
          </div>
        </header>
      )}

      {/* Main viewport canvas layout scrolling */}
      <main className={`flex-grow ${currentTab !== 'home' && currentTab !== 'admin' && !selectedRide ? 'pt-16 pb-20' : ''} bg-[#f8f9ff]`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab + (selectedRide ? '_details' : '')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="w-full h-full"
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Sticky Tab Navigation Bar matching mockup spec */}
      {!selectedRide && currentTab !== 'admin' && (
        <nav className="fixed bottom-0 inset-x-0 w-full z-45 rounded-t-2xl bg-white border-t border-gray-100 shadow-[0_-4px_12px_rgba(0,0,0,0.03)] pb-safe max-w-lg mx-auto">
          <div className="flex justify-around items-center h-20 px-2 w-full">
            {/* Tab 1: Home */}
            <button 
              onClick={() => handleNavigate('home')}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                currentTab === 'home' 
                  ? 'text-[#0040a1] font-bold scale-102 bg-blue-50/50 px-3' 
                  : 'text-gray-400 hover:text-[#0040a1]'
              }`}
            >
              <span className={`material-symbols-outlined text-[24px] ${currentTab === 'home' ? 'filled' : ''}`}>home</span>
              <span className="text-[10px] mt-1 font-semibold">{t.home}</span>
            </button>

            {/* Tab 2: Find / Search or Matches/History (If role is driver) */}
            {role === 'passenger' ? (
              <button 
                onClick={() => handleNavigate('search')}
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                  currentTab === 'search' 
                    ? 'text-[#0040a1] font-bold scale-102 bg-blue-50/50 px-3' 
                    : 'text-gray-400 hover:text-[#0040a1]'
                }`}
              >
                <span className="material-symbols-outlined text-[24px]">search</span>
                <span className="text-[10px] mt-1 font-semibold">{t.search}</span>
              </button>
            ) : (
              <button 
                onClick={() => handleNavigate('history')}
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                  currentTab === 'history' 
                    ? 'text-[#006c49] font-bold scale-102 bg-emerald-50/50 px-3' 
                    : 'text-gray-400 hover:text-[#006c49]'
                }`}
              >
                <span className="material-symbols-outlined text-[24px]">history</span>
                <span className="text-[10px] mt-1 font-semibold">{t.history}</span>
              </button>
            )}

            {/* Tab 3: Offer (Large Circle matches UI mockup) */}
            <button 
              onClick={() => handleNavigate('offer')}
              className={`flex flex-col items-center justify-center transition-all ${
                currentTab === 'offer' 
                  ? 'text-[#0040a1] font-bold scale-105 bg-blue-50/60 rounded-full p-2.5 shadow-sm' 
                  : 'text-gray-400 hover:text-[#0040a1]'
              }`}
            >
              <span className="material-symbols-outlined text-[30px]">add_circle</span>
              <span className="text-[10px] mt-0.5 font-bold">{t.offer}</span>
            </button>

            {/* Tab 4: Wallet */}
            <button 
              onClick={() => handleNavigate('wallet')}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                currentTab === 'wallet' 
                  ? 'text-[#0040a1] font-bold scale-102 bg-blue-50/50 px-3' 
                  : 'text-gray-400 hover:text-[#0040a1]'
              }`}
            >
              <span className={`material-symbols-outlined text-[24px] ${currentTab === 'wallet' ? 'filled' : ''}`}>account_balance_wallet</span>
              <span className="text-[10px] mt-1 font-semibold">{t.wallet}</span>
            </button>

            {/* Tab 5: Profile Settings */}
            <button 
              onClick={() => handleNavigate('profile')}
              className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                currentTab === 'profile' 
                  ? 'text-[#0040a1] font-bold scale-102 bg-blue-50/50 px-3' 
                  : 'text-gray-400 hover:text-[#0040a1]'
              }`}
            >
              <span className="material-symbols-outlined text-[24px]">person</span>
              <span className="text-[10px] mt-1 font-semibold">{t.profile}</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
