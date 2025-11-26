import React, {useEffect, useState} from 'react'
import { getCart, removeFromCart, saveCart, clearCart } from '../utils/cart'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart(){
  const [items, setItems] = useState(getCart())
  const navigate = useNavigate()
  useEffect(()=>{ setItems(getCart()) },[])
  function updateQty(id, qty){
    const updated = items.map(i=> i.id===id ? {...i, qty: Math.max(1, qty)} : i)
    setItems(updated); saveCart(updated)
  }
  function removeItem(id){
    removeFromCart(id); setItems(getCart())
  }
  function getTotal(){
    return items.reduce((s,i)=>s + i.price * i.qty, 0).toFixed(2)
  }
  if(!items.length) return <div><h2>Your cart is empty</h2><Link to="/products" className="btn">Shop now</Link></div>
  return (
    <div>
      <h2>Your Cart</h2>
      <div>
        {items.map(it=>(
          <div key={it.id} className="card" style={{display:'flex',gap:12,alignItems:'center',marginBottom:8}}>
            <img src={it.image} style={{width:100,height:70,objectFit:'cover'}}/>
            <div style={{flex:1}}>
              <div><strong>{it.title}</strong></div>
              <div className="small">₹{it.price} x <input type="number" value={it.qty} onChange={e=>updateQty(it.id, parseInt(e.target.value||1))} style={{width:60}}/></div>
            </div>
            <div>
              <div className="price">₹{(it.price * it.qty).toFixed(2)}</div>
              <div style={{marginTop:8}}>
                <button className="btn" onClick={()=>removeItem(it.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{marginTop:12}}>
        <div className="small">Total: <strong>₹{getTotal()}</strong></div>
        <div style={{marginTop:8}}>
          <button className="btn" onClick={()=>navigate('/checkout')}>Proceed to Checkout</button>
          <button className="btn" onClick={()=>{ clearCart(); setItems([]) }} style={{marginLeft:8}}>Clear</button>
        </div>
      </div>
    </div>
  )
}
