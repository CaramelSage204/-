import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, MessageSquare, PlusCircle, User, Search, Play } from 'lucide-react';

interface TutorialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export default function TutorialModal({ isOpen, onClose, onComplete }: TutorialModalProps) {
  const [currentStep, setCurrentStep] = React.useState(0); // 0 = start dialog, 1 to 5 = steps

  if (!isOpen) return null;

  const steps = [
    {
      title: 'Czy chcesz przejść szybki samouczek?',
      description: 'Dziękujemy za rejestrację w Wektor! Chcesz dowiedzieć się, jak otwierać swoje konto, pisać oferty, znajdować psychologów lub pacjentów, pisać notatki terapeutyczne oraz ustalić stawkę?',
      isIntro: true,
    },
    {
      title: 'Krok 1/5: Jak otworzyć konto',
      highlightId: 'profile-avatar',
      highlightLabel: 'KLIKNIJ TU 👤',
      description: 'Kliknij na ikonę swojego profilu (awatar z inicjałami) w lewym górnym rogu ekranu. Spowoduje to wysunięcie panelu bocznego, z poziomu którego masz dostęp do wszystkich funkcji konta.',
      icon: <User className="w-6 h-6 text-brand-accent" />,
      position: 'top-left'
    },
    {
      title: 'Krok 2/5: Jak dodać ofertę / post 📝',
      highlightId: 'napisz-oferte',
      highlightLabel: 'KLIKNIJ TU: Napisz ofertę 📝',
      description: 'Kliknij przycisk „Napisz ofertę” pod zakładkami wyboru. Pozwoli Ci to opublikować nowy wpis. Zależnie od wybranej roli zostanie on automatycznie skierowany do sekcji psychologów lub klientów!',
      icon: <PlusCircle className="w-6 h-6 text-brand-accent" />,
      position: 'top-center'
    },
    {
      title: '🔍 Krok 3/5: Gdzie szukać pomocy',
      highlightId: 'search-tabs',
      highlightLabel: 'Szukaj Psychologa 🔍',
      description: 'Użyj zakładek „Szukaj Psychologa” lub „Szukaj Pacjenta” na górze strony, aby przeglądać zgłoszenia innych i łatwo nawiązać z nimi kontakt.',
      icon: <Search className="w-6 h-6 text-brand-accent" />,
      position: 'top-center-tabs'
    },
    {
      title: '📓 Krok 4/5: Jak pisać notatki (Zametki)',
      highlightId: 'chat-icon',
      highlightLabel: 'ZAMETKI (Notatki)',
      description: 'Wchodząc na dowolny czat pomocowy, znajdziesz specjalną zakładkę „ZAMETKI (Notatki)”. Tutaj psycholog może zapisać poufne notatki o sesjach, zaleceniach i przebiegu terapii pacjenta.',
      icon: <MessageSquare className="w-6 h-6 text-brand-accent" />,
      position: 'top-right-chat'
    },
    {
      title: '🔔 Krok 5/5: Centrum Powiadomień',
      highlightId: 'bell-icon',
      highlightLabel: 'Otworzono Centrum Powiadomień 🔔',
      description: 'Kiedy otrzymasz nową wiadomość, rezerwację lub ktoś odpowie na ofertę, system natychmiast wyśle powiadomienie! Kliknięcie dzwonka u góry pokaże aktualne wydarzenia.',
      icon: <Bell className="w-6 h-6 text-brand-accent" />,
      position: 'top-right-bell'
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const step = steps[currentStep];

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6 overflow-hidden">
      {/* Absolute indicators pointing to spots */}
      <AnimatePresence mode="wait">
        {!step.isIntro && (
          <motion.div
            key={`highlight-${currentStep}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute inset-x-0 top-0 pointer-events-none z-50 flex flex-col items-center"
          >
            {/* Step-specific layout highlights simulation */}
            {step.position === 'top-left' && (
              <div className="absolute top-4 left-4 p-1.5 border-2 border-brand-accent bg-brand-bg rounded-full flex items-center space-x-2 animate-pulse shadow-2xl">
                <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center text-brand-dark font-display font-bold">K</div>
                <div className="bg-brand-accent text-brand-dark px-2.5 py-1 text-xs font-bold rounded-lg uppercase tracking-wider">KLIKNIJ TU 👤</div>
              </div>
            )}

            {step.position === 'top-center' && (
              <div className="absolute top-26 w-[90%] max-w-[380px] p-2 border-2 border-brand-accent bg-brand-card rounded-xl flex items-center justify-center space-x-2 animate-pulse shadow-2xl">
                <span className="text-sm font-semibold text-brand-text">🖊️ KLIKNIJ TU: Napisz ofertę 📝</span>
              </div>
            )}

            {step.position === 'top-center-tabs' && (
              <div className="absolute top-16 w-[90%] max-w-[380px] grid grid-cols-2 gap-2 p-1 border-2 border-brand-accent bg-brand-bg rounded-xl animate-pulse shadow-2xl">
                <div className="bg-brand-accent text-brand-dark text-center py-2 text-xs font-bold rounded-lg">Szukaj Psychologa 🔍</div>
                <div className="bg-brand-card/40 text-brand-text-muted text-center py-2 text-xs font-medium rounded-lg">Szukaj Pacjenta 👤</div>
              </div>
            )}

            {step.position === 'top-right-chat' && (
              <div className="absolute top-4 right-4 p-2 border-2 border-brand-accent bg-brand-bg rounded-full animate-pulse shadow-2xl">
                <MessageSquare className="w-6 h-6 text-brand-accent" />
              </div>
            )}

            {step.position === 'top-right-bell' && (
              <div className="absolute top-4 right-16 p-2 border-2 border-brand-accent bg-brand-bg rounded-full animate-pulse shadow-2xl">
                <Bell className="w-6 h-6 text-brand-accent animate-bounce" />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main card box */}
      <motion.div
        layout
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        className="w-full max-w-sm bg-brand-card border border-brand-border rounded-3xl p-6 shadow-2xl relative z-50 flex flex-col justify-between"
      >
        <div className="space-y-4">
          {step.isIntro ? (
            <div className="flex justify-center mb-2">
              <div className="w-14 h-14 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent shadow-lg">
                <Play className="w-6 h-6 fill-brand-accent text-brand-accent" />
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-3 pb-2 border-b border-brand-border/40">
              {step.icon}
              <h3 className="text-base font-display font-bold text-brand-accent">{step.title}</h3>
            </div>
          )}

          {!step.isIntro && (
            <div className="text-xs font-semibold text-brand-accent/70 uppercase tracking-widest font-mono">
              Samouczek Wektor
            </div>
          )}

          <h4 className="text-lg font-display font-bold text-brand-text leading-tight">
            {step.isIntro ? step.title : step.highlightLabel}
          </h4>

          <p className="text-sm text-brand-text-muted leading-relaxed">
            {step.description}
          </p>

          {/* Subtext boxes simulation of real screenshots */}
          {currentStep === 5 && (
            <div className="p-3.5 bg-brand-accent/10 border border-brand-accent/30 rounded-xl space-y-1.5 text-xs text-brand-text">
              <div className="font-semibold flex items-center space-x-1.5 text-brand-accent">
                <Bell className="w-3.5 h-3.5" />
                <span>Otworzono Centrum Powiadomień</span>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-brand-text-muted">
                <li>Pomyślna weryfikacja Twojego profilu przez admina</li>
                <li>Nowe zgłoszenie pacjenta w Twojej okolicy!</li>
              </ul>
            </div>
          )}
        </div>

        {/* Buttons footer */}
        <div className="flex items-center justify-between pt-6 mt-6 border-t border-brand-border/40">
          <button
            id="tutorial_skip_btn"
            onClick={handleSkip}
            className="text-xs font-semibold text-brand-text-muted hover:text-brand-text transition-colors cursor-pointer"
          >
            {step.isIntro ? 'Pomiń' : 'Pomiń samouczek'}
          </button>

          <button
            id="tutorial_next_btn"
            onClick={handleNext}
            className="px-5 py-2.5 rounded-xl bg-brand-accent text-brand-dark font-display font-bold text-sm hover:bg-brand-accent-hover active:scale-95 transition-all cursor-pointer"
          >
            {step.isIntro ? 'Tak, jasne!' : currentStep === steps.length - 1 ? 'Gotowe! 🎉' : 'Dalej ➔'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
