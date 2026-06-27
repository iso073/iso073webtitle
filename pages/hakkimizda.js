import React, { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { FiPhone, FiMail, FiMapPin, FiClock, FiMessageCircle } from 'react-icons/fi'

const MapWithNoSSR = dynamic(() => import('../components/Map'), { ssr: false })

export default function HaritaSayfasi() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 dark:from-emerald-800 dark:to-emerald-950 text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Hakkımızda</h1>
          <p className="text-xl text-emerald-100">IZCI TOPTAN Gıda 81 ilde hizmet</p>
        </div>
      </div>

      {/* Map Section */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="rounded-xl overflow-hidden shadow-2xl mb-12">
            {mounted && <MapWithNoSSR />}
          </div>

          {/* Details Grid */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left - Info Cards */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold dark:text-white mb-8">İletişim Bilgileri</h2>
              
              <div className="card p-6 flex gap-4">
                <div className="text-emerald-600 dark:text-emerald-400 text-3xl">
                  <FiPhone />
                </div>
                <div>
                  <h3 className="font-bold dark:text-white mb-2">Telefon</h3>
                  <a href="tel:+905378292292" className="text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                    +90 537 829 22 92
                  </a>
                </div>
              </div>

              <div className="card p-6 flex gap-4">
                <div className="text-emerald-600 dark:text-emerald-400 text-3xl">
                  <FiMail />
                </div>
                <div>
                  <h3 className="font-bold dark:text-white mb-2">E-Mail</h3>
                  <a href="mailto:info@izcitoptan.com" className="text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition">
                    izot0707@gmail.com
                  </a>
                </div>
              </div>

              <div className="card p-6 flex gap-4">
                <div className="flex-shrink-0 w-9 h-9 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#25D366" className="w-8 h-8">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold dark:text-white mb-2">WhatsApp</h3>
                  <a
                    href="https://wa.me/905378292292?text=Merhaba%2C%20toptan%20sipari%C5%9F%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-300 hover:text-[#25D366] transition font-medium"
                  >
                    +90 537 829 22 92
                  </a>
                </div>
              </div>

              <div className="card p-6 flex gap-4">
                <div className="text-emerald-600 dark:text-emerald-400 text-3xl">
                  <FiMapPin />
                </div>
                <div>
                  <h3 className="font-bold dark:text-white mb-2">Adres</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Antalya Muratpaşa<br />
                    Toptan Gıda Merkezi
                  </p>
                </div>
              </div>

              <div className="card p-6 flex gap-4">
                <div className="text-emerald-600 dark:text-emerald-400 text-3xl">
                  <FiClock />
                </div>
                <div>
                  <h3 className="font-bold dark:text-white mb-2">Çalışma Saatleri</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Pazartesi - Cuma: 08:00 - 18:00<br />
                    Cumartesi: 08:00 - 14:00<br />
                    Pazar: Kapalı
                  </p>
                </div>
              </div>
            </div>

            {/* Right - About Section */}
            <div>
              <h2 className="text-3xl font-bold dark:text-white mb-8">Hakkımızda</h2>
              
              <div className="space-y-6">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  İzci Toptan Gıda, 15 yılı aşkın deneyim ile Antalya'da toptan gıda satışında öncü konumdadır. 
                  Kalite, güven ve hızlı hizmet anlayışımız, 5000'den fazla müşterinin tercihini kazanmıştır.
                  81 ile güvenli ve hızlı teslimat yaparak, müşterilerimizin memnuniyetini her zaman ön planda tutuyoruz.
                  Ürünlerimiz hepsi doğal ve yöremize aittir.
                </p>

                <div className="bg-emerald-50 dark:bg-emerald-900/30 p-6 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  <h3 className="font-bold dark:text-white mb-4">Neden Biz?</h3>
                  <ul className="space-y-3">
                    <li className="flex gap-3 text-gray-700 dark:text-gray-300">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                      500+ ürün çeşidi
                    </li>
                    <li className="flex gap-3 text-gray-700 dark:text-gray-300">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                      Kompetitif fiyatlandırma
                    </li>
                    <li className="flex gap-3 text-gray-700 dark:text-gray-300">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                      24-48 saatlik teslimat
                    </li>
                    <li className="flex gap-3 text-gray-700 dark:text-gray-300">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                      Kalite garantisi
                    </li>
                    <li className="flex gap-3 text-gray-700 dark:text-gray-300">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                      7/24 müşteri desteği
                    </li>
                    <li className="flex gap-3 text-gray-700 dark:text-gray-300">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                      81 ilde güvenli ve hızlı teslimat
                    </li>
                  </ul>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 text-white p-6 rounded-lg">
                  <p className="font-medium mb-4">Toptan sipariş için bize ulaşın!</p>
                  <div className="flex flex-col gap-3">
                    <a href="tel:+905378292292" className="bg-white text-emerald-600 font-bold py-2 px-4 rounded text-center hover:bg-emerald-50 transition">
                      Hemen Ara
                    </a>
                    <a
                      href="https://wa.me/905378292292?text=Merhaba%2C%20toptan%20sipari%C5%9F%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#25D366] text-white font-bold py-2 px-4 rounded text-center hover:bg-[#20b858] transition flex items-center justify-center gap-2"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      WhatsApp
                    </a>
                    <a href="mailto:info@izcitoptan.com" className="border-2 border-white text-white font-bold py-2 px-4 rounded text-center hover:bg-emerald-700 transition">
                      E-Mail Gönder
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-400 border-t border-gray-800 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <p className="text-center">© 2026 İzci Toptan Gıda. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </main>
  )
}
