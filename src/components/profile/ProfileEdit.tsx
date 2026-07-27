import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, UserRole } from '../../types';
import { ArrowLeft, Edit2, UploadCloud, GraduationCap, Sparkles, Check, X, FileText } from 'lucide-react';

interface ProfileEditProps {
  onBack: () => void;
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
}

export default function ProfileEdit({ onBack, user, onUpdateUser }: ProfileEditProps) {
  const [name, setName] = useState(user.name);
  const [surname, setSurname] = useState(user.surname);
  const [phone, setPhone] = useState(user.phone);
  const [age, setAge] = useState(user.age.toString());
  const [bio, setBio] = useState(user.bio);
  const [defaultPrice, setDefaultPrice] = useState(user.defaultPrice.toString());
  const [showSpecModal, setShowSpecModal] = useState(false);
  const [selectedSpecs, setSelectedSpecs] = useState<string[]>(user.specializations || []);
  const [toastMsg, setToastMsg] = useState('');
  
  const [uploadedFiles, setUploadedFiles] = useState<{name: string, status: string}[]>(
    user.role === 'Psycholog' ? [{ name: 'Dyplom_Magistra_Psychologii.pdf', status: 'Certyfikat_Zweryfikowany_Przez_Wektor' }] : []
  );

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const isPsychologist = user.role === 'Psycholog' || user.role === 'Student';

  const allSpecializations = [
    'Psycholog kliniczny',
    'Psychoterapeuta',
    'Seksuolog',
    'Psycholog par i małżeński',
    'Psycholog rodzinny',
    'Psycholog dziecięcy i młodzieżowy',
    'Psycholog szkolny',
    'Psycholog pracy i organizacji (biznesu)',
    'Psycholog sportu',
    'Psycholog transportu',
    'Interwent kryzysowy',
    'Psycholog sądowy'
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    
    const updatedUser: UserProfile = {
      ...user,
      name: name,
      surname: surname,
      phone: phone,
      age: parseInt(age) || user.age,
      bio: bio,
      defaultPrice: isPsychologist ? (parseInt(defaultPrice) || 0) : 0,
      specializations: isPsychologist ? selectedSpecs : [],
    };

    onUpdateUser(updatedUser);
    setToastMsg('Profil został pomyślnie zaktualizowany! 🎉');
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleToggleSpec = (spec: string) => {
    if (selectedSpecs.includes(spec)) {
      setSelectedSpecs(selectedSpecs.filter(s => s !== spec));
    } else {
      setSelectedSpecs([...selectedSpecs, spec]);
    }
  };

  // Drag & drop file handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      addUploadedFile(e.dataTransfer.files[0].name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      addUploadedFile(e.target.files[0].name);
    }
  };

  const addUploadedFile = (fileName: string) => {
    const newFile = {
      name: fileName,
      status: 'Oczekuje_Na_Weryfikacje'
    };
    setUploadedFiles([...uploadedFiles, newFile]);
    setToastMsg('Plik przesłany. Rozpoczęto weryfikację dyplomu! 📄');
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col h-full bg-brand-bg text-brand-text max-w-md mx-auto relative font-sans">
      {/* Toast confirmation */}
      <AnimatePresence>
        {toastMsg && (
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
              <span>{toastMsg}</span>
            </div>
            <button onClick={() => setToastMsg('')} className="p-1 -mr-1 hover:bg-brand-dark/10 rounded-lg text-brand-dark/70">
              <X className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center px-6 py-5 border-b border-brand-border bg-brand-bg/80 backdrop-blur-md sticky top-0 z-10">
        <button 
          id="profile_edit_back_btn"
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-brand-card text-brand-text transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="ml-3 font-display font-bold text-lg text-brand-text">Edytuj swój Profil</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 pb-20">

        {/* Big Avatar Header */}
        <div className="flex flex-col items-center space-y-3 py-2">
          <div className="w-20 h-20 rounded-full bg-brand-accent/20 border-2 border-brand-accent flex items-center justify-center text-brand-accent font-display text-3xl font-bold shadow-xl relative">
            {name ? name.charAt(0).toUpperCase() : 'U'}
            <div className="absolute bottom-0 right-0 p-1.5 rounded-full bg-brand-accent text-brand-dark border border-brand-card cursor-pointer hover:scale-105 transition-transform">
              <Edit2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-center">
            <h3 className="font-display font-bold text-base text-brand-text">{name} {surname}</h3>
            <span className="text-xs text-brand-accent font-mono font-semibold uppercase tracking-wider">{user.role}</span>
          </div>
        </div>

        {/* Profile edit form */}
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {/* Imię */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-text-muted ml-1">Imię</label>
              <input
                id="edit_name_input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 bg-brand-card border border-brand-border rounded-xl text-brand-text text-xs focus:border-brand-accent focus:outline-none"
                required
              />
            </div>
            {/* Nazwisko */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-text-muted ml-1">Nazwisko</label>
              <input
                id="edit_surname_input"
                type="text"
                value={surname}
                onChange={(e) => setSurname(e.target.value)}
                className="w-full p-3 bg-brand-card border border-brand-border rounded-xl text-brand-text text-xs focus:border-brand-accent focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Telefon */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-text-muted ml-1">Numer telefonu</label>
              <input
                id="edit_phone_input"
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-3 bg-brand-card border border-brand-border rounded-xl text-brand-text text-xs font-mono focus:border-brand-accent focus:outline-none"
              />
            </div>
            {/* Wiek */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-text-muted ml-1">Wiek</label>
              <input
                id="edit_age_input"
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full p-3 bg-brand-card border border-brand-border rounded-xl text-brand-text text-xs focus:border-brand-accent focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Specialization Edit (Psychologist/Student only) */}
          {isPsychologist && (
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-brand-text-muted ml-1 flex items-center space-x-1.5">
                  <GraduationCap className="w-4 h-4 text-brand-accent" />
                  <span>Kierunki Pomocy (Specjalizacje)</span>
                </label>
                <button
                  id="edit_specializations_trigger"
                  type="button"
                  onClick={() => setShowSpecModal(true)}
                  className="text-xs font-bold text-brand-accent hover:underline cursor-pointer"
                >
                  + Edytuj
                </button>
              </div>

              {selectedSpecs.length === 0 ? (
                <div className="p-3 border border-brand-border border-dashed rounded-xl text-center text-xs text-brand-text-muted italic">
                  Brak wybranych kierunków pomocy
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {selectedSpecs.map((s) => (
                    <span 
                      key={s} 
                      className="px-2.5 py-1 text-[11px] font-medium bg-brand-card border border-brand-border rounded-lg text-brand-text"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Hourly Rate (Psychologist/Student only) */}
          {isPsychologist && (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-text-muted ml-1">Domyślna stawka godzinowa (WKT / godz.)</label>
              <input
                id="edit_price_input"
                type="number"
                value={defaultPrice}
                onChange={(e) => setDefaultPrice(e.target.value)}
                className="w-full p-3 bg-brand-card border border-brand-border rounded-xl text-brand-text text-xs font-mono focus:border-brand-accent focus:outline-none"
                placeholder="Np. 220"
                required
              />
            </div>
          )}

          {/* Bio / Concerns */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-brand-text-muted ml-1">
              {user.role === 'Pacjent' ? 'Twoje obawy / Czego poszukujesz' : 'Bio zawodowe / O mnie'}
            </label>
            <textarea
              id="edit_bio_input"
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-3.5 bg-brand-card border border-brand-border rounded-xl text-brand-text text-xs focus:border-brand-accent focus:outline-none resize-none leading-relaxed"
            />
          </div>

          {/* Skany dyplomów (File Upload Slot for Psychologists/Students as requested) */}
          {isPsychologist && (
            <div className="space-y-3 pt-3 border-t border-brand-border/60">
              <label className="text-xs font-semibold text-brand-text-muted ml-1 block">Weryfikacja Kwalifikacji i Dyplomów</label>
              
              {/* Drag and Drop File input container */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={handleUploadClick}
                className={`border-2 border-dashed rounded-2xl p-5 text-center transition-all cursor-pointer space-y-2 ${
                  isDragging 
                    ? 'border-brand-accent bg-brand-accent/5' 
                    : 'border-brand-border bg-brand-card/20 hover:border-brand-border/80'
                }`}
              >
                <input 
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".pdf,.png,.jpg,.jpeg"
                />
                <div className="flex justify-center text-brand-accent">
                  <UploadCloud className="w-8 h-8 animate-pulse" />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-text">Przeciągnij i upuść plik dyplomu lub kliknij</p>
                  <p className="text-[10px] text-brand-text-muted/60 mt-0.5">Obsługujemy pliki PDF, PNG, JPG do 10MB</p>
                </div>
              </div>

              {/* Uploaded files listing */}
              {uploadedFiles.length > 0 && (
                <div className="space-y-2">
                  {uploadedFiles.map((f, i) => (
                    <div 
                      key={i} 
                      className="p-3 bg-brand-card border border-brand-border rounded-xl flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-brand-accent" />
                        <span className="font-medium text-brand-text truncate max-w-[200px]">{f.name}</span>
                      </div>
                      <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                        f.status === 'Certyfikat_Zweryfikowany_Przez_Wektor'
                          ? 'bg-green-500/10 text-green-400'
                          : 'bg-yellow-500/10 text-yellow-500'
                      }`}>
                        {f.status === 'Certyfikat_Zweryfikowany_Przez_Wektor' ? 'Zweryfikowany' : 'Weryfikacja'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Form Actions */}
          <div className="pt-4 flex gap-3">
            <button
              id="profile_edit_cancel_btn"
              type="button"
              onClick={onBack}
              className="flex-1 py-3.5 px-4 rounded-xl border border-brand-border bg-transparent text-brand-text-muted font-display font-semibold text-sm hover:bg-brand-bg transition-colors"
            >
              Anuluj
            </button>
            <button
              id="profile_edit_save_btn"
              type="submit"
              className="flex-1 py-3.5 px-4 rounded-xl bg-brand-accent text-brand-dark font-display font-bold text-sm hover:bg-brand-accent-hover active:scale-95 transition-all"
            >
              Zapisz Profil
            </button>
          </div>
        </form>
      </div>

      {/* MODAL: SPECIALIZATION CHECKLIST */}
      <AnimatePresence>
        {showSpecModal && (
          <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-full bg-brand-card border-t border-brand-border rounded-t-[32px] p-6 pb-8 space-y-5 shadow-2xl h-[70%] flex flex-col"
            >
              <div className="flex items-center justify-between pb-2 border-b border-brand-border/40 shrink-0">
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-base text-brand-text">Kierunki rozwoju (Specjalizacje)</h3>
                  <p className="text-xs text-brand-text-muted">Zaznacz kierunki, w których pomagasz.</p>
                </div>
                <button
                  id="close_spec_modal_btn"
                  onClick={() => setShowSpecModal(false)}
                  className="p-1.5 rounded-full hover:bg-brand-bg text-brand-text-muted hover:text-brand-text"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Specialization checkboxes scrolling box */}
              <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                {allSpecializations.map((spec) => {
                  const isChecked = selectedSpecs.includes(spec);
                  return (
                    <button
                      id={`spec_btn_${spec.replace(/\s+/g, '_')}`}
                      key={spec}
                      type="button"
                      onClick={() => handleToggleSpec(spec)}
                      className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition-all ${
                        isChecked
                          ? 'bg-brand-accent/10 border-brand-accent text-brand-accent'
                          : 'bg-brand-bg/50 border-brand-border text-brand-text hover:border-brand-border/80'
                      }`}
                    >
                      <span className="text-xs font-semibold">{spec}</span>
                      <div className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center ${
                        isChecked ? 'border-brand-accent bg-brand-accent text-brand-dark' : 'border-brand-border'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                id="save_specs_btn"
                onClick={() => setShowSpecModal(false)}
                className="w-full py-3.5 px-6 rounded-xl bg-brand-accent text-brand-dark font-display font-bold text-sm hover:bg-brand-accent-hover shrink-0"
              >
                Zatwierdź Wybór
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
