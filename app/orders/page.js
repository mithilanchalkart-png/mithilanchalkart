'use client'; import { useEffect,useState } from 'react';
export default function Orders(){ const [orders,setOrders]=useState([]); useEffect(()=>{ fetch('/api/orders').then(r=>r.json()).then(setOrders); },[]);
 return (<main className='container py-6'><h1 className='text-2xl font-semibold mb-4'>Your Orders</h1>
  <div className='space-y-3'>{orders.map(o=>(<div key={o.id} className='card p-3'>
   <div className='flex items-center justify-between'><div className='font-medium'>Order #{o.id}</div><div className='text-sm'>Status: {o.status} / Payment: {o.payment?.status}</div></div>
   <div className='mt-2 text-sm text-slate-700'>{(o.items||[]).map((it,idx)=>(<div key={idx} className='flex items-center gap-2'><span className='text-slate-500'>•</span><span>{it.title}</span><span className='text-slate-500'>x{it.qty||1}</span><span className='ml-auto'>₹{it.price}</span></div>))}</div>
  </div>))}{orders.length===0 && <p className='text-sm text-slate-500'>No orders yet.</p>}</div></main>); }
