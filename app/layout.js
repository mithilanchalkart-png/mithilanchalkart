import './globals.css'; import Header from '@/components/Header';
export const metadata={ title:'MithilanchalKart', description:'Flipkart-style demo shop' };
export default function RootLayout({children}){ return (<html lang='en'><body className='min-h-screen'><Header/>{children}</body></html>); }
