import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Bell, 
  Check,
  Eye,
  EyeOff
} from 'lucide-react';

interface ProfileProps {
  profile: {
    name: string;
    phone: string;
  };
  onBack: () => void;
}

export default function Profile({ profile, onBack }: ProfileProps) {
  // Active interactive sheets
  const [activeDialog, setActiveDialog] = useState<'language' | 'password' | 'privacy' | 'terms' | null>(null);
  
  // Interactive states
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'hi' | 'zh'>('en');
  const [passwordForm, setPasswordForm] = useState({
    current: '',
    newPass: '',
    confirm: ''
  });
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [isAlertActive, setIsAlertActive] = useState(false);

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordForm.current || !passwordForm.newPass || !passwordForm.confirm) {
      setPasswordError('Please fill in all security fields.');
      return;
    }
    if (passwordForm.newPass !== passwordForm.confirm) {
      setPasswordError('New passwords do not match.');
      return;
    }
    if (passwordForm.newPass.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      return;
    }
    setPasswordError('');
    setPasswordSuccess(true);
    setTimeout(() => {
      setPasswordSuccess(false);
      setPasswordForm({ current: '', newPass: '', confirm: '' });
      setActiveDialog(null);
    }, 2000);
  };

  const handleLanguageSelect = (lang: 'en' | 'hi' | 'zh') => {
    setCurrentLanguage(lang);
    setIsAlertActive(true);
    setTimeout(() => {
      setIsAlertActive(false);
      setActiveDialog(null);
    }, 1500);
  };

  return (
    <div className="absolute inset-0 bg-[#13261E] text-sans flex flex-col z-35 overflow-y-auto select-none">
      {/* 1. Immersive Top Navigation Bar matching the image */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2 shrink-0 z-40">
        <button 
          onClick={onBack}
          className="text-black hover:text-[#2d3748] transition p-1 hover:bg-black/5 rounded-full cursor-pointer"
          id="profile-back-btn"
        >
          <ChevronLeft size={24} strokeWidth={3} />
        </button>
        <span className="text-[16px] font-black tracking-tight text-[#112c1e]/70 font-sans">
          Profile
        </span>
        <button className="text-black p-1 relative hover:bg-black/5 rounded-full cursor-pointer">
          <Bell size={21} strokeWidth={2.8} className="text-black fill-black" />
          <span className="absolute top-[5px] right-[5px] h-2 w-2 rounded-full bg-rose-500 border border-[#13261E]" />
        </button>
      </div>

      {/* 2. Banner with Logo Design "SPACron" matching the image */}
      <div className="px-3.5 mt-2 shrink-0">
        <div className="w-full h-[120px] rounded-[32px] relative overflow-hidden bg-[#648273] border border-black/5 flex items-center justify-center shadow-inner">
          {/* Beautiful warm-cool directional lighting/shadow overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#556e61] via-[#648273] to-[#7fa08f] opacity-100" />
          
          {/* Authentic SVG Fractal Noise Texture Overlay */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.35] pointer-events-none mix-blend-overlay" width="100%" height="100%">
            <filter id="profile-banner-noise">
              <feTurbulence 
                type="fractalNoise" 
                baseFrequency="0.9" 
                numOctaves="4" 
                stitchTiles="stitch" 
              />
              <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.8 0"/>
            </filter>
            <rect width="100%" height="100%" filter="url(#profile-banner-noise)" />
          </svg>

          {/* Secondary micro-mesh grid layer to reinforce layout geometry */}
          <div className="absolute inset-0 bg-[radial-gradient(#112c1e_1px,transparent_1px)] [background-size:12px_12px] opacity-[0.12]" />
          
          {/* SPACron Logo in forest shade #112c1e */}
          <div className="flex items-center gap-1 mt-1 select-none relative z-10 scale-[1.05]">
            {/* Custom SVG 'S' with horizontal striped segments matching the image */}
            <svg width="45" height="45" viewBox="0 0 100 100" className="opacity-90">
              <g fill="#112c1e">
                {/* Stripe 1 */}
                <rect x="15" y="15" width="70" height="9" rx="4.5" />
                {/* Stripe 2 */}
                <rect x="15" y="32" width="44" height="9" rx="4.5" />
                {/* Stripe 3 */}
                <rect x="15" y="49" width="70" height="9" rx="4.5" />
                {/* Stripe 4 */}
                <rect x="41" y="66" width="44" height="9" rx="4.5" />
                {/* Stripe 5 */}
                <rect x="15" y="83" width="70" height="9" rx="4.5" />
              </g>
            </svg>
            <span className="text-[37px] font-black tracking-tighter text-[#112c1e] font-sans" style={{ letterSpacing: '-0.07em' }}>
              PACron
            </span>
          </div>
        </div>
      </div>

      {/* 3. Overlapping Card matching the image */}
      <div className="px-3.5 -mt-7 shrink-0 relative z-10">
        <div className="bg-[#D9DCDA] rounded-[32px] pt-10 pb-6 px-6 text-center relative shadow-md">
          {/* Circular avatar protruding */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-[66px] h-[66px] rounded-full bg-[#cbd5e1] border-[3.5px] border-[#13261E] shadow-md flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Custom corporate avatar matching image */}
                <circle cx="50" cy="50" r="50" fill="#cbddeb" />
                {/* Suit & Shirt */}
                <path d="M 15,90 C 25,65 75,65 85,90 Z" fill="#466fa1" />
                <path d="M 40,65 L 50,82 L 60,65 Z" fill="#ffffff" />
                <path d="M 48,70 L 50,85 L 52,70 Z" fill="#eb4d4b" />
                {/* Neck & Head */}
                <rect x="43" y="42" width="14" height="15" fill="#fdd4c5" />
                <path d="M 50,20 C 35,20 35,45 50,45 C 65,45 65,20 50,20 Z" fill="#fdd4c5" stroke="#f0baa6" strokeWidth="0.5" />
                {/* Hair */}
                <path d="M 36,25 C 40,16 60,16 64,25 C 67,18 55,13 50,15 C 45,13 33,18 36,25 Z" fill="#2d3748" />
                <path d="M 35,24 L 38,32 L 42,26 Z" fill="#2d3748" />
                <path d="M 65,24 L 62,32 L 58,26 Z" fill="#2d3748" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <h3 className="text-[19px] font-black text-[#1d372c] leading-tight tracking-tight mt-1 font-sans">
            Hello , {profile.name}
          </h3>
          <p className="text-[13.5px] font-extrabold text-[#4d6256] font-mono mt-1 tracking-tight">
            {profile.phone}
          </p>
        </div>
      </div>

      {/* 4. Action Menu Buttons matching the image */}
      <div className="flex-1 px-3.5 pt-4 pb-6 space-y-3.5">
        
        {/* Language setup */}
        <button
          onClick={() => setActiveDialog('language')}
          className="w-full h-[58px] bg-[#D9DCDA] hover:bg-[#ccd0cd] active:scale-[0.99] transition-all rounded-[24px] px-[18px] flex items-center gap-[15px] text-left shadow-sm cursor-pointer"
        >
          {/* Clean overlapping card representation for Language */}
          <div className="w-[34px] h-[30px] relative flex items-center justify-center shrink-0">
            <div className="absolute left-[2px] top-[7px] w-[18px] h-[20px] bg-black rounded-[3px] flex items-center justify-center -rotate-[10deg] shadow">
              <span className="text-white text-[9px] font-black leading-none font-sans">文</span>
            </div>
            <div className="absolute right-[2px] top-[3px] w-[18px] h-[20px] bg-black rounded-[3px] flex items-center justify-center rotate-[10deg] shadow border border-[#D9DCDA]/15">
              <span className="text-white text-[9px] font-bold leading-none font-sans">A</span>
            </div>
          </div>
          <span className="text-[14.5px] font-black text-[#1d372c] tracking-tight font-sans">Language setup</span>
        </button>

        {/* Change Password */}
        <button
          onClick={() => setActiveDialog('password')}
          className="w-full h-[58px] bg-[#D9DCDA] hover:bg-[#ccd0cd] active:scale-[0.99] transition-all rounded-[24px] px-[18px] flex items-center gap-[15px] text-left shadow-sm cursor-pointer"
        >
          {/* Custom Lock SVG with keyhole knock-out */}
          <div className="w-[34px] h-[30px] flex items-center justify-center shrink-0">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="text-black">
              <rect x="5" y="11" width="14" height="11" rx="2.5" />
              <path d="M12 3a5 5 0 0 0-5 5v3h10V8a5 5 0 0 0-5-5zm-3 8V8a3 3 0 0 1 6 0v3H9z" fillRule="evenodd" clipRule="evenodd" />
              <circle cx="12" cy="15.5" r="1.5" fill="#D9DCDA" />
              <rect x="11.5" y="16.5" width="1" height="3" rx="0.5" fill="#D9DCDA" />
            </svg>
          </div>
          <span className="text-[14.5px] font-black text-[#1d372c] tracking-tight font-sans">Change Password</span>
        </button>

        {/* Privacy Policy */}
        <button
          onClick={() => setActiveDialog('privacy')}
          className="w-full h-[58px] bg-[#D9DCDA] hover:bg-[#ccd0cd] active:scale-[0.99] transition-all rounded-[24px] px-[18px] flex items-center gap-[15px] text-left shadow-sm cursor-pointer"
        >
          {/* Custom Shield SVG with Keyhole */}
          <div className="w-[34px] h-[30px] flex items-center justify-center shrink-0">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="text-black">
              <path d="M12 2C7.5 3.5 4 6.5 4 11s3.5 8.5 8 11c4.5-2.5 8-6.5 8-11s-3.5-7.5-8-11z" fillRule="evenodd" />
              <circle cx="12" cy="11.5" r="1.5" fill="#D9DCDA" />
              <path d="M11 12.5h2l.5 3.5h-3z" fill="#D9DCDA" />
            </svg>
          </div>
          <span className="text-[14.5px] font-black text-[#1d372c] tracking-tight font-sans">Privacy Policy</span>
        </button>

        {/* Terms & Conditions */}
        <button
          onClick={() => setActiveDialog('terms')}
          className="w-full h-[58px] bg-[#D9DCDA] hover:bg-[#ccd0cd] active:scale-[0.99] transition-all rounded-[24px] px-[18px] flex items-center gap-[15px] text-left shadow-sm cursor-pointer"
        >
          {/* Custom Document SVG with checklist ticks */}
          <div className="w-[34px] h-[30px] flex items-center justify-center shrink-0">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="text-black">
              <rect x="4" y="2" width="16" height="20" rx="3" />
              <rect x="7" y="6" width="10" height="2" rx="1" fill="#D9DCDA" />
              <rect x="7" y="11" width="10" height="2" rx="1" fill="#D9DCDA" />
              <rect x="7" y="16" width="6" height="2" rx="1" fill="#D9DCDA" />
              <circle cx="16" cy="16.5" r="4.5" fill="black" stroke="#D9DCDA" strokeWidth="1.5" />
              <path d="M14.5 16.5l1 1 2-2" fill="none" stroke="#D9DCDA" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-[14.5px] font-black text-[#1d372c] tracking-tight font-sans">Terms & Conditions</span>
        </button>

      </div>

      {/* Aesthetic iOS-style bottom Home Indicator bar */}
      <div className="w-full shrink-0 pt-1 pb-2">
        <div className="w-[35%] h-[4.5px] bg-[#6d8276] rounded-full mx-auto opacity-75" />
      </div>

      {/* 5. IMMERSIVE DIALOG MODAL / SLIDE-UP OVERLAYS */}
      {activeDialog && (
        <div className="absolute inset-0 bg-[#000000]/70 flex items-end justify-center z-50 p-2 text-left">
          <div className="bg-[#121c18] border border-emerald-900/30 rounded-t-3xl rounded-b-2xl w-full max-h-[85%] overflow-y-auto p-5 pb-7 shadow-2xl relative">
            <div className="w-10 h-1 bg-emerald-800/20 rounded-full mx-auto mb-4" />
            
            {/* a. Language Selection dialog */}
            {activeDialog === 'language' && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-black text-emerald-350">Language Setup</h4>
                  <p className="text-[10px] text-slate-400">Select active locale for SPACron dispatch alerts.</p>
                </div>

                <div className="space-y-2 mt-4 text-[12px]">
                  {[
                    { code: 'en' as const, name: 'English (US / Global)', native: 'English' },
                    { code: 'hi' as const, name: 'हिन्दी (Hindi)', native: 'Hindi' },
                    { code: 'zh' as const, name: '中文 (Mandarin)', native: 'Chinese' }
                  ].map((l) => (
                    <button
                      key={l.code}
                      onClick={() => handleLanguageSelect(l.code)}
                      className={`w-full p-3 rounded-xl flex items-center justify-between transition-all outline-none ${
                        currentLanguage === l.code 
                          ? 'bg-emerald-950/50 border border-emerald-500/30 text-emerald-350' 
                          : 'bg-[#0b120f] border border-slate-900 text-slate-350'
                      }`}
                    >
                      <div className="text-left font-mono">
                        <span className="font-bold">{l.name}</span>
                        <span className="block text-[9.5px] text-slate-500">{l.native}</span>
                      </div>
                      {currentLanguage === l.code && <Check size={16} className="text-emerald-400 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* b. Change Password dialog */}
            {activeDialog === 'password' && (
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div>
                  <h4 className="text-sm font-black text-emerald-350">Change Account Password</h4>
                  <p className="text-[10px] text-slate-400">Secure secure login credentials with military-grade standards.</p>
                </div>

                {passwordError && (
                  <div className="p-2 border border-rose-950 bg-rose-950/20 text-rose-450 rounded text-[9.5px] font-mono leading-none font-sans">
                    ⚠ {passwordError}
                  </div>
                )}

                {passwordSuccess && (
                  <div className="p-2.5 border border-emerald-950 bg-emerald-950/40 text-emerald-350 rounded text-[10px] font-mono text-center flex items-center justify-center gap-2 font-sans">
                    <Check size={12} className="text-emerald-400 animate-bounce" /> Password secured successfully
                  </div>
                )}

                <div className="space-y-3">
                  <div className="relative">
                    <span className="text-[8px] text-slate-500 font-mono block mb-1">CURRENT PASSWORD</span>
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={passwordForm.current}
                      onChange={(e) => setPasswordForm(p => ({ ...p, current: e.target.value }))}
                      className="w-full text-xs p-2.5 rounded-lg bg-[#0a0f0d] border border-emerald-900/30 text-emerald-100 outline-none focus:border-emerald-555"
                      placeholder="••••••••"
                    />
                  </div>

                  <div className="relative">
                    <span className="text-[8px] text-slate-500 font-mono block mb-1">NEW PASSPHRASE</span>
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={passwordForm.newPass}
                      onChange={(e) => setPasswordForm(p => ({ ...p, newPass: e.target.value }))}
                      className="w-full text-xs p-2.5 rounded-lg bg-[#0a0f0d] border border-emerald-900/30 text-emerald-100 outline-none focus:border-emerald-555"
                      placeholder="Minimum 6 characters"
                    />
                  </div>

                  <div className="relative">
                    <span className="text-[8px] text-slate-500 font-mono block mb-1">CONFIRM PASSPHRASE</span>
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={passwordForm.confirm}
                      onChange={(e) => setPasswordForm(p => ({ ...p, confirm: e.target.value }))}
                      className="w-full text-xs p-2.5 rounded-lg bg-[#0a0f0d] border border-emerald-900/30 text-emerald-100 outline-none focus:border-emerald-555"
                      placeholder="Repeat details exactly"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="text-[9px] text-emerald-450 hover:text-emerald-400 font-mono flex items-center gap-1 cursor-pointer pt-1"
                  >
                    {showPass ? <EyeOff size={11} /> : <Eye size={11} />}
                    <span>{showPass ? 'Hide passwords' : 'Show character passwords'}</span>
                  </button>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveDialog(null)}
                    className="flex-1 bg-stone-900 text-stone-300 py-2 rounded-lg text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-emerald-700 text-white py-2 rounded-lg text-xs font-bold"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}

            {/* c. Privacy Policy dialog */}
            {activeDialog === 'privacy' && (
              <div className="space-y-3 font-mono text-[9px] leading-relaxed text-slate-300">
                <div className="mb-1 font-sans">
                  <h4 className="text-sm font-black text-emerald-350">Privacy Policy</h4>
                  <p className="text-[10px] text-slate-400">Security & telemetry disclosure logs.</p>
                </div>

                <div className="bg-[#0b120f] p-3 rounded-lg border border-slate-900 space-y-2 h-[220px] overflow-y-auto">
                  <strong className="text-emerald-350 block border-b border-emerald-900/30 pb-1">1. Live GPS tracking logs</strong>
                  <p>In accordance with the outer smartphone's coordinates synchronizer, our system records active coordinates shifting to verify dropoff cargo transactions in real-time.</p>
                  
                  <strong className="text-emerald-350 block border-b border-emerald-900/30 pb-1">2. Payout details</strong>
                  <p>Historical runs earn secondary cleared values (₹). All payments are credited locally to the persistent storage framework of the browser device.</p>
                  
                  <strong className="text-emerald-350 block border-b border-emerald-900/30 pb-1">3. Sandbox disclosure</strong>
                  <p>All client profiles, telephone contacts, and keys are stored statically as part of AI Studio sandbox. No data ever leaves the local frame containment.</p>
                </div>

                <button
                  onClick={() => setActiveDialog(null)}
                  className="w-full bg-emerald-850 text-white font-sans font-black py-2.5 rounded-lg text-[10.5px] mt-2 shadow"
                >
                  I Understand & Accept
                </button>
              </div>
            )}

            {/* d. Terms & Conditions dialog */}
            {activeDialog === 'terms' && (
              <div className="space-y-3 font-mono text-[9px] leading-relaxed text-slate-300">
                <div className="mb-1 font-sans">
                  <h4 className="text-sm font-black text-emerald-350">Terms & Conditions</h4>
                  <p className="text-[10px] text-slate-400">Driver codes, bypass restrictions & conditions.</p>
                </div>

                <div className="bg-[#0b120f] p-3 rounded-lg border border-slate-900 space-y-2 h-[220px] overflow-y-auto">
                  <strong className="text-emerald-350 block border-b border-emerald-900/30 pb-1">1. Dispatch Pool rules</strong>
                  <p>Accepting a task creates a delivery contract. The operator has until the estimated minutes expire to transit the cargo safely to its destination.</p>

                  <strong className="text-emerald-350 block border-b border-emerald-900/30 pb-1">2. Bypass guidelines</strong>
                  <p>Bypassing/declining active runs drops them from active memory. They can be resubmitted inside the Tasks History panel using the RESTORE OFFER mechanism.</p>

                  <strong className="text-emerald-350 block border-b border-emerald-900/30 pb-1">3. Valuations & payouts</strong>
                  <p>Run payouts are computed on package amount weight. Any claims of cargo theft will permanently disable the local profile driver license.</p>
                </div>

                <button
                  onClick={() => setActiveDialog(null)}
                  className="w-full bg-emerald-850 text-white font-sans font-black py-2.5 rounded-lg text-[10.5px] mt-2 shadow"
                >
                  Confirm Agreements
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. Local feedback toast */}
      {isAlertActive && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 bg-[#162a21] border border-[#2b5c45] text-[#91e0b9] text-[10px] uppercase font-mono px-4 py-2 rounded-xl shadow-2xl flex items-center gap-1.5 animate-bounce font-sans">
          <Check size={11} className="text-[#10b981]" /> Accent modified successfully
        </div>
      )}
    </div>
  );
}
