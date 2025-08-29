'use client'; import { useEffect,useState } from 'react';
function Form({initial,onSave,onCancel}){ const [title,setTitle]=useState(initial?.title||''); const [price,setPrice]=useState(initial?.price||0);
 const [mrp,setMrp]=useState(initial?.mrp||0); const [category,setCategory]=useState(initial?.category||'General'); const [image,setImage]=useState(initial?.image||'');
 const submit=(e)=>{ e.preventDefault(); onSave({id:initial?.id,title,price:Number(price),mrp:Number(mrp),category,image}); };
 return (<form onSubmit={submit} className='space-y-3'><input className='input' placeholder='Title' value={title} onChange={e=>setTitle(e.target.value)} required/>
  <div className='grid grid-cols-2 gap-3'><input className='input' type='number' placeholder='Price' value={price} onChange={e=>setPrice(e.target.value)} required/>
  <input className='input' type='number' placeholder='MRP' value={mrp} onChange={e=>setMrp(e.target.value)} required/></div>
  <input className='input' placeholder='Category' value={category} onChange={e=>setCategory(e.target.value)} required/>
  <input className='input' placeholder='Image URL' value={image} onChange={e=>setImage(e.target.value)} required/>
  <div className='flex gap-2'><button className='btn btn-primary rounded-xl' type='submit'>Save</button>
  <button className='btn btn-secondary rounded-xl' type='button' onClick={onCancel}>Cancel</button></div></form>); }
export default function AdminProducts(){ const [list,setList]=useState([]); const [mode,setMode]=useState('list'); const [edit,setEdit]=useState(null);
 useEffect(()=>{ fetch('/api/me').then(r=>r.json()).then(d=>{ if(!d.user||d.user.role!=='admin') location.href='/'; }); fetch('/api/products').then(r=>r.json()).then(setList); },[]);
 const create=async(data)=>{ const r=await fetch('/api/products',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}); const p=await r.json(); setList([p,...list]); setMode('list'); };
 const update=async(data)=>{ const r=await fetch('/api/products',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}); const p=await r.json(); setList(list.map(x=>x.id===p.id?p:x)); setMode('list'); setEdit(null); };
 const remove=async(id)=>{ if(!confirm('Delete product?')) return; const r=await fetch(`/api/products?id=${id}`,{method:'DELETE'}); const p=await r.json(); setList(list.filter(x=>x.id!==p.id)); };
 return (<div className='p-6 space-y-4'><div className='flex items-center justify-between'><h1 className='text-xl font-semibold'>Products</h1>
  {mode==='list'&&<button className='btn btn-primary rounded-xl' onClick={()=>setMode('create')}>+ Add Product</button>}</div>
  {mode==='list' && (<div className='grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3'>{list.map(p=>(<div key={p.id} className='card p-3 space-y-2'>
   <img src={p.image} className='h-40 w-full rounded-xl object-cover' alt={p.title}/><div className='font-medium'>{p.title}</div>
   <div className='text-sm text-slate-600'>{p.category}</div><div className='text-sm'>₹{p.price} <span className='text-slate-400 line-through'>₹{p.mrp}</span></div>
   <div className='flex gap-2'><button className='btn btn-secondary rounded-xl' onClick={()=>{setEdit(p);setMode('edit');}}>Edit</button>
   <button className='btn btn-secondary rounded-xl' onClick={()=>remove(p.id)}>Delete</button></div></div>))}</div>)}
  {mode==='create' && <Form onSave={create} onCancel={()=>setMode('list')}/>}
  {mode==='edit' && edit && <Form initial={edit} onSave={update} onCancel={()=>setMode('list')}/>}
 </div>); }
