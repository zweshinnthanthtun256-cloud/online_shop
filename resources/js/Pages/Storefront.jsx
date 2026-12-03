import React, { useEffect, useMemo, useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowDownUp, ArrowRight, Check, Heart, Menu, Minus, Plus, Search, ShoppingBag, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';

const money = value => new Intl.NumberFormat('en-US', { style:'currency', currency:'USD', maximumFractionDigits:0 }).format(value);
export default function Storefront({ products = [] }) {
  const { auth } = usePage().props;
  const [category, setCategory] = useState('All styles');
  const [sort, setSort] = useState('featured');
  const [search, setSearch] = useState('');
  const [bag, setBag] = useState(() => { try { return (JSON.parse(localStorage.getItem('guusanBag')) || []).map(item => ({...item,product_id:item.product_id??Number(item.id),quantity:item.quantity??item.qty??1,color:item.color??'Oat'})); } catch { return []; } });
  const [wish, setWish] = useState(() => { try { return JSON.parse(localStorage.getItem('guusanWish')) || []; } catch { return []; } });
  const [drawer, setDrawer] = useState(false);
  const [quick, setQuick] = useState(null);
  const [picked, setPicked] = useState({});
  const [size, setSize] = useState({});
  const [notice, setNotice] = useState('');
  const [mobileNav, setMobileNav] = useState(false);
  useEffect(() => { localStorage.setItem('guusanBag', JSON.stringify(bag)); }, [bag]);
  useEffect(() => { localStorage.setItem('guusanWish', JSON.stringify(wish)); }, [wish]);
  useEffect(() => { if (notice) { const timer = setTimeout(() => setNotice(''), 2400); return () => clearTimeout(timer); } }, [notice]);
  const categories = ['All styles','Heels','Flats','Sandals','Loafers','Boots'];
  const list = useMemo(() => { let items = products.filter(p => (category === 'All styles' || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase())); if (sort === 'low') items.sort((a,b) => a.price-b.price); if (sort === 'high') items.sort((a,b) => b.price-a.price); return items; }, [products, category, search, sort]);
  const count = bag.reduce((sum,item) => sum + item.quantity, 0);
  const subtotal = bag.reduce((sum,item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 8;
  const moneyLeft = Math.max(0, 100 - subtotal);
  const getColor = p => (p.colors || ['Oat','Noir','Rose'])[(picked[p.id] || 0)];
  function addToBag(product, selectedSize = size[product.id]) {
    if (!selectedSize) { setNotice('Choose your size to continue'); setQuick(product); return; }
    const color = getColor(product);
    setBag(current => { const found = current.find(item => item.product_id === product.id && item.size === String(selectedSize) && item.color === color); return found ? current.map(item => item === found ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { product_id:product.id, name:product.name, price:Number(product.price), image:product.image, size:String(selectedSize), color, quantity:1 }]; });
    setNotice(`${product.name} added to your bag`);
  }
  function changeQuantity(index, amount) { setBag(current => current.map((item,i) => i === index ? { ...item, quantity:item.quantity+amount } : item).filter(item => item.quantity > 0)); }
  return <>
    <Head title="Guu San Foot Wear — Step Into Elegance" />
    <div className="announcement-bar"><span>Complimentary delivery on orders over $100 <i>✳</i> Made to move with you</span><button aria-label="Dismiss promotion" onClick={e => e.currentTarget.parentElement.remove()}><X size={15}/></button></div>
    <header className="store-header"><button className="icon-btn mobile-menu" aria-label="Toggle menu" onClick={() => setMobileNav(!mobileNav)}><Menu/></button><Link className="brand-wordmark" href="/">Guu San<small>FOOT WEAR</small></Link><nav className={mobileNav ? 'main-menu is-open' : 'main-menu'}>{['New Arrivals','Heels','Flats','Sandals','Loafers','Best Sellers'].map((name,i)=><button key={name} onClick={() => { setCategory(i === 0 || i === 5 ? 'All styles' : name); setMobileNav(false); document.querySelector('#collection')?.scrollIntoView({behavior:'smooth'}); }}>{name}</button>)}</nav><div className="header-icons"><label className="search-wrap"><Search size={17}/><Input aria-label="Search shoes" placeholder="Search styles" value={search} onChange={e => setSearch(e.target.value)}/></label>{auth.user?<Link className="account-link" href="/account/orders" aria-label="My orders">My account</Link>:<Link className="account-link" href="/login" aria-label="Sign in">Sign in</Link>}<button className="icon-btn bag-open" aria-label={`Open bag with ${count} items`} onClick={() => setDrawer(true)}><ShoppingBag size={19}/><span>{count}</span></button></div></header>
    <main>
      <section className="editorial-hero"><img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2000&q=88" alt="Warm, sunlit women's fashion editorial"/><div className="hero-shade"/><div className="hero-text"><span className="eyebrow"><Sparkles size={14}/> THE EVERYDAY EDIT · 2026</span><h1>Good things<br/>are <em>in step.</em></h1><p>Considered shoes for the days that become your favorite stories.</p><div className="hero-buttons"><Button onClick={() => document.querySelector('#collection')?.scrollIntoView({behavior:'smooth'})}>Shop the collection <ArrowRight size={16}/></Button><a href="#collection">Explore new arrivals</a></div></div><span className="hero-caption">GUU SAN LOOKBOOK · NO. 04</span></section>
      <section className="shop-section" id="collection"><div className="section-intro"><div><span className="eyebrow">A GOOD PLACE TO BEGIN</span><h2>Find your <em>everyday.</em></h2></div><p>Easy silhouettes, thoughtful details,<br/>and just the right feeling.</p></div>
        <div className="shop-toolbar"><div className="category-pills">{categories.map(item=><button key={item} className={category===item?'selected':''} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="sort-area"><label><ArrowDownUp size={15}/><select value={sort} aria-label="Sort products" onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label><SlidersHorizontal size={16}/></div></div>
        <div className="product-grid">{list.map(product=><Card className="product-card" key={product.id}><div className="product-image-wrap" onClick={() => setQuick(product)}><img loading="lazy" src={product.image} alt={product.name}/>{product.badge && <span className="product-badge">{product.badge}</span>}<button className={`wish-btn ${wish.includes(product.id)?'is-wished':''}`} aria-label="Toggle wishlist" onClick={e => {e.stopPropagation();setWish(old=>old.includes(product.id)?old.filter(id=>id!==product.id):[...old,product.id]);setNotice(wish.includes(product.id)?'Removed from your wishlist':'Saved to your wishlist');}}><Heart size={18} fill={wish.includes(product.id)?'currentColor':'none'}/></button><button className="quick-view" onClick={e=>{e.stopPropagation();setQuick(product);}}>Quick view</button></div><CardContent><div className="product-title-row"><div><h3>{product.name}</h3><p>{product.description}</p></div><strong>{money(product.price)}</strong></div><div className="swatch-line"><div className="swatches">{(product.colors||[]).map((color,index)=><button key={color} className={`swatch swatch-${index} ${(picked[product.id]||0)===index?'active':''}`} aria-label={`Select ${color}`} title={color} onClick={()=>setPicked({...picked,[product.id]:index})}/>)}</div><span>{getColor(product)}</span></div><div className="quick-buy"><select aria-label={`Choose size for ${product.name}`} value={size[product.id]||''} onChange={e=>setSize({...size,[product.id]:e.target.value})}><option value="">EU size</option>{(product.sizes||[35,36,37,38,39,40,41]).map(s=><option key={s}>{s}</option>)}</select><Button variant="outline" onClick={()=>addToBag(product)}>Add to bag</Button></div></CardContent></Card>)}</div>
        {!list.length && <div className="empty-products">No styles matched that search. Try another name or category.</div>}
      </section>
      <section className="soft-banner"><span>THE GUU SAN PROMISE</span><p>From the first step<br/>to <em>the last light.</em></p><a href="#collection">Find your pair <ArrowRight size={15}/></a></section>
      <section className="newsletter"><span className="eyebrow">A NOTE FROM US</span><h2>A little more <em>lovely.</em></h2><p>New arrivals, considered edits and 10% off your first pair.</p><form onSubmit={e=>{e.preventDefault();setNotice('Welcome to the Guu San family');e.currentTarget.reset();}}><Input type="email" placeholder="Your email address" aria-label="Email address" required/><Button type="submit">Join the family <ArrowRight size={15}/></Button></form></section>
    </main>
    <footer className="store-footer"><div className="footer-brand"><a className="brand-wordmark" href="/">Guu San<small>FOOT WEAR</small></a><p>Thoughtful footwear for every version of you.</p></div><div><b>SHOP</b><a href="#collection">New arrivals</a><a href="#collection">Best sellers</a><a href="#collection">All shoes</a></div><div><b>CARE</b><a href="#footer">Shipping & returns</a><a href="#footer">Size guide</a><a href="mailto:hello@guusan.com">Contact</a></div><div><b>FOLLOW ALONG</b><a href="https://instagram.com">Instagram ↗</a><a href="https://pinterest.com">Pinterest ↗</a><a href="mailto:hello@guusan.com">hello@guusan.com</a></div><small className="copyright">© 2026 GUU SAN FOOT WEAR · MADE WITH INTENTION</small></footer>

    {notice && <div className="toast-note" role="status"><Check size={15}/>{notice}</div>}
    {quick && <div className="overlay" role="presentation" onMouseDown={e=>e.target===e.currentTarget&&setQuick(null)}><section className="quick-dialog" role="dialog" aria-modal="true" aria-label={`${quick.name} quick view`}><button className="dialog-close" onClick={()=>setQuick(null)} aria-label="Close"><X/></button><img src={quick.image} alt={quick.name}/><div className="dialog-content"><span className="eyebrow">GUU SAN · {quick.category}</span><h2>{quick.name}</h2><strong>{money(quick.price)}</strong><p>{quick.description} Thoughtfully made to feel as good as it looks.</p><label className="field-label">COLOR · {getColor(quick)}</label><div className="swatches dialog-swatches">{(quick.colors||[]).map((color,index)=><button key={color} className={`swatch swatch-${index} ${(picked[quick.id]||0)===index?'active':''}`} aria-label={color} onClick={()=>setPicked({...picked,[quick.id]:index})}/>)}</div><label className="field-label">SELECT YOUR EU SIZE <button className="size-guide-link" onClick={()=>setNotice('EU size guide: measure your foot length and compare with your usual EU size.')}>Size guide</button></label><div className="size-choice-row">{(quick.sizes||[]).map(s=><button className={String(size[quick.id])===String(s)?'chosen':''} key={s} onClick={()=>setSize({...size,[quick.id]:s})}>{s}</button>)}</div><Button onClick={()=>addToBag(quick)}>Add to bag · {money(quick.price)}</Button><small className="fit-note">✳ True to size · Free delivery over $100</small></div></section></div>}
    {drawer && <div className="overlay drawer-overlay" onMouseDown={event=>event.target===event.currentTarget&&setDrawer(false)}>
      <aside className="bag-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag">
        <header className="drawer-heading"><div><span className="eyebrow">YOUR EDIT</span><h2>Shopping bag <small>({count})</small></h2></div><button className="icon-btn" aria-label="Close bag" onClick={()=>setDrawer(false)}><X/></button></header>
        {subtotal<100&&subtotal>0&&<div className="shipping-progress"><p>{money(moneyLeft)} away from complimentary delivery</p><div><span style={{width:`${Math.min(subtotal,100)}%`}}/></div></div>}
        <div className="bag-items">
          {bag.map((item,index)=><article className="bag-item" key={`${item.product_id}-${item.size}-${item.color}`}><img src={item.image} alt=""/><div className="bag-item-info"><b>{item.name}</b><small>{item.color} · EU {item.size}</small><div className="quantity-control"><button aria-label="Decrease quantity" onClick={()=>changeQuantity(index,-1)}><Minus size={12}/></button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={()=>changeQuantity(index,1)}><Plus size={12}/></button></div></div><strong>{money(item.price*item.quantity)}</strong><button className="remove-line" aria-label={`Remove ${item.name}`} onClick={()=>changeQuantity(index,-item.quantity)}><X size={14}/></button></article>)}
          {!bag.length&&<div className="bag-empty"><ShoppingBag size={26}/><p>Your next favorite is waiting.</p><button onClick={()=>setDrawer(false)}>Explore the collection</button></div>}
        </div>
        {bag.length>0&&auth.user&&<div className="bag-checkout-cta"><div className="bag-totals"><p>Subtotal <b>{money(subtotal)}</b></p><p>Delivery <b>{shipping?money(shipping):'Complimentary'}</b></p><p className="grand-total">Estimated total <b>{money(subtotal+shipping)}</b></p></div><Link className="ui-button" href="/checkout">Continue to checkout <ArrowRight size={16}/></Link><small>Delivery and payment details are on the next page.</small></div>}
        {bag.length>0&&!auth.user&&<section className="checkout-signin"><h3>Sign in to place your order</h3><p>Create an account or sign in to securely save this order and see its status later.</p><div><Link href="/login">Sign in</Link><Link href="/register">Create account</Link></div></section>}
      </aside>
    </div>}
  </>;
}
