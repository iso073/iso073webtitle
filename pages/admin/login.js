import React, { useState } from 'react'
import { useRouter } from 'next/router'
import { FiLock, FiArrowLeft } from 'react-icons/fi'

export default function Login(){
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function submit(e){
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ password }) })
      if (res.ok){
        const { token } = await res.json()
        localStorage.setItem('token', token)
        router.push('/admin')
      } else {
        alert('Parola yanlış')
      }
    } catch (err) {
      alert('Bağlantı hatası')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 dark:from-blue-900 dark:via-blue-950 dark:to-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-800">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <FiLock className="text-white text-2xl" />
            </div>
            <h1 className="text-3xl font-bold text-black dark:text-white mb-2">İzci Toptan</h1>
            <p className="text-gray-600 dark:text-gray-400">Admin Paneline Hoş Geldiniz</p>
          </div>

          <form onSubmit={submit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Admin Parolası</label>
              <div className="relative">
                <input 
                  type="password" 
                  placeholder="Parolayı girin" 
                  value={password} 
                  onChange={e=>setPassword(e.target.value)} 
                  className="input-field pl-10"
                  required 
                  disabled={loading}
                />
                <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" size={18} />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn-primary w-full font-semibold py-3"
              disabled={loading}
            >
              {loading ? 'Kontrol ediliyor...' : 'Giriş Yap'}
            </button>
          </form>

          <div className="border-t border-gray-200 dark:border-gray-800 pt-6 mt-6">
            <a href="/" className="flex items-center justify-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium transition">
              <FiArrowLeft size={18} />
              Ana Sayfaya Dön
            </a>
          </div>
        </div>

        {/* Footer text */}
        <p className="text-center text-blue-100 dark:text-gray-400 text-xs mt-6">
          © 2026 İzci Toptan Gıda. Tüm hakları saklıdır.
        </p>
      </div>
    </main>
  )
}

