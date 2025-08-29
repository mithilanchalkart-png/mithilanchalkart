import { NextResponse } from 'next/server'; import { DB, uid } from '@/lib/mockdb'; import { getSession } from '@/lib/cookies';
export async function GET(){ const me=getSession(); if(!me) return NextResponse.json([]); if(me.role==='admin') return NextResponse.json(DB.orders); return NextResponse.json(DB.orders.filter(o=>o.userId===me.id)); }
export async function POST(req){ const me=getSession(); if(!me) return NextResponse.json({error:'Login required'},{status:401});
 const order=await req.json(); const o={id:uid(),userId:me.id,userEmail:me.email,status:'Pending',createdAt:new Date().toISOString(),...order}; DB.orders.unshift(o); DB.carts[me.id]=[]; return NextResponse.json(o); }
export async function PUT(req){ const me=getSession(); if(!me||me.role!=='admin') return NextResponse.json({error:'Forbidden'},{status:403}); const data=await req.json();
 const i=DB.orders.findIndex(x=>x.id===data.id); if(i===-1) return NextResponse.json({error:'Not found'},{status:404}); DB.orders[i]={...DB.orders[i],...data}; return NextResponse.json(DB.orders[i]); }
