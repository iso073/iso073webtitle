import React, { useState } from 'react'

export default function ProductCard({ product, onDetail }) {
  const [imageError, setImageError] = useState(false)

  const placeholderImages = [
    'https://images.unsplash.com/photo-1606521553907-3f77b6c8d310?w=500&h=400&fit=crop', // Food
    'https://images.unsplash.com/photo-1585328707215-8255eb7653ef?w=500&h=400&fit=crop', // Grains
    'https://images.unsplash.com/photo-1599599810694-b5ac4dd33cdc?w=500&h=400&fit=crop', // Ingredients
    'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&h=400&fit=crop', // Products
    'https://images.unsplash.com/photo-1574080320219-553eb213f72d?w=500&h=400&fit=crop', // Food store
  ]

  const defaultImage = placeholderImages[product.id % placeholderImages.length]

  return (
    <div className="card overflow-hidden hover:scale-105 transform transition-transform duration-300">
      <div className="relative w-full h-56 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
        <img 
          src={imageError || !product.imageUrl ? defaultImage : product.imageUrl} 
          alt={product.name}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
          {product.category || 'Diğer'}
        </div>
        <div className="absolute top-4 right-4 bg-black dark:bg-white text-white dark:text-black px-3 py-1 rounded-full text-sm font-bold shadow-lg">
          {product.stock > 0 ? `${product.stock} Stok` : 'Tükendi'}
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg mb-2 truncate dark:text-white">{product.name}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 min-h-10">{product.description || 'Açıklama bulunmamaktadır'}</p>
        <div className="flex justify-between items-center mb-4">
          <span className="text-3xl font-bold text-black dark:text-white">{product.price} ₺</span>
          {product.stock === 0 && <span className="text-red-600 dark:text-red-400 text-xs font-bold">TÜKENDİ</span>}
        </div>
        {onDetail && (
          <button 
            onClick={onDetail} 
            className={`btn-primary w-full ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={product.stock === 0}
          >
            Detayları Gör
          </button>
        )}
      </div>
    </div>
  )
}


