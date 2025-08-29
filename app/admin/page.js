'use client'; import { useEffect,useState } from 'react';
export default function Admin(){ const [me,setMe]=useState(null);
 useEffect(()=>{ fetch('/api/me').then(r=>r.json()).then(d=>{ setMe(d.user); if(!d.user||d.user.role!=='admin') location.href='/'; }); },[]);
 return <div className='p-6'><h1 className='text-2xl font-semibold mb-2'>Dashboard</h1><p className='text-sm text-slate-600'>Welcome to Mithilanchalkart admin.</p></div>;
}
