import Link from 'next/link';
const items=[['/','Home'],['/board','Board'],['/culture','Culture'],['/countries','Countries'],['/assistant','AI Assistant'],['/register','Register']];
export default function Nav(){return <nav className='bg-white border-b'><div className='max-w-6xl mx-auto p-3 flex gap-4 flex-wrap'>{items.map(([h,t])=><Link key={h} href={h} className='text-sm hover:underline'>{t}</Link>)}</div></nav>}
