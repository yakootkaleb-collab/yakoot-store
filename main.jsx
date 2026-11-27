import React, {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {createClient} from '@supabase/supabase-js';
import './style.css';
const supabaseUrl=import.meta.env.VITE_SUPABASE_URL;
const supabaseKey=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const supabase=supabaseUrl&&supabaseKey&&!supabaseKey.includes('PUT_')?createClient(supabaseUrl,supabaseKey):null;
function App(){const [items,setItems]=useState([]);const [busy,setBusy]=useState(true);const [error,setError]=useState('');const [query,setQuery]=useState('');
useEffect(()=>{async function load(){if(!supabase){setBusy(false);setError('أضف بيانات الاتصال في ملف البيئة لتفعيل المنتجات.');return;}const {data,error}=await supabase.from('products').select('*').eq('is_active',true).order('created_at',{ascending:false});if(error)setError('تعذر تحميل المنتجات حالياً.');else setItems(data||[]);setBusy(false);}load()},[]);
const filtered=items.filter(p=>(p.name||p.title||'').toLowerCase().includes(query.toLowerCase()));
return <><header><div className="brand">YAKOOT<span>STORE</span></div><div className="sub">اختيارات مميزة • جودة تستحق</div></header><section className="hero"><div className="eyebrow">NEW COLLECTION</div><h1>ستايلك يبدأ<br/>من <em>YAKOOT</em></h1><p>اكتشف تشكيلتنا الجديدة من الملابس والإكسسوارات</p><a href="#products" className="cta">تسوق المجموعة <b>←</b></a></section><main id="products"><div className="section-head"><div><small>OUR COLLECTION</small><h2>المنتجات</h2></div><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن منتج..." /></div>{busy?<p className="state">جارٍ تحميل المنتجات…</p>:error?<p className="state">{error}</p>:filtered.length===0?<p className="state">لا توجد منتجات لعرضها حالياً.</p>:<div className="grid">{filtered.map(p=><article className="product" key={p.id}><div className="photo">{p.image_url?<img src={p.image_url} alt={p.name||p.title}/>:<span>YAKOOT</span>}</div><div className="details"><h3>{p.name||p.title}</h3><p>{p.description||''}</p><strong>{p.price?`${p.price} جنيه`:'السعر عند الطلب'}</strong></div></article>)}</div>}</main><footer><strong>YAKOOT STORE</strong><p>تجربة تسوق بسيطة • أنيقة • موثوقة</p></footer></>}
createRoot(document.getElementById('root')).render(<App/>);
