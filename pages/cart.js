import React, { useEffect, useState } from 'react'

function useCart(){
  const [items, setItems] = useState([])
  useEffect(()=>{
    try{ const raw = localStorage.getItem('cart') || '[]'; setItems(JSON.parse(raw)) }catch(e){}
  },[])
  useEffect(()=>{ localStorage.setItem('cart', JSON.stringify(items)) },[items])
  return { items, setItems }
}

export default function Cart(){
  const { items, setItems } = useCart()

  function remove(i){ setItems(items.filter((_,idx)=>idx!==i)) }
  function update(i,q){ const next=[...items]; next[i].quantity = Number(q); setItems(next) }

  const total = items.reduce((s,it)=>s + it.price * it.quantity, 0)

  return (
    <main style={{maxWidth:900,margin:'24px auto',padding:'0 16px'}}>
      <h2>Sepet</h2>
      {items.length===0 && <p>Sepetiniz boş</p>}
      <ul>
        {items.map((it,idx)=> (
          <li key={idx} style={{display:'flex',justifyContent:'space-between',padding:8,borderBottom:'1px solid #eee'}}>
            <div>{it.name} — {it.price} ₺</div>
            <div>
              <input type="number" value={it.quantity} min={1} onChange={e=>update(idx,e.target.value)} style={{width:80}} />
              <button onClick={()=>remove(idx)} style={{marginLeft:8}}>Kaldır</button>
            </div>
          </li>
        ))}
      </ul>
      <div style={{marginTop:12}}>
        <strong>Toplam: {total} ₺</strong>
      </div>
      <div style={{marginTop:12}}>
        <a href="/checkout"><button>Satın Al</button></a>
      </div>
    </main>
  )
}
