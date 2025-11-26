import React, {useEffect, useState} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { addToCart } from '../utils/cart'

export default function ProductDetail(){
  const { id } = useParams()
  const [p, setP] = useState(null)
  const navigate = useNavigate()
  useEffect(()=>{
    fetch('/products.json').then(r=>r.json()).then(arr=>{
      const found = arr.find(x=>String(x.id)===String(id))
      setP(found || null)
    })
  },[id])
  if(!p) return <div>Loading...</div>
  return (
    <div style={{display:'flex',gap:20}}>
      <div style={{flex:'0 0 320px'}}><img src={p.image} alt={p.title} style={{width:'100%'}}/></div>
      <div>
        <h2>{p.title}</h2>
        <div className="small">{p.category}</div>
        <p>{p.description}</p>
        <div className="price">₹{p.price}</div>
        <div style={{marginTop:12}}>
          <button className="btn" onClick={()=>{
            addToCart(p,1)
            navigate('/cart')
          }}>Add to cart</button>
        </div>
      </div>
    </div>
  )
}
