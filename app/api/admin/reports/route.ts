import {NextResponse} from 'next/server';import {readJson,writeJson} from '@/lib';
const isAdmin=()=>readJson('users.json').some((u:any)=>u.role==='admin');
export async function GET(){if(!isAdmin())return NextResponse.json({error:'forbidden'},{status:403});return NextResponse.json(readJson('reports.json'))}
export async function PATCH(req:Request){const {id}=await req.json();const r=readJson('reports.json');const x=r.find((i:any)=>i.id===id);if(x)x.status='resolved';writeJson('reports.json',r);return NextResponse.json({ok:true})}
