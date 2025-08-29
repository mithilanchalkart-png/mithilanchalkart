const globalAny = globalThis;
if(!globalAny.__DB__){
  globalAny.__DB__ = {
    users:[{id:'1',email:'admin@test.com',password:'123456',name:'Admin',role:'admin'},{id:'2',email:'user@test.com',password:'123456',name:'Test User',role:'user'}],
    products:[
      {id:'p1',title:'Madhubani Handpainted Saree',price:2499,mrp:3999,category:'Handicrafts',image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop'},
      {id:'p2',title:'Smartphone Pro Max (6GB,128GB)',price:12999,mrp:16999,category:'Mobiles',image:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop'},
      {id:'p3',title:'Lightweight Laptop i5 12th Gen',price:48999,mrp:62999,category:'Electronics',image:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop'},
      {id:'p4',title:'Canvas Shoes (Men)',price:1499,mrp:2499,category:'Fashion',image:'https://images.unsplash.com/photo-1542291026-0d89f1a2a5b2?q=80&w=800&auto=format&fit=crop'},
      {id:'p5',title:'Mixer Grinder 750W',price:2999,mrp:4499,category:'Appliances',image:'https://images.unsplash.com/photo-1514512364185-4c2b1a5d5d87?q=80&w=800&auto=format&fit=crop'}
    ],
    orders:[], carts:{}
  };
}
export const DB = globalAny.__DB__;
export const inr=(n)=> new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
export const uid=()=>Math.random().toString(36).slice(2,10);
