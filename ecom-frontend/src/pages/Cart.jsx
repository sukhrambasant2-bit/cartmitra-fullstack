import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { orderService } from '../services/orderService'; // Nayi service inject ki

function Cart() {
  const { cartItems, addToCart } = useCart();
  
  // Nayi safety states inject ki bina design chede
  const [loading, setLoading] = useState(false);
  const [orderResult, setOrderResult] = useState(null);

  // Price aur quantities calculate karne ke liye helper metrics (Same as old)
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Safe Checkout Handler
  const handleCheckout = async () => {
    try {
      setLoading(true);
      setOrderResult(null);

      // Aapke backend order controller ke parameters ke hisab se safe payload
      const mockUserId = "6a537dc7ec2ac95c133d685a"; // Database validation user
      const shippingAddress = "Demo House, Sector 4, New Delhi, India";

      // Service call
      const response = await orderService.createOrderFromCart(mockUserId, shippingAddress);

      if (response && response.success) {
        setOrderResult({
          success: true,
          message: "Order Placed Successfully! 🎉",
          orderId: response.data?._id || "N/A"
        });
      } else {
        setOrderResult({
          success: false,
          message: response?.message || "Order cancel ya hold par chala gaya."
        });
      }
    } catch (error) {
      console.error("Checkout Integration Error:", error);
      setOrderResult({
        success: false,
        message: "Backend connectivity issue. Kripya check karein ki backend server aur DB active hain."
      });
    } finally {
      setLoading(false);
    }
  };

  // Agar order successfully place ho jaye toh ek premium Success Screen dikhegi
  if (orderResult?.success) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-slate-800 mb-6">
          Order Status 📦
        </h1>
        <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center shadow-sm space-y-4">
          <div className="text-5xl">🎉</div>
          <h2 className="text-2xl font-black text-emerald-600">
            {orderResult.message}
          </h2>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            Aapka order successfully backend mein record ho gaya hai.
          </p>
          <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl max-w-xs mx-auto font-mono text-xs text-slate-600">
            Order ID: {orderResult.orderId}
          </div>
          <Link to="/">
            <button className="bg-slate-900 text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors mt-4">
              Return to Shop
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // Agar cart bilkul khali hai, toh purana placeholder design render hoga (Same as old)
  if (cartItems.length === 0) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-slate-800 mb-6">
          Your Shopping Cart 🛒
        </h1>

        {/* Empty Cart Placeholder */}
        <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center shadow-sm">
          <div className="text-4xl mb-4">🛍️</div>
          <h2 className="text-xl font-bold text-slate-700 mb-2">
            Your cart is feeling a bit light!
          </h2>
          <p className="text-slate-400 text-sm max-w-sm mx-auto mb-6">
            Looks like you haven't added anything to your cart yet. Explore our trending products to get started.
          </p>
          <Link to="/">
            <button className="bg-slate-900 text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors">
              Return to Shop
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // Agar items hain, toh premium billing aur product summary render hogi (Same layout but with safety integrations)
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight px-2">
        Shopping Cart <span className="text-lg font-medium text-slate-400">({totalItems} items)</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Product List */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between gap-4"
            >
              <div className="flex items-center space-x-4">
                <div className="text-3xl bg-slate-50 w-14 h-14 flex items-center justify-center rounded-xl border border-slate-100">
                  {item.image}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{item.name}</h3>
                  <p className="text-xs text-slate-500">₹{item.price} each</p>
                </div>
              </div>

              {/* Quantity Controls and Actions */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-slate-100 rounded-lg bg-slate-50 p-1">
                  <span className="px-3 py-1 text-xs font-bold text-slate-700">
                    Qty: {item.quantity}
                  </span>
                  <button 
                    onClick={() => addToCart(item)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white w-6 h-6 rounded-md flex items-center justify-center text-sm font-bold transition-colors ml-1"
                  >
                    +
                  </button>
                </div>
                <div className="text-right">
                  <span className="text-sm font-black text-slate-900 block">₹{item.price * item.quantity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Order Summary Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-fit space-y-6">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-50 pb-4">Order Summary</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Subtotal</span>
              <span className="font-semibold text-slate-800">₹{totalPrice}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Shipping</span>
              <span className="text-emerald-600 font-bold">FREE</span>
            </div>
            <hr className="border-slate-50" />
            <div className="flex justify-between text-base pt-2">
              <span className="font-bold text-slate-900">Grand Total</span>
              <span className="text-xl font-black text-slate-950">₹{totalPrice}</span>
            </div>
          </div>

          {/* Fallback Error message box agar connection fail hota hai */}
          {orderResult?.success === false && (
            <div className="text-xs text-rose-600 bg-rose-50 border border-rose-100 p-3 rounded-xl font-medium">
              ⚠️ {orderResult.message}
            </div>
          )}

          <button 
            onClick={handleCheckout}
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-450 text-white py-3.5 rounded-2xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-emerald-600/10 mt-4 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"></span>
                <span>Processing Order...</span>
              </>
            ) : (
              <span>Proceed to Checkout</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
