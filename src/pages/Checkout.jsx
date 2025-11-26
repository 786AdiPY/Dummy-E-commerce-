import React from 'react'
import { getCart, clearCart } from '../utils/cart'
import { useNavigate } from 'react-router-dom'

export default function Checkout(){
  const items = getCart()
  const navigate = useNavigate()
  function placeOrder(){
    // Mock order flow
    alert('Order placed (mock). Thank you!')
    clearCart()
    navigate('/')
  }
  if(!items.length) return <div><h2>No items to checkout</h2></div>
  return (
    <div>
      <h2>Checkout (Mock)</h2>
      <div className="card">
        <p className="small">This demo does not process payments. Use this page to document checkout flow, shipping, order confirmation, etc.</p>
        <div style={{marginTop:12}}>
          <button className="btn" onClick={placeOrder}>Place Order</button>
        </div>
      </div>
    </div>
  )
}
