import { cookies } from 'next/headers';
export function getSession(){ const c=cookies().get('mk_session')?.value; if(!c) return null; try{return JSON.parse(Buffer.from(c,'base64').toString('utf8'));}catch(e){return null;}}
export function setSession(res,data){ const val=Buffer.from(JSON.stringify(data),'utf8').toString('base64'); res.headers.set('Set-Cookie',`mk_session=${val}; Path=/; HttpOnly; SameSite=Lax; Max-Age=1209600`);}
export function clearSession(res){ res.headers.set('Set-Cookie',`mk_session=; Path=/; Max-Age=0`); }
