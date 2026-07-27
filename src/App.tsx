import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { 
  UserProfile, 
  PsychologistOffer, 
  PatientOffer, 
  Chat, 
  Appointment, 
  Notification 
} from './types';
import { 
  initialPsychologists, 
  initialPatients, 
  defaultUserProfile, 
  initialNotifications, 
  initialChats 
} from './data/mockData';

// Component Imports
import AuthPage from './components/auth/AuthPage';
import Dashboard from './components/dashboard/Dashboard';
import SidebarMenu from './components/dashboard/SidebarMenu';
import TutorialModal from './components/dashboard/TutorialModal';
import ProfileEdit from './components/profile/ProfileEdit';
import WalletPage from './components/wallet/WalletPage';
import CalendarVisits from './components/calendar/CalendarVisits';
import ChatPage from './components/chat/ChatPage';
import FaqPage from './components/faq/FaqPage';
import ReviewsPage from './components/reviews/ReviewsPage';
import PsychologistDetail from './components/profile/PsychologistDetail';

export default function App() {
  // Session States
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showTutorial, setShowTutorial] = useState(false);
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const handleToggleDarkMode = () => {
    setIsDarkMode(prev => {
      const next = !prev;
      localStorage.setItem('theme', next ? 'dark' : 'light');
      return next;
    });
  };

  // Core Data States
  const [psychologists, setPsychologists] = useState<PsychologistOffer[]>(() => {
    const saved = localStorage.getItem('wektor_psychologists');
    const parsed = saved ? JSON.parse(saved) : initialPsychologists;
    return parsed.filter((p: any) => p.id !== 'psy-google');
  });
  const [patients, setPatients] = useState<PatientOffer[]>(() => {
    const saved = localStorage.getItem('wektor_patients');
    const parsed = saved ? JSON.parse(saved) : initialPatients;
    return parsed.filter((p: any) => p.id !== 'pat-krzysztof');
  });
  const [chats, setChats] = useState<Chat[]>(() => {
    const saved = localStorage.getItem('wektor_chats');
    const parsed = saved ? JSON.parse(saved) : initialChats;
    return parsed.filter((c: any) => c.id !== 'chat-google' && c.contactId !== 'psy-google');
  });
  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('wektor_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });
  
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('wektor_appointments');
    return saved ? JSON.parse(saved) : [
      {
        id: 'apt-1',
        psychologistId: 'psy-piotr',
        psychologistName: 'Piotr Zieliński',
        patientName: 'Krzysztof Nowak',
        dateTime: '10.07.2026 o 13:00',
        rate: 220,
        privateNote: 'Omówienie celów terapii, radzenie sobie z wyzwaniami w stresie.',
        status: 'Rezerwacja'
      }
    ];
  });

  React.useEffect(() => {
    localStorage.setItem('wektor_psychologists', JSON.stringify(psychologists));
  }, [psychologists]);

  React.useEffect(() => {
    localStorage.setItem('wektor_patients', JSON.stringify(patients));
  }, [patients]);

  React.useEffect(() => {
    localStorage.setItem('wektor_chats', JSON.stringify(chats));
  }, [chats]);

  React.useEffect(() => {
    localStorage.setItem('wektor_notifications', JSON.stringify(notifications));
  }, [notifications]);

  React.useEffect(() => {
    localStorage.setItem('wektor_appointments', JSON.stringify(appointments));
  }, [appointments]);

  const [selectedPsychologist, setSelectedPsychologist] = useState<PsychologistOffer | null>(null);

  // Auth handler
  const handleAuthComplete = (loggedInUser: UserProfile, triggerTutorial: boolean) => {
    setUser(loggedInUser);
    if (triggerTutorial) {
      setShowTutorial(true);
    } else {
      setCurrentTab('dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setShowTutorial(false);
    setCurrentTab('dashboard');
    setSelectedPsychologist(null);
    setSidebarOpen(false);
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setUser(updatedUser);
  };

  // Appointments / slot management for psychologist
  const handleBookSession = (psyId: string, slot: string, note: string) => {
    const psy = psychologists.find(p => p.id === psyId);
    if (!psy || !user) return;

    const price = psy.price;
    const bookingTime = slot;

    // 1. Create & prepend appointment
    const newApt: Appointment = {
      id: `apt-${Date.now()}`,
      psychologistId: psy.id,
      psychologistName: psy.name,
      patientName: `${user.name} ${user.surname}`,
      dateTime: bookingTime,
      rate: price,
      privateNote: note,
      status: 'Rezerwacja'
    };
    setAppointments(prev => [newApt, ...prev]);

    // 2. Immutably update User (deduct balance + add transaction)
    const newTx = {
      id: `tx-book-${Date.now()}`,
      type: 'booking' as const,
      amount: price,
      title: `Rezerwacja sesji u: ${psy.name}`,
      date: new Date().toLocaleDateString('pl-PL')
    };

    setUser(prevUser => {
      if (!prevUser) return null;
      return {
        ...prevUser,
        balance: prevUser.balance - price,
        transactions: [newTx, ...(prevUser.transactions || [])]
      };
    });

    // 3. Immutably update Psychologists array and also selectedPsychologist so UI updates immediately
    setPsychologists(prevPsyList => {
      return prevPsyList.map(p => {
        if (p.id === psyId) {
          const updatedSlots = (p.timeSlots || []).filter(s => s !== bookingTime);
          const updatedPsy = { ...p, timeSlots: updatedSlots };
          setSelectedPsychologist(updatedPsy);
          return updatedPsy;
        }
        return p;
      });
    });

    // 4. Create or update Chat conversation
    setChats(prevChats => {
      const existingChat = prevChats.find(c => c.contactId === psyId);
      if (!existingChat) {
        const newChat: Chat = {
          id: `chat-${Date.now()}`,
          contactId: psy.id,
          contactName: psy.name,
          contactRole: 'Psycholog',
          avatarLetter: psy.avatarLetter,
          lastMessage: `Zarezerwowano nową sesję online na termin ${bookingTime}.`,
          timestamp: 'Teraz',
          messages: [
            {
              id: `msg-${Date.now()}`,
              senderId: 'other',
              text: `Dzień dobry! Otrzymałem Twoją rezerwację na termin ${bookingTime}. Do zobaczenia na sesji!`,
              timestamp: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
            }
          ],
          notes: []
        };
        return [newChat, ...prevChats];
      } else {
        const notificationMessage = {
          id: `msg-${Date.now()}`,
          senderId: 'other' as const,
          text: `Potwierdzam rezerwację nowego spotkania na termin: ${bookingTime}.`,
          timestamp: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
        };
        return prevChats.map(c => {
          if (c.id === existingChat.id) {
            return {
              ...c,
              messages: [...c.messages, notificationMessage],
              lastMessage: notificationMessage.text,
              timestamp: 'Teraz'
            };
          }
          return c;
        });
      }
    });
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments(prevAppointments => {
      const aptToCancel = prevAppointments.find(a => a.id === id);
      if (!aptToCancel) return prevAppointments;

      // Refund coins to patient
      setUser(prevUser => {
        if (!prevUser) return null;
        const refundTx = {
          id: `tx-refund-${Date.now()}`,
          type: 'deposit' as const,
          amount: aptToCancel.rate,
          title: `Zwrot za anulowanie wizyty: ${aptToCancel.psychologistName}`,
          date: new Date().toLocaleDateString('pl-PL')
        };
        return {
          ...prevUser,
          balance: prevUser.balance + aptToCancel.rate,
          transactions: [refundTx, ...(prevUser.transactions || [])]
        };
      });

      // Add back the slot to the psychologist's timeSlots
      setPsychologists(prevPsyList => {
        const updated = prevPsyList.map(psy => {
          if (psy.id === aptToCancel.psychologistId) {
            const existingSlots = psy.timeSlots || [];
            if (!existingSlots.includes(aptToCancel.dateTime)) {
              return {
                ...psy,
                timeSlots: [...existingSlots, aptToCancel.dateTime].sort()
              };
            }
          }
          return psy;
        });
        
        // Also keep selectedPsychologist in sync if we cancel while viewing detail
        if (selectedPsychologist && selectedPsychologist.id === aptToCancel.psychologistId) {
          const matched = updated.find(p => p.id === aptToCancel.psychologistId);
          if (matched) {
            setSelectedPsychologist(matched);
          }
        }
        return updated;
      });

      // Notify user
      setNotifications(prevNotifs => {
        const newNotif: Notification = {
          id: `notif-cancel-${Date.now()}`,
          text: `Anulowano sesję online z dnia ${aptToCancel.dateTime}. Środki zostały zwrócone na Twoje saldo.`,
          date: 'Teraz',
          read: false
        };
        return [newNotif, ...prevNotifs];
      });

      return prevAppointments.filter(a => a.id !== id);
    });
  };

  // Add free slot for psychologist
  const handleAddSlot = (newSlots: string | string[]) => {
    if (!user) return;
    
    const slotsToAdd = Array.isArray(newSlots) ? newSlots : [newSlots];
    
    // Update psychologists list local state
    setPsychologists(prevPsychologists => prevPsychologists.map(psy => {
      if (psy.name.includes(user.name)) {
        const existingSlots = psy.timeSlots || [];
        const uniqueNewSlots = slotsToAdd.filter(slot => !existingSlots.includes(slot));
        return {
          ...psy,
          timeSlots: [...existingSlots, ...uniqueNewSlots]
        };
      }
      return psy;
    }));

    // Add notification
    const slotsText = slotsToAdd.slice(0, 3).join(', ') + (slotsToAdd.length > 3 ? ` i ${slotsToAdd.length - 3} innych` : '');
    const newNotif: Notification = {
      id: `notif-slot-${Date.now()}`,
      text: `Pomyślnie dodano nowe wolne sloty (${slotsToAdd.length}) do Twojego kalendarza: ${slotsText}.`,
      date: 'Teraz',
      read: false
    };
    setNotifications(prevNotifications => [newNotif, ...prevNotifications]);
  };

  const handleRemoveSlot = (slotToRemove: string) => {
    if (!user) return;

    const updated = psychologists.map(psy => {
      if (psy.name.includes(user.name)) {
        return {
          ...psy,
          timeSlots: psy.timeSlots.filter(s => s !== slotToRemove)
        };
      }
      return psy;
    });
    setPsychologists(updated);
  };

  // Find psychologist model matching currently logged-in user if they are a psychologist
  const currentPsychologistProfile = user ? psychologists.find(psy => psy.name.includes(user.name)) || null : null;

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-300 bg-brand-bg dark`}>
      
      {/* Background decorations for extra premium look */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-brand-accent/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-accent/20 rounded-full blur-3xl pointer-events-none" />

      {/* Main viewport frame styled like a sleek phone mockup */}
      <div className="w-full max-w-md h-[840px] bg-brand-card rounded-[38px] shadow-[0_25px_60px_-15px_rgba(20,10,35,0.3)] border-4 border-[#4E3B53]/20 overflow-hidden relative flex flex-col transition-colors duration-300">
        
        {/* Dynamic Island / Sleek phone pill at the top */}
        <div className="absolute top-3.5 left-1/2 transform -translate-x-1/2 w-28 h-6 bg-[#4E3B53] rounded-full z-40 flex items-center justify-center shadow-inner pointer-events-none">
          <div className="w-2.5 h-2.5 rounded-full bg-[#1B1522] ml-auto mr-4 border border-[#3D2F44]/40" />
        </div>

        {/* If user is not logged in yet, display Auth screen */}
        {!user ? (
          <AuthPage onAuthComplete={handleAuthComplete} />
        ) : (
          /* Main active application */
          <div className="flex-1 flex flex-col h-full relative overflow-hidden">
            
            {/* Sidebar navigation drawer */}
            <AnimatePresence>
              {sidebarOpen && (
                <SidebarMenu
                  isOpen={sidebarOpen}
                  onClose={() => setSidebarOpen(false)}
                  user={user}
                  currentTab={currentTab}
                  onSelectTab={(tab) => {
                    setCurrentTab(tab);
                    setSelectedPsychologist(null);
                  }}
                  onLogout={handleLogout}
                  isDarkMode={isDarkMode}
                  onToggleDarkMode={handleToggleDarkMode}
                />
              )}
            </AnimatePresence>

            {/* Stepper Tutorial Modal */}
            <AnimatePresence>
              {showTutorial && (
                <TutorialModal
                  isOpen={showTutorial}
                  onClose={() => setShowTutorial(false)}
                  onComplete={() => {
                    setShowTutorial(false);
                    setCurrentTab('dashboard');
                  }}
                />
              )}
            </AnimatePresence>

            {/* Dynamic content rendering based on current tab state */}
            <div className="flex-1 overflow-hidden h-full">
              {currentTab === 'dashboard' && !selectedPsychologist && (
                <Dashboard
                  user={user}
                  onOpenSidebar={() => setSidebarOpen(true)}
                  psychologists={psychologists}
                  onUpdatePsychologists={setPsychologists}
                  patients={patients}
                  onUpdatePatients={setPatients}
                  chats={chats}
                  onUpdateChats={setChats}
                  onViewChat={() => setCurrentTab('chats')}
                  onSelectPsychologist={(psy) => {
                    setSelectedPsychologist(psy);
                    setCurrentTab('psychologist_detail');
                  }}
                  notifications={notifications}
                  onUpdateNotifications={setNotifications}
                />
              )}

              {currentTab === 'psychologist_detail' && selectedPsychologist && (
                <PsychologistDetail
                  onBack={() => {
                    setSelectedPsychologist(null);
                    setCurrentTab('dashboard');
                  }}
                  psychologist={selectedPsychologist}
                  user={user}
                  onBookSession={handleBookSession}
                />
              )}

              {currentTab === 'profile' && (
                <ProfileEdit
                  onBack={() => setCurrentTab('dashboard')}
                  user={user}
                  onUpdateUser={handleUpdateUser}
                />
              )}

              {currentTab === 'wallet' && (
                <WalletPage
                  onBack={() => setCurrentTab('dashboard')}
                  user={user}
                  onUpdateUser={handleUpdateUser}
                />
              )}

              {currentTab === 'calendar' && (
                <CalendarVisits
                  onBack={() => setCurrentTab('dashboard')}
                  user={user}
                  appointments={appointments}
                  onCancelAppointment={handleCancelAppointment}
                  psychologistProfile={currentPsychologistProfile}
                  onAddSlot={handleAddSlot}
                  onRemoveSlot={handleRemoveSlot}
                />
              )}

              {currentTab === 'chats' && (
                <ChatPage
                  onBack={() => setCurrentTab('dashboard')}
                  chats={chats}
                  onUpdateChats={setChats}
                  user={user}
                />
              )}

              {currentTab === 'faq' && (
                <FaqPage
                  onBack={() => setCurrentTab('dashboard')}
                />
              )}

              {currentTab === 'reviews' && (
                <ReviewsPage
                  onBack={() => setCurrentTab('dashboard')}
                  psychologist={currentPsychologistProfile}
                />
              )}
            </div>

            {/* Bottom Floating Navigation Tab bar as in standard mobile apps */}
            <nav className="h-16 border-t border-brand-border bg-brand-card/90 backdrop-blur-md sticky bottom-0 inset-x-0 z-20 flex items-center justify-around px-2 shrink-0">
              {/* Home / Pulpit */}
              <button
                id="footer_tab_dashboard"
                onClick={() => {
                  setCurrentTab('dashboard');
                  setSelectedPsychologist(null);
                }}
                className={`flex flex-col items-center justify-center space-y-1 transition-all w-16 cursor-pointer ${
                  currentTab === 'dashboard' || currentTab === 'psychologist_detail'
                    ? 'text-brand-accent scale-105 font-bold'
                    : 'text-brand-text-muted/60 hover:text-brand-text'
                }`}
              >
                <span className="text-lg">🏠</span>
                <span className="text-[9px] font-medium uppercase tracking-wider font-display">Pulpit</span>
              </button>

              {/* Calendar / Kalendarz */}
              <button
                id="footer_tab_calendar"
                onClick={() => {
                  setCurrentTab('calendar');
                  setSelectedPsychologist(null);
                }}
                className={`flex flex-col items-center justify-center space-y-1 transition-all w-16 cursor-pointer ${
                  currentTab === 'calendar'
                    ? 'text-brand-accent scale-105 font-bold'
                    : 'text-brand-text-muted/60 hover:text-brand-text'
                }`}
              >
                <span className="text-lg">📅</span>
                <span className="text-[9px] font-medium uppercase tracking-wider font-display">Kalendarz</span>
              </button>

              {/* Chats / Czaty */}
              <button
                id="footer_tab_chats"
                onClick={() => {
                  setCurrentTab('chats');
                  setSelectedPsychologist(null);
                }}
                className={`flex flex-col items-center justify-center space-y-1 transition-all w-16 cursor-pointer relative ${
                  currentTab === 'chats'
                    ? 'text-brand-accent scale-105 font-bold'
                    : 'text-brand-text-muted/60 hover:text-brand-text'
                }`}
              >
                <span className="text-lg">💬</span>
                <span className="text-[9px] font-medium uppercase tracking-wider font-display">Czaty</span>
                
                {/* Micro unread indicator on chat */}
                <span className="absolute top-1 right-3.5 w-1.5 h-1.5 bg-brand-accent rounded-full animate-ping" />
              </button>

              {/* Profile / Profil */}
              <button
                id="footer_tab_profile"
                onClick={() => {
                  setCurrentTab('profile');
                  setSelectedPsychologist(null);
                }}
                className={`flex flex-col items-center justify-center space-y-1 transition-all w-16 cursor-pointer ${
                  currentTab === 'profile'
                    ? 'text-brand-accent scale-105 font-bold'
                    : 'text-brand-text-muted/60 hover:text-brand-text'
                }`}
              >
                <span className="text-lg">👤</span>
                <span className="text-[9px] font-medium uppercase tracking-wider font-display">Profil</span>
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}
