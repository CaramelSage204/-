import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, WalletTransaction } from '../../types';
import { ArrowLeft, Plus, ArrowUp, X, History, Coins, Landmark } from 'lucide-react';

interface WalletPageProps {
  onBack: () => void;
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
}

export default function WalletPage({ onBack, user, onUpdateUser }: WalletPageProps) {
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const handleDepositPackage = (amountWkt: number, pricePln: number) => {
    const newTransaction: WalletTransaction = {
      id: `tx-${Date.now()}`,
      type: 'deposit',
      amount: amountWkt,
      title: `Zasilenie portfela (+${amountWkt} WKT)`,
      date: new Date().toLocaleDateString('pl-PL')
    };

    const updatedUser = {
      ...user,
      balance: user.balance + amountWkt,
      transactions: [newTransaction, ...user.transactions]
    };

    onUpdateUser(updatedUser);
    setShowDepositModal(false);
    
    // Add brief visual feedback
    setFeedbackMsg(`Doładowano +${amountWkt} WKT!`);
    setTimeout(() => setFeedbackMsg(''), 3000);
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(withdrawAmount);
    if (!amount || amount <= 0) return;

    if (amount > user.balance) {
      alert('Niewystarczające środki na koncie!');
      return;
    }

    const newTransaction: WalletTransaction = {
      id: `tx-${Date.now()}`,
      type: 'withdraw',
      amount: amount,
      title: `Wypłata środków (-${amount} WKT)`,
      date: new Date().toLocaleDateString('pl-PL')
    };

    const updatedUser = {
      ...user,
      balance: user.balance - amount,
      transactions: [newTransaction, ...user.transactions]
    };

    onUpdateUser(updatedUser);
    setShowWithdrawModal(false);
    setWithdrawAmount('');
    setBankAccount('');

    setFeedbackMsg(`Zlecono wypłatę ${amount} PLN!`);
    setTimeout(() => setFeedbackMsg(''), 3000);
  };

  return (
    <div className="flex flex-col h-full bg-brand-bg text-brand-text max-w-md mx-auto relative font-sans">
      {/* Header */}
      <div className="flex items-center px-6 py-5 border-b border-brand-border bg-brand-bg/80 backdrop-blur-md sticky top-0 z-10 justify-between">
        <div className="flex items-center">
          <button 
            id="wallet_back_btn"
            onClick={onBack}
            className="p-2 -ml-2 rounded-full hover:bg-brand-card text-brand-text transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="ml-3 font-display font-bold text-lg text-brand-text">Portfel</h1>
        </div>
        <div className="text-xs font-semibold text-brand-accent/50">1 WKT = 1 PLN</div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 pb-20">
        
        {/* Toast feedback msg */}
        <AnimatePresence>
          {feedbackMsg && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-brand-accent text-[#4E3B53] px-4 py-3 rounded-xl font-display font-bold text-center text-xs shadow-lg"
            >
              {feedbackMsg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Big balance widget */}
        <div className="bg-brand-card border border-brand-border rounded-3xl p-8 text-center space-y-3 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-brand-accent/5 blur-2xl pointer-events-none" />
          <div className="text-xs font-mono font-bold tracking-widest text-brand-text-muted/60 uppercase">Dostępny Balans</div>
          
          <div className="flex items-center justify-center space-x-2">
            <span className="text-5xl font-display font-extrabold text-brand-text">{user.balance}</span>
            <span className="text-2xl font-mono font-black text-yellow-500">WKT</span>
          </div>

          <div className="text-sm text-brand-text-muted/80 font-mono">
            ~ {user.balance.toFixed(2).replace('.', ',')} PLN
          </div>

          {/* Action circles */}
          <div className="flex items-center justify-center space-x-8 pt-4">
            {/* Deposit */}
            <div className="flex flex-col items-center space-y-1.5">
              <button
                id="wallet_deposit_trigger"
                onClick={() => setShowDepositModal(true)}
                className="w-12 h-12 rounded-full bg-brand-accent text-[#4E3B53] hover:bg-brand-accent-hover transition-all flex items-center justify-center shadow-lg active:scale-95 cursor-pointer"
              >
                <Plus className="w-6 h-6 stroke-[3]" />
              </button>
              <span className="text-xs font-display font-semibold text-brand-text-muted">Deposit</span>
            </div>

            {/* Withdraw */}
            <div className="flex flex-col items-center space-y-1.5">
              <button
                id="wallet_withdraw_trigger"
                onClick={() => setShowWithdrawModal(true)}
                className="w-12 h-12 rounded-full bg-brand-card hover:bg-brand-bg border border-brand-border text-brand-text hover:text-brand-accent transition-all flex items-center justify-center shadow-lg active:scale-95 cursor-pointer"
              >
                <ArrowUp className="w-6 h-6 stroke-[2]" />
              </button>
              <span className="text-xs font-display font-semibold text-brand-text-muted">Withdraw</span>
            </div>
          </div>
        </div>

        {/* Transaction History list */}
        <div className="space-y-4">
          <h3 className="font-display font-bold text-sm text-brand-text-muted uppercase tracking-wider mb-2 pl-1 flex items-center space-x-2">
            <History className="w-4 h-4 text-brand-accent" />
            <span>Historia portfela</span>
          </h3>

          {user.transactions.length === 0 ? (
            <div className="rounded-2xl border border-brand-border border-dashed p-10 text-center space-y-3">
              <div className="flex justify-center text-brand-text-muted/30">
                <History className="w-10 h-10" />
              </div>
              <p className="text-xs text-brand-text-muted">Brak transakcji w historii</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {user.transactions.map((tx) => (
                <div 
                  key={tx.id}
                  className="p-4 bg-brand-card/40 border border-brand-border rounded-xl flex items-center justify-between"
                >
                  <div className="space-y-1">
                    <h4 className="text-xs font-semibold text-brand-text">{tx.title}</h4>
                    <span className="text-[10px] text-brand-text-muted/60 font-mono">{tx.date}</span>
                  </div>
                  <div className={`font-mono font-bold text-sm ${
                    tx.type === 'deposit' || tx.type === 'income' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {tx.type === 'deposit' || tx.type === 'income' ? '+' : '-'}{tx.amount} WKT
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* MODAL: Deposit packages */}
      <AnimatePresence>
        {showDepositModal && (
          <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-full bg-brand-card border-t border-brand-border rounded-t-[32px] p-6 pb-8 space-y-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-2 border-b border-brand-border/40">
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-lg text-brand-text flex items-center space-x-2">
                    <Coins className="w-5 h-5 text-brand-accent" />
                    <span>Doładuj Portfel (Pakiety)</span>
                  </h3>
                  <p className="text-xs text-brand-text-muted">Wybierz pakiet monet WKT do zakupu.</p>
                </div>
                <button
                  id="close_deposit_modal_btn"
                  onClick={() => setShowDepositModal(false)}
                  className="p-1.5 rounded-full hover:bg-brand-bg text-brand-text-muted hover:text-brand-text"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Package cards */}
              <div className="space-y-3.5">
                {/* Package Small */}
                <button
                  id="pkg_small_btn"
                  onClick={() => handleDepositPackage(50, 50)}
                  className="w-full p-4 rounded-2xl bg-brand-bg border border-brand-border hover:border-brand-accent/50 flex items-center justify-between text-left group transition-all"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                      🪙
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-brand-text group-hover:text-brand-accent transition-colors">Pakiet Mały (+50 WKT)</h4>
                      <p className="text-[11px] text-brand-text-muted leading-relaxed">Idealny na start i przetestowanie wizyty</p>
                    </div>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-xl bg-brand-accent text-[#4E3B53] font-mono font-bold text-xs">
                    50,00 PLN
                  </span>
                </button>

                {/* Package Standard */}
                <button
                  id="pkg_standard_btn"
                  onClick={() => handleDepositPackage(100, 100)}
                  className="w-full p-4 rounded-2xl bg-brand-bg border border-brand-border hover:border-brand-accent/50 flex items-center justify-between text-left group transition-all"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-full bg-yellow-500/15 flex items-center justify-center text-yellow-500">
                      🪙
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-brand-text group-hover:text-brand-accent transition-colors">Pakiet Standardowy (+100 WKT)</h4>
                      <p className="text-[11px] text-brand-text-muted leading-relaxed">Najbardziej popularny pakiet</p>
                    </div>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-xl bg-brand-accent text-[#4E3B53] font-mono font-bold text-xs">
                    100,00 PLN
                  </span>
                </button>

                {/* Package Professional */}
                <button
                  id="pkg_professional_btn"
                  onClick={() => handleDepositPackage(250, 250)}
                  className="w-full p-4 rounded-2xl bg-brand-bg border border-brand-border hover:border-brand-accent/50 flex items-center justify-between text-left group transition-all"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
                      🪙
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-brand-text group-hover:text-brand-accent transition-colors">Pakiet Profesjonalny (+250 WKT)</h4>
                      <p className="text-[11px] text-brand-text-muted leading-relaxed">Najlepsza wartość i wygoda</p>
                    </div>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-xl bg-brand-accent text-[#4E3B53] font-mono font-bold text-xs">
                    250,00 PLN
                  </span>
                </button>
              </div>

              <button
                id="deposit_cancel_btn"
                onClick={() => setShowDepositModal(false)}
                className="w-full py-3.5 px-6 rounded-xl border border-brand-border bg-transparent text-brand-text-muted font-display font-semibold text-sm hover:bg-brand-bg transition-colors cursor-pointer"
              >
                Zamknij
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: Withdraw form */}
      <AnimatePresence>
        {showWithdrawModal && (
          <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-full bg-brand-card border-t border-brand-border rounded-t-[32px] p-6 pb-8 space-y-5 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-2 border-b border-brand-border/40">
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-lg text-brand-text flex items-center space-x-2">
                    <Landmark className="w-5 h-5 text-brand-accent" />
                    <span>Zlecenie wypłaty</span>
                  </h3>
                  <p className="text-xs text-brand-text-muted">Przelej swoje monety WKT na konto bankowe.</p>
                </div>
                <button
                  id="close_withdraw_modal_btn"
                  onClick={() => setShowWithdrawModal(false)}
                  className="p-1.5 rounded-full hover:bg-brand-bg text-brand-text-muted hover:text-brand-text"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleWithdrawSubmit} className="space-y-4">
                {/* WKT Amount */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-brand-text-muted ml-1">Kwota do wypłaty (WKT)</label>
                  <input
                    id="withdraw_amount_input"
                    type="number"
                    max={user.balance}
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder={`Maksymalnie ${user.balance} WKT`}
                    className="w-full p-3.5 bg-brand-bg border border-brand-border rounded-xl text-brand-text font-mono text-sm focus:border-brand-accent focus:outline-none placeholder:text-brand-text-muted/40"
                    required
                  />
                  <span className="text-[10px] text-brand-text-muted/60 pl-1">Otrzymasz: {withdrawAmount ? `${parseInt(withdrawAmount).toFixed(2).replace('.', ',')} PLN` : '0,00 PLN'}</span>
                </div>

                {/* Bank Account */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-brand-text-muted ml-1">Numer konta bankowego (IBAN)</label>
                  <input
                    id="withdraw_iban_input"
                    type="text"
                    value={bankAccount}
                    onChange={(e) => setBankAccount(e.target.value)}
                    placeholder="PL 00 0000 0000 0000 0000 0000 0000"
                    className="w-full p-3.5 bg-brand-bg border border-brand-border rounded-xl text-brand-text font-mono text-sm focus:border-brand-accent focus:outline-none placeholder:text-brand-text-muted/40"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    id="withdraw_cancel_btn"
                    type="button"
                    onClick={() => setShowWithdrawModal(false)}
                    className="flex-1 py-3.5 px-4 rounded-xl border border-brand-border bg-transparent text-brand-text-muted font-display font-semibold text-sm hover:bg-brand-bg transition-colors"
                  >
                    Anuluj
                  </button>
                  <button
                    id="withdraw_submit_btn"
                    type="submit"
                    className="flex-1 py-3.5 px-4 rounded-xl bg-brand-accent text-[#4E3B53] font-display font-bold text-sm hover:bg-brand-accent-hover active:scale-95 transition-all"
                  >
                    Wypłać środki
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
