export const CART_KEY = 'shoply_cart_v1'

export function getCart(){
  try{
    const raw = localStorage.getItem(CART_KEY)
    return raw ? JSON.parse(raw) : []
  }catch(e){
    return []
  }
}

export function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart))
}

export function addToCart(product, qty=1){
  const cart = getCart()
  const found = cart.find(i=>i.id===product.id)
  if(found){
    found.qty += qty
  }else{
    cart.push({...product, qty})
  }
  saveCart(cart)
}

export function removeFromCart(productId){
  const cart = getCart().filter(i=>i.id!==productId)
  saveCart(cart)
}

export function clearCart(){
  localStorage.removeItem(CART_KEY)
}

export function getCartCount(){
  const cart = getCart()
  return cart.reduce((s,i)=>s + (i.qty||0), 0)
}
