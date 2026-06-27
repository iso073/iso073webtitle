import React, { useState, useEffect } from 'react'

export default function Checkout(){
  const [cart, setCart] = useState([])
  const [form, setForm] = useState({ name:'', phone:'', address:'' })

  useEffect(()=>{ try{ setCart(JSON.parse(localStorage.getItem('cart')||'[]')) }catch(e){} },[])

  async function submit(e){
    e.preventDefault()
    if (cart.length===0) return alert('Sepet boş')
    const body = { customerName: form.name, customerPhone: form.phone, address: form.address, items: cart }
    const res = await fetch('/api/orders', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) })
    if (res.ok){
      const data = await res.json()
      localStorage.removeItem('cart')
      alert('Sipariş oluşturuldu: ' + data.id)
      window.location.href = '/'
    } else {
      alert('Sipariş oluşturulamadı')
    }
  }

  const total = cart.reduce((s,it)=>s + it.price * it.quantity, 0)

  return (
    <main style={{maxWidth:900,margin:'24px auto',padding:'0 16px'}}>
      <h2>Ödeme & Sipariş</h2>
      <div>Toplam: <strong>{total} ₺</strong></div>
      <form onSubmit={submit} style={{display:'grid',gap:8,marginTop:12}}>
        <input placeholder="İsim" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
        <input placeholder="Telefon" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
        <textarea placeholder="Adres" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} required />
        <button type="submit">Siparişi Oluştur (Ödeme sonrası eklenecek)</button>
      </form>
    </main>
  )
}
