import React, { useState } from 'react';
import './App.css';

// CARTMITRA ELITE SAFE THEME
const THEME = {
  primary: '#e11d48',    // Coral Crimson Accent
  secondary: '#0f172a',  // Deep Slate Navy Core
  textDark: '#1e293b',   // Charcoal Black Text
  textLight: '#64748b',  // Muted Grey Subtitles
  white: '#ffffff',
  bgSoft: '#f8fafc'       // Light Ice Blue Canvas
};

function App() {
  // GLOBAL APPLICATION STATES
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [userPhone, setUserPhone] = useState('');
  const [view, setView] = useState('HOME'); // Rerouting control panels: HOME, PROFILE, LOGIN_GATEWAY
  
  // LOGIN CONTROL VARIABLES
  const [phoneInput, setPhoneInput] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);

  // LOGIC: INITIAL DISPATCH CHALLENGE
  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (phoneInput.length === 10) {
      setIsOtpSent(true);
      console.log(`[CARTMITRA GATEWAY] SMS Transmitted to +91 ${phoneInput}`);
    } else {
      alert('❌ Error: Mobile number must be exactly 10 digits.');
    }
  };

  // LOGIC: TOKEN CHECKS
  const handleOtpVerify = (e) => {
    e.preventDefault();
    if (otpInput === '1234') {
      setIsUserLoggedIn(true);
      setUserPhone(phoneInput);
      setView('PROFILE'); // Successfully redirecting back to profile view matrix
      setIsOtpSent(false); setOtpInput('');
    } else {
      alert('❌ Access Denied: Invalid OTP.');
    }
  };

  // CONTROL INTERNALS: ROUTING REDIRECTIONS
  const navigateToProfile = () => {
    if (!isUserLoggedIn) {
      setView('LOGIN_GATEWAY');
    } else {
      setView('PROFILE');
    }
  };

  return (
    <div style={{ background: THEME.bgSoft, minHeight: '100vh', fontFamily: 'sans-serif', color: THEME.textDark, paddingBottom: '80px' }}>
      
      {/* TOP HEADER CONTROLS NAVIGATION BAR */}
      <div style={{ background: THEME.white, padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', sticky: 'top', zIndex: 1000 }}>
        <h1 onClick={() => setView('HOME')} style={{ margin: 0, fontSize: '20px', fontWeight: '800', color: THEME.secondary, cursor: 'pointer' }}>CartMitra</h1>
        <div onClick={navigateToProfile} style={{ cursor: 'pointer', fontSize: '14px', fontWeight: '600', color: view === 'PROFILE' || view === 'LOGIN_GATEWAY' ? THEME.primary : THEME.textDark }}>
          👤 Profile / Login
        </div>
      </div>

      {/* CORE FRAMEWORK INTERNALS RENDER DISPATCHER */}
      <div style={{ padding: '20px' }}>
        
        {/* VIEW 1: DYNAMIC PRODUCTS SEED HOME */}
        {view === 'HOME' && (
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <h3>🛒 CartMitra Premium Catalogue</h3>
            <p style={{ color: THEME.textLight, fontSize: '14px' }}>Products feed and promotional blocks setup interface.</p>
            <button onClick={navigateToProfile} style={{ background: THEME.primary, color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', marginTop: '16px' }}>
              {!isUserLoggedIn ? 'Click to Login / Sign Up' : 'View Account Dashboard'}
            </button>
          </div>
        )}

        {/* VIEW 2: CARTMITRA LOGGED IN ACTIVE DASHBOARD */}
        {view === 'PROFILE' && isUserLoggedIn && (
          <div style={{ background: THEME.white, border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden', maxWidth: '500px', margin: '0 auto' }}>
            <div style={{ background: '#f1f5f9', padding: '24px 16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px' }}>👤</div>
              <div>
                <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '700' }}>Verified CartMitra User</h4>
                <span style={{ fontSize: '13px', color: THEME.textLight }}>+91 {userPhone}</span>
              </div>
            </div>
            
            <div style={{ padding: '16px' }}>
              <div onClick={() => alert('Help Centre Framework initialized.')} style={{ padding: '16px', border: '1px solid #cbd5e1', borderRadius: '10px', marginBottom: '12px', cursor: 'pointer', fontWeight: '600' }}>
                📞 Help Centre Directory ›
              </div>
              <div onClick={() => alert('Refer program tracking active.')} style={{ padding: '16px', border: '1px solid #cbd5e1', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' }}>
                🎁 Refer & Earn Rewards ›
              </div>
            </div>

            <div style={{ padding: '16px', borderTop: '1px solid #e2e8f0' }}>
              <button onClick={() => { setIsUserLoggedIn(false); setUserPhone(''); setView('HOME'); }} style={{ width: '100%', padding: '12px', background: THEME.secondary, color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}>
                Disconnect Profile Session
              </button>
            </div>
          </div>
        )}

        {/* VIEW 3: CONDITIONAL SECURITY GATEWAY UNLOCK */}
        {view === 'LOGIN_GATEWAY' && !isUserLoggedIn && (
          <div style={{ background: THEME.white, maxWidth: '400px', margin: '40px auto 0 auto', border: '1px solid #e2e8f0', padding: '32px 24px', borderRadius: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.02)' }}>
            <h3 style={{ margin: '0 0 6px 0', fontSize: '20px', fontWeight: '800' }}>Login or Sign Up</h3>
            <p style={{ margin: '0 0 24px 0', fontSize: '13px', color: THEME.textLight }}>Access your profile management dashboard instantly.</p>

            {!isOtpSent ? (
              <form onSubmit={handlePhoneSubmit}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '0 14px', background: '#fff', marginBottom: '20px' }}>
                  <span style={{ fontWeight: '600', color: THEME.textLight }}>+91</span>
                  <input type="tel" maxLength="10" placeholder="Enter Mobile Number" value={phoneInput} onChange={(e) => setPhoneInput(e.target.value.replace(/[^\d]/g, ''))} required style={{ width: '100%', padding: '14px 0', border: 'none', outline: 'none', fontSize: '15px', color: THEME.textDark, fontWeight: '600' }} />
                </div>
                <button type="submit" style={{ width: '100%', padding: '14px', background: THEME.primary, color: '#fff', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }}>
                  Continue
                </button>
              </form>
            ) : (
              <form onSubmit={handleOtpVerify}>
                <div style={{ background: '#eff6ff', padding: '12px', borderRadius: '6px', fontSize: '12px', color: '#1d4ed8', marginBottom: '16px', fontWeight: '600' }}>
                  🔒 OTP simulated. Use dev token password: <b>1234</b>
                </div>
                <input type="text" maxLength="4" placeholder="••••" value={otpInput} onChange={(e) => setOtpInput(e.target.value.replace(/[^\d]/g, ''))} required style={{ width: '100%', padding: '14px', marginBottom: '20px', borderRadius: '10px', border: `2px solid ${THEME.primary}`, textAlign: 'center', fontSize: '20px', letterSpacing: '8px', fontWeight: '800', outline: 'none' }} />
                <button type="submit" style={{ width: '100%', padding: '14px', background: '#10b981', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer' }}>
                  Verify Dynamic Token
                </button>
              </form>
            )}
          </div>
        )}

      </div>

      {/* FOOTER PERSISTENT NAVIGATION HUD */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, height: '64px', background: THEME.white, borderTop: '1px solid #e2e8f0', display: 'flex', zIndex: 4000 }}>
        <div onClick={() => setView('HOME')} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: view === 'HOME' ? THEME.primary : THEME.textDark }}>
          <span style={{ fontSize: '20px' }}>🏠</span><span style={{ fontSize: '11px', fontWeight: '700' }}>Home</span>
        </div>
        <div onClick={navigateToProfile} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: view === 'PROFILE' || view === 'LOGIN_GATEWAY' ? THEME.primary : THEME.textDark }}>
          <span style={{ fontSize: '20px' }}>📦</span><span style={{ fontSize: '11px', fontWeight: '700' }}>Account</span>
        </div>
      </div>

    </div>
  );
}

export default App;
