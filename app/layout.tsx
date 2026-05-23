import './globals.css';import Nav from '@/components/Nav';
export default function RootLayout({children}:{children:React.ReactNode}){return <html><body><Nav/><main className='max-w-6xl mx-auto p-4'>{children}</main></body></html>}
