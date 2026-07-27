import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PsychologistOffer, UserProfile, Appointment, Chat } from '../../types';
import { ArrowLeft, Star, Clock, FileText, CheckCircle2, Shield, Calendar, AlertCircle } from 'lucide-react';

interface PsychologistDetailProps {
  onBack: () => void;
  psychologist: PsychologistOffer;
  user: UserProfile;
  onBookSession: (psyId: string, slot: string, note: string) => void;
}

export default function PsychologistDetail({
  onBack,
  psychologist,
  user,
  onBookSession
}: PsychologistDetailProps) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [bookingNote, setBookingNote] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleBookSession = () => {
    if (!selectedSlot) {
      setErrorMsg('Wybierz wolny termin sesji!');
      setTimeout(() => setErrorMsg(''), 3000);
      return;
    }

    if (user.balance < psychologist.price) {
      setErrorMsg('Niewystarczający balans! Doładuj swój Portfel monet WKT.');
      setTimeout(() => setErrorMsg(''), 4000);
      return;
    }

    onBookSession(psychologist.id, selectedSlot, bookingNote);

    setSelectedSlot(null);
    setBookingNote('');
    setSuccessMsg('Rezerwacja przebiegła pomyślnie! Do zobaczenia! 🎉');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="flex flex-col h-full bg-brand-bg text-brand-text max-w-md mx-auto relative font-sans">
      {/* Header */}
      <div className="flex items-center px-6 py-5 border-b border-brand-border bg-brand-bg/80 backdrop-blur-md sticky top-0 z-10">
        <button 
          id="psych_detail_back_btn"
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-brand-card text-brand-text transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="ml-3 font-display font-bold text-lg text-brand-text">Profil Specjalisty</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 pb-24">
        
        {/* Success / Error Toast alert overlay */}
        <AnimatePresence>
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-green-500 text-brand-dark px-4 py-3.5 rounded-2xl font-display font-bold text-center text-xs shadow-xl flex items-center justify-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </motion.div>
          )}

          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-red-500 text-white px-4 py-3.5 rounded-2xl font-display font-semibold text-center text-xs shadow-xl flex items-center justify-center space-x-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Basic Header Card */}
        <div className="p-5 bg-brand-card border border-brand-border rounded-3xl flex items-start space-x-4 shadow-xl">
          {/* Avatar circle */}
          <div className="w-16 h-16 rounded-full bg-brand-accent/20 border border-brand-accent/30 text-brand-accent font-display text-2xl font-bold flex items-center justify-center shrink-0 shadow-lg">
            {psychologist.avatarLetter}
          </div>

          {/* Texts */}
          <div className="flex-1 min-w-0 space-y-1">
            <h2 className="font-display font-bold text-lg text-brand-text leading-tight flex items-center space-x-1.5">
              <span>{psychologist.name}</span>
              <span className="text-sm">✔️</span>
            </h2>
            <p className="text-xs text-brand-accent font-semibold tracking-wide">{psychologist.title}</p>
            
            <div className="flex items-center space-x-3 pt-1 text-xs text-brand-text-muted font-mono">
              <span className="text-yellow-400 font-bold flex items-center">
                ★ {psychologist.rating > 0 ? psychologist.rating.toFixed(1) : 'Brak'}
              </span>
              <span>•</span>
              <span>{psychologist.age} lat</span>
              <span>•</span>
              <span className="text-brand-text font-bold">{psychologist.price} WKT / h</span>
            </div>
          </div>
        </div>

        {/* Tags row */}
        <div className="flex flex-wrap gap-1.5">
          {psychologist.tags.map((t) => (
            <span 
              key={t}
              className="px-2.5 py-1 text-[10px] font-mono font-bold tracking-wider uppercase bg-brand-card/60 border border-brand-border rounded-lg text-brand-text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Bio / O mnie */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono font-bold tracking-widest text-brand-text-muted/60 uppercase pl-1">O mnie</h3>
          <p className="text-xs text-brand-text-muted leading-relaxed bg-brand-card/20 p-4 border border-brand-border/40 rounded-2xl whitespace-pre-wrap">
            {psychologist.bio}
          </p>
        </div>

        {/* Specializations list (Kierunki Pomocy) */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono font-bold tracking-widest text-brand-text-muted/60 uppercase pl-1">Kierunki rozwoju (Specjalizacje)</h3>
          <div className="flex flex-wrap gap-1.5">
            {psychologist.specializations.map((spec) => (
              <span 
                key={spec}
                className="px-2.5 py-1 text-[11px] font-medium bg-brand-card border border-brand-border/60 rounded-xl text-brand-text"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Diplomas & Certificates list */}
        {psychologist.diplomas.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-mono font-bold tracking-widest text-brand-text-muted/60 uppercase pl-1">Dyplomy i weryfikacja</h3>
            <div className="space-y-2">
              {psychologist.diplomas.map((d, idx) => (
                <div 
                  key={idx}
                  className="p-3 bg-green-500/5 border border-green-500/20 rounded-xl flex items-center justify-between text-xs"
                >
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-green-400" />
                    <span className="font-semibold text-brand-text truncate max-w-[200px]">{d.name}</span>
                  </div>
                  <span className="text-[9px] font-mono font-bold text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">
                    Weryfikacja OK
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ONLINE BOOKING CALENDAR ("Rezerwacja sesji online") */}
        <div className="space-y-4 p-5 bg-brand-card border border-brand-border rounded-3xl shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 rounded-full bg-brand-accent/5 blur-xl pointer-events-none" />
          
          <div className="space-y-1 pb-2 border-b border-brand-border/40">
            <h3 className="font-display font-bold text-sm text-brand-text flex items-center space-x-2">
              <Calendar className="w-4.5 h-4.5 text-brand-accent" />
              <span>Rezerwacja sesji online</span>
            </h3>
            <p className="text-[11px] text-brand-text-muted leading-relaxed">Wybierz jeden z dostępnych terminów w kalendarzu specjalisty.</p>
          </div>

          {/* TimeSlots pills */}
          {psychologist.timeSlots.length === 0 ? (
            <div className="p-6 text-center text-xs text-brand-text-muted border border-brand-border border-dashed rounded-xl italic">
              Brak aktualnie wolnych terminów. Zapytaj na czacie!
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2">
              {psychologist.timeSlots.map((slot) => {
                const isSelected = selectedSlot === slot;
                return (
                  <button
                    id={`slot_btn_${slot.replace(/\s+/g, '_')}`}
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(isSelected ? null : slot)}
                    className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition-all font-mono text-xs ${
                      isSelected 
                        ? 'bg-brand-accent border-brand-accent text-[#4E3B53] font-bold' 
                        : 'bg-brand-bg border-brand-border text-brand-text hover:border-brand-border/80'
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>{slot}</span>
                    </span>
                    <span className="text-[10px] font-bold uppercase">
                      {isSelected ? 'WYBRANO' : 'REZERWUJ'}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Optional private note during booking */}
          {selectedSlot && (
            <div className="space-y-1.5 pt-2">
              <label className="text-[11px] font-semibold text-brand-text-muted ml-1 flex items-center space-x-1.5">
                <FileText className="w-3.5 h-3.5 text-brand-accent" />
                <span>Notatka prywatna do wizyty (widoczna tylko dla Ciebie)</span>
              </label>
              <textarea
                id="booking_note_input"
                rows={2}
                value={bookingNote}
                onChange={(e) => setBookingNote(e.target.value)}
                placeholder="Np. Chcę omówić temat stresu w nowej pracy."
                className="w-full p-3 bg-brand-bg border border-brand-border rounded-xl text-brand-text text-xs focus:border-brand-accent focus:outline-none resize-none"
              />
            </div>
          )}

          {/* Pay & Book button */}
          <button
            id="book_session_submit_btn"
            onClick={handleBookSession}
            disabled={!selectedSlot}
            className={`w-full py-3.5 rounded-xl font-display font-bold text-sm text-center transition-all ${
              selectedSlot
                ? 'bg-brand-accent text-[#4E3B53] hover:bg-brand-accent-hover shadow-md cursor-pointer'
                : 'bg-brand-border/40 text-brand-text-muted/40 cursor-not-allowed'
            }`}
          >
            {selectedSlot 
              ? `Zarezerwuj Sesję za ${psychologist.price} WKT` 
              : 'Wybierz termin sesji u góry'
            }
          </button>
        </div>

        {/* Reviews Section */}
        <div className="space-y-3.5 pt-2">
          <h3 className="text-xs font-mono font-bold tracking-widest text-brand-text-muted/60 uppercase pl-1">Oceny pacjentów</h3>
          
          {psychologist.reviews.length === 0 ? (
            <div className="p-6 text-center text-xs text-brand-text-muted border border-brand-border border-dashed rounded-xl italic bg-brand-card/10">
              Brak dotychczasowych opinii o tym specjaliście.
            </div>
          ) : (
            <div className="space-y-3">
              {psychologist.reviews.map((rev) => (
                <div 
                  key={rev.id}
                  className="p-4 bg-brand-card/30 border border-brand-border rounded-2xl space-y-2 shadow-sm"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-brand-text">{rev.patientName}</span>
                    <span className="text-[10px] text-brand-text-muted/60 font-mono">{rev.date}</span>
                  </div>

                  {/* Stars */}
                  <div className="flex space-x-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star 
                        key={s} 
                        className={`w-3 h-3 ${
                          s <= rev.rating 
                            ? 'text-brand-accent fill-brand-accent' 
                            : 'text-brand-border fill-brand-border'
                        }`} 
                      />
                    ))}
                  </div>

                  <p className="text-xs text-brand-text-muted leading-relaxed">
                    {rev.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
