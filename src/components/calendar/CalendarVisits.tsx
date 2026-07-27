import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, Appointment, PsychologistOffer } from '../../types';
import { ArrowLeft, Calendar, Plus, Clock, FileText, CheckCircle2, AlertCircle, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarVisitsProps {
  onBack: () => void;
  user: UserProfile;
  appointments: Appointment[];
  onCancelAppointment?: (id: string) => void;
  psychologistProfile: PsychologistOffer | null;
  onAddSlot?: (slot: string | string[]) => void;
  onRemoveSlot?: (slot: string) => void;
}

export default function CalendarVisits({
  onBack,
  user,
  appointments,
  onCancelAppointment,
  psychologistProfile,
  onAddSlot,
  onRemoveSlot
}: CalendarVisitsProps) {
  const isPsychologist = user.role === 'Psycholog' || user.role === 'Student';
  const [showAddSlotModal, setShowAddSlotModal] = useState(false);
  const [aptToCancelId, setAptToCancelId] = useState<string | null>(null);
  const [currentMonth, setCurrentMonth] = useState<7 | 8>(7); // 7 = Lipiec, 8 = Sierpień
  const [selectedDates, setSelectedDates] = useState<string[]>(['16.07.2026']);
  const [selectedHour, setSelectedHour] = useState('13');
  const [selectedMinute, setSelectedMinute] = useState('00');

  const hourScrollRef = React.useRef<HTMLDivElement>(null);
  const minuteScrollRef = React.useRef<HTMLDivElement>(null);
  const hourScrollTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const minuteScrollTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);

  const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
  const minutes = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'));

  const scrollToActiveHour = (behavior: 'smooth' | 'auto' = 'smooth') => {
    if (hourScrollRef.current) {
      const activeEl = hourScrollRef.current.querySelector('[data-selected="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior, block: 'center', inline: 'nearest' });
      }
    }
  };

  const scrollToActiveMinute = (behavior: 'smooth' | 'auto' = 'smooth') => {
    if (minuteScrollRef.current) {
      const activeEl = minuteScrollRef.current.querySelector('[data-selected="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior, block: 'center', inline: 'nearest' });
      }
    }
  };

  React.useEffect(() => {
    if (showAddSlotModal) {
      const timer = setTimeout(() => {
        scrollToActiveHour('auto');
        scrollToActiveMinute('auto');
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [showAddSlotModal]);

  const updateHour = (newHour: string) => {
    setSelectedHour(newHour);
    setTimeout(() => scrollToActiveHour('smooth'), 50);
  };

  const updateMinute = (newMinute: string) => {
    setSelectedMinute(newMinute);
    setTimeout(() => scrollToActiveMinute('smooth'), 50);
  };

  const handleHourScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    if (hourScrollTimeoutRef.current) clearTimeout(hourScrollTimeoutRef.current);
    
    hourScrollTimeoutRef.current = setTimeout(() => {
      const children = Array.from(container.children) as HTMLElement[];
      let closestIdx = -1;
      let minDiff = Infinity;
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.top + containerRect.height / 2;

      children.forEach((child, idx) => {
        const childRect = child.getBoundingClientRect();
        const childCenter = childRect.top + childRect.height / 2;
        const diff = Math.abs(childCenter - containerCenter);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = idx;
        }
      });

      if (closestIdx !== -1 && closestIdx < hours.length) {
        const newVal = hours[closestIdx];
        if (newVal !== selectedHour) {
          setSelectedHour(newVal);
        }
      }
    }, 150);
  };

  const handleMinuteScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    if (minuteScrollTimeoutRef.current) clearTimeout(minuteScrollTimeoutRef.current);

    minuteScrollTimeoutRef.current = setTimeout(() => {
      const children = Array.from(container.children) as HTMLElement[];
      let closestIdx = -1;
      let minDiff = Infinity;
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.top + containerRect.height / 2;

      children.forEach((child, idx) => {
        const childRect = child.getBoundingClientRect();
        const childCenter = childRect.top + childRect.height / 2;
        const diff = Math.abs(childCenter - containerCenter);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = idx;
        }
      });

      if (closestIdx !== -1 && closestIdx < minutes.length) {
        const newVal = minutes[closestIdx];
        if (newVal !== selectedMinute) {
          setSelectedMinute(newVal);
        }
      }
    }, 150);
  };

  const handleAddSlotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onAddSlot || selectedDates.length === 0) return;

    // Combine date and time to match our format: "16.07.2026 o 13:00"
    const newSlots = selectedDates.map(d => `${d} o ${selectedHour}:${selectedMinute}`);
    onAddSlot(newSlots);
    setShowAddSlotModal(false);
  };


  // Filter appointments for active user role
  const userAppointments = appointments.filter(apt => {
    if (isPsychologist) {
      return apt.psychologistName.includes(user.name);
    } else {
      return true; // Patient sees their booked appointments
    }
  });

  return (
    <div className="flex flex-col h-full bg-brand-bg text-brand-text max-w-md mx-auto relative font-sans">
      {/* Header */}
      <div className="flex items-center px-6 py-5 border-b border-brand-border bg-brand-bg/80 backdrop-blur-md sticky top-0 z-10 justify-between">
        <div className="flex items-center">
          <button 
            id="calendar_back_btn"
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-brand-card text-brand-text transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="ml-3 font-display font-bold text-lg text-brand-text">Kalendarz i Wizyty</h1>
        </div>

        {isPsychologist && onAddSlot && (
          <button
            id="add_slot_trigger"
            onClick={() => setShowAddSlotModal(true)}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-brand-accent/20 border border-brand-accent/40 text-brand-accent font-display font-bold text-xs hover:bg-brand-accent hover:text-[#4E3B53] transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Dodaj Slot</span>
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 pb-20">
        
        {/* SECTION 1: VISITS LIST */}
        <div className="space-y-4">
          <h3 className="font-display font-bold text-sm text-brand-text-muted uppercase tracking-wider pl-1 flex items-center space-x-2">
            <Calendar className="w-4.5 h-4.5 text-brand-accent" />
            <span>{isPsychologist ? 'Harmonogram Rezerwacji' : 'Moje Zaplanowane Wizyty'}</span>
          </h3>

          {userAppointments.length === 0 ? (
            <div className="rounded-2xl border border-brand-border border-dashed p-10 text-center space-y-3 bg-brand-card/10">
              <div className="flex justify-center text-brand-text-muted/30">
                <Calendar className="w-10 h-10" />
              </div>
              <p className="text-xs text-brand-text-muted">Brak zaplanowanych wizyt w kalendarzu.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {userAppointments.map((apt) => (
                <div 
                  key={apt.id}
                  className="p-4 bg-brand-card/40 border border-brand-border rounded-2xl space-y-3 shadow-sm relative overflow-hidden"
                >
                  {/* Status ribbon */}
                  <div className={`absolute top-0 right-0 h-1.5 w-16 ${
                    apt.status === 'Rezerwacja' ? 'bg-yellow-500' : 'bg-green-500'
                  }`} />

                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-brand-text">
                        {isPsychologist ? `Pacjent: ${apt.patientName}` : `Specjalista: ${apt.psychologistName}`}
                      </h4>
                      <div className="flex items-center text-brand-text-muted text-xs space-x-1.5 font-mono">
                        <Clock className="w-3.5 h-3.5 text-brand-accent" />
                        <span>{apt.dateTime}</span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-bold text-brand-accent font-mono block">
                        {apt.rate} WKT
                      </span>
                      <span className={`text-[10px] uppercase font-mono font-bold ${
                        apt.status === 'Rezerwacja' ? 'text-yellow-500' : 'text-green-400'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                  </div>

                  {/* Private note section */}
                  {apt.privateNote && (
                    <div className="p-3 bg-brand-bg/60 border border-brand-border/40 rounded-xl space-y-1 text-xs">
                      <div className="font-semibold flex items-center space-x-1.5 text-brand-text-muted">
                        <FileText className="w-3.5 h-3.5 text-brand-accent" />
                        <span>Notatka prywatna (tylko dla Ciebie)</span>
                      </div>
                      <p className="text-brand-text-muted/80 leading-relaxed italic">
                        "{apt.privateNote}"
                      </p>
                    </div>
                  )}

                  {/* Cancel Button */}
                  {apt.status === 'Rezerwacja' && onCancelAppointment && (
                    <button
                      id={`cancel_apt_btn_${apt.id}`}
                      onClick={() => setAptToCancelId(apt.id)}
                      className="text-[11px] font-semibold text-red-400 hover:text-red-300 transition-colors flex items-center space-x-1 pt-1 ml-auto cursor-pointer"
                    >
                      <span>Anuluj Sesję</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SECTION 2: PSYCHOLOGIST SLOTS LIST */}
        {isPsychologist && psychologistProfile && (
          <div className="space-y-4 pt-4 border-t border-brand-border/60">
            <h3 className="font-display font-bold text-sm text-brand-text-muted uppercase tracking-wider pl-1 flex items-center space-x-2">
              <Clock className="w-4.5 h-4.5 text-brand-accent" />
              <span>Moje Wolne Terminy dla Pacjentów</span>
            </h3>

            {psychologistProfile.timeSlots.length === 0 ? (
              <div className="rounded-2xl border border-brand-border border-dashed p-8 text-center space-y-2 bg-brand-card/15">
                <p className="text-xs text-brand-text-muted">Brak wolnych terminów. Dodaj nowy termin, aby pacjenci mogli Cię rezerwować!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                {psychologistProfile.timeSlots.map((slot) => (
                  <div 
                    key={slot}
                    className="p-3 bg-brand-card/25 border border-brand-border rounded-xl flex items-center justify-between"
                  >
                    <span className="text-xs text-brand-text-muted font-mono flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5 text-brand-accent" />
                      <span>{slot}</span>
                    </span>

                    {onRemoveSlot && (
                      <button
                        id={`remove_slot_btn_${slot.replace(/\s+/g, '_')}`}
                        onClick={() => onRemoveSlot(slot)}
                        className="p-1 rounded-md text-brand-text-muted/60 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                        title="Usuń slot"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* MODAL: ADD SLOT (Psychologist only) */}
      <AnimatePresence>
        {showAddSlotModal && isPsychologist && (() => {
          // Weekdays Polish labels
          const weekdays = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'];
          
          // Generate days grid for July (7) or August (8) 2026
          const daysInMonth = 31; // both July and August have 31 days
          const startOffset = currentMonth === 7 ? 2 : 5; // Wed for July (offset 2), Sat for August (offset 5)

          const gridCells = [];
          // Add empty cells for offset
          for (let i = 0; i < startOffset; i++) {
            gridCells.push(null);
          }
          // Add actual days
          for (let d = 1; d <= daysInMonth; d++) {
            gridCells.push(d);
          }

          return (
            <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-full bg-brand-card border-t border-brand-border rounded-t-[32px] p-5 pb-7 space-y-4 shadow-2xl overflow-y-auto max-h-[90%] no-scrollbar"
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between pb-2 border-b border-brand-border/40">
                  <h3 className="font-display font-bold text-base text-brand-text flex items-center space-x-2">
                    <Calendar className="w-4.5 h-4.5 text-brand-accent" />
                    <span>Dodaj wolne terminy</span>
                  </h3>
                  <button
                    id="close_add_slot_modal"
                    onClick={() => setShowAddSlotModal(false)}
                    className="p-1 rounded-full hover:bg-brand-bg text-brand-text-muted hover:text-brand-text text-xl"
                  >
                    &times;
                  </button>
                </div>

                <form onSubmit={handleAddSlotSubmit} className="space-y-4">
                  {/* Part 1: Interactive Mini Calendar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between px-1">
                      <span className="text-xs font-bold text-brand-text uppercase tracking-wider">
                        Wybierz Dni w Kalendarzu
                      </span>
                      <div className="flex items-center space-x-2">
                        <button
                          id="prev_month_btn"
                          type="button"
                          onClick={() => setCurrentMonth(7)}
                          className={`p-1 rounded-md transition-colors ${
                            currentMonth === 7 
                              ? 'text-brand-text-muted/30 cursor-not-allowed' 
                              : 'text-brand-text hover:bg-brand-bg hover:text-brand-accent'
                          }`}
                          disabled={currentMonth === 7}
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="text-xs font-mono font-bold text-brand-accent">
                          {currentMonth === 7 ? 'Lipiec 2026' : 'Sierpień 2026'}
                        </span>
                        <button
                          id="next_month_btn"
                          type="button"
                          onClick={() => setCurrentMonth(8)}
                          className={`p-1 rounded-md transition-colors ${
                            currentMonth === 8 
                              ? 'text-brand-text-muted/30 cursor-not-allowed' 
                              : 'text-brand-text hover:bg-brand-bg hover:text-brand-accent'
                          }`}
                          disabled={currentMonth === 8}
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Weekday headers */}
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {weekdays.map(day => (
                        <span key={day} className="text-[10px] font-mono font-bold text-brand-text-muted/60 uppercase">
                          {day}
                        </span>
                      ))}
                    </div>

                    {/* Days Grid */}
                    <div className="grid grid-cols-7 gap-1 text-center">
                      {gridCells.map((day, idx) => {
                        if (day === null) {
                          return <div key={`empty-${idx}`} className="h-8" />;
                        }

                        const dateStr = `${String(day).padStart(2, '0')}.${String(currentMonth).padStart(2, '0')}.2026`;
                        const isSelected = selectedDates.includes(dateStr);

                        return (
                          <button
                            id={`calendar_day_${currentMonth}_${day}`}
                            key={`day-${day}`}
                            type="button"
                            onClick={() => {
                              setSelectedDates(prev => {
                                if (prev.includes(dateStr)) {
                                  return prev.filter(d => d !== dateStr);
                                } else {
                                  return [...prev, dateStr];
                                }
                              });
                            }}
                            className={`h-8 text-xs font-mono rounded-lg border transition-all flex items-center justify-center cursor-pointer ${
                              isSelected
                                ? 'bg-brand-accent border-brand-accent text-[#4E3B53] font-bold shadow-md'
                                : 'bg-brand-bg/40 border-brand-border/40 text-brand-text hover:border-brand-accent/50'
                            }`}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                    {selectedDates.length > 0 ? (
                      <p className="text-[10px] text-brand-text-muted text-right font-mono italic">
                        Wybrano dni: <span className="text-brand-accent font-bold">{selectedDates.length}</span>
                      </p>
                    ) : (
                      <p className="text-[10px] text-red-400 text-center font-mono italic">
                        *Wybierz przynajmniej jeden dzień w kalendarzu
                      </p>
                    )}
                  </div>

                  {/* Part 2: Rotating Selector (Spinner) for Hour and Minute */}
                  <div className="space-y-2 border-t border-brand-border/30 pt-3">
                    <label className="text-xs font-bold text-brand-text uppercase tracking-wider block text-center">
                      Wybierz godzinę i minutę
                    </label>
                    
                    <div className="flex items-center justify-center space-x-3">
                      {/* Hour Spinner Cylinder */}
                      <div className="relative w-20 h-28 bg-brand-bg/50 border border-brand-border/60 rounded-2xl overflow-hidden flex flex-col items-center">
                        {/* 3D Cylindrical Shader Overlays */}
                        <div className="absolute top-0 inset-x-0 h-8 bg-gradient-to-b from-brand-card/95 to-transparent pointer-events-none z-10" />
                        <div className="absolute bottom-0 inset-x-0 h-8 bg-gradient-to-t from-brand-card/95 to-transparent pointer-events-none z-10" />
                        <div className="absolute inset-y-9 inset-x-1.5 border-y border-brand-accent/40 bg-brand-accent/5 pointer-events-none rounded-lg" />
                        
                        {/* Top step button */}
                        <button
                          id="spinner_hour_up"
                          type="button"
                          onClick={() => {
                            const idx = hours.indexOf(selectedHour);
                            const prev = hours[(idx - 1 + hours.length) % hours.length];
                            updateHour(prev);
                          }}
                          className="absolute top-0.5 z-20 text-[10px] text-brand-text-muted/60 hover:text-brand-accent p-1"
                        >
                          ▲
                        </button>
                        {/* Bottom step button */}
                        <button
                          id="spinner_hour_down"
                          type="button"
                          onClick={() => {
                            const idx = hours.indexOf(selectedHour);
                            const next = hours[(idx + 1) % hours.length];
                            updateHour(next);
                          }}
                          className="absolute bottom-0.5 z-20 text-[10px] text-brand-text-muted/60 hover:text-brand-accent p-1"
                        >
                          ▼
                        </button>

                        {/* Scroll list */}
                        <div 
                          ref={hourScrollRef}
                          onScroll={handleHourScroll}
                          className="h-full w-full overflow-y-auto py-8 flex flex-col items-center space-y-1.5 scroll-smooth select-none snap-y snap-mandatory"
                          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                          {hours.map(h => {
                            const isSelected = h === selectedHour;
                            return (
                              <div
                                key={h}
                                onClick={() => updateHour(h)}
                                data-selected={isSelected}
                                className={`h-5 flex items-center justify-center shrink-0 cursor-pointer font-mono text-xs transition-all duration-150 snap-center ${
                                  isSelected 
                                    ? 'text-brand-accent font-black text-sm scale-115' 
                                    : 'text-brand-text-muted/30 hover:text-brand-text-muted'
                                }`}
                              >
                                {h}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Colon Divider */}
                      <span className="text-lg font-mono font-black text-brand-text-muted/50 animate-pulse">:</span>

                      {/* Minute Spinner Cylinder */}
                      <div className="relative w-20 h-28 bg-brand-bg/50 border border-brand-border/60 rounded-2xl overflow-hidden flex flex-col items-center">
                        {/* 3D Cylindrical Shader Overlays */}
                        <div className="absolute top-0 inset-x-0 h-8 bg-gradient-to-b from-brand-card/95 to-transparent pointer-events-none z-10" />
                        <div className="absolute bottom-0 inset-x-0 h-8 bg-gradient-to-t from-brand-card/95 to-transparent pointer-events-none z-10" />
                        <div className="absolute inset-y-9 inset-x-1.5 border-y border-brand-accent/40 bg-brand-accent/5 pointer-events-none rounded-lg" />
                        
                        {/* Top step button */}
                        <button
                          id="spinner_min_up"
                          type="button"
                          onClick={() => {
                            const idx = minutes.indexOf(selectedMinute);
                            const prev = minutes[(idx - 1 + minutes.length) % minutes.length];
                            updateMinute(prev);
                          }}
                          className="absolute top-0.5 z-20 text-[10px] text-brand-text-muted/60 hover:text-brand-accent p-1"
                        >
                          ▲
                        </button>
                        {/* Bottom step button */}
                        <button
                          id="spinner_min_down"
                          type="button"
                          onClick={() => {
                            const idx = minutes.indexOf(selectedMinute);
                            const next = minutes[(idx + 1) % minutes.length];
                            updateMinute(next);
                          }}
                          className="absolute bottom-0.5 z-20 text-[10px] text-brand-text-muted/60 hover:text-brand-accent p-1"
                        >
                          ▼
                        </button>

                        {/* Scroll list */}
                        <div 
                          ref={minuteScrollRef}
                          onScroll={handleMinuteScroll}
                          className="h-full w-full overflow-y-auto py-8 flex flex-col items-center space-y-1.5 scroll-smooth select-none snap-y snap-mandatory"
                          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                          {minutes.map(m => {
                            const isSelected = m === selectedMinute;
                            return (
                              <div
                                key={m}
                                onClick={() => updateMinute(m)}
                                data-selected={isSelected}
                                className={`h-5 flex items-center justify-center shrink-0 cursor-pointer font-mono text-xs transition-all duration-150 snap-center ${
                                  isSelected 
                                    ? 'text-brand-accent font-black text-sm scale-115' 
                                    : 'text-brand-text-muted/30 hover:text-brand-text-muted'
                                }`}
                              >
                                {m}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-2">
                    <button
                      id="add_slot_cancel_btn"
                      type="button"
                      onClick={() => setShowAddSlotModal(false)}
                      className="flex-1 py-3 px-4 rounded-xl border border-brand-border bg-transparent text-brand-text-muted font-display font-semibold text-xs hover:bg-brand-bg transition-colors"
                    >
                      Anuluj
                    </button>
                    <button
                      id="add_slot_submit_btn"
                      type="submit"
                      disabled={selectedDates.length === 0}
                      className={`flex-1 py-3 px-4 rounded-xl font-display font-bold text-xs transition-all ${
                        selectedDates.length === 0
                          ? 'bg-brand-border text-brand-text-muted/40 cursor-not-allowed'
                          : 'bg-brand-accent text-[#4E3B53] hover:bg-brand-accent-hover active:scale-95 cursor-pointer'
                      }`}
                    >
                      OK
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

      {/* MODAL: CONFIRM CANCEL APPOINTMENT */}
      <AnimatePresence>
        {aptToCancelId && (() => {
          const apt = appointments.find(a => a.id === aptToCancelId);
          if (!apt) return null;
          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setAptToCancelId(null)}
                className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
              />

              {/* Modal Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: 'spring', duration: 0.4 }}
                className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-brand-card border border-brand-border p-6 shadow-2xl z-10 space-y-4 text-brand-text"
              >
                <div className="flex items-center space-x-3 text-red-450">
                  <div className="p-2 bg-red-500/10 rounded-full border border-red-500/20">
                    <AlertCircle className="w-6 h-6 text-red-400" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-brand-text">Anulować tę sesję?</h3>
                    <p className="text-[11px] text-brand-text-muted">Środki ({apt.rate} WKT) zostaną zwrócone.</p>
                  </div>
                </div>

                <div className="p-4 bg-brand-bg border border-brand-border/65 rounded-2xl space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-brand-text-muted">Specjalista:</span>
                    <span className="font-semibold text-brand-text">{apt.psychologistName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-text-muted">Termin:</span>
                    <span className="font-semibold text-brand-text font-mono">{apt.dateTime}</span>
                  </div>
                </div>

                <div className="flex gap-3 pt-1">
                  <button
                    id="cancel_apt_modal_close_btn"
                    type="button"
                    onClick={() => setAptToCancelId(null)}
                    className="flex-1 py-3 px-4 rounded-xl border border-brand-border bg-transparent text-brand-text-muted font-display font-semibold text-xs hover:bg-brand-bg transition-colors cursor-pointer"
                  >
                    Nie, wróć
                  </button>
                  <button
                    id="cancel_apt_modal_confirm_btn"
                    type="button"
                    onClick={() => {
                      onCancelAppointment(aptToCancelId);
                      setAptToCancelId(null);
                    }}
                    className="flex-1 py-3 px-4 rounded-xl bg-red-550 border border-red-500/10 bg-red-500/20 text-red-400 hover:bg-red-500/35 font-display font-bold text-xs active:scale-95 transition-all cursor-pointer"
                  >
                    Tak, anuluj
                  </button>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
