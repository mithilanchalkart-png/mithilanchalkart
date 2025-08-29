'use client'; import { useEffect,useState } from 'react'; const STATUS=['Pending','Processing','Shipped','Delivered','Cancelled'];
export default function AdminOrders(){ const [orders,setOrders]=useState([]);
 useEffect(()=>{ fetch('/api/me').then(r=>r.json()).then(d=>{ if(!d.user||d.user.role!=='admin') location.href='/'; }); fetch('/api/orders').then(r=>r.json()).then(setOrders); },[]);
 const update=async(id,status)=>{ const r=await fetch('/api/orders',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,status})}); const o=await r.json(); setOrders(orders.map(x=>x.id===o.id?o:x)); };
 return (<div className='p-6'><h1 className='text-xl font-semibold mb-4'>Orders</h1>
  <div className='space-y-3'>{orders.map(o=>(<div key={o.id} className='card p-3'>
   <div className='flex items-center justify-between'><div><div className='font-medium'>Order #{o.id}</div><div className='text-xs text-slate-500'>User: {o.userEmail}</div></div>
   <select className='input max-w-[180px]' value={o.status} onChange={e=>update(o.id,e.target.value)}>{STATUS.map(s=><option key={s} value={s}>{s}</option>)}</select></div>
   <div className='mt-2 text-sm'>{(o.items||[]).map((it,idx)=>(<div key={idx} className='flex items-center gap-2'><span className='text-slate-500'>•</span><span>{it.title}</span><span className='text-slate-500'>x{it.qty||1}</span><span className='ml-auto'>₹{it.price}</span></div>))}</div>
  </div>))}{orders.length===0 && <p className='text-sm text-slate-500'>No orders yet.</p>}</div></div>); }
