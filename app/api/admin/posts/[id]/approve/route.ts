import {NextResponse} from 'next/server';import {readJson,writeJson} from '@/lib';
export async function PATCH(_:Request,{params}:{params:{id:string}}){const posts=readJson('posts.json');const p=posts.find((x:any)=>x.id===params.id);if(p)p.approvedForRag=true;writeJson('posts.json',posts);return NextResponse.json({ok:true})}
