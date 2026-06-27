import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { FiArrowLeft, FiPhone, FiMail, FiTrendingUp, FiZap, FiAward } from 'react-icons/fi'

export default function ProductPage(){
  const router = useRouter()
  const { id } = router.query
  const [product, setProduct] = useState(null)
  const [imageError, setImageError] = useState(false)

  const [activeImgIndex, setActiveImgIndex] = useState(0)

  useEffect(()=>{
    if (!id) return
    fetch(`/api/products/${id}`).then(r=>r.json()).then(setProduct)

    // Log the view to analytics
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'view', productId: id })
    }).catch(err => console.error('Analytics view log error:', err))
  },[id])

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 dark:border-emerald-400"></div>
        <p className="text-gray-500 dark:text-gray-400 mt-4">Yükleniyor...</p>
      </div>
    </div>
  )

  const placeholderImages = [
    'https://images.unsplash.com/photo-1606521553907-3f77b6c8d310?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1585328707215-8255eb7653ef?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1599599810694-b5ac4dd33cdc?w=800&h=600&fit=crop',
  ]
  const defaultImage = placeholderImages[product.id % placeholderImages.length]

  // Extract images
  let images = []
  try {
    if (product.images) {
      images = typeof product.images === 'string' ? JSON.parse(product.images) : product.images
    }
  } catch (e) {
    console.error('Error parsing product images:', e)
  }

  if (product.imageUrl && !images.includes(product.imageUrl)) {
    images = [product.imageUrl, ...images]
  }

  if (images.length === 0) {
    images = [defaultImage]
  }

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950">
      {/* Back Button */}
      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <button 
            onClick={() => router.back()}
            className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-medium flex items-center gap-2"
          >
            <FiArrowLeft /> Geri Dön
          </button>
        </div>
      </div>

      {/* Product Detail */}
      <section className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Images Gallery */}
          <div className="flex flex-col gap-4">
            <div className="card p-0 overflow-hidden relative group">
              <div className="bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 aspect-square flex items-center justify-center">
                <img 
                  src={images[activeImgIndex]} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  onError={(e) => {
                    if (e.target.src !== defaultImage) {
                      e.target.src = defaultImage
                    }
                  }}
                />
              </div>
              {images.length > 1 && (
                <>
                  <button 
                    onClick={() => setActiveImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full transition duration-200"
                  >
                    ❮
                  </button>
                  <button 
                    onClick={() => setActiveImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full transition duration-200"
                  >
                    ❯
                  </button>
                </>
              )}
            </div>
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto py-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIndex(idx)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition duration-200 flex-shrink-0 ${
                      idx === activeImgIndex ? 'border-emerald-600 dark:border-emerald-400' : 'border-gray-200 dark:border-gray-800 hover:border-gray-400'
                    }`}
                  >
                    <img 
                      src={img} 
                      alt={`${product.name} - ${idx}`} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        if (e.target.src !== defaultImage) {
                          e.target.src = defaultImage
                        }
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 dark:text-white">{product.name}</h1>
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <span className="text-5xl font-bold text-emerald-600 dark:text-emerald-400">{product.price} ₺</span>
                <span className={`px-4 py-2 rounded-full text-sm font-bold ${product.stock > 0 ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}>
                  {product.stock > 0 ? `${product.stock} Stok Mevcud` : 'Tükendi'}
                </span>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 dark:text-white">Ürün Açıklaması</h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                {product.description || 'Açıklama bulunmamaktadır.'}
              </p>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 p-4 rounded-lg text-center">
                <div className="text-3xl text-emerald-600 dark:text-emerald-400 font-bold mb-2 flex justify-center">
                  <FiAward />
                </div>
                <p className="text-sm dark:text-gray-300 font-medium">Kaliteli Ürün</p>
              </div>
              <div className="bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 p-4 rounded-lg text-center">
                <div className="text-3xl text-emerald-600 dark:text-emerald-400 font-bold mb-2 flex justify-center">
                  <FiZap />
                </div>
                <p className="text-sm dark:text-gray-300 font-medium">Hızlı Teslimat</p>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 dark:from-emerald-800 dark:to-emerald-950 border-l-4 border-emerald-400 p-6 rounded text-white">
              <p className="font-medium mb-4">
                💡 Toptan sipariş için lütfen iletişim kurunuz. Özel fiyatlandırma ve hızlı teslimat imkanı bulunmaktadır.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:+905378292292" className="btn-primary text-center flex items-center justify-center gap-2">
                  <FiPhone /> Hemen Ara
                </a>
                <a href="https://wa.me/905378292292" target="_blank" rel="noopener noreferrer" className="btn-primary text-center flex items-center justify-center gap-2">
                <FiPhone /> WhatsApp 
              </a>
                <a href="mailto:izot0707@gmail.com" className="bg-white text-emerald-600 font-bold py-2 px-4 rounded text-center hover:bg-emerald-50 transition flex items-center justify-center gap-2">
                  <FiMail /> E-mail Gönder
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Info */}
<section className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12">
  <div className="max-w-6xl mx-auto px-4">
    <h2 className="text-2xl font-bold mb-8 dark:text-white">Neden Biz?</h2>
    {/* Grid yapısı 4'lü düzen için md:grid-cols-4 olarak güncellenmiştir */}
    <div className="grid md:grid-cols-4 gap-8">
      <div>
        <div className="text-5xl mb-4 text-emerald-600 dark:text-emerald-400">
          <FiTrendingUp />
        </div>
        <h3 className="font-bold mb-2 dark:text-white text-lg">Geniş Ürün Yelpazesi</h3>
        <p className="text-gray-600 dark:text-gray-400">500+ ürün ve devamlı yeni ürün eklemeleri</p>
      </div>
      <div>
        <div className="text-5xl mb-4 text-emerald-600 dark:text-emerald-400">
          <FiZap />
        </div>
        <h3 className="font-bold mb-2 dark:text-white text-lg">Hızlı Teslimat</h3>
        <p className="text-gray-600 dark:text-gray-400">81 ile güvenli hızlı teslimat</p>
      </div>
      <div>
        <div className="text-5xl mb-4 text-emerald-600 dark:text-emerald-400">
          <FiAward />
        </div>
        <h3 className="font-bold mb-2 dark:text-white text-lg">Kalite Garantisi</h3>
        <p className="text-gray-600 dark:text-gray-400">Tüm ürünlerde kalite ve taze garantisi</p>
      </div>
      {/* 4. Yeni kart eklenmiştir (İkon ve metinleri ihtiyacınıza göre düzenleyebilirsiniz) */}
<div>
  <div className="text-5xl mb-4 text-emerald-600 dark:text-emerald-400">
    {/* Kulaklık / Destek İkonu */}
    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
    </svg>
  </div>
  <h3 className="font-bold mb-2 dark:text-white text-lg">Kesintisiz Destek</h3>
  <p className="text-gray-600 dark:text-gray-400">Sipariş öncesi ve sonrası sorularınız için her zaman yanınızdayız</p>
</div>
    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-400 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <p className="text-center">© 2026 İzci Toptan Gıda. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </main>
  )
}

