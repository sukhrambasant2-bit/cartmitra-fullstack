import React, { useState } from 'react';

function Header({ cartCount, wishlistCount, onCartClick, onProfileClick, onWishlistClick, onSearchSubmit }) {
  const [inputVal, setInputVal] = useState('');

  const handleInputChange = (e) => {
    setInputVal(e.target.value);
    onSearchSubmit(e.target.value);
  };

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid #d4d5d9', background: '#fff', position: 'sticky', top: 0, zIndex: 1500 }}>
      <div className="logo" style={{ fontSize: '18px', fontWeight: 'bold', color: '#ff3f6c' }}>CartMitra</div>
      
      <div className="search-box-container" style={{ flex: 1, margin: '0 12px' }}>
        <input 
          type="text" 
          placeholder="Search products..." 
          value={inputVal}
          onChange={handleInputChange}
          style={{ width: '100%', padding: '8px 12px', border: '1px solid #d4d5d9', borderRadius: '6px', fontSize: '13px', color: '#282c3f' }} 
        />
      </div>

      <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
        <div onClick={onWishlistClick} style={{ textAlign: 'center', fontSize: '11px', color: '#282c3f', cursor: 'pointer', position: 'relative' }}>
          ❤️<br />Wishlist
          {wishlistCount > 0 && (
            <span style={{ position: 'absolute', top: '-6px', right: '-8px', background: '#ff3f6c', color: '#fff', fontSize: '9px', fontWeight: 'bold', borderRadius: '50%', padding: '2px 5px', lineHeight: 1 }}>
              {wishlistCount}
            </span>
          )}
        </div>
        <div onClick={onProfileClick} style={{ textAlign: 'center', fontSize: '11px', color: '#282c3f', cursor: 'pointer' }}>
          👤<br />Profile
        </div>
        <div onClick={onCartClick} style={{ textAlign: 'center', fontSize: '11px', color: '#282c3f', cursor: 'pointer', position: 'relative' }}>
          🛒<br />Cart
          {cartCount > 0 && (
            <span style={{ position: 'absolute', top: '-6px', right: '-4px', background: '#ff3f6c', color: '#fff', fontSize: '10px', fontWeight: 'bold', borderRadius: '50%', padding: '2px 6px', lineHeight: 1 }}>
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
