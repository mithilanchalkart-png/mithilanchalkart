'use client'; import { useEffect,useState } from 'react'; import ProductCard from '@/components/ProductCard';
export default function Home(){ const [products,setProducts]=useState([]); useEffect(()=>{ fetch('/api/products').then(r=>r.json()).then(setProducts); },[]);
 const add=async(p)=>{ await fetch('/api/cart',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)}); alert('Added to cart'); };
 return (<main className='pb-8'><div className='container pt-4'>
  <div className='h-40 md:h-56 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white grid place-items-center'>
   <div className='text-center'><div className='text-2xl md:text-3xl font-bold'>Mega Monsoon Sale</div><div className='opacity-90 text-sm md:text-base'>Up to 60% off on Electronics & Fashion</div></div>
  </div>
  <section className='pt-5'><div className='flex items-center justify-between mb-3'><h2 className='text-lg md:text-xl font-semibold'>Best of Electronics</h2></div>
   <div className='grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5'>{products.map(p=><ProductCard key={p.id} p={p} onAdd={add}/>)}</div></section>
 </div></main>); }
