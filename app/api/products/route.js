import { NextResponse } from 'next/server'; import { DB, uid } from '@/lib/mockdb'; import { getSession } from '@/lib/cookies';
export async function GET(){ return NextResponse.json(DB.products); }
export async function POST(req){ const me=getSession(); if(!me||me.role!=='admin') return NextResponse.json({error:'Forbidden'},{status:403});
 const p=await req.json(); const np={id:uid(),...p}; DB.products.unshift(np); return NextResponse.json(np); }
export async function PUT(req){ const me=getSession(); if(!me||me.role!=='admin') return NextResponse.json({error:'Forbidden'},{status:403});
 const p=await req.json(); const i=DB.products.findIndex(x=>x.id===p.id); if(i===-1) return NextResponse.json({error:'Not found'},{status:404}); DB.products[i]={...DB.products[i],...p}; return NextResponse.json(DB.products[i]); }
export async function DELETE(req){ const me=getSession(); if(!me||me.role!=='admin') return NextResponse.json({error:'Forbidden'},{status:403});
 const {searchParams}=new URL(req.url); const id=searchParams.get('id'); const i=DB.products.findIndex(x=>x.id===id); if(i===-1) return NextResponse.json({error:'Not found'},{status:404}); const [r]=DB.products.splice(i,1); return NextResponse.json(r); }
