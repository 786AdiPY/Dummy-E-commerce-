import React, {useEffect, useState} from 'react'
import { Link } from 'react-router-dom'

export default function Products(){
  const [items, setItems] = useState([])
  useEffect(()=>{
    fetch('/products.json').then(r=>r.json()).then(setItems)
  },[])
  return (
    <div>
      <h2>Products</h2>
      <div className="grid">
        {items.map(p=>(
          <div className="card" key={p.id}>
            <img src={p.image} alt={p.title} />
            <div className="product-title">{p.title}</div>
            <div className="small">{p.category}</div>
            <div className="price">₹{p.price}</div>
            <div style={{marginTop:8}}>
              <Link to={`/products/${p.id}`} className="btn">View</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
