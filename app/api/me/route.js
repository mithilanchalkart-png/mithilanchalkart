import { NextResponse } from 'next/server'; import { getSession } from '@/lib/cookies';
export async function GET(){ return NextResponse.json({ user: getSession() }); }
