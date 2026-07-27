import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserRole, Gender, UserProfile } from '../../types';
import { ArrowLeft, CheckCircle2, GraduationCap, Sparkles, MessageCircle, Heart } from 'lucide-react';

interface AuthPageProps {
  onAuthComplete: (user: UserProfile, showTutorial: boolean) => void;
}

export default function AuthPage({ onAuthComplete }: AuthPageProps) {
  // Auth view states: 'welcome' | 'step1' | 'step2' | 'step3' | 'step4' | 'login'
  const [view, setView] = useState<'welcome' | 'step1' | 'step2' | 'step3' | 'step4' | 'login'>('welcome');
  
  // Registration state
  const [role, setRole] = useState<UserRole | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<Gender>('Kobieta');
  const [concerns, setConcerns] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [smsCode, setSmsCode] = useState('');
  const [smsSent, setSmsSent] = useState(false);

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginRole, setLoginRole] = useState<UserRole | null>(null);

  // Error message for role selection
  const [roleError, setRoleError] = useState<string | null>(null);

  const handleNextStep = () => {
    if (view === 'step1') {
      if (!role) {
        setRoleError('Proszę najpierw wybrać swoją rolę.');
        return;
      }
      setRoleError(null);
      setView('step2');
    }
    else if (view === 'step2') setView('step3');
    else if (view === 'step3') setView('step4');
    else if (view === 'step4') {
      const newUser: UserProfile = {
        name: firstName || 'Krzysztof',
        surname: lastName || 'Nowak',
        age: parseInt(age) || 30,
        email: email || 'user@wektor.pl',
        role: role || 'Pacjent',
        gender: gender,
        phone: phone || '+48 501 234 567',
        bio: concerns || 'Zarejestrowany użytkownik platformy Wektor.',
        balance: role === 'Pacjent' ? 100 : 3100, // starting balance 100 WKT for patient, 3100 WKT for psychologist as in screenshots
        specializations: role === 'Psycholog' ? ['Psycholog kliniczny', 'Psychoterapeuta'] : [],
        defaultPrice: role === 'Psycholog' ? 220 : 0,
        transactions: []
      };
      onAuthComplete(newUser, true); // true indicates we show tutorial for new registration
    }
  };

  const handleSocialLogin = (platform: 'Google' | 'Facebook') => {
    const activeRole = view === 'login' ? loginRole : role;
    if (!activeRole) {
      setRoleError(`Proszę najpierw wybrać rolę (Pacjent lub Psycholog), aby móc zalogować się przez ${platform}.`);
      return;
    }
    setRoleError(null);

    // Fill in mock details based on social login and selected role
    const mockUser: UserProfile = {
      name: platform === 'Google' ? 'Google' : 'Facebook',
      surname: 'Nowak',
      age: 29,
      email: `${platform.toLowerCase()}@wektor.pl`,
      role: activeRole, 
      gender: 'Mężczyzna',
      phone: '+48 500 111 222',
      bio: 'Zarejestrowany użytkownik platformy Wektor.',
      balance: activeRole === 'Pacjent' ? 100 : 3100,
      specializations: activeRole === 'Psycholog' ? ['Psycholog kliniczny', 'Psychoterapeuta'] : activeRole === 'Student' ? ['Student V roku'] : [],
      defaultPrice: activeRole === 'Psycholog' ? 220 : 0,
      transactions: []
    };
    onAuthComplete(mockUser, true);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginRole) {
      setRoleError('Proszę najpierw wybrać swoją rolę.');
      return;
    }
    setRoleError(null);
    const existingUser: UserProfile = {
      name: loginEmail.split('@')[0] || 'Krzysztof',
      surname: 'Nowak',
      age: 30,
      email: loginEmail || 'user@wektor.pl',
      role: loginRole,
      gender: 'Mężczyzna',
      phone: '+48 501 234 567',
      bio: 'Zarejestrowany użytkownik platformy Wektor.',
      balance: loginRole === 'Pacjent' ? 100 : 3100,
      specializations: loginRole === 'Psycholog' ? ['Psycholog kliniczny', 'Psychoterapeuta'] : [],
      defaultPrice: loginRole === 'Psycholog' ? 220 : 0,
      transactions: []
    };
    onAuthComplete(existingUser, false); // false indicates existing login, so skip tutorial
  };

  const sendSmsCode = () => {
    if (!phone) return;
    setSmsSent(true);
  };

  return (
    <div className="flex flex-col h-full bg-brand-card text-brand-text w-full relative overflow-hidden font-sans">
      {/* Background ambience */}
      <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[50%] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-15%] w-[70%] h-[40%] rounded-full bg-brand-accent/5 blur-[100px] pointer-events-none" />

      {/* Header section (Not visible on welcome screen) */}
      {view !== 'welcome' && (
        <div className="flex items-center px-6 py-5 border-b border-brand-border bg-brand-card/80 backdrop-blur-md sticky top-0 z-10 mt-6">
          <button 
            id="back_btn"
            onClick={() => {
              if (view === 'step1') setView('welcome');
              else if (view === 'step2') setView('step1');
              else if (view === 'step3') setView('step2');
              else if (view === 'step4') setView('step3');
              else if (view === 'login') setView('welcome');
            }}
            className="p-2 -ml-2 rounded-full hover:bg-brand-border/30 text-brand-text transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <span className="ml-3 font-display font-medium text-lg text-brand-text">
            {view === 'login' ? 'Zaloguj się' : `Krok ${view === 'step1' ? 1 : view === 'step2' ? 2 : view === 'step3' ? 3 : 4} z 4`}
          </span>
          {view !== 'login' && (
            <div className="ml-auto w-24 h-1.5 bg-brand-border rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-brand-accent to-[#f48fc6] transition-all duration-300" 
                style={{ 
                  width: `${view === 'step1' ? 25 : view === 'step2' ? 50 : view === 'step3' ? 75 : 100}%` 
                }} 
              />
            </div>
          )}
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col justify-between px-6 py-6 overflow-y-auto pt-10">
        
        {/* VIEW: Welcome Page */}
        {view === 'welcome' && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col h-full justify-between"
          >
            <div className="space-y-4">
              {/* Top Brand Logo / Title */}
              <div className="flex justify-between items-center pt-2">
                <span className="font-display font-bold text-2xl tracking-tight text-[#2d1e45]">
                  wektor<span className="text-[#f48fc6] font-extrabold text-3xl">.</span>
                </span>
                <span className="text-[10px] font-mono tracking-widest text-brand-text-muted/70 uppercase">v2.0 PRO</span>
              </div>

              {/* Hand-Crafted SVG Character Illustration matching the reference design */}
              <div className="relative flex justify-center items-center h-64 my-2">
                {/* Soft decorative background circle */}
                <div className="absolute w-44 h-44 rounded-full bg-[#fbf5fe] z-0 border border-[#ebdff5]" />
                
                {/* Dark Speech Bubble "hello" with cursive text */}
                <div className="absolute top-8 left-14 z-20 bg-[#2d1e45] text-[#fdfbff] px-4 py-1 rounded-full text-xs font-serif italic font-semibold shadow-md transform -rotate-6 flex items-center justify-center">
                  hello
                  <div className="absolute bottom-[-4px] right-4 w-2 h-2 bg-[#2d1e45] transform rotate-45" />
                </div>

                {/* Cute Pink Cylinder Character */}
                <svg className="w-40 h-56 z-10 filter drop-shadow-sm" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Shadow */}
                  <ellipse cx="100" cy="255" rx="35" ry="6" fill="#2d1e45" fillOpacity="0.1" />

                  {/* Feet */}
                  <path d="M 75 250 L 125 250 L 120 258 L 80 258 Z" fill="#f48fc6" stroke="#2d1e45" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M 83 250 L 83 258" stroke="#2d1e45" strokeWidth="1.5" />
                  <path d="M 117 250 L 117 258" stroke="#2d1e45" strokeWidth="1.5" />

                  {/* Cylinder Body */}
                  <rect x="73" y="110" width="54" height="140" rx="27" fill="#f48fc6" stroke="#2d1e45" strokeWidth="2.5" />
                  <path d="M 100 180 L 100 250" stroke="#2d1e45" strokeWidth="2" strokeDasharray="3 3" />

                  {/* Collar */}
                  <path d="M 73 137 C 73 137, 100 144, 127 137" stroke="#2d1e45" strokeWidth="2.5" />

                  {/* Arms */}
                  <path d="M 73 145 C 55 160, 58 190, 72 205" stroke="#2d1e45" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  <circle cx="73" cy="207" r="5" fill="#f48fc6" stroke="#2d1e45" strokeWidth="2" />

                  <path d="M 127 145 C 145 160, 142 190, 128 205" stroke="#2d1e45" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  <circle cx="128" cy="207" r="5" fill="#f48fc6" stroke="#2d1e45" strokeWidth="2" />

                  {/* Head / Cap */}
                  <path d="M 77 110 C 77 85, 123 85, 123 110 Z" fill="#e87cb5" stroke="#2d1e45" strokeWidth="2.5" />
                  <path d="M 73 110 H 127" stroke="#2d1e45" strokeWidth="2.5" />

                  {/* Face details */}
                  <circle cx="90" cy="120" r="2.5" fill="#2d1e45" />
                  <circle cx="110" cy="120" r="2.5" fill="#2d1e45" />
                  <circle cx="84" cy="124" r="3" fill="#f48fc6" opacity="0.6" />
                  <circle cx="116" cy="124" r="3" fill="#f48fc6" opacity="0.6" />
                  <path d="M 97 125 Q 100 128, 103 125" stroke="#2d1e45" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>

              {/* Slogan & Heading matching the exact typography & rhythm of the mockup */}
              <div className="space-y-3 pt-2 text-left">
                <h2 className="text-4xl font-display font-extrabold text-[#2d1e45] leading-[1.1] tracking-tight">
                  Doing good<br />feels good<span className="text-[#f48fc6]">.</span>
                </h2>
                <p className="text-sm text-brand-text-muted leading-relaxed font-sans font-medium">
                  Wektor to innowacyjna platforma łącząca wykwalifikowanych psychologów, studentów oraz pacjentów poszukujących wsparcia online.
                </p>
              </div>
            </div>

            {/* Bottom Buttons - Beautiful pastel gradient and minimal text link */}
            <div className="space-y-4 mt-8">
              <button
                id="create_account_btn"
                onClick={() => setView('step1')}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#8a64e8] to-[#f48fc6] text-white font-display font-bold text-center hover:brightness-105 active:scale-[0.98] transition-all shadow-md shadow-purple-500/10 cursor-pointer text-sm"
              >
                Get Started
              </button>
              
              <div className="text-center">
                <button
                  id="login_redirect_btn"
                  onClick={() => setView('login')}
                  className="text-xs font-semibold text-[#8a64e8] hover:underline cursor-pointer"
                >
                  Already have an account? Sign In
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW: Register Step 1 - Choose Role */}
        {view === 'step1' && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col h-full justify-between"
          >
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-display font-bold text-[#2d1e45]">Kim jesteś w wektor. ?</h2>
                <p className="text-xs text-brand-text-muted mt-1">Wybierz swoją rolę, aby dostosować funkcjonalności.</p>
              </div>

              {/* Role Cards */}
              <div className="space-y-3">
                <button
                  id="role_pacjent_btn"
                  onClick={() => {
                    setRole('Pacjent');
                    setRoleError(null);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                    role === 'Pacjent' 
                      ? 'bg-[#fbf9ff] border-[#8a64e8] ring-2 ring-[#8a64e8]/20' 
                      : 'bg-brand-card border-[#e3daf5] hover:border-[#8a64e8]/50'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-[#f48fc6]/10 flex items-center justify-center text-[#f48fc6]">
                      <Heart className="w-5 h-5 fill-current" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#2d1e45]">Pacjent</h4>
                      <p className="text-xs text-brand-text-muted">Szukam profesjonalnego wsparcia i rozmowy</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    role === 'Pacjent' ? 'border-[#8a64e8]' : 'border-[#e3daf5]'
                  }`}>
                    {role === 'Pacjent' && <div className="w-2.5 h-2.5 rounded-full bg-[#8a64e8]" />}
                  </div>
                </button>

                <button
                  id="role_psycholog_btn"
                  onClick={() => {
                    setRole('Psycholog');
                    setRoleError(null);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                    role === 'Psycholog' 
                      ? 'bg-[#fbf9ff] border-[#8a64e8] ring-2 ring-[#8a64e8]/20' 
                      : 'bg-brand-card border-[#e3daf5] hover:border-[#8a64e8]/50'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-[#8a64e8]/10 flex items-center justify-center text-[#8a64e8]">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#2d1e45]">Dyplomowany Psycholog</h4>
                      <p className="text-xs text-brand-text-muted">Chcę oferować sesje, doradzać i wspierać</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    role === 'Psycholog' ? 'border-[#8a64e8]' : 'border-[#e3daf5]'
                  }`}>
                    {role === 'Psycholog' && <div className="w-2.5 h-2.5 rounded-full bg-[#8a64e8]" />}
                  </div>
                </button>

                <button
                  id="role_student_btn"
                  onClick={() => {
                    setRole('Student');
                    setRoleError(null);
                  }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                    role === 'Student' 
                      ? 'bg-[#fbf9ff] border-[#8a64e8] ring-2 ring-[#8a64e8]/20' 
                      : 'bg-brand-card border-[#e3daf5] hover:border-[#8a64e8]/50'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-[#aa8bfb]/10 flex items-center justify-center text-[#aa8bfb]">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#2d1e45]">Student Psychologii</h4>
                      <p className="text-xs text-brand-text-muted">Chcę zdobywać praktykę i doświadczenie</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    role === 'Student' ? 'border-[#8a64e8]' : 'border-[#e3daf5]'
                  }`}>
                    {role === 'Student' && <div className="w-2.5 h-2.5 rounded-full bg-[#8a64e8]" />}
                  </div>
                </button>
              </div>

              {/* Social authentication option */}
              <div className="pt-2">
                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-[#e3daf5]"></div>
                  <span className="flex-shrink mx-4 text-[10px] font-mono tracking-wider text-brand-text-muted uppercase">lub kontynuuj przez</span>
                  <div className="flex-grow border-t border-[#e3daf5]"></div>
                </div>

                {roleError && (
                  <div className="mt-2.5 p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-xl font-medium flex items-center space-x-2">
                    <span className="shrink-0">⚠️</span>
                    <span>{roleError}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 mt-3">
                  <button
                    id="oauth_google_btn"
                    onClick={() => handleSocialLogin('Google')}
                    className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-white hover:bg-[#fbf9ff] border border-[#e3daf5] active:scale-95 transition-all cursor-pointer shadow-sm text-xs font-display font-bold text-[#2d1e45]"
                  >
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    <span>Google</span>
                  </button>
                  <button
                    id="oauth_facebook_btn"
                    onClick={() => handleSocialLogin('Facebook')}
                    className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-white hover:bg-[#fbf9ff] border border-[#e3daf5] active:scale-95 transition-all cursor-pointer shadow-sm text-xs font-display font-bold text-[#2d1e45]"
                  >
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <span>Facebook</span>
                  </button>
                </div>
              </div>
            </div>

            <button
              id="step1_next_btn"
              onClick={handleNextStep}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#8a64e8] to-[#f48fc6] text-white font-display font-bold text-center hover:brightness-105 active:scale-[0.98] transition-all shadow-md shadow-purple-500/10 mt-8 cursor-pointer text-sm"
            >
              Dalej
            </button>
          </motion.div>
        )}

        {/* VIEW: Register Step 2 - Basic Info */}
        {view === 'step2' && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col h-full justify-between"
          >
            <div className="space-y-4">
              {/* Cute character header at top of form */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-display font-bold text-[#2d1e45]">Podstawowe informacje</h2>
                  <p className="text-xs text-brand-text-muted mt-0.5">Uzupełnij dane profilowe, abyśmy mogli dopasować treści.</p>
                </div>
                {/* Micro character icon */}
                <div className="w-12 h-12 rounded-full bg-[#fbf5fe] border border-[#ebdff5] flex items-center justify-center shrink-0">
                  <span className="text-xl">🌸</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-wider text-brand-text-muted uppercase ml-1">Imię</label>
                  <input
                    id="input_first_name"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="np. Lucy"
                    className="w-full p-3 bg-white border border-[#e3daf5] rounded-xl text-brand-text focus:border-[#8a64e8] focus:ring-1 focus:ring-[#8a64e8] focus:outline-none transition-all placeholder:text-brand-text-muted/40 text-sm font-medium"
                  />
                </div>

                {/* Surname */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-wider text-brand-text-muted uppercase ml-1">Nazwisko</label>
                  <input
                    id="input_last_name"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="np. Nowak"
                    className="w-full p-3 bg-white border border-[#e3daf5] rounded-xl text-brand-text focus:border-[#8a64e8] focus:ring-1 focus:ring-[#8a64e8] focus:outline-none transition-all placeholder:text-brand-text-muted/40 text-sm font-medium"
                  />
                </div>

                {/* Age & Gender Row */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-wider text-brand-text-muted uppercase ml-1">Wiek</label>
                    <input
                      id="input_age"
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="np. 25"
                      className="w-full p-3 bg-white border border-[#e3daf5] rounded-xl text-brand-text focus:border-[#8a64e8] focus:ring-1 focus:ring-[#8a64e8] focus:outline-none transition-all placeholder:text-brand-text-muted/40 text-sm font-medium"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold tracking-wider text-brand-text-muted uppercase ml-1">Płeć</label>
                    <div className="flex space-x-1.5 h-[46px]">
                      <button
                        id="gender_kobieta_btn"
                        type="button"
                        onClick={() => setGender('Kobieta')}
                        className={`flex-1 rounded-xl border text-center font-bold text-xs transition-all flex items-center justify-center cursor-pointer ${
                          gender === 'Kobieta'
                            ? 'bg-[#f48fc6]/10 border-[#f48fc6] text-[#e87cb5]'
                            : 'bg-white border-[#e3daf5] text-brand-text-muted'
                        }`}
                      >
                        Kobieta
                      </button>
                      <button
                        id="gender_mezczyzna_btn"
                        type="button"
                        onClick={() => setGender('Mężczyzna')}
                        className={`flex-1 rounded-xl border text-center font-bold text-xs transition-all flex items-center justify-center cursor-pointer ${
                          gender === 'Mężczyzna'
                            ? 'bg-[#8a64e8]/10 border-[#8a64e8] text-[#8a64e8]'
                            : 'bg-white border-[#e3daf5] text-brand-text-muted'
                        }`}
                      >
                        Mężczyzna
                      </button>
                    </div>
                  </div>
                </div>

                {/* Concerns / Bio Textarea */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-wider text-brand-text-muted uppercase ml-1">
                    {role === 'Pacjent' ? 'Czego poszukujesz / Twoje obawy' : 'Krótki opis / O mnie'}
                  </label>
                  <textarea
                    id="input_concerns"
                    rows={2.5}
                    value={concerns}
                    onChange={(e) => setConcerns(e.target.value)}
                    placeholder={role === 'Pacjent' ? 'Opisz pokrótce z czym się zmagasz...' : 'Napisz kilka zdań o sobie i swoim podejściu...'}
                    className="w-full p-3 bg-white border border-[#e3daf5] rounded-xl text-brand-text focus:border-[#8a64e8] focus:ring-1 focus:ring-[#8a64e8] focus:outline-none transition-all placeholder:text-brand-text-muted/40 text-sm resize-none font-medium"
                  />
                </div>
              </div>
            </div>

            <button
              id="step2_next_btn"
              onClick={handleNextStep}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#8a64e8] to-[#f48fc6] text-white font-display font-bold text-center hover:brightness-105 active:scale-[0.98] transition-all shadow-md shadow-purple-500/10 mt-8 cursor-pointer text-sm"
            >
              Dalej
            </button>
          </motion.div>
        )}

        {/* VIEW: Register Step 3 - Phone Verification */}
        {view === 'step3' && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col h-full justify-between"
          >
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-display font-bold text-[#2d1e45]">Weryfikacja telefonu</h2>
                <p className="text-xs text-brand-text-muted mt-1">Do zalogowania i bezpieczeństwa wymagamy weryfikacji SMS.</p>
              </div>

              {/* Small waving upper character style */}
              <div className="relative flex justify-center items-center h-28 my-1">
                <div className="absolute w-20 h-20 rounded-full bg-[#fcf8f2] z-0 border border-[#ebdff5]/60" />
                <svg className="w-24 h-28 z-10 filter drop-shadow-sm" viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <ellipse cx="100" cy="210" rx="30" ry="4" fill="#2d1e45" fillOpacity="0.08" />
                  <path d="M 73 110 H 127 V 210 H 73 Z" fill="#f48fc6" stroke="#2d1e45" strokeWidth="2.5" />
                  <path d="M 73 135 C 73 135, 100 142, 127 135" stroke="#2d1e45" strokeWidth="2.5" />
                  <path d="M 77 110 C 77 85, 123 85, 123 110 Z" fill="#e87cb5" stroke="#2d1e45" strokeWidth="2.5" />
                  <path d="M 73 110 H 127" stroke="#2d1e45" strokeWidth="2.5" />
                  <circle cx="90" cy="120" r="2.5" fill="#2d1e45" />
                  <circle cx="110" cy="120" r="2.5" fill="#2d1e45" />
                  <circle cx="84" cy="124" r="3" fill="#f48fc6" opacity="0.6" />
                  <circle cx="116" cy="124" r="3" fill="#f48fc6" opacity="0.6" />
                  <path d="M 97 125 Q 100 128, 103 125" stroke="#2d1e45" strokeWidth="2" strokeLinecap="round" />
                  <path d="M 73 145 C 55 160, 58 190, 72 205" stroke="#2d1e45" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  <circle cx="73" cy="207" r="5" fill="#f48fc6" stroke="#2d1e45" strokeWidth="2" />
                  <path d="M 127 145 C 145 130, 158 120, 155 100" stroke="#2d1e45" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                  <circle cx="155" cy="100" r="5" fill="#f48fc6" stroke="#2d1e45" strokeWidth="2" />
                </svg>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-wider text-brand-text-muted uppercase ml-1">Numer telefonu</label>
                  <input
                    id="input_phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+48 501 234 567"
                    className="w-full p-3 bg-white border border-[#e3daf5] rounded-xl text-brand-text focus:border-[#8a64e8] focus:ring-1 focus:ring-[#8a64e8] focus:outline-none transition-all placeholder:text-brand-text-muted/40 font-mono text-sm font-medium"
                  />
                </div>

                <button
                  id="send_sms_btn"
                  type="button"
                  onClick={sendSmsCode}
                  className="w-full py-3 px-4 rounded-xl bg-[#fbf9ff] border border-[#e3daf5] hover:border-[#8a64e8]/40 hover:bg-[#8a64e8]/5 text-[#2d1e45] hover:text-[#8a64e8] font-display font-bold text-xs transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
                >
                  <span>➤ Wyślij kod SMS</span>
                </button>

                {smsSent && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-1.5 pt-2"
                  >
                    <label className="text-[10px] font-bold text-[#8a64e8] ml-1 block uppercase tracking-wider">Kod z SMS (wpisz 123456)</label>
                    <input
                      id="input_sms_code"
                      type="text"
                      maxLength={6}
                      value={smsCode}
                      onChange={(e) => setSmsCode(e.target.value)}
                      placeholder="• • • • • •"
                      className="w-full p-3 bg-white border border-[#8a64e8] rounded-xl text-brand-text focus:outline-none transition-all text-center tracking-widest font-bold font-mono text-lg"
                    />
                  </motion.div>
                )}
              </div>
            </div>

            <button
              id="step3_next_btn"
              onClick={handleNextStep}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#8a64e8] to-[#f48fc6] text-white font-display font-bold text-center hover:brightness-105 active:scale-[0.98] transition-all shadow-md shadow-purple-500/10 mt-8 cursor-pointer text-sm"
            >
              Dalej
            </button>
          </motion.div>
        )}

        {/* VIEW: Register Step 4 - Email and 2FA */}
        {view === 'step4' && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col h-full justify-between"
          >
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-display font-bold text-[#2d1e45]">Dane logowania i 2FA</h2>
                <p className="text-xs text-brand-text-muted mt-1">Ustaw e-mail i dwuetapowe hasło autoryzacji.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-wider text-brand-text-muted uppercase ml-1">Adres E-mail</label>
                  <input
                    id="input_email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="np. lucy@gmail.com"
                    className="w-full p-3 bg-white border border-[#e3daf5] rounded-xl text-brand-text focus:border-[#8a64e8] focus:ring-1 focus:ring-[#8a64e8] focus:outline-none transition-all placeholder:text-brand-text-muted/40 text-sm font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-wider text-brand-text-muted uppercase ml-1">Hasło</label>
                  <input
                    id="input_password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="np. lucy_123"
                    className="w-full p-3 bg-white border border-[#e3daf5] rounded-xl text-brand-text focus:border-[#8a64e8] focus:ring-1 focus:ring-[#8a64e8] focus:outline-none transition-all placeholder:text-brand-text-muted/40 text-sm font-medium"
                  />
                </div>

                <div className="flex items-start p-4 bg-[#fbf9ff] rounded-2xl border border-[#e3daf5] mt-4 shadow-sm">
                  <span className="text-xl mr-3">🛡️</span>
                  <p className="text-xs text-brand-text-muted leading-relaxed font-medium">
                    Wektor wykorzystuje automatyczną dwuetapową autoryzację przez pocztę e-mail, gwarantując pacjentom 100% anonimowości i bezpieczeństwa.
                  </p>
                </div>
              </div>
            </div>

            <button
              id="step4_finish_btn"
              onClick={handleNextStep}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#8a64e8] to-[#f48fc6] text-white font-display font-bold text-center hover:brightness-105 active:scale-[0.98] transition-all shadow-md shadow-purple-500/10 mt-8 cursor-pointer text-sm"
            >
              Zakończ i Zapisz
            </button>
          </motion.div>
        )}

        {/* VIEW: Login */}
        {view === 'login' && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col h-full justify-between"
          >
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div>
                <h2 className="text-2xl font-display font-extrabold text-[#2d1e45]">Witaj ponownie</h2>
                <p className="text-xs text-brand-text-muted mt-0.5">Zaloguj się do swojego istniejącego konta.</p>
              </div>

              {/* Login Role Selector */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold tracking-wider text-brand-text-muted uppercase ml-1 block">Wybierz rolę do logowania</label>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    id="login_role_pacjent_btn"
                    type="button"
                    onClick={() => {
                      setLoginRole('Pacjent');
                      setRoleError(null);
                    }}
                    className={`py-3.5 px-3 rounded-xl border text-center font-bold text-xs transition-all cursor-pointer ${
                      loginRole === 'Pacjent'
                        ? 'bg-[#f48fc6]/10 border-[#f48fc6] text-[#e87cb5] ring-2 ring-[#f48fc6]/20'
                        : 'bg-white border-[#e3daf5] text-brand-text-muted hover:border-[#8a64e8]/50'
                    }`}
                  >
                    Pacjent
                  </button>
                  <button
                    id="login_role_psycholog_btn"
                    type="button"
                    onClick={() => {
                      setLoginRole('Psycholog');
                      setRoleError(null);
                    }}
                    className={`py-3.5 px-3 rounded-xl border text-center font-bold text-xs transition-all cursor-pointer ${
                      loginRole === 'Psycholog'
                        ? 'bg-[#8a64e8]/10 border-[#8a64e8] text-[#8a64e8] ring-2 ring-[#8a64e8]/20'
                        : 'bg-white border-[#e3daf5] text-brand-text-muted hover:border-[#8a64e8]/50'
                    }`}
                  >
                    Psycholog
                  </button>
                </div>
              </div>

              {roleError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-xl font-medium flex items-center space-x-2 animate-pulse">
                  <span className="shrink-0">⚠️</span>
                  <span>{roleError}</span>
                </div>
              )}

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-wider text-brand-text-muted uppercase ml-1">Adres E-mail</label>
                  <input
                    id="login_email_input"
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="np. lucy@wektor.pl"
                    className="w-full p-3 bg-white border border-[#e3daf5] rounded-xl text-brand-text focus:border-[#8a64e8] focus:ring-1 focus:ring-[#8a64e8] focus:outline-none transition-all placeholder:text-brand-text-muted/40 text-sm font-medium"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold tracking-wider text-brand-text-muted uppercase ml-1">Hasło</label>
                  <input
                    id="login_password_input"
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full p-3 bg-white border border-[#e3daf5] rounded-xl text-brand-text focus:border-[#8a64e8] focus:ring-1 focus:ring-[#8a64e8] focus:outline-none transition-all placeholder:text-brand-text-muted/40 text-sm font-medium"
                    required
                  />
                </div>
              </div>

              {/* Social login choice */}
              <div className="space-y-3 pt-2">
                <button
                  id="submit_login_btn"
                  type="submit"
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#8a64e8] to-[#f48fc6] text-white font-display font-bold text-center hover:brightness-105 active:scale-[0.98] transition-all shadow-md shadow-purple-500/10 cursor-pointer text-sm"
                >
                  Zaloguj się
                </button>

                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-[#e3daf5]"></div>
                  <span className="flex-shrink mx-4 text-[10px] font-mono tracking-wider text-brand-text-muted uppercase">lub zaloguj się przez</span>
                  <div className="flex-grow border-t border-[#e3daf5]"></div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    id="login_oauth_google_btn"
                    type="button"
                    onClick={() => handleSocialLogin('Google')}
                    className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-white hover:bg-[#fbf9ff] border border-[#e3daf5] active:scale-95 transition-all cursor-pointer shadow-sm text-xs font-display font-bold text-[#2d1e45]"
                  >
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    <span>Google</span>
                  </button>
                  <button
                    id="login_oauth_facebook_btn"
                    type="button"
                    onClick={() => handleSocialLogin('Facebook')}
                    className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-white hover:bg-[#fbf9ff] border border-[#e3daf5] active:scale-95 transition-all cursor-pointer shadow-sm text-xs font-display font-bold text-[#2d1e45]"
                  >
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <span>Facebook</span>
                  </button>
                </div>
              </div>
            </form>

            <div className="text-center mt-6">
              <button
                id="toggle_to_register_btn"
                onClick={() => setView('step1')}
                className="text-xs font-semibold text-[#8a64e8] hover:underline cursor-pointer"
              >
                Nie masz konta? Utwórz konto
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
