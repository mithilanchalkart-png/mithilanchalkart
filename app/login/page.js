'use client'; import { useState } from 'react';
export default function LoginPage(){ const [email,setEmail]=useState('user@test.com'); const [password,setPassword]=useState('123456');
 const login=async()=>{ const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})}); if(!r.ok){ alert('Invalid credentials'); return; } location.href='/'; };
 return (<main className='container py-10 max-w-lg'><div className='card p-6 space-y-4'><h1 className='text-2xl font-semibold'>Login</h1>
  <div className='grid gap-3'><input className='input' value={email} onChange={e=>setEmail(e.target.value)} placeholder='Email'/>
  <input className='input' value={password} onChange={e=>setPassword(e.target.value)} type='password' placeholder='Password'/>
  <button className='btn btn-primary rounded-xl' onClick={login}>Login</button>
  <div className='text-xs text-slate-600'>Demo users: <b>user@test.com</b> or <b>admin@test.com</b> (password: 123456)</div></div></div></main>); }
