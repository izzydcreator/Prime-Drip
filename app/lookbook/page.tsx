'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ShoppingBag } from 'lucide-react';
import SiteFooter from "@/components/SiteFooter";
import BrandWordmark from '@/components/BrandWordmark';
import { brandConfig } from '@/lib/brand-config';
import { Product, categories, frontAsset } from '@/lib/catalog';
import { cartCount, useStore } from '@/lib/store';
import { useCurrency } from '@/lib/currency';
import CurrencySwitcher from '@/components/CurrencySwitcher';

type Look = { id: string; number: string; title: string; note: string; direction: string; productIds: string[] };
const LOOKS: Look[] = [
  { id: 'daily-standard', number: '01', title: 'The daily standard', note: 'A dependable shirt-and-denim pairing, finished with a clean sneaker and a steel watch. Quietly put together without trying too hard.', direction: 'CLEAN / EVERYDAY / EASY', productIds: ['cloth-02', 'pant-01', 'shoe-01', 'watch-01'] },
  { id: 'utility-mode', number: '02', title: 'Utility mode', note: 'A relaxed tee meets cargo trousers and a neutral runner. The chronograph adds a sport-minded finish.', direction: 'OFF-DUTY / FUNCTION / STREET', productIds: ['cloth-01', 'pant-02', 'shoe-02', 'watch-03'] },
  { id: 'after-hours', number: '03', title: 'After hours', note: 'Soft shirting, a pleated trouser and an espresso loafer create a sharper silhouette. A dress watch keeps the details considered.', direction: 'POLISHED / EVENING / REFINED', productIds: ['cloth-02', 'pant-03', 'shoe-03', 'watch-02'] },
  { id: 'soft-neutral', number: '04', title: 'The soft neutral', note: 'A dark oversized tee balances a sand chino and everyday sneakers. Understated accessories keep the combination easy to repeat.', direction: 'NEUTRAL / RELAXED / REPEAT', productIds: ['cloth-01', 'pant-04', 'shoe-01', 'watch-01'] },
  { id: 'wide-leg-perspective', number: '05', title: 'Wide-leg perspective', note: 'A crisp cotton shirt gives the deep-olive wide-leg trouser a cleaner edge. Loafers and a bold chronograph finish the look.', direction: 'MODERN / PROPORTION / CHARACTER', productIds: ['cloth-02', 'pant-05', 'shoe-03', 'watch-03'] },
];

function LookCard({ look, items }: { look: Look; items: Product[] }) {
  const { formatAmount } = useCurrency();
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [added, setAdded] = useState(false);
  const availableItems = items.filter((item) => item.stock > 0);
  const availableTotal = availableItems.reduce((sum, item) => sum + item.price, 0);
  const addEdit = () => {
    let addedCount = 0;
    let unavailableCount = 0;
    items.forEach((item) => {
      const latest = useStore.getState().products.find((product) => product.id === item.id);
      if (!latest || latest.hidden) return;
      const currentState = useStore.getState();
      const inBag = currentState.cart.filter((line) => line.productId === latest.id).reduce((sum, line) => sum + line.quantity, 0);
      if (latest.stock <= inBag) { unavailableCount += 1; return; }
      currentState.addToCart(latest.id, sizes[latest.id] || latest.sizes[0] || 'OS');
      const after = useStore.getState().cart.filter((line) => line.productId === latest.id).reduce((sum, line) => sum + line.quantity, 0);
      if (after > inBag) addedCount += 1;
      else unavailableCount += 1;
    });
    setAdded(addedCount > 0);
    setMessage(addedCount ? `${addedCount} ${addedCount === 1 ? 'piece' : 'pieces'} added to your bag${unavailableCount ? ` · ${unavailableCount} unavailable` : ''}.` : 'These pieces are already at their available stock limit.');
  };
  return <article className="lookbook-look" id={'look-' + look.id}>
    <div className="lookbook-look-intro"><span className="lookbook-number">EDIT / {look.number}</span><h2>{look.title}<span>.</span></h2><p>{look.note}</p><span className="lookbook-direction">{look.direction}</span></div>
    <div className="lookbook-look-content">
      <div className="lookbook-image-grid" aria-label={look.title + ' product images'}>
        {items.slice(0, 4).map((item, index) => <div className={'lookbook-image-tile lookbook-image-tile-' + index} key={item.id}><img src={frontAsset(item)} alt={item.name}/><span>{String(index + 1).padStart(2, '0')} / {categories.find((category) => category.id === item.category)?.title.toUpperCase()}</span></div>)}
        {!items.length && <div className="lookbook-empty">THIS EDIT IS CURRENTLY OUT OF ROTATION.</div>}
      </div>
      <div className="lookbook-product-list">
        <div className="lookbook-product-list-heading"><span>THE PIECES</span><span>{items.length.toString().padStart(2, '0')} ITEMS IN THIS EDIT</span></div>
        {items.map((item) => <div className="lookbook-product-row" key={item.id}>
          <img src={frontAsset(item)} alt=""/>
          <div className="lookbook-product-copy"><b>{item.name}</b><small>{item.stock > 0 ? item.stock + (item.stock === 1 ? ' available' : ' available') : 'Currently sold out'}</small></div>
          <div className="lookbook-product-buy"><strong>{formatAmount(item.price)}</strong>{item.stock > 0 && <select aria-label={'Choose size for ' + item.name} value={sizes[item.id] || item.sizes[0] || 'OS'} onChange={(event) => setSizes((current) => ({ ...current, [item.id]: event.target.value }))}>{item.sizes.map((size) => <option key={size} value={size}>{size}</option>)}</select>}</div>
        </div>)}
        <div className="lookbook-edit-total"><span>AVAILABLE EDIT TOTAL</span><strong>{formatAmount(availableTotal)}</strong></div>
        <button className="lookbook-add-button" onClick={addEdit} disabled={!availableItems.length}>{added ? <><Check size={15}/> ADDED TO BAG</> : <>ADD AVAILABLE PIECES TO BAG <ArrowRight size={15}/></>}</button>
        {message && <p className="lookbook-feedback" role="status">{message} <Link href="/cart">View bag <ArrowUpRight size={12}/></Link></p>}
      </div>
    </div>
  </article>;
}

export default function LookbookPage() {
  const products = useStore((state) => state.products);
  const cart = useStore((state) => state.cart);
  const visibleProducts = products.filter((product) => !product.hidden);
  return <main className="lookbook-page">
    <header className="store-header lookbook-header">
      <Link href="/" className="brand-lockup" aria-label={`${brandConfig.name} home`}><BrandWordmark /></Link>
      <span className="lookbook-header-label">EDITORIAL SERIES / VOL. 001</span>
      <CurrencySwitcher tone="dark"/>
      <Link href="/cart" className="cart-trigger" aria-label={'Open bag, ' + cartCount(cart) + ' items'}><ShoppingBag size={19} /><span className="cart-count-badge" aria-hidden="true" data-count={cartCount(cart)}>{cartCount(cart)}</span></Link>
    </header>
    <section className="lookbook-hero">
      <div className="lookbook-hero-top"><span>{brandConfig.name.toUpperCase()} / {brandConfig.copy.lookbookSectionLabel}</span><span>001 — 005 / THE CURRENT EDITS</span></div>
      <div className="lookbook-hero-copy"><span className="eyebrow">{brandConfig.copy.lookbookEyebrow}</span><h1>{brandConfig.copy.lookbookFirstLine}<br/><em>{brandConfig.copy.lookbookEmphasis}</em></h1><p>{brandConfig.copy.lookbookDescription}</p><div className="lookbook-hero-actions"><Link href="/?view=rack" className="lookbook-hero-link">ENTER THE WARDROBE <ArrowUpRight size={15}/></Link><Link href="/build-a-fit" className="lookbook-hero-link">BUILD YOUR OWN FIT <ArrowUpRight size={15}/></Link></div></div>
      <div className="lookbook-hero-mark"><span>THE</span><b>LOOK<br/>BOOK</b><span>{brandConfig.name.toUpperCase()} / {brandConfig.orderPrefix}</span></div>
      <div className="lookbook-hero-foot"><span>ONE-OFF FINDS</span><span>STYLE THEM YOUR WAY</span></div>
    </section>
    <section className="lookbook-edits"><div className="lookbook-section-heading"><div><span className="eyebrow">THE EDITS / 001</span><h2>Start with a <em>feeling.</em></h2></div><p>Every edit is assembled from current store inventory. Choose your size for each piece, then add the available items together.</p></div>
      {LOOKS.map((look) => <LookCard key={look.id} look={look} items={look.productIds.map((id) => visibleProducts.find((product) => product.id === id)).filter((product): product is Product => Boolean(product))}/>)}
    </section>
    <SiteFooter />
  </main>;
}
