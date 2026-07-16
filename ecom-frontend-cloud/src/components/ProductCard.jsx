import React from 'react'

function ProductCard() {
  return (
    <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
      {/* Product Image Placeholder */}
      <div className="bg-slate-100 aspect-square w-full flex items-center justify-center text-slate-400 group-hover:scale-[1.02] transition-transform duration-300">
        📦 Image Placeholder
      </div>

      {/* Product Details */}
      <div className="p-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Category
        </span>
        <h3 className="text-lg font-bold text-slate-800 mt-1 mb-2 line-clamp-1">
          Premium Product Title
        </h3>
        <p className="text-sm text-slate-500 line-clamp-2 mb-4">
          This is a short description of the premium item being sold on CartMitra.
        </p>

        {/* Price and Action Button */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-50">
          <span className="text-xl font-extrabold text-slate-900">
            ₹999
          </span>
          <button className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-slate-800 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
