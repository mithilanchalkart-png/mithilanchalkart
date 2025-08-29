import { NextResponse } from 'next/server'; import { DB } from '@/lib/mockdb'; import { getSession } from '@/lib/cookies';
export async function GET(){ const me=getSession(); const uid=me?.id||'guest'; return NextResponse.json(DB.carts[uid]||[]); }
export async function POST(req){ const me=getSession(); const uid=me?.id||'guest'; const item=await req.json(); const list=DB.carts[uid]||[];
 const idx=list.findIndex(x=>x.id===item.id); if(idx===-1) list.push({...item,qty:1}); else list[idx].qty+=1; DB.carts[uid]=list; return NextResponse.json(list); }
export async function PUT(req){ const me=getSession(); const uid=me?.id||'guest'; const {id,qty}=await req.json(); const list=DB.carts[uid]||[];
 DB.carts[uid]=list.map(x=>x.id===id?{...x,qty:Math.max(1,qty)}:x); return NextResponse.json(DB.carts[uid]); }
export async function DELETE(req){ const me=getSession(); const uid=me?.id||'guest'; const {searchParams}=new URL(req.url); const id=searchParams.get('id');
 const list=DB.carts[uid]||[]; DB.carts[uid]=list.filter(x=>x.id!==id); return NextResponse.json(DB.carts[uid]); }
