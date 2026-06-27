import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { useRouter } from 'next/router'
import { FiSearch, FiPhone, FiMail, FiTrendingUp, FiZap, FiAward, FiUsers } from 'react-icons/fi'

export default function Home(){
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('Hepsi')
  const [sortBy, setSortBy] = useState('default')
  const [loading, setLoading] = useState(true)
  const [categories, setCategories] = useState(['Hepsi'])
  const router = useRouter()

  useEffect(()=>{
    setLoading(true)
    fetch('/api/products')
      .then(r=>r.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))

    // Fetch dynamic categories
    fetch('/api/categories')
      .then(r=>r.json())
      .then(data => {
        const catNames = data.map(c => c.name)
        setCategories(['Hepsi', ...catNames])
      })
      .catch(err => console.error('Error fetching categories:', err))

    // Log the visit to analytics
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'visit' })
    }).catch(err => console.error('Analytics visit log error:', err))
  },[])

  const filtered = React.useMemo(() => {
    let result = products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = activeCategory === 'Hepsi' || p.category === activeCategory
      return matchesSearch && matchesCategory
    })

    if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price)
    } else if (sortBy === 'stock-desc') {
      result = [...result].sort((a, b) => b.stock - a.stock)
    }
    return result
  }, [products, search, activeCategory, sortBy])

  const SkeletonCard = () => (
    <div className="card overflow-hidden animate-pulse bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
      <div className="w-full h-56 bg-gray-200 dark:bg-gray-800" />
      <div className="p-5 space-y-4">
        <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-2/3" />
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-full" />
          <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-5/6" />
        </div>
        <div className="flex justify-between items-center pt-2">
          <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-1/3" />
          <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded w-full ml-4" />
        </div>
      </div>
    </div>
  )

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-900 dark:from-emerald-900 dark:via-emerald-950 dark:to-black text-white py-20 md:py-32">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Column: Text & CTA */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                İzci Toptan Gıda
              </h1>
              <p className="text-xl md:text-2xl text-emerald-100 mb-8 max-w-lg">
                Kaliteli ve güvenilir toptan gıda ürünleri doğrudan sizin kapınıza
              </p>
              <div className="flex gap-4">
                <button onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })} className="btn-primary">
                  Ürünleri Keşfet
                </button>
                <button onClick={() => router.push('/hakkimizda')} className="px-6 py-2 border-2 border-white rounded-lg hover:bg-white hover:text-emerald-600 transition-colors font-semibold">
                  Konumumuz
                </button>
              </div>
            </div>

            {/* Right Column: Large Premium Logo Showcase */}
            <div className="flex justify-center md:justify-end">
              <div className="relative w-72 h-72 md:w-[420px] md:h-[420px] bg-white/10 backdrop-blur rounded-3xl flex items-center justify-center p-6 shadow-2xl border border-white/20 hover:scale-105 transition-transform duration-500 group overflow-hidden">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <img 
                  src="/logo.png" 
                  className="w-full h-full object-contain filter brightness-110 drop-shadow-2xl transition-transform duration-500 group-hover:rotate-3" 
                  alt="İzci Toptan Gıda Logo" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4 text-emerald-600 dark:text-emerald-400">
                <FiUsers className="mx-auto" />
              </div>
              <h3 className="font-bold dark:text-white mb-2">5000+ Müşteri</h3>
              <p className="text-gray-600 dark:text-gray-400">Memnun ortak ve müşteri referansı</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4 text-emerald-600 dark:text-emerald-400">
                <FiZap className="mx-auto" />
              </div>
              <h3 className="font-bold dark:text-white mb-2">Hızlı Teslimat</h3>
              <p className="text-gray-600 dark:text-gray-400">24-48 saatlik hizmet</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4 text-emerald-600 dark:text-emerald-400">
                <FiAward className="mx-auto" />
              </div>
              <h3 className="font-bold dark:text-white mb-2">Kalite Garantisi</h3>
              <p className="text-gray-600 dark:text-gray-400">Tüm ürünler kontrol edilir</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-4xl font-bold mb-2 dark:text-white">Ürün Kataloğu</h2>
            <p className="text-gray-600 dark:text-gray-400">
              {loading ? 'Ürünler yükleniyor...' : `Toplam ${filtered.length} ürün bulundu`}
            </p>
          </div>
        </div>

        {/* Category Tabs (Etiketler) */}
        <div className="flex flex-wrap gap-2 mb-6 pb-2 border-b border-gray-100 dark:border-gray-900">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all duration-300 transform ${
                activeCategory === cat
                  ? 'bg-emerald-600 text-white shadow-lg -translate-y-0.5'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Sort Panel (Arama Çubuğu) */}
        <div className="mb-10 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <input 
                type="text" 
                placeholder="Ürün ara..." 
                value={search}
                onChange={e=>setSearch(e.target.value)}
                className="input-field pl-12"
              />
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            </div>
            <div className="w-full md:w-64">
              <select
                value={sortBy}
                onChange={e=>setSortBy(e.target.value)}
                className="input-field bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg py-2 px-3 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                <option value="default">Varsayılan Sıralama</option>
                <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
                <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
                <option value="stock-desc">Stok: Önce Stokta Olanlar</option>
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-200 dark:border-gray-800">
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">Aradığınız kriterlere uygun ürün bulunamadı.</p>
            <button 
              onClick={() => { setSearch(''); setActiveCategory('Hepsi'); }} 
              className="btn-primary"
            >
              Filtreleri Temizle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-opacity duration-500">
            {filtered.map(p => (
              <ProductCard 
                key={p.id} 
                product={p}
                onDetail={() => router.push(`/products/${p.id}`)}
              />
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-emerald-600 to-emerald-800 dark:from-emerald-900 dark:to-emerald-950 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Toptan Siparişler İçin Bize Ulaşın</h2>
          <p className="text-emerald-100 mb-8">Özel fiyatlandırma ve hızlı teslimat imkanı</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="tel:+905378292292" className="btn-primary flex items-center justify-center gap-2">
              <FiPhone /> Telefon Ara
            </a>
            <a href="mailto:info@izcitoptan.com" className="bg-white text-emerald-600 font-bold py-2 px-6 rounded-lg hover:bg-emerald-50 transition flex items-center justify-center gap-2">
              <FiMail /> E-mail Gönder
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-400 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">İzci Toptan</h3>
              <p className="text-sm">Kaliteli gıda ürünleri ile sektördeki lider kuruluş
                81 ile güvenli hizmet.
              </p>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Hızlı Linkler</h3>
              <ul className="text-sm space-y-2">
                <li><a href="https://www.facebook.com/profile.php?id=100064110007389" className="hover:text-white transition">Facebook</a></li>
                <li><a href="/hakkimizda" className="hover:text-white transition">Konumumuz</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">İletişim</h3>
              <p className="text-sm mb-2">izot0707@gmail.com</p>
              <p className="text-sm mb-2">+90 (537) 829-2292</p>  
              <p className="text-sm">Antalya, Muratpaşa</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>© 2026 İzci Toptan Gıda. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}



