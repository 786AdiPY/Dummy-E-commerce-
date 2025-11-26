import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      <h1>Welcome to Shoply</h1>
      <p className="small">An intermediate e-commerce template (frontend only). Use it to document flows — product listing, cart, checkout (mock).</p>
      <div style={{marginTop:20}}>
        <Link to="/products" className="btn">Browse Products</Link>
      </div>
      <div className="footer">
        <p className="small">This is a demo site. No real payments are processed.</p>
      </div>
    </div>
  )
}
