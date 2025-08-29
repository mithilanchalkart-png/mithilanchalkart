export default function AdminLayout({children}){ return (<div className='min-h-screen grid grid-cols-1 md:grid-cols-[220px_1fr]'>
 <aside className='border-r bg-white'><div className='p-4 text-lg font-bold'>Admin</div>
  <nav className='p-2 space-y-1'><a href='/admin' className='block rounded-lg px-3 py-2 hover:bg-slate-100'>Dashboard</a>
   <a href='/admin/products' className='block rounded-lg px-3 py-2 hover:bg-slate-100'>Products</a>
   <a href='/admin/orders' className='block rounded-lg px-3 py-2 hover:bg-slate-100'>Orders</a></nav></aside>
 <main>{children}</main></div>); }
