'use client'; import Link from 'next/link'; import { useEffect,useState } from 'react';
export default function Header(){ const [me,setMe]=useState(null); const [cart,setCart]=useState(0);
 useEffect(()=>{ fetch('/api/me').then(r=>r.json()).then(d=>setMe(d.user)); fetch('/api/cart').then(r=>r.json()).then(d=>setCart(d.length)); },[]);
 const logout=async()=>{ await fetch('/api/logout',{method:'POST'}); location.reload(); };
 return (<header className='header'><div className='container flex items-center gap-3 py-3'>
  <Link href='/' className='text-xl font-bold'>Mithilanchal<span className='text-accent'>Kart</span></Link>
  <input className='ml-4 hidden md:block flex-1 rounded-xl px-3 py-2 text-slate-900' placeholder='Search for products, brands and more'/>
  <nav className='ml-auto flex items-center gap-2'>{me? (<>
   <span className='hidden md:block text-sm'>Hi, {me.name}</span>
   <Link className='navlink' href='/orders'>Orders</Link>
   {me.role==='admin' && <Link className='navlink' href='/admin'>Admin</Link>}
   <button className='navlink' onClick={logout}>Logout</button>
  </>) : (<Link className='navlink' href='/login'>Login</Link>)}
  <Link className='navlink' href='/checkout'>Cart ({cart})</Link></nav></div></header>); }
