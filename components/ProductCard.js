'use client'; import Image from 'next/image';
export default function ProductCard({p,onAdd}){ return (<div className='card'>
 <Image src={p.image} alt={p.title} width={500} height={400} className='h-40 w-full rounded-t-2xl object-cover'/>
 <div className='p-3'><div className='text-xs text-slate-500'>{p.category}</div>
 <p className='line-clamp-2 min-h-[2.5rem] text-sm font-medium'>{p.title}</p>
 <div className='mt-1 flex items-baseline gap-2'><span className='text-lg font-bold'>₹{p.price}</span>
 <span className='text-xs text-slate-500 line-through'>₹{p.mrp}</span></div>
 <button onClick={()=>onAdd(p)} className='btn btn-primary mt-3 w-full rounded-xl'>Add to Cart</button></div></div>); }
