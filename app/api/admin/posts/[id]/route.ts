import {NextResponse} from 'next/server';import {readJson,writeJson} from '@/lib';
export async function DELETE(_:Request,{params}:{params:{id:string}}){const posts=readJson('posts.json').filter((p:any)=>p.id!==params.id);writeJson('posts.json',posts);return NextResponse.json({ok:true})}
