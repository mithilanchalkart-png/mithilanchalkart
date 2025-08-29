import { NextResponse } from 'next/server'; import { DB } from '@/lib/mockdb'; import { setSession } from '@/lib/cookies';
export async function POST(req){ const {email,password}=await req.json(); const u=DB.users.find(x=>x.email===email&&x.password===password);
 if(!u) return NextResponse.json({error:'Invalid credentials'},{status:401});
 const res=NextResponse.json({ok:true,user:{id:u.id,email:u.email,name:u.name,role:u.role}}); setSession(res,{id:u.id,email:u.email,name:u.name,role:u.role}); return res; }
