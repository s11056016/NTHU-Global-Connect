import {NextResponse} from 'next/server';import {readJson,writeJson} from '@/lib';
export async function POST(req:Request){const b=await req.json();const comments=readJson('comments.json');comments.push({id:crypto.randomUUID(),...b,createdAt:new Date().toISOString()});writeJson('comments.json',comments);return NextResponse.json({ok:true})}
