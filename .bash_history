
// 1. Checkout Modal Component (Inline Styles ke sath taaki CSS ka lafda bhi khatam)
const CheckoutModal = ({ isOpen, onClose, product }) => {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [address, setAddress] = useState({ name: '', pincode: '', fullAddress: '', city: '' });

  if (!isOpen) return null;

  const handleSendOTP = (e) => {
    e.preventDefault();
    if (mobile.length === 10) {
      setStep(2);
    } else {
      alert("Kripya sahi 10-digit mobile number daalein!");
    }
  };

  const handleVerifyOTP = (e) => {
    e.preventDefault();
    if (otp === '1234') {
      setStep(3);
    } else {
      alert("Galat OTP! (Testing ke liye '1234' daalein)");
    }
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    alert(`🎉 Order Successful!\nProduct: ${product?.name}\nAddress: ${address.fullAddress}, ${address.city}`);
    onClose();
    setStep(1);
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end', zIndex: 1000
    }}>
      <div style={{
        background: 'white', width: '100%', borderTopLeftRadius: '20px',
        borderTopRightRadius: '20px', padding: '25px 20px', position: 'relative',
        boxSizing: 'border-box', color: '#282c3f', fontFamily: 'sans-serif'
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: '15px', right: '20px',
          background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#666'
        }}>✕</button>

        {/* Step 1: Mobile Number Input */}
        {step === 1 && (
          <form onSubmit={handleSendOTP}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>Login via OTP 📱</h3>
            <p style={{ fontSize: '12px', color: '#696b79', margin: '0 0 20px 0' }}>Order aage badhane ke liye apna number daalein</p>
            <input 
              type="tel" placeholder="Enter 10-digit Mobile Number" maxLength="10" value={mobile}
              onChange={(e) => setMobile(e.target.value)} required
              style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #d4d5d9', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box', outline: 'none' }}
            />
            <button type="submit" style={{ width: '100%', background: '#ff3f6c', color: 'white', border: 'none', padding: '14px', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>
              Send OTP
            </button>
          </form>
        )}

        {/* Step 2: OTP Verification */}
        {step === 2 && (
          <form onSubmit={handleVerifyOTP}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>Enter OTP 🔑</h3>
            <p style={{ fontSize: '12px', color: '#696b79', margin: '0 0 20px 0' }}>Verification code sent to +91 {mobile}</p>
            <input 
              type="text" placeholder="Enter 4-Digit OTP (Use 1234)" maxLength="4" value={otp}
              onChange={(e) => setOtp(e.target.value)} required
              style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #d4d5d9', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box', outline: 'none' }}
            />
            <button type="submit" style={{ width: '100%', background: '#ff3f6c', color: 'white', border: 'none', padding: '14px', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>
              Verify & Continue
            </button>
          </form>
        )}

        {/* Step 3: Address Form */}
        {step === 3 && (
          <form onSubmit={handleOrderSubmit}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>Delivery Address 📍</h3>
            <input 
              type="text" placeholder="Full Name" required
              onChange={(e) => setAddress({...address, name: e.target.value})}
              style={{ width: '100%', padding: '12px', marginBottom: '10px', border: '1px solid #d4d5d9', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box', outline: 'none' }}
            />
            <input 
              type="text" placeholder="Pincode" maxLength="6" required
              onChange={(e) => setAddress({...address, pincode: e.target.value})}
              style={{ width: '100%', padding: '12px', marginBottom: '10px', border: '1px solid #d4d5d9', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box', outline: 'none' }}
            />
            <input 
              type="text" placeholder="City" required
              onChange={(e) => setAddress({...address, city: e.target.value})}
              style={{ width: '100%', padding: '12px', marginBottom: '10px', border: '1px solid #d4d5d9', borderRadius: '8px', fontSize: '14px', boxSizing: 'border-box', outline: 'none' }}
            />
            <textarea 
              placeholder="House No., Building Name, Road Area" required
              onChange={(e) => setAddress({...address, fullAddress: e.target.value})}
              style={{ width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #d4d5d9', borderRadius: '8px', fontSize: '14px', height: '70px', resize: 'none', boxSizing: 'border-box', outline: 'none' }}
            ></textarea>
            <button type="submit" style={{ width: '100%', background: '#ff9f00', color: 'white', border: 'none', padding: '14px', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}>
              Place Order (COD)
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

// 2. Main App Component
function App() {
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const handleBuyNow = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="app-container">
      <Header cartCount={cart.length} />
      <Banner />
      <Products addToCart={addToCart} handleBuyNow={handleBuyNow} />
      
      <CheckoutModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        product={selectedProduct} 
      />
    </div>
  );
}

export default App;
EOF

npm run dev
ls
cd [folder-ka-naam]
ls src/
cd [cartmitra_project]
ls src/
cd cartmitra.project
ls
cd cartmitra_project
npm run dev
cat << 'EOF' > src/App.jsx
import React, { useState } from 'react';
import './App.css';

// CARTMITRA PREMIUM ANTI-COPYRIGHT COLOR PALETTE
const THEME = {
  primary: '#e11d48',    // Coral Crimson Accent
  secondary: '#0f172a',  // Deep Slate Navy Core
  textDark: '#1e293b',   // Charcoal Black Text
  textLight: '#64748b',  // Muted Grey Subtitles
  white: '#ffffff',
  bgSoft: '#f8fafc'       // Light Ice Blue Canvas
};

function App() {
  // GLOBAL APPLICATION SESSION STATES
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [userPhone, setUserPhone] = useState('');
  
  // STEP 1: AUTHENTICATION INTERACTIVE STATES
  const [phoneInput, setPhoneInput] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);

  // VALIDATION LOGIC: NUMBER INPUT CHALLENGE
  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (phoneInput.length === 10) {
      setIsOtpSent(true);
      console.log(`[CARTMITRA SMS GATEWAY] Security Token Dispatched to +91 ${phoneInput}`);
    } else {
      alert('❌ Error: Mobile number must be exactly 10 digits.');
    }
  };

  // VALIDATION LOGIC: SECURITY OTP TOKEN CHECK
  const handleOtpVerify = (e) => {
    e.preventDefault();
    // Universal development bypass verification key: '1234'
    if (otpInput === '1234') {
      setIsUserLoggedIn(true);
      setUserPhone(phoneInput);
    } else {
      alert('❌ Access Denied: Invalid Security OTP Token.');
    }
  };

  return (
    <div style={{ background: THEME.bgSoft, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: 'sans-serif' }}>
      
      {!isUserLoggedIn ? (
        /* ONBOARDING FLOW: SECURE LOGIN GATEWAY GATE */
        <div style={{ background: THEME.white, width: '100%', maxWidth: '400px', border: '1px solid #e2e8f0', padding: '32px 24px', borderRadius: '20px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)' }}>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <h2 style={{ margin: 0, fontSize: '26px', fontWeight: '800', color: THEME.secondary, letterSpacing: '-0.5px' }}>CartMitra</h2>
            <p style={{ margin: '6px 0 0 0', fontSize: '13px', color: THEME.textLight }}>Secure Mobile Identity Management</p>
          </div>

          {!isOtpSent ? (
            <form onSubmit={handlePhoneSubmit}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: THEME.textDark, display: 'block', marginBottom: '8px' }}>ENTER MOBILE NUMBER</label>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', border: '1px solid #cbd5e1', borderRadius: '10px', padding: '0 14px', background: '#fff' }}>
                  <span style={{ fontWeight: '600', color: THEME.textLight, fontSize: '15px' }}>+91</span>
                  <input type="tel" maxLength="10" placeholder="00000 00000" value={phoneInput} onChange={(e) => setPhoneInput(e.target.value.replace(/[^\d]/g, ''))} required style={{ width: '100%', padding: '14px 0', border: 'none', outline: 'none', fontSize: '15px', background: 'transparent', color: THEME.textDark, fontWeight: '600' }} />
                </div>
              </div>
              <button type="submit" style={{ width: '100%', padding: '16px', background: THEME.primary, color: '#fff', border: 'none', borderRadius: '10px', fontWeight: '700', fontSize: '15px', cursor: 'pointer' }}>
                Send Verification SMS
              </button>
            </form>
          ) : (
            <form onSubmit={handleOtpVerify}>
              <div style={{ background: '#eff6ff', padding: '12px', borderRadius: '8px', fontSize: '12px', color: '#1d4ed8', marginBottom: '20px', fontWeight: '600', lineHeight: '1.4' }}>
                🔒 Secure Challenge: Code transmitted to your inbox network channel. (Testing bypass key: <b>1234</b>)
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: THEME.textDark, display: 'block', marginBottom: '8px', textAlign: 'center' }}>ENTER 4-DIGIT SECURITY OTP</label>
                <input type="text" maxLength="4" placeholder="••••" value={otpInput} onChange={(e) => setOtpInput(e.target.value.replace(/[^\d]/g, ''))} required style={{ width: '100%', padding: '16px', borderRadius: '10px', border: `2px solid ${THEME.primary}`, textAlign: 'center', fontSize: '24px', letterSpacing: '12px', fontWeight: '800', color: THEME.textDark, background: '#fff', outline: 'none' }} />
              </div>
              <button type="submit" style={{ width: '100%', padding: '16px', background: '#10b981', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: '700', fontSize: '15px', cursor: 'pointer' }}>
                Verify & Open Dashboard
              </button>
              <button type="button" onClick={() => setIsOtpSent(false)} style={{ width: '100%', marginTop: '14px', background: 'none', border: 'none', color: THEME.primary, fontSize: '12px', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}>
                Edit Phone Number
              </button>
            </form>
          )}
        </div>
      ) : (
        /* DISSOLVED WINDOW LAYER: STEP 2 MAIN PLATFORM CORE WILL BIND HERE */
        <div style={{ background: THEME.white, padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0', textAlign: 'center', maxWidth: '400px', width: '100%' }}>
          <span style={{ fontSize: '48px' }}>🎉</span>
          <h3 style={{ margin: '16px 0 8px 0', color: THEME.secondary }}>Session Verified Successfully!</h3>
          <p style={{ color: THEME.textLight, fontSize: '14px', marginBottom: '24px' }}>Welcome to CartMitra: <b>+91 {userPhone}</b></p>
          <button onClick={() => { setIsUserLoggedIn(false); setPhoneInput(''); setIsOtpSent(false); setOtpInput(''); }} style={{ padding: '12px 24px', background: THEME.secondary, color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}>
            Logout Test Session
          </button>
        </div>
      )}

    </div>
  );
}

export default App;
EOF

npm run dev
cat << 'EOF' > src/App.jsx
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
EOF

npm run dev
curl -X POST http://localhost:5000/api/v1/orders/advanced-checkout      -H "Content-Type: application/json"      -d '{
       "userId": "6a537dc7ec2ac95c133d685a",
       "productId": "6a537dc7ec2ac95c133d685f",
       "price": 2500,
       "quantity": 1,
       "shippingAddress": "Plot No. 42, Horror and Suspense Lane, Mumbai",
       "couponCode": "FIRST50",
       "paymentMethod": "COD"
     }'
cd ecom-backend
npm run dev
ls
termux-setup-storage
cd /sdcard/ecom-backend
npm run dev
mongod --dbpath ~/data
mongod --dbpath ~/../usr/var/lib/mongodb
cd ~/../0/ecom-backend
termux-setup-storage
ls storage/shared
cd /sdcard/ecom-backend
npm install
npm install --no-bin-links
npm run dev
cd /storage/emulated/0/ecom-backend
node index.js
node testBanners.js
node testNotifications.js
node testAnalytics.js
node testSettings.js
node testSecurity.js
node testDBBlueprint.js
node testAPIBlueprint.js
node testRoles.js
node testGateway.js
node testNotification.js
ls test*
node testNotifications.js
node testInvoice.js
node testServerIntegration.js
node testShipping.js
node testReturn.js
node testBackup.js
node testPerformance.js
node testSeo.js
node testDeployment.js
node testLaunch.js
node testUiBlueprint.js
node testCustomerPages.js
node testAdminDashboard.js
node testSellerPanel.js
node testCustomerSupport.js
node testWebsiteMgmt.js
node testFinanceMgmt.js
node testSystemSettings.js
node testLaunchChecklist.js
node testHomepageUi.js
node testCategoryPageUi.js
node testProductDetailsUi.js
node testShoppingCartUi.js
node testCheckoutUi.js
node testOrderSuccessUi.js
node testMyOrdersUi.js
node testOrderTrackingUi.js
node testWishlistUi.js
node testLoginUi.js
node testSignupUi.js
node testProfileUi.js
node testAddressUi.js
node testCustomerSupportUi.js
node testNotificationUi.js
