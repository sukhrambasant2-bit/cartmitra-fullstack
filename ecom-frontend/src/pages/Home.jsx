import React, { useEffect, useState } from 'react';
import { products as localProducts } from '../utils/productsData';
import { useCart } from '../context/CartContext';
import { productService } from '../services/productService';

const Home = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Backend se real-time products fetch karne ki koshish
        const data = await productService.getAllProducts();
        if (data && data.length > 0) {
          setProducts(data);
        } else {
          // Agar backend khali response de, toh local products dikhayenge
          setProducts(localProducts);
        }
      } catch (error) {
        console.warn("Backend not active, using local fallback data.");
        // Network error ya server band hone par fallback data apply hoga
        setProducts(localProducts);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
        <p className="text-sm font-medium text-slate-500">Loading premium products...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="bg-slate-900 text-white p-8 rounded-3xl text-center shadow-xl border border-slate-800">
        <h1 className="text-4xl font-extrabold mb-2 tracking-tight">
          Welcome to CartMitra E-Commerce 🛍️
        </h1>
        <p className="text-slate-400 text-sm max-w-md mx-auto">
          Discover high-quality premium products curated just for you. Quick delivery and secure checkout guaranteed!
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-6 px-2">Trending Products</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product) => (
            <div 
              key={product.id || product._id} 
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="text-4xl mb-4 bg-slate-50 w-16 h-16 flex items-center justify-center rounded-2xl border border-slate-100">
                  {product.image}
                </div>
                <h3 className="text-lg font-bold text-slate-950 mb-1">{product.name}</h3>
                <p className="text-slate-500 text-xs line-clamp-2 mb-4">{product.description}</p>
              </div>
              
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
                <span className="text-xl font-black text-slate-950">₹{product.price}</span>
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm active:scale-95"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
