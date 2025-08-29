'use client'; import { useEffect,useMemo,useState } from 'react';
export default function Checkout(){ const [me,setMe]=useState(null); const [items,setItems]=useState([]);
 const [addr,setAddr]=useState({name:'',phone:'',line1:'',city:'',state:'',pincode:''});
 useEffect(()=>{ fetch('/api/me').then(r=>r.json()).then(d=>setMe(d.user)); fetch('/api/cart').then(r=>r.json()).then(setItems); },[]);
 const total=useMemo(()=>items.reduce((s,i)=>s+i.price*(i.qty||1),0),[items]);
 const place=async(paid)=>{ if(!me){ alert('Please login first'); location.href='/login'; return; }
  const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items,amount:total,address:addr,payment:{method:paid?'MockPay':'COD',status:paid?'Paid':'COD'}})});
  const o=await r.json(); alert('Order placed: #'+o.id); location.href='/orders'; };
 return (<main className='container py-6'><h1 className='text-2xl font-semibold mb-4'>Checkout</h1>
  <div className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
   <div className='lg:col-span-2 card p-4 space-y-3'><h2 className='font-semibold'>Delivery Address</h2>
    <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
     <input className='input' placeholder='Full Name' value={addr.name} onChange={e=>setAddr({...addr,name:e.target.value})}/>
     <input className='input' placeholder='Phone' value={addr.phone} onChange={e=>setAddr({...addr,phone:e.target.value})}/>
     <input className='input md:col-span-2' placeholder='Address Line' value={addr.line1} onChange={e=>setAddr({...addr,line1:e.target.value})}/>
     <input className='input' placeholder='City' value={addr.city} onChange={e=>setAddr({...addr,city:e.target.value})}/>
     <input className='input' placeholder='State' value={addr.state} onChange={e=>setAddr({...addr,state:e.target.value})}/>
     <input className='input' placeholder='Pincode' value={addr.pincode} onChange={e=>setAddr({...addr,pincode:e.target.value})}/>
    </div></div>
   <div className='card p-4 space-y-2'><h2 className='font-semibold'>Order Summary</h2>
    <div className='text-sm text-slate-600'>{items.length} items</div>
    <div className='border-t pt-2 font-semibold'>Total: ₹{total}</div>
    <button className='btn btn-primary w-full rounded-xl mt-2' onClick={()=>place(true)}>Pay Now (Mock)</button>
    <button className='btn btn-secondary w-full rounded-xl' onClick={()=>place(false)}>Cash on Delivery</button>
   </div>
  </div></main>); }
