import fs from 'fs';import path from 'path';
export const categories = ['Daily Life','Study','Cultural Adaptation','Language Exchange','Friends','Campus Activities','Culture Sharing','Help'];
const base = path.join(process.cwd(),'data');
export const readJson=(f:string)=>JSON.parse(fs.readFileSync(path.join(base,f),'utf-8'));
export const writeJson=(f:string,d:any)=>fs.writeFileSync(path.join(base,f),JSON.stringify(d,null,2));
export const tr=(text:string,target:string)=>`[Simulated translation to ${target}] ${text}`;
export const emailOk=(e:string)=>['@gapp.nthu.edu.tw','@mx.nthu.edu.tw','@nthu.edu.tw'].some(s=>e.endsWith(s));
