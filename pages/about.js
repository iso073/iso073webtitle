import React from 'react'
import Link from 'next/link'

export default function About() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero */}
      <section className="bg-gradient-to-br from-black to-gray-900 dark:from-gray-900 dark:to-black text-white py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-6">Hakkımızda</h1>
          <p className="text-xl text-gray-300">İzci Toptan Gıda: Kalite, güven ve hızlı hizmetin birleşimi</p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 py-16 md:py-24">
        <div className="space-y-12">
          {/* Company Overview */}
          <div>
            <h2 className="text-3xl font-bold mb-4 dark:text-white">Biz Kimiz?</h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-4">
              İzci Toptan Gıda, 2010 yılından beri Antalya'da faaliyet gösteren, yüksek kaliteli gıda ürünlerini toptan fiyatlandırma ile sunun lider bir kuruluştur. Müşteri memnuniyeti ve ürün kalitesi bizim temel ilkelerimizdir.
            </p>
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
              Gıda sektöründe 15 yılın üzerinde deneyimle, binlerce müşteriye hizmet veren İzci Toptan Gıda, her zaman en iyi fiyatları ve hızlı teslimatı garantilemektedir.
            </p>
          </div>

          {/* Values */}
          <div>
            <h2 className="text-3xl font-bold mb-8 dark:text-white">Değerlerimiz</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="card p-8">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">Kalite</h3>
                <p className="text-gray-600 dark:text-gray-400">En yüksek standartlarda ürün seçimi ve denetimi</p>
              </div>
              <div className="card p-8">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">Hız</h3>
                <p className="text-gray-600 dark:text-gray-400">Hızlı işlem, hızlı teslimat, hızlı çözüm</p>
              </div>
              <div className="card p-8">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">Güven</h3>
                <p className="text-gray-600 dark:text-gray-400">Müşteri memnuniyeti ve sorumluluğu bizim önceliği</p>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div>
            <h2 className="text-3xl font-bold mb-8 dark:text-white">Başarılarımız</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-black dark:bg-gray-800 text-white p-8 rounded-xl text-center">
                <div className="text-4xl font-bold mb-2">15+</div>
                <div className="text-gray-400">Yıl Deneyim</div>
              </div>
              <div className="bg-black dark:bg-gray-800 text-white p-8 rounded-xl text-center">
                <div className="text-4xl font-bold mb-2">5000+</div>
                <div className="text-gray-400">Mutlu Müşteri</div>
              </div>
              <div className="bg-black dark:bg-gray-800 text-white p-8 rounded-xl text-center">
                <div className="text-4xl font-bold mb-2">500+</div>
                <div className="text-gray-400">Ürün Çeşidi</div>
              </div>
              <div className="bg-black dark:bg-gray-800 text-white p-8 rounded-xl text-center">
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-gray-400">Destek Hizmetleri</div>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-3xl font-bold mb-8 dark:text-white">Hizmetlerimiz</h2>
            <ul className="space-y-4 dark:text-gray-300">
              <li className="flex items-start gap-4">
                <span className="text-2xl">📦</span>
                <div>
                  <strong>Hızlı Teslimat</strong>
                  <p className="text-gray-600 dark:text-gray-400">İstanbul içi 24-48 saatlik teslimat</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-2xl">💳</span>
                <div>
                  <strong>Esnek Ödeme</strong>
                  <p className="text-gray-600 dark:text-gray-400">Nakit, havale, veri transferi gibi çeşitli seçenekler</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-2xl">🎯</span>
                <div>
                  <strong>Toptan Fiyatlandırma</strong>
                  <p className="text-gray-600 dark:text-gray-400">En uygun fiyatlarla toptan satış</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-2xl">☎️</span>
                <div>
                  <strong>7/24 Destek</strong>
                  <p className="text-gray-600 dark:text-gray-400">Her türlü sorun ve soruya cevap için hər zaman hazırız</p>
                </div>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-black to-gray-900 dark:from-gray-900 dark:to-black text-white p-12 rounded-xl text-center">
            <h3 className="text-2xl font-bold mb-4">Bize Ulaşın</h3>
            <p className="text-gray-300 mb-8">Sorularınız veya siparişleriniz için bize iletişim kurun</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="tel:+905378292292" className="btn-primary">
                📞 Telefon Ara
              </a>
              <a href="mailto:info@izcitoptan.com" className="px-6 py-2 border-2 border-white rounded-lg hover:bg-white hover:text-black transition-colors font-semibold">
                ✉️ E-mail Gönder
              </a>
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
