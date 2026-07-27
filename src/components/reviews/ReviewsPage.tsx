import React from 'react';
import { ArrowLeft, Star, MessageSquare } from 'lucide-react';
import { PsychologistOffer, Review } from '../../types';

interface ReviewsPageProps {
  onBack: () => void;
  psychologist: PsychologistOffer | null;
}

export default function ReviewsPage({ onBack, psychologist }: ReviewsPageProps) {
  const reviews = psychologist?.reviews || [];
  const rating = psychologist?.rating || 0.0;
  const ratingCount = psychologist?.ratingCount || 0;

  // Calculate rating breakdowns
  const fiveStarsCount = reviews.filter((r) => r.rating === 5).length;
  const fourStarsCount = reviews.filter((r) => r.rating === 4).length;
  const otherStarsCount = reviews.filter((r) => r.rating < 4).length;

  const totalPossible = reviews.length || 1;

  return (
    <div className="flex flex-col h-full bg-brand-bg text-brand-text max-w-md mx-auto relative font-sans">
      {/* Header */}
      <div className="flex items-center px-6 py-5 border-b border-brand-border bg-brand-bg/80 backdrop-blur-md sticky top-0 z-10">
        <button 
          id="reviews_back_btn"
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-brand-card text-brand-text transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="ml-3 font-display font-bold text-lg text-brand-text">Moje Oceny i Opinie</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 pb-20">
        
        {/* Rating Summary Card */}
        <div className="bg-brand-card border border-brand-border rounded-3xl p-6 text-center space-y-3 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-brand-accent/5 blur-xl pointer-events-none" />
          <h3 className="text-xs font-mono font-bold tracking-widest text-brand-text-muted/60 uppercase">Średnia Twoich Ocen</h3>
          
          <div className="text-6xl font-display font-extrabold text-brand-text">
            {rating.toFixed(1).replace('.', ',')}
          </div>

          {/* Row of stars */}
          <div className="flex justify-center space-x-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star 
                key={s} 
                className={`w-6 h-6 ${
                  s <= Math.round(rating) 
                    ? 'text-brand-accent fill-brand-accent' 
                    : 'text-brand-border fill-brand-border'
                }`} 
              />
            ))}
          </div>

          <p className="text-xs text-brand-text-muted/80">
            Na podstawie {ratingCount} opinii pacjentów
          </p>

          {/* Star progress bars (Bento look as in detailed profile screenshots) */}
          {ratingCount > 0 && (
            <div className="pt-4 space-y-2 text-left max-w-xs mx-auto text-xs">
              {/* 5 stars */}
              <div className="flex items-center space-x-3">
                <span className="w-3 text-brand-text-muted">5</span>
                <div className="flex-1 h-2 bg-brand-bg rounded-full overflow-hidden">
                  <div className="h-full bg-brand-accent" style={{ width: `${(fiveStarsCount / totalPossible) * 100}%` }} />
                </div>
                <span className="w-4 text-right text-brand-text-muted">{fiveStarsCount}</span>
              </div>
              {/* 4 stars */}
              <div className="flex items-center space-x-3">
                <span className="w-3 text-brand-text-muted">4</span>
                <div className="flex-1 h-2 bg-brand-bg rounded-full overflow-hidden">
                  <div className="h-full bg-brand-accent/80" style={{ width: `${(fourStarsCount / totalPossible) * 100}%` }} />
                </div>
                <span className="w-4 text-right text-brand-text-muted">{fourStarsCount}</span>
              </div>
              {/* 3, 2, 1 stars */}
              <div className="flex items-center space-x-3">
                <span className="w-3 text-brand-text-muted">3-1</span>
                <div className="flex-1 h-2 bg-brand-bg rounded-full overflow-hidden">
                  <div className="h-full bg-brand-accent/40" style={{ width: `${(otherStarsCount / totalPossible) * 100}%` }} />
                </div>
                <span className="w-4 text-right text-brand-text-muted">{otherStarsCount}</span>
              </div>
            </div>
          )}
        </div>

        {/* Comment list */}
        <div className="space-y-4">
          <h3 className="font-display font-bold text-sm text-brand-text-muted uppercase tracking-wider pl-1">
            Historia Opinii
          </h3>

          {reviews.length === 0 ? (
            <div className="rounded-2xl border border-brand-border border-dashed p-10 text-center space-y-3">
              <div className="flex justify-center text-brand-text-muted/30">
                <MessageSquare className="w-10 h-10" />
              </div>
              <p className="text-xs text-brand-text-muted">Nie otrzymałeś jeszcze żadnych opinii.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {reviews.map((rev) => (
                <div 
                  key={rev.id}
                  className="p-4 bg-brand-card/30 border border-brand-border rounded-2xl space-y-2.5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-brand-text">{rev.patientName}</span>
                    <span className="text-[10px] text-brand-text-muted/60 font-mono">{rev.date}</span>
                  </div>

                  {/* Stars */}
                  <div className="flex space-x-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star 
                        key={s} 
                        className={`w-3.5 h-3.5 ${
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
