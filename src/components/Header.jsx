import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getCartCount } from '../utils/cart'

export default function Header(){
  const navigate = useNavigate()
  const count = getCartCount()
  return (
    <header className="header">
      <div className="inner">
        <div>
          <Link to="/"><strong>Shoply</strong></Link>
        </div>
        <nav>
          <Link to="/products">Products</Link>
          <button className="btn" onClick={()=>navigate('/cart')} style={{marginLeft:12}}>Cart ({count})</button>
        </nav>
      </div>
    </header>
  )
}
