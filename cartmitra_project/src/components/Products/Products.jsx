import React from 'react';

const mockProducts = [
  { id: 1, name: 'Wireless Bluetooth Headphones', price: '₹1499', category: 'Electronics', sizes: ['Standard'], colors: ['Black', 'Blue', 'Red'], rating: '4.5 ★', reviewsCount: '1,240 Reviews', description: 'High bass dynamic sound isolating wireless headphones with 40h battery life.' },
  { id: 2, name: 'Smart Watch Series 9 Pro', price: '₹2199', category: 'Electronics', sizes: ['41mm', '45mm'], colors: ['Midnight', 'Starlight', 'Silver'], rating: '4.3 ★', reviewsCount: '850 Reviews', description: 'Real-time health monitoring, AMOLED display, and smart bluetooth calling.' },
  { id: 3, name: 'Premium Running Shoes', price: '₹999', category: 'Men', sizes: ['7', '8', '9', '10'], colors: ['White Grey', 'Black Red'], rating: '4.6 ★', reviewsCount: '3,110 Reviews', description: 'Ultra-lightweight breathable mesh shoes engineered for maximum performance running.' },
  { id: 4, name: 'Casual Denim Jacket', price: '₹1299', category: 'Men', sizes: ['M', 'L', 'XL'], colors: ['Light Blue', 'Dark Indigo'], rating: '4.2 ★', reviewsCount: '540 Reviews', description: 'Classic 100% cotton washed denim jacket with premium button closures.' }
];

function Products({ onProductSelect, selectedCategory, searchQuery, wishlist, toggleWishlist }) {
  const filteredProducts = mockProducts.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={{ padding: '16px', color: '#282c3f' }}>
      <h3 style={{ marginBottom: '16px', fontSize: '15px', fontWeight: '700' }}>TRENDING PRODUCTS</h3>
      {filteredProducts.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#696b79', padding: '20px 0' }}>Koi product nahi mila bhai! 🔍</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {filteredProducts.map((product) => {
            const isWishlisted = wishlist.find(item => item.id === product.id);
            return (
              <div 
                key={product.id} 
                onClick={() => onProductSelect(product)}
                style={{ background: '#fff', border: '1px solid #eaeaec', borderRadius: '12px', padding: '12px', display: 'flex', flexDirection: 'column', position: 'relative', cursor: 'pointer' }}
              >
                {/* Heart Toggle Action Button */}
                <div 
                  onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                  style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '20px', zIndex: 10, padding: '4px', cursor: 'pointer' }}
                >
                  {isWishlisted ? '❤️' : '🤍'}
                </div>

                <div style={{ height: '110px', background: '#f5f5f6', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', marginBottom: '8px' }}>
                  {product.category === 'Electronics' ? '🎧' : '👟'}
                </div>
                <span style={{ fontSize: '10px', background: '#f5f5f6', padding: '2px 6px', borderRadius: '4px', fontWeight: '700', color: '#696b79', alignSelf: 'flex-start' }}>{product.rating}</span>
                <h4 style={{ fontSize: '12px', fontWeight: '600', height: '32px', overflow: 'hidden', margin: '4px 0', color: '#282c3f' }}>{product.name}</h4>
                <p style={{ fontSize: '14px', fontWeight: '700', color: '#ff3f6c', margin: 0 }}>{product.price}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Products;
