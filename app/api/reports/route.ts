import {NextResponse} from 'next/server';import {readJson,writeJson} from '@/lib';
export async function POST(req:Request){const b=await req.json();const r=readJson('reports.json');r.push({id:crypto.randomUUID(),...b,status:'pending',createdAt:new Date().toISOString()});writeJson('reports.json',r);return NextResponse.json({ok:true})}
