import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useTheme } from '../../context/ThemeContext'
import { FiLogOut, FiEdit2, FiTrash2, FiEye, FiAlertTriangle, FiTrendingUp, FiDatabase, FiPlus, FiTag, FiX, FiCheck } from 'react-icons/fi'

export default function Admin(){
  const router = useRouter()
  const { theme } = useTheme()
  const [authorized, setAuthorized] = useState(false)
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ name:'', description:'', price:'', stock:'', imageUrl:'', category:'', images: [] })
  const [urlInput, setUrlInput] = useState('')
  const [editId, setEditId] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [stats, setStats] = useState({
    totalVisits: 0,
    todayVisits: 0,
    lowStockCount: 0,
    topProducts: [],
    chartData: []
  })

  // Category management state
  const [newCategoryName, setNewCategoryName] = useState('')
  const [addingCategory, setAddingCategory] = useState(false)
  const [deletingCategoryId, setDeletingCategoryId] = useState(null)

  useEffect(()=>{
    const token = localStorage.getItem('token')
    if (!token) return router.push('/admin/login')
    setAuthorized(true)
    fetchProducts()
    fetchStats()
    fetchCategories()
  },[])

  async function fetchProducts(){
    const r = await fetch('/api/products')
    setProducts(await r.json())
  }

  async function fetchCategories() {
    try {
      const r = await fetch('/api/categories')
      if (r.ok) {
        const data = await r.json()
        setCategories(data)
        // Set default category in form if not set
        if (data.length > 0) {
          setForm(prev => prev.category ? prev : { ...prev, category: data[0].name })
        }
      }
    } catch (e) {
      console.error('Error fetching categories:', e)
    }
  }

  async function fetchStats() {
    const token = localStorage.getItem('token')
    try {
      const res = await fetch('/api/analytics', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (res.ok) {
        const data = await res.json()
        setStats(data)
      }
    } catch (e) {
      console.error('Error fetching analytics stats:', e)
    }
  }

  async function handleAddCategory() {
    if (!newCategoryName.trim()) return
    setAddingCategory(true)
    const token = localStorage.getItem('token')
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name: newCategoryName.trim() })
      })
      if (res.ok) {
        setNewCategoryName('')
        await fetchCategories()
      } else {
        const err = await res.json()
        alert(err.error || 'Kategori eklenirken hata oluştu')
      }
    } catch (e) {
      alert('Bağlantı hatası')
    }
    setAddingCategory(false)
  }

  async function handleDeleteCategory(cat) {
    const productCount = products.filter(p => p.category === cat.name).length
    const confirmMsg = productCount > 0
      ? `"${cat.name}" kategorisini ve bu kategoriye ait ${productCount} ürünü silmek istediğinize emin misiniz? Bu işlem geri alınamaz!`
      : `"${cat.name}" kategorisini silmek istediğinize emin misiniz?`
    if (!confirm(confirmMsg)) return

    setDeletingCategoryId(cat.id)
    const token = localStorage.getItem('token')
    try {
      const res = await fetch(`/api/categories/${cat.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (res.status === 204) {
        await fetchCategories()
        await fetchProducts()
        // Reset form category if deleted
        setForm(prev => {
          if (prev.category === cat.name) {
            return { ...prev, category: '' }
          }
          return prev
        })
      } else {
        const err = await res.json()
        alert(err.error || 'Silme hatası')
      }
    } catch (e) {
      alert('Bağlantı hatası')
    }
    setDeletingCategoryId(null)
  }

  async function handleMultipleImageUpload(e) {
    const files = Array.from(e.target.files)
    if (files.length === 0) return

    setUploading(true)
    const token = localStorage.getItem('token')

    for (const file of files) {
      if (file.size > 8 * 1024 * 1024) {
        alert(`${file.name} boyutu 8MB'dan küçük olmalıdır.`)
        continue
      }

      await new Promise((resolve) => {
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onloadend = async () => {
          try {
            const res = await fetch('/api/upload', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify({
                file: reader.result,
                name: file.name
              })
            })
            if (res.ok) {
              const data = await res.json()
              setForm(prev => {
                const currentImages = prev.images || []
                const newImageUrl = prev.imageUrl ? prev.imageUrl : data.url
                return {
                  ...prev,
                  imageUrl: newImageUrl,
                  images: [...currentImages, data.url]
                }
              })
            } else {
              const errorData = await res.json()
              alert(`${file.name} yükleme hatası: ` + (errorData.error || 'Bilinmeyen hata'))
            }
          } catch (err) {
            alert('Görsel yükleme sırasında bağlantı hatası oluştu.')
          } finally {
            resolve()
          }
        }
      })
    }
    setUploading(false)
  }

  function handleAddImageUrl() {
    if (!urlInput.trim()) return
    setForm(prev => {
      const currentImages = prev.images || []
      const newImageUrl = prev.imageUrl ? prev.imageUrl : urlInput.trim()
      return {
        ...prev,
        imageUrl: newImageUrl,
        images: [...currentImages, urlInput.trim()]
      }
    })
    setUrlInput('')
  }

  async function submit(e){
    e.preventDefault()
    const token = localStorage.getItem('token')
    const headers = { 'Content-Type':'application/json', 'Authorization': `Bearer ${token}` }
    
    const submitData = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    }

    if (editId) {
      const res = await fetch(`/api/products/${editId}`, { method:'PUT', headers, body: JSON.stringify(submitData) })
      if (res.ok) { 
        setEditId(null)
        setForm({ name:'', description:'', price:'', stock:'', imageUrl:'', category: categories.length > 0 ? categories[0].name : '', images: [] })
        fetchProducts()
        fetchStats()
      }
      else alert('Güncelleme hatası')
    } else {
      const res = await fetch('/api/products', { method:'POST', headers, body: JSON.stringify(submitData) })
      if (res.ok) { 
        setForm({ name:'', description:'', price:'', stock:'', imageUrl:'', category: categories.length > 0 ? categories[0].name : '', images: [] })
        fetchProducts()
        fetchStats()
      }
      else alert('Ekleme hatası')
    }
  }

  async function del(id){
    if (!confirm('Silmek istediğinize emin misiniz?')) return
    const token = localStorage.getItem('token')
    const headers = { 'Authorization': `Bearer ${token}` }
    const res = await fetch(`/api/products/${id}`, { method:'DELETE', headers })
    if (res.status === 204) {
      fetchProducts()
      fetchStats()
    }
    else alert('Silme hatası')
  }

  function startEdit(product){
    let imgs = []
    try {
      if (product.images) {
        imgs = typeof product.images === 'string' ? JSON.parse(product.images) : product.images
      }
    } catch (e) {
      console.error('Error parsing product images on edit:', e)
    }

    setEditId(product.id)
    setForm({ 
      name: product.name, 
      description: product.description || '', 
      price: String(product.price), 
      stock: String(product.stock), 
      imageUrl: product.imageUrl || '',
      images: imgs,
      category: product.category || ''
    })
  }

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

  if (!authorized) return <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950"><p className="text-gray-500 dark:text-gray-400">Yetkilendirme bekleniyor...</p></div>

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-emerald-100 dark:border-emerald-900/30">
        <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold dark:text-white">Admin Paneli</h1>
          <button 
            onClick={() => { localStorage.removeItem('token'); router.push('/') }}
            className="btn-secondary flex items-center gap-2"
          >
            <FiLogOut /> Çıkış Yap
          </button>
        </div>
      </header>

      {/* Analytics Overview Cards */}
      <section className="max-w-6xl mx-auto px-4 pt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Toplam Ziyaret */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-lg transition flex items-center gap-4">
            <div className="p-3 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
              <FiEye size={24} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Toplam Ziyaretçi</p>
              <h3 className="text-2xl font-bold dark:text-white mt-1">{stats.totalVisits}</h3>
            </div>
          </div>

          {/* Card 2: Bugünkü Ziyaret */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-lg transition flex items-center gap-4">
            <div className="p-3 rounded-lg bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400">
              <FiTrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Bugünkü Ziyaretçi</p>
              <h3 className="text-2xl font-bold dark:text-white mt-1">{stats.todayVisits}</h3>
            </div>
          </div>

          {/* Card 3: Kritik Stok */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-lg transition flex items-center gap-4">
            <div className={`p-3 rounded-lg text-white ${stats.lowStockCount > 0 ? 'bg-red-500 animate-pulse' : 'bg-gray-300 dark:bg-gray-800 dark:text-gray-500'}`}>
              <FiAlertTriangle size={24} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Kritik Stoktaki Ürünler</p>
              <h3 className={`text-2xl font-bold mt-1 ${stats.lowStockCount > 0 ? 'text-red-600 dark:text-red-400' : 'dark:text-white'}`}>{stats.lowStockCount}</h3>
            </div>
          </div>

          {/* Card 4: En Çok İncelenen Ürün */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-md hover:shadow-lg transition flex items-center gap-4 col-span-1">
            <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
              <FiDatabase size={24} />
            </div>
            <div className="overflow-hidden flex-1">
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">En Çok İncelenen Ürün</p>
              {stats.topProducts && stats.topProducts.length > 0 ? (
                <div className="mt-1">
                  <h3 className="text-sm font-bold dark:text-white truncate" title={stats.topProducts[0].name}>
                    {stats.topProducts[0].name}
                  </h3>
                  <span className="text-xs text-purple-600 dark:text-purple-400 font-semibold">{stats.topProducts[0].views} İnceleme</span>
                </div>
              ) : (
                <h3 className="text-md font-bold dark:text-white mt-1">Henüz veri yok</h3>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Category Management Section */}
      <section className="max-w-6xl mx-auto px-4 pt-8">
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 border border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
              <FiTag size={20} />
            </div>
            <h2 className="text-xl font-bold dark:text-white">Kategori Yönetimi</h2>
            <span className="ml-auto text-sm text-gray-500 dark:text-gray-400 font-medium">
              {categories.length} Kategori
            </span>
          </div>

          {/* Add New Category */}
          <div className="flex gap-3 mb-5">
            <input
              placeholder="Yeni kategori adı..."
              value={newCategoryName}
              onChange={e => setNewCategoryName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddCategory()}
              className="input-field flex-1"
              disabled={addingCategory}
            />
            <button
              onClick={handleAddCategory}
              disabled={addingCategory || !newCategoryName.trim()}
              className="btn-primary flex items-center gap-2 px-5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FiPlus size={18} />
              {addingCategory ? 'Ekleniyor...' : 'Ekle'}
            </button>
          </div>

          {/* Category List */}
          {categories.length === 0 ? (
            <div className="text-center py-8 text-gray-400 dark:text-gray-500 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl">
              <FiTag size={32} className="mx-auto mb-2 opacity-40" />
              <p className="text-sm font-medium">Henüz kategori eklenmemiş</p>
              <p className="text-xs mt-1">Yukarıdan yeni kategori ekleyebilirsiniz</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              {categories.map(cat => {
                const productCount = products.filter(p => p.category === cat.name).length
                return (
                  <div
                    key={cat.id}
                    className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 rounded-full px-4 py-2 group"
                  >
                    <span className="font-semibold text-sm">{cat.name}</span>
                    <span className="text-xs bg-emerald-100 dark:bg-emerald-800/50 text-emerald-600 dark:text-emerald-400 rounded-full px-2 py-0.5 font-bold">
                      {productCount} ürün
                    </span>
                    <button
                      onClick={() => handleDeleteCategory(cat)}
                      disabled={deletingCategoryId === cat.id}
                      className="ml-1 w-5 h-5 flex items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30 text-red-500 dark:text-red-400 hover:bg-red-500 hover:text-white transition-colors disabled:opacity-50"
                      title={`"${cat.name}" kategorisini sil`}
                    >
                      {deletingCategoryId === cat.id ? (
                        <span className="w-3 h-3 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <FiX size={12} />
                      )}
                    </button>
                  </div>
                )
              })}
            </div>
          )}
          {categories.length > 0 && (
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-4">
              ⚠️ Bir kategori silindiğinde, o kategoriye ait tüm ürünler de kalıcı olarak silinir.
            </p>
          )}
        </div>
      </section>

      {/* Form */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-8 mb-8 border border-gray-200 dark:border-gray-800">
          <h2 className="text-2xl font-bold mb-6 dark:text-white">{editId ? 'Ürün Düzenle' : 'Yeni Ürün Ekle'}</h2>
          <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold dark:text-gray-300">Ürün Adı</label>
              <input 
                placeholder="Örn: Premium Buğday Unu" 
                value={form.name} 
                onChange={e=>setForm({...form,name:e.target.value})} 
                className="input-field"
                required 
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold dark:text-gray-300">Kategori</label>
              {categories.length > 0 ? (
                <select 
                  value={form.category} 
                  onChange={e=>setForm({...form,category:e.target.value})} 
                  className="input-field"
                  required
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              ) : (
                <div className="input-field flex items-center text-gray-400 dark:text-gray-500 text-sm">
                  Önce yukarıdan kategori ekleyin
                </div>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold dark:text-gray-300">Fiyat (₺)</label>
              <input 
                placeholder="Örn: 2500" 
                type="number" 
                step="0.01"
                value={form.price} 
                onChange={e=>setForm({...form,price:e.target.value})} 
                className="input-field"
                required 
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold dark:text-gray-300">Stok Miktarı</label>
              <input 
                placeholder="Örn: 120" 
                type="number" 
                value={form.stock} 
                onChange={e=>setForm({...form,stock:e.target.value})} 
                className="input-field"
                required 
              />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-sm font-semibold dark:text-gray-300">Açıklama</label>
              <textarea 
                placeholder="Ürün açıklamasını buraya yazın..." 
                value={form.description} 
                onChange={e=>setForm({...form,description:e.target.value})}
                className="input-field"
                rows="3"
              />
            </div>
            
            {/* Image Upload Area */}
            <div className="md:col-span-2 flex flex-col gap-4 border border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-5 bg-gray-50 dark:bg-gray-800/30">
              <label className="text-sm font-bold dark:text-gray-300">Ürün Görselleri Yönetimi</label>
              
              {/* Selected Images Grid */}
              <div className="flex flex-wrap gap-4">
                {(form.images || []).map((imgUrl, idx) => (
                  <div key={idx} className="relative w-28 h-28 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex-shrink-0 shadow-md group">
                    <img src={imgUrl} className="w-full h-full object-cover" alt={`Önizleme ${idx}`} />
                    <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 p-1">
                      <button 
                        type="button"
                        onClick={() => {
                          setForm(prev => ({ ...prev, imageUrl: imgUrl }))
                        }}
                        className={`text-[10px] w-full py-1 rounded text-white font-semibold transition ${
                          form.imageUrl === imgUrl ? 'bg-emerald-600' : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                      >
                        {form.imageUrl === imgUrl ? 'Ana Görsel' : 'Ana Görsel Yap'}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => {
                          setForm(prev => {
                            const filteredImgs = prev.images.filter((_, i) => i !== idx)
                            const newMainUrl = prev.imageUrl === imgUrl ? (filteredImgs[0] || '') : prev.imageUrl
                            return {
                              ...prev,
                              images: filteredImgs,
                              imageUrl: newMainUrl
                            }
                          })
                        }}
                        className="w-full text-[10px] py-1 bg-red-600 hover:bg-red-700 text-white rounded font-semibold transition"
                        title="Görseli kaldır"
                      >
                        Görseli Sil
                      </button>
                    </div>
                    {form.imageUrl === imgUrl && (
                      <div className="absolute top-1 left-1 bg-emerald-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow">
                        Ana Görsel
                      </div>
                    )}
                  </div>
                ))}
                
                {(!form.images || form.images.length === 0) && (
                  <div className="w-28 h-28 rounded-lg border border-dashed border-gray-300 dark:border-gray-700 flex items-center justify-center text-gray-400 dark:text-gray-500 bg-white dark:bg-gray-800 text-xs text-center p-2 flex-shrink-0">
                    Görsel Seçilmedi
                  </div>
                )}
              </div>

              {/* Upload controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-bold">Yerel Cihazdan Görsel(ler) Yükle:</span>
                  <input 
                    type="file" 
                    accept="image/*"
                    multiple
                    onChange={handleMultipleImageUpload}
                    className="text-xs text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 dark:file:bg-gray-800 dark:file:text-gray-300 cursor-pointer"
                    disabled={uploading}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs text-gray-500 dark:text-gray-400 font-bold">Web Resim URL'si Ekle:</span>
                  <div className="flex gap-2">
                    <input 
                      placeholder="https://example.com/image.jpg" 
                      value={urlInput} 
                      onChange={e => setUrlInput(e.target.value)}
                      className="input-field text-sm py-1.5 flex-1"
                      disabled={uploading}
                    />
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="px-4 py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-semibold text-sm transition"
                      disabled={uploading}
                    >
                      Ekle
                    </button>
                  </div>
                </div>
              </div>

              {uploading && <div className="text-emerald-600 dark:text-emerald-400 text-xs font-semibold animate-pulse mt-2">Görseller yükleniyor, lütfen bekleyin...</div>}
            </div>

            <div className="md:col-span-2 flex gap-4 mt-2">
              <button type="submit" className="btn-primary flex-1" disabled={uploading || categories.length === 0}>
                {editId ? 'Güncelle' : 'Ekle'}
              </button>
              {editId && (
                <button 
                  type="button"
                  onClick={() => { setEditId(null); setForm({ name:'', description:'', price:'', stock:'', imageUrl:'', category: categories.length > 0 ? categories[0].name : '', images: [] }); }}
                  className="btn-secondary flex-1"
                >
                  İptal
                </button>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Search & List */}
      <section className="max-w-6xl mx-auto px-4 pb-12">
        <div className="mb-6">
          <input 
            type="text"
            placeholder="Ürün ara..."
            value={search}
            onChange={e=>setSearch(e.target.value)}
            className="input-field w-full md:w-96"
          />
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-800">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-emerald-50 dark:bg-emerald-900/20 border-b border-emerald-100 dark:border-emerald-900/30">
                <tr>
                  <th className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white">Görsel</th>
                  <th className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white">Ürün Adı</th>
                  <th className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white">Kategori</th>
                  <th className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white">Fiyat</th>
                  <th className="px-6 py-3 text-left font-bold text-gray-900 dark:text-white">Stok</th>
                  <th className="px-6 py-3 text-center font-bold text-gray-900 dark:text-white">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan="6" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">Ürün bulunamadı</td></tr>
                ) : (
                  filtered.map(p => (
                    <tr key={p.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10">
                      <td className="px-6 py-4">
                        <div className="w-12 h-12 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-100 flex-shrink-0">
                          <img 
                            src={p.imageUrl || 'https://images.unsplash.com/photo-1606521553907-3f77b6c8d310?w=100&h=100&fit=crop'} 
                            alt={p.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium dark:text-white">{p.name}</td>
                      <td className="px-6 py-4">
                        <span className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-full">
                          {p.category || 'Diğer'}
                        </span>
                      </td>
                      <td className="px-6 py-4 dark:text-gray-300">{p.price} ₺</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${p.stock > 0 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}>
                          {p.stock}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button 
                          onClick={() => startEdit(p)}
                          className="btn-secondary text-sm mr-2 flex items-center justify-center gap-1 inline-flex"
                        >
                          <FiEdit2 size={16} /> Düzenle
                        </button>
                        <button 
                          onClick={() => del(p.id)}
                          className="btn-danger text-sm flex items-center justify-center gap-1 inline-flex"
                        >
                          <FiTrash2 size={16} /> Sil
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-400 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <p className="text-center">© 2026 İzci Toptan Gıda. Admin Paneli</p>
        </div>
      </footer>
    </main>
  )
}


