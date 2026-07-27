import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UserProfile, 
  PsychologistOffer, 
  PatientOffer, 
  Chat, 
  Notification, 
  UserRole,
  Gender
} from '../../types';
import { 
  Menu, 
  Bell, 
  Search, 
  SlidersHorizontal, 
  RefreshCw, 
  Star, 
  PlusCircle, 
  MessageSquare, 
  X, 
  Calendar,
  Sparkles,
  ChevronRight,
  Heart,
  UserCheck,
  Check
} from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  onOpenSidebar: () => void;
  psychologists: PsychologistOffer[];
  onUpdatePsychologists: (updated: PsychologistOffer[]) => void;
  patients: PatientOffer[];
  onUpdatePatients: (updated: PatientOffer[]) => void;
  chats: Chat[];
  onUpdateChats: (updatedChats: Chat[]) => void;
  onViewChat: () => void;
  onSelectPsychologist: (psy: PsychologistOffer) => void;
  notifications: Notification[];
  onUpdateNotifications: (updated: Notification[]) => void;
}

export default function Dashboard({
  user,
  onOpenSidebar,
  psychologists,
  onUpdatePsychologists,
  patients,
  onUpdatePatients,
  chats,
  onUpdateChats,
  onViewChat,
  onSelectPsychologist,
  notifications,
  onUpdateNotifications
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'psychologist' | 'patient' | 'my_offer'>('psychologist');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [refreshSpinning, setRefreshSpinning] = useState(false);
  const [publishToast, setPublishToast] = useState('');

  // Filter parameters
  const [maxPrice, setMaxPrice] = useState<number>(300);
  const [minRating, setMinRating] = useState<number>(0);
  const [selectedTag, setSelectedTag] = useState<string>('Wszystkie');

  // Form states for posting an offer
  const [offerName, setOfferName] = useState(`${user.name} ${user.surname}`);
  const [offerAge, setOfferAge] = useState(user.age.toString());
  const [offerGender, setOfferGender] = useState<Gender>(user.gender);
  const [offerPrice, setOfferPrice] = useState(user.role === 'Psycholog' ? '220' : '60');
  const [offerDescription, setOfferDescription] = useState('');
  const [offerTagsString, setOfferTagsString] = useState('Kryzysy, Rodzina');

  useEffect(() => {
    if (showOfferModal) {
      setOfferName(`${user.name} ${user.surname}`);
      setOfferAge(user.age.toString());
      setOfferGender(user.gender);
      setOfferPrice(user.role === 'Psycholog' ? user.defaultPrice.toString() : '60');
      if (user.specializations && user.specializations.length > 0) {
        setOfferTagsString(user.specializations.join(', '));
      } else {
        setOfferTagsString('Kryzysy, Rodzina');
      }
    }
  }, [showOfferModal, user]);

  const isPsychologist = user.role === 'Psycholog' || user.role === 'Student';
  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  // Distinct tags collected from psychologists
  const allAvailableTags = ['Wszystkie', 'Uzależnienia', 'Rodzina', 'Kryzysy', 'Depresja', 'Stres', 'Motywacja'];

  const handleRefresh = () => {
    setRefreshSpinning(true);
    // Reset all queries and filters
    setSearchQuery('');
    setMaxPrice(300);
    setMinRating(0);
    setSelectedTag('Wszystkie');
    setTimeout(() => {
      setRefreshSpinning(false);
    }, 800);
  };

  const handlePostOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerDescription.trim()) return;

    if (isPsychologist) {
      // Check if psychologist already has an active offer
      const existingIndex = psychologists.findIndex(psy => psy.name.toLowerCase() === `${user.name} ${user.surname}`.toLowerCase());
      if (existingIndex !== -1) {
        const updatedPsychologists = [...psychologists];
        updatedPsychologists[existingIndex] = {
          ...updatedPsychologists[existingIndex],
          name: `${user.name} ${user.surname}`,
          title: user.role === 'Student' ? 'Student Psychologii' : 'Certyfikowany Psychoterapeuta',
          price: user.defaultPrice || 100,
          age: user.age,
          tags: offerTagsString.split(',').map(t => t.trim()).filter(Boolean),
          bio: offerDescription,
          avatarLetter: user.name.charAt(0).toUpperCase()
        };
        onUpdatePsychologists(updatedPsychologists);
        setPublishToast('Twoja oferta została zaktualizowana i opublikowana! 🚀');
      } else {
        // Create new Psychologist Offer
        const newPsyOffer: PsychologistOffer = {
          id: `psy-${Date.now()}`,
          name: `${user.name} ${user.surname}`,
          title: user.role === 'Student' ? 'Student Psychologii' : 'Certyfikowany Psychoterapeuta',
          rating: 0.0,
          ratingCount: 0,
          price: user.defaultPrice || 100,
          age: user.age,
          tags: offerTagsString.split(',').map(t => t.trim()).filter(Boolean),
          bio: offerDescription,
          specializations: user.role === 'Student' ? ['Wsparcie emocjonalne'] : ['Psychoterapia', 'Psychologia par'],
          diplomas: [
            {
              name: 'Dyplom_Zweryfikowany.pdf',
              verificationStatus: 'Certyfikat_Zweryfikowany_Przez_Wektor'
            }
          ],
          timeSlots: ['18.07.2026 o 14:00', '19.07.2026 o 10:00'],
          reviews: [],
          avatarLetter: user.name.charAt(0).toUpperCase()
        };
        onUpdatePsychologists([newPsyOffer, ...psychologists]);
        setPublishToast('Twoja oferta została pomyślnie opublikowana! 🚀');
      }
    } else {
      // Check if patient already has an active offer
      const existingIndex = patients.findIndex(pat => pat.name.toLowerCase() === user.name.toLowerCase());
      if (existingIndex !== -1) {
        const updatedPatients = [...patients];
        updatedPatients[existingIndex] = {
          ...updatedPatients[existingIndex],
          name: user.name,
          age: user.age,
          gender: user.gender,
          description: offerDescription,
        };
        onUpdatePatients(updatedPatients);
        setPublishToast('Twoje zgłoszenie pomocowe zostało zaktualizowane! 🚀');
      } else {
        // Create new Patient Offer
        const newPatOffer: PatientOffer = {
          id: `pat-${Date.now()}`,
          name: user.name, // only first name is also fine, but using user.name is standard
          age: user.age,
          gender: user.gender,
          title: 'Klient / Pacjent',
          description: offerDescription,
          date: new Date().toLocaleDateString('pl-PL'),
          avatarLetter: user.name.charAt(0).toUpperCase(),
          views: 124,
          responses: 3
        };
        onUpdatePatients([newPatOffer, ...patients]);
        setPublishToast('Twoje zgłoszenie pomocowe zostało pomyślnie opublikowane! 🚀');
      }
    }

    // Add notification
    const newNotif: Notification = {
      id: `notif-add-${Date.now()}`,
      text: `Twoja oferta została pomyślnie opublikowana w Wektor!`,
      date: 'Teraz',
      read: false
    };
    onUpdateNotifications([newNotif, ...notifications]);

    setShowOfferModal(false);
    setOfferDescription('');

    setTimeout(() => {
      setPublishToast('');
    }, 3000);
  };

  const handleMarkAllNotificationsRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    onUpdateNotifications(updated);
  };

  const handleStartChatWithPatient = (patient: PatientOffer) => {
    // Check if chat already exists
    const existingChat = chats.find(c => c.contactId === patient.id);
    if (!existingChat) {
      const newChat: Chat = {
        id: `chat-${Date.now()}`,
        contactId: patient.id,
        contactName: patient.name,
        contactRole: 'Pacjent',
        avatarLetter: patient.avatarLetter,
        lastMessage: 'Dzień dobry, zauważyłem Twoje zgłoszenie pomocowe. Chętnie porozmawiam.',
        timestamp: 'Teraz',
        messages: [
          {
            id: `msg-${Date.now()}`,
            senderId: 'user',
            text: `Dzień dobry, zauważyłem Twoje zgłoszenie pomocowe: "${patient.description}". Chętnie porozmawiam i pomogę.`,
            timestamp: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
          }
        ],
        notes: []
      };
      onUpdateChats([newChat, ...chats]);
    }
    // Navigate immediately to Chat page!
    onViewChat();
  };

  // Filter psychologists
  const filteredPsychologists = psychologists.filter(psy => {
    // Exclude logged-in user's own psychologist offer from general search list
    const isOwnOffer = psy.name.toLowerCase() === `${user.name} ${user.surname}`.toLowerCase();
    if (isOwnOffer) return false;

    const matchesSearch = psy.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          psy.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          psy.bio.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesPrice = psy.price <= maxPrice;
    const matchesRating = psy.rating >= minRating;
    const matchesTag = selectedTag === 'Wszystkie' || psy.tags.includes(selectedTag);

    return matchesSearch && matchesPrice && matchesRating && matchesTag;
  });

  // Filter patients
  const filteredPatients = patients.filter(pat => {
    // Exclude logged-in user's own patient offer from general search list
    const isOwnOffer = pat.name.toLowerCase() === user.name.toLowerCase();
    if (isOwnOffer) return false;

    const matchesSearch = pat.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          pat.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="flex flex-col h-full bg-brand-bg text-brand-text max-w-md mx-auto relative font-sans">
      {/* Toast publication confirmation */}
      <AnimatePresence>
        {publishToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute top-[76px] left-6 right-6 z-50 bg-brand-accent/95 backdrop-blur-md text-brand-dark px-4.5 py-3.5 rounded-2xl font-display font-bold text-xs shadow-2xl flex items-center justify-between"
          >
            <div className="flex items-center space-x-2.5">
              <div className="w-5 h-5 rounded-full bg-brand-dark text-brand-accent flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <span>{publishToast}</span>
            </div>
            <button onClick={() => setPublishToast('')} className="p-1 -mr-1 hover:bg-brand-dark/10 rounded-lg text-brand-dark/70">
              <X className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* 1. TOP HEADER */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-brand-border bg-brand-bg/90 backdrop-blur-md sticky top-0 z-20">
        <div className="flex items-center space-x-3">
          {/* Burger menu with trigger */}
          <button 
            id="header_menu_btn"
            onClick={onOpenSidebar}
            className="p-2 -ml-2 rounded-xl hover:bg-brand-card text-brand-text transition-colors relative"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div>
            <span className="text-[10px] tracking-widest text-brand-accent uppercase font-mono font-bold block leading-none">Wektor</span>
            <span className="font-display font-bold text-base text-brand-text">Pulpit Główny</span>
          </div>
        </div>

        {/* Icons container */}
        <div className="flex items-center space-x-2">
          {/* Notifications Trigger */}
          <button
            id="bell_icon"
            onClick={() => {
              setShowNotificationCenter(!showNotificationCenter);
              if (showNotificationCenter) handleMarkAllNotificationsRead();
            }}
            className="p-2.5 rounded-xl hover:bg-brand-card text-brand-text transition-all relative cursor-pointer"
          >
            <Bell className="w-5.5 h-5.5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-brand-accent text-brand-dark text-[9px] font-mono font-black px-1.5 py-0.5 rounded-full ring-2 ring-brand-bg">
                {unreadNotificationsCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* NOTIFICATION CENTER DROPDOWN OVERLAY */}
      <AnimatePresence>
        {showNotificationCenter && (
          <div className="absolute top-[68px] inset-x-6 z-30">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-brand-card border border-brand-border rounded-2xl p-4 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between border-b border-brand-border/40 pb-2">
                <span className="text-xs font-mono font-bold text-brand-text-muted uppercase tracking-wider">Powiadomienia ({unreadNotificationsCount})</span>
                <button
                  id="notif_clear_btn"
                  onClick={handleMarkAllNotificationsRead}
                  className="text-[10px] font-bold text-brand-accent hover:underline"
                >
                  Oznacz jako przeczytane
                </button>
              </div>

              <div className="space-y-2 max-h-[220px] overflow-y-auto">
                {notifications.map((notif) => (
                  <div 
                    key={notif.id}
                    className={`p-3 rounded-xl border transition-colors ${
                      notif.read ? 'bg-brand-bg/20 border-brand-border/40' : 'bg-brand-accent/5 border-brand-accent/20'
                    }`}
                  >
                    <p className="text-xs text-brand-text leading-relaxed">{notif.text}</p>
                    <span className="text-[9px] text-brand-text-muted/60 mt-1 block font-mono">{notif.date}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 pb-24">
        
        {/* ROLE INDICATOR GREETING */}
        <div className="flex items-center justify-between p-4 bg-brand-card dark:bg-brand-card/30 border border-brand-border/40 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
          <div className="space-y-0.5">
            <h3 className="text-xs font-semibold text-brand-text-muted">Witaj z powrotem,</h3>
            <h2 className="font-display font-extrabold text-sm text-brand-text flex items-center space-x-1.5">
              <span>{user.name} {user.surname}</span>
              <span>👋</span>
            </h2>
          </div>
          <span className="px-3 py-1 bg-brand-accent/15 border border-brand-accent/30 rounded-xl text-[10px] font-mono font-bold tracking-wider text-brand-accent uppercase">
            {user.role}
          </span>
        </div>

        {/* 2. TABS FOR SEARCH SELECTION (Role-based!) */}
        <div className="bg-brand-card border border-brand-border p-1 rounded-2xl grid grid-cols-2 shadow-sm shrink-0">
          <button
            id="tab_search_psychologist"
            onClick={() => setActiveTab('psychologist')}
            className={`py-3.5 rounded-xl text-center font-display font-bold text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
              activeTab === 'psychologist'
                ? 'bg-brand-accent text-[#4E3B53] shadow-md'
                : 'text-brand-text-muted hover:text-[#FFFFFF]'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Szukaj Psychologa</span>
          </button>
 
           {isPsychologist ? (
            <button
              id="tab_search_patient"
              onClick={() => {
                setActiveTab('patient');
              }}
              className={`py-3.5 rounded-xl text-center font-display font-bold text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                activeTab === 'patient'
                  ? 'bg-brand-accent text-[#4E3B53] shadow-md'
                  : 'text-brand-text-muted hover:text-[#FFFFFF]'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Szukaj Pacjenta</span>
            </button>
          ) : (
            <button
              id="tab_my_offer_patient"
              onClick={() => {
                setActiveTab('my_offer');
              }}
              className={`py-3.5 rounded-xl text-center font-display font-bold text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                activeTab === 'my_offer'
                  ? 'bg-brand-accent text-[#4E3B53] shadow-md'
                  : 'text-brand-text-muted hover:text-[#FFFFFF]'
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>Moja Oferta</span>
            </button>
          )}
        </div>
 
        {/* 3. POST OFFER BUTTON ("Napisz ofertę 📝") */}
        <button
          id="napisz-oferte"
          onClick={() => setShowOfferModal(true)}
          className="w-full py-4 bg-brand-accent hover:bg-brand-accent-hover text-[#4E3B53] font-display font-bold text-center text-sm rounded-2xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center space-x-2 shadow-[0_8px_20px_rgba(239,237,246,0.25)] border border-brand-border cursor-pointer"
        >
          <PlusCircle className="w-4.5 h-4.5 stroke-[2.5]" />
          <span>Napisz ofertę 📝</span>
        </button>

        {/* 4. SEARCH, FILTER & REFRESH ROW */}
        {activeTab !== 'my_offer' && (
          <div className="flex items-center space-x-2 shrink-0">
            <div className="relative flex-grow">
              <Search className="w-4 h-4 text-brand-text-muted/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="dashboard_search_input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={activeTab === 'psychologist' ? 'Szukaj po nazwisku lub tagu...' : 'Szukaj w zgłoszeniach...'}
                className="w-full p-3.5 pl-10.5 bg-brand-card border border-brand-border rounded-xl text-brand-text text-xs focus:border-brand-accent focus:outline-none placeholder:text-brand-text-muted/40"
              />
            </div>

            {/* Filter button */}
            {activeTab === 'psychologist' && (
              <button
                id="filter_btn"
                onClick={() => setShowFilters(!showFilters)}
                className={`p-3 border rounded-xl transition-all cursor-pointer ${
                  showFilters || selectedTag !== 'Wszystkie' || minRating > 0 || maxPrice < 300
                    ? 'border-brand-accent text-brand-accent bg-brand-accent/5'
                    : 'border-brand-border text-brand-text-muted hover:text-brand-text bg-brand-card/50'
                }`}
              >
                <SlidersHorizontal className="w-4.5 h-4.5" />
              </button>
            )}

            {/* Refresh button */}
            <button
              id="refresh_btn"
              onClick={handleRefresh}
              className="p-3 border border-brand-border hover:border-brand-text rounded-xl text-brand-text-muted hover:text-brand-text bg-brand-card/50 transition-all cursor-pointer"
            >
              <RefreshCw className={`w-4.5 h-4.5 ${refreshSpinning ? 'animate-spin text-brand-accent' : ''}`} />
            </button>
          </div>
        )}

        {/* FILTER SELECTOR DROPDOWN PANEL */}
        <AnimatePresence>
          {showFilters && activeTab === 'psychologist' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="p-4 bg-brand-card border border-brand-border rounded-2xl space-y-4 shadow-inner"
            >
              {/* Specialization tags filter */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-text-muted">Filtruj wg Tagi</span>
                <div className="flex flex-wrap gap-1.5">
                  {allAvailableTags.map(tag => (
                    <button
                      id={`tag_filter_${tag}`}
                      key={tag}
                      onClick={() => setSelectedTag(tag)}
                      className={`px-2.5 py-1 text-[10px] font-mono font-bold rounded-lg uppercase tracking-wider border transition-all ${
                        selectedTag === tag
                          ? 'bg-brand-accent border-brand-accent text-[#4E3B53]'
                          : 'bg-brand-bg border-brand-border text-brand-text-muted hover:text-brand-text'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-1">
                {/* Max Price Slider */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-mono font-bold text-brand-text-muted uppercase">
                    <span>Maks Cena</span>
                    <span className="text-brand-accent font-bold">{maxPrice} WKT</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="300"
                    step="10"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                    className="w-full accent-brand-accent cursor-pointer"
                  />
                </div>

                {/* Min Rating choice */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-text-muted block">Min Ocena</span>
                  <div className="flex space-x-1.5">
                    {[0, 4.0, 4.5].map(val => (
                      <button
                        id={`rating_filter_${val}`}
                        key={val}
                        onClick={() => setMinRating(val)}
                        className={`flex-1 py-1 text-center font-mono text-[10px] font-bold border rounded-lg transition-all ${
                          minRating === val
                            ? 'bg-brand-accent border-brand-accent text-[#4E3B53]'
                            : 'bg-brand-bg border-brand-border text-brand-text-muted hover:text-brand-text'
                        }`}
                      >
                        {val === 0 ? 'Wszystkie' : `★ ${val}`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 5. MAIN CONTENT LISTINGS */}
        <div className="space-y-3 pt-2">
          
          {/* TAB: Psychologist Listings */}
          {activeTab === 'psychologist' && (
            filteredPsychologists.length === 0 ? (
              <div className="p-12 text-center text-xs text-brand-text-muted italic border border-brand-border border-dashed rounded-2xl">
                Brak pasujących ofert psychologów. Zresetuj filtry klikając Odśwież ↺
              </div>
            ) : (
              filteredPsychologists.map((psy) => (
                <div 
                  key={psy.id}
                  onClick={() => onSelectPsychologist(psy)}
                  className="p-4 bg-brand-card dark:bg-brand-card/30 border border-brand-border/40 hover:border-brand-accent/60 rounded-2xl space-y-3.5 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.06)] cursor-pointer relative overflow-hidden"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3.5">
                      {/* Avatar circle */}
                      <div className="w-11 h-11 rounded-full bg-brand-accent/15 border border-brand-accent/20 text-brand-accent font-display font-bold text-base flex items-center justify-center shrink-0">
                        {psy.avatarLetter}
                      </div>

                      <div className="min-w-0">
                        <h4 className="font-display font-bold text-sm text-brand-text leading-tight flex items-center space-x-1">
                          <span>{psy.name}</span>
                          <span className="text-xs">✔️</span>
                        </h4>
                        <span className="text-[10px] text-brand-accent font-bold uppercase tracking-wider">{psy.title}</span>
                      </div>
                    </div>

                    {/* Pricing badge */}
                    <div className="text-right">
                      <span className="text-xs font-mono font-extrabold text-brand-text block">{psy.price} WKT</span>
                      <span className="text-[9px] text-brand-text-muted font-mono">za godzinę</span>
                    </div>
                  </div>

                  {/* Rating & age indicators */}
                  <div className="flex items-center space-x-3 text-[10px] text-brand-text-muted/80 font-mono">
                    <span className="flex items-center text-yellow-400 font-bold">
                      ★ {psy.rating > 0 ? psy.rating.toFixed(1) : 'Brak Ocen'}
                    </span>
                    <span>•</span>
                    <span>{psy.age} lat</span>
                    <span>•</span>
                    <span className="text-brand-text font-medium">{psy.timeSlots.length} wolne terminy</span>
                  </div>

                  {/* Snippet profile text */}
                  <p className="text-xs text-brand-text-muted leading-relaxed line-clamp-2 italic">
                    "{psy.bio}"
                  </p>

                  {/* Tags badges */}
                  <div className="flex flex-wrap gap-1">
                    {psy.tags.map(t => (
                      <span key={t} className="px-2 py-0.5 text-[9px] font-mono font-bold tracking-wider uppercase bg-brand-card border border-brand-border/80 rounded-md text-brand-text-muted/80">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Direct details arrow */}
                  <div className="flex items-center justify-end text-[10px] font-bold text-brand-accent space-x-0.5 pt-1">
                    <span>Zobacz ofertę i kalendarz</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))
            )
          )}

          {/* TAB: Patient Listings (Psychologist only!) */}
          {activeTab === 'patient' && isPsychologist && (
            filteredPatients.length === 0 ? (
              <div className="p-12 text-center text-xs text-brand-text-muted italic border border-brand-border border-dashed rounded-2xl">
                Brak pasujących zgłoszeń pacjentów.
              </div>
            ) : (
              filteredPatients.map((pat) => (
                <div 
                  key={pat.id}
                  className="p-4 bg-brand-card dark:bg-brand-card/30 border border-brand-border/40 rounded-2xl space-y-3 shadow-[0_8px_30px_rgba(0,0,0,0.06)] relative overflow-hidden"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      {/* Avatar letter */}
                      <div className="w-10 h-10 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent font-display font-bold text-xs flex items-center justify-center shrink-0">
                        {pat.avatarLetter}
                      </div>

                      <div>
                        <h4 className="font-bold text-xs text-brand-text flex items-center space-x-1.5">
                          <span>{pat.name}, {pat.age} lat</span>
                        </h4>
                        <p className="text-[10px] text-brand-text-muted font-mono">{pat.gender}</p>
                      </div>
                    </div>

                    <span className="text-[9px] text-brand-text-muted font-mono">{pat.date}</span>
                  </div>

                  <p className="text-xs text-brand-text-muted leading-relaxed italic bg-white/50 p-3 border border-brand-border/40 rounded-xl">
                    "{pat.description}"
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[9px] uppercase font-mono font-bold text-brand-accent/70 tracking-wider">
                      {pat.title}
                    </span>

                    {/* Start Conversation with patient */}
                    <button
                      id={`chat_with_patient_${pat.id}`}
                      onClick={() => handleStartChatWithPatient(pat)}
                      className="px-3 py-1.5 rounded-lg bg-brand-accent text-[#4E3B53] font-display font-bold text-[10px] hover:bg-brand-accent-hover transition-all flex items-center space-x-1 cursor-pointer"
                    >
                      <MessageSquare className="w-3 h-3" />
                      <span>Napisz wiadomość</span>
                    </button>
                  </div>
                </div>
              ))
            )
          )}

          {/* TAB: My Offer (Patient only!) */}
          {activeTab === 'my_offer' && !isPsychologist && (() => {
            const myOffer = patients.find(pat => pat.name.toLowerCase() === user.name.toLowerCase());
            if (myOffer) {
              return (
                <div className="space-y-4">
                  {/* Metrics Cards */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="p-4 bg-brand-card/80 border border-brand-border rounded-2xl flex flex-col items-center justify-center text-center shadow-sm space-y-1 transition-all">
                      <div className="p-2 bg-brand-accent/10 text-brand-accent rounded-xl">
                        <Search className="w-5 h-5" />
                      </div>
                      <span className="text-xl font-mono font-black text-brand-text">
                        {myOffer.views ?? 124}
                      </span>
                      <span className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider">
                        Wyświetlenia
                      </span>
                    </div>

                    <div className="p-4 bg-brand-card/80 border border-brand-border rounded-2xl flex flex-col items-center justify-center text-center shadow-sm space-y-1 transition-all">
                      <div className="p-2 bg-brand-accent/10 text-brand-accent rounded-xl">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <span className="text-xl font-mono font-black text-brand-text">
                        {myOffer.responses ?? 3}
                      </span>
                      <span className="text-[10px] font-bold text-brand-text-muted uppercase tracking-wider">
                        Kontakty
                      </span>
                    </div>
                  </div>

                  {/* Offer Details Card */}
                  <div className="p-5 bg-brand-card dark:bg-brand-card/30 border border-brand-border/40 rounded-2xl space-y-4 shadow-[0_8px_30px_rgba(0,0,0,0.06)] relative overflow-hidden transition-all">
                    <div className="absolute top-4 right-4">
                      <span className="px-2.5 py-1 bg-green-500/10 border border-green-500/30 text-green-500 text-[9px] font-mono font-bold uppercase rounded-lg">
                        Aktywna
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-brand-text-muted">Tytuł Zgłoszenia</span>
                      <h4 className="font-display font-bold text-sm text-brand-text">{myOffer.title}</h4>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-brand-text-muted">Opis Wyzwania</span>
                      <p className="text-xs text-brand-text-muted leading-relaxed italic bg-white/50 p-3.5 border border-brand-border/40 rounded-xl">
                        "{myOffer.description}"
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-[10px] font-mono text-brand-text-muted pt-2.5 border-t border-brand-border/40">
                      <div>
                        <span className="block text-[8px] uppercase tracking-wider text-brand-text-muted/60">Wiek i Płeć</span>
                        <span className="font-semibold text-brand-text">{myOffer.age} lat • {myOffer.gender}</span>
                      </div>
                      <div>
                        <span className="block text-[8px] uppercase tracking-wider text-brand-text-muted/60">Data publikacji</span>
                        <span className="font-semibold text-brand-text">{myOffer.date}</span>
                      </div>
                    </div>

                    <div className="flex gap-2.5 pt-2">
                      <button
                        id="edit_my_offer_btn"
                        onClick={() => {
                          setOfferName(`${user.name} ${user.surname}`);
                          setOfferAge(myOffer.age.toString());
                          setOfferGender(myOffer.gender);
                          setOfferDescription(myOffer.description);
                          setShowOfferModal(true);
                        }}
                        className="flex-1 py-3 px-4 bg-brand-accent/10 hover:bg-brand-accent/20 border border-brand-accent/20 text-brand-accent font-display font-bold text-xs rounded-xl transition-all cursor-pointer text-center"
                      >
                        Edytuj Opis
                      </button>
                      <button
                        id="delete_my_offer_btn"
                        onClick={() => {
                          const updated = patients.filter(p => p.id !== myOffer.id);
                          onUpdatePatients(updated);
                          const newNotif: Notification = {
                            id: `notif-del-${Date.now()}`,
                            text: `Twoja oferta została usunięta.`,
                            date: 'Teraz',
                            read: false
                          };
                          onUpdateNotifications([newNotif, ...notifications]);
                        }}
                        className="py-3 px-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-500 font-display font-bold text-xs rounded-xl transition-all cursor-pointer text-center"
                      >
                        Usuń
                      </button>
                    </div>
                  </div>
                </div>
              );
            } else {
              return (
                <div className="p-6 bg-brand-card border border-brand-border border-dashed rounded-2xl text-center space-y-4 py-8">
                  <div className="w-12 h-12 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto text-brand-accent">
                    <PlusCircle className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-sm text-brand-text">Brak aktywnej oferty</h4>
                    <p className="text-xs text-brand-text-muted leading-relaxed max-w-xs mx-auto">
                      Nie opublikowałeś jeszcze żadnego zgłoszenia. Dodaj swoją ofertę, aby certyfikowani specjaliści mogli skontaktować się z Tobą bezpośrednio.
                    </p>
                  </div>
                  <button
                    id="create_first_offer_btn"
                    onClick={() => {
                      setOfferName(`${user.name} ${user.surname}`);
                      setOfferAge(user.age.toString());
                      setOfferGender(user.gender);
                      setOfferDescription('');
                      setShowOfferModal(true);
                    }}
                    className="px-4 py-2.5 bg-brand-accent text-brand-dark font-display font-bold text-xs rounded-xl hover:bg-brand-accent-hover transition-all cursor-pointer"
                  >
                    Dodaj zgłoszenie pomocowe
                  </button>
                </div>
              );
            }
          })()}
        </div>
      </div>

      {/* MODAL: POST OFFER ("Napisz ofertę 📝") */}
      <AnimatePresence>
        {showOfferModal && (
          <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-full bg-brand-card border-t border-brand-border rounded-t-[32px] p-6 pb-8 space-y-4 shadow-2xl max-h-[90%] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-2 border-b border-brand-border/40 shrink-0">
                <div className="space-y-0.5">
                  <h3 className="font-display font-bold text-base text-brand-text">Napisz nową ofertę 📝</h3>
                  <p className="text-xs text-brand-text-muted">
                    {isPsychologist ? 'Dodaj swoje zgłoszenie do bazy psychologów.' : 'Napisz zgłoszenie pomocowe do bazy pacjentów.'}
                  </p>
                </div>
                <button
                  id="close_offer_modal_btn"
                  onClick={() => setShowOfferModal(false)}
                  className="p-1.5 rounded-full hover:bg-brand-bg text-brand-text-muted hover:text-brand-text"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handlePostOffer} className="space-y-3.5">
                {/* UNEDITABLE PROFILE INFORMATION CARD (takes up about 1/3 of the modal screen space) */}
                <div className="bg-brand-bg/50 border border-brand-border/60 rounded-2xl p-4 space-y-3 shrink-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold tracking-wider text-brand-accent uppercase flex items-center space-x-1">
                      <span>Dane Profilowe (Tylko do odczytu)</span>
                    </span>
                    <span className="text-[10px] text-brand-text-muted/60 bg-brand-border/30 px-2 py-0.5 rounded-full font-mono flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-brand-accent rounded-full animate-pulse" />
                      Zsynchronizowano
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                    <div>
                      <span className="text-brand-text-muted/70 block text-[9px] uppercase tracking-tight font-semibold">Imię i Nazwisko</span>
                      <span className="font-semibold text-brand-text">{user.name} {user.surname}</span>
                    </div>
                    <div>
                      <span className="text-brand-text-muted/70 block text-[9px] uppercase tracking-tight font-semibold">Rola konta</span>
                      <span className="font-semibold text-brand-accent">{user.role}</span>
                    </div>
                    <div>
                      <span className="text-brand-text-muted/70 block text-[9px] uppercase tracking-tight font-semibold">Twój Wiek</span>
                      <span className="font-semibold text-brand-text">{user.age} lat</span>
                    </div>
                    <div>
                      <span className="text-brand-text-muted/70 block text-[9px] uppercase tracking-tight font-semibold">Płeć</span>
                      <span className="font-semibold text-brand-text">{user.gender}</span>
                    </div>
                    <div className="col-span-2 border-t border-brand-border/30 pt-2 grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-brand-text-muted/70 block text-[9px] uppercase tracking-tight font-semibold">E-mail kontaktowy</span>
                        <span className="font-semibold text-brand-text truncate block">{user.email || 'brak'}</span>
                      </div>
                      <div>
                        <span className="text-brand-text-muted/70 block text-[9px] uppercase tracking-tight font-semibold">
                          {isPsychologist ? 'Stawka sesji (z profilu)' : 'Telefon kontaktowy'}
                        </span>
                        <span className="font-semibold text-brand-text font-mono">
                          {isPsychologist ? `${user.defaultPrice} WKT / h` : (user.phone || 'brak')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tags (Psychologist only) */}
                {isPsychologist && (
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-brand-text-muted ml-1">Wpisz tagi / specjalizacje (rozdziel przecinkami)</label>
                    <input
                      id="offer_tags_input"
                      type="text"
                      value={offerTagsString}
                      onChange={(e) => setOfferTagsString(e.target.value)}
                      className="w-full p-3 bg-brand-bg border border-brand-border rounded-xl text-brand-text text-xs focus:border-brand-accent focus:outline-none"
                    />
                  </div>
                )}

                {/* Offer description text */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-brand-text-muted ml-1">
                    {isPsychologist ? 'Opisz swoją ofertę terapeutyczną i podejście' : 'Opisz swoje wyzwanie emocjonalne / w czym szukasz pomocy'}
                  </label>
                  <textarea
                    id="offer_desc_textarea"
                    rows={4}
                    value={offerDescription}
                    onChange={(e) => setOfferDescription(e.target.value)}
                    placeholder={isPsychologist ? 'Np. Posiadam 5 lat doświadczenia w nurcie CBT...' : 'Np. Zmagam się z lękiem przed wystąpieniami i szukam kogoś kto pomoże...'}
                    className="w-full p-3 bg-brand-bg border border-brand-border rounded-xl text-brand-text text-xs focus:border-brand-accent focus:outline-none resize-none placeholder:text-brand-text-muted/40"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    id="offer_cancel_btn"
                    type="button"
                    onClick={() => setShowOfferModal(false)}
                    className="flex-1 py-3 px-4 rounded-xl border border-brand-border bg-transparent text-brand-text-muted font-display font-semibold text-xs hover:bg-brand-bg transition-colors"
                  >
                    Anuluj
                  </button>
                  <button
                    id="offer_submit_btn"
                    type="submit"
                    className="flex-1 py-3 px-4 rounded-xl bg-brand-accent text-brand-dark font-display font-bold text-xs hover:bg-brand-accent-hover transition-all"
                  >
                    Publikuj Ofertę
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
