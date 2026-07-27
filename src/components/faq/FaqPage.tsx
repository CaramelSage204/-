import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_DATA } from '../../data/mockData';
import { ChevronDown, ArrowLeft, HelpCircle, ShieldCheck, HeartHandshake } from 'lucide-react';

interface FaqPageProps {
  onBack: () => void;
}

export default function FaqPage({ onBack }: FaqPageProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col h-full bg-brand-bg text-brand-text max-w-md mx-auto relative font-sans">
      {/* Header */}
      <div className="flex items-center px-6 py-5 border-b border-brand-border bg-brand-bg/80 backdrop-blur-md sticky top-0 z-10">
        <button 
          id="faq_back_btn"
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-brand-card text-brand-text transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="ml-3 font-display font-bold text-lg text-brand-text">Zalety i FAQ Wektor</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 pb-20">
        
        {/* Intro pitch card */}
        <div className="rounded-2xl bg-gradient-to-br from-brand-card to-brand-bg border border-brand-border p-5 space-y-4 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-brand-accent/5 blur-xl pointer-events-none" />
          <div className="flex items-center space-x-3 text-brand-accent">
            <HeartHandshake className="w-6 h-6" />
            <h3 className="font-display font-bold text-base">Dlaczego warto wybrać Wektor?</h3>
          </div>
          <p className="text-xs text-brand-text-muted leading-relaxed">
            Wektor to bezpieczna i nowoczesna platforma terapeutyczna. Gwarantujemy pełną poufność, wygodę płatności w monetach WKT oraz natychmiastowy dostęp do zweryfikowanych specjalistów bez kolejek.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="p-3 bg-brand-bg/60 border border-brand-border/40 rounded-xl space-y-1">
              <span className="text-lg">🔒</span>
              <h4 className="text-xs font-bold text-brand-text">100% Anonimowo</h4>
              <p className="text-[10px] text-brand-text-muted">Bezpieczna autoryzacja 2FA.</p>
            </div>
            <div className="p-3 bg-brand-bg/60 border border-brand-border/40 rounded-xl space-y-1">
              <span className="text-lg">✔️</span>
              <h4 className="text-xs font-bold text-brand-text">Pewne Dyplomy</h4>
              <p className="text-[10px] text-brand-text-muted">Ręcznie sprawdzamy dokumenty.</p>
            </div>
          </div>
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          <h3 className="font-display font-bold text-sm text-brand-text-muted uppercase tracking-wider mb-4 pl-1 flex items-center space-x-2">
            <HelpCircle className="w-4.5 h-4.5 text-brand-accent" />
            <span>Najczęściej zadawane pytania</span>
          </h3>

          {FAQ_DATA.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div 
                key={index}
                className="border border-brand-border rounded-xl bg-brand-card/40 overflow-hidden transition-all duration-200"
              >
                <button
                  id={`faq_toggle_${index}`}
                  onClick={() => toggleIndex(index)}
                  className="w-full flex items-center justify-between p-4 text-left transition-all hover:bg-brand-card/70 cursor-pointer"
                >
                  <span className="text-sm font-semibold text-brand-text pr-4 leading-snug">
                    {faq.q}
                  </span>
                  <ChevronDown 
                    className={`w-4 h-4 text-brand-accent shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`} 
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-4 pb-4 pt-1 text-xs text-brand-text-muted leading-relaxed border-t border-brand-border/30 bg-brand-card/10">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
