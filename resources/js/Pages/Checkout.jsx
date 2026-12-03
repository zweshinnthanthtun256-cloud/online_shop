import React, { useMemo, useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, Check, CreditCard, MapPin, ShieldCheck, ShoppingBag, UploadCloud, WalletCards } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

function readBag() {
  try {
    return JSON.parse(localStorage.getItem('guusanBag')) || [];
  } catch {
    return [];
  }
}

export default function Checkout({ wallets = [], cities = [] }) {
  const { auth } = usePage().props;
  const [items] = useState(readBag);
  const form = useForm({ phone: '', wallet_phone: '', address: '', city: 'Yangon', payment_method: wallets[0]?.id ?? 'cod', payment_slip: null });
  const selectedWallet = useMemo(() => wallets.find(wallet => wallet.id === form.data.payment_method), [wallets, form.data.payment_method]);
  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 8;

  function placeOrder(event) {
    event.preventDefault();
    form.transform(data => ({
      ...data,
      items: items.map(item => ({ product_id: item.product_id ?? Number(item.id), size: item.size, color: item.color ?? 'Oat', quantity: item.quantity ?? 1 })),
    }));
    form.post('/checkout', {
      forceFormData: true,
      onSuccess: () => localStorage.removeItem('guusanBag'),
    });
  }

  return <>
    <Head title="Checkout — Guu San Foot Wear" />
    <main className="checkout-page">
      <header className="checkout-page-header">
        <Link href="/" className="brand-wordmark">Guu San<small>FOOT WEAR</small></Link>
        <span><ShieldCheck size={15} /> SECURE CHECKOUT</span>
      </header>

      <div className="checkout-page-intro">
        <Link href="/" className="checkout-back-link"><ArrowLeft size={15} /> Continue shopping</Link>
        <span className="eyebrow">YOUR GUU SAN ORDER</span>
        <h1>Almost <em>yours.</em></h1>
        <p>Delivery and payment details, all in one place.</p>
      </div>

      {items.length === 0 ? <section className="checkout-empty">
        <ShoppingBag size={28} />
        <h2>Your bag is waiting for something lovely.</h2>
        <Link href="/" className="ui-button">Explore the collection <ArrowRight size={16} /></Link>
      </section> : <form className="checkout-page-layout" onSubmit={placeOrder}>
        <div className="checkout-page-form">
          <section className="checkout-panel">
            <div className="checkout-panel-heading"><span className="checkout-icon"><MapPin size={17} /></span><div><span className="eyebrow">01 · DELIVERY</span><h2>Where should we send it?</h2></div></div>
            <div className="checkout-form-grid">
              <label>Full name<Input value={auth.user?.name ?? ''} readOnly /></label>
              <label>Email address<Input type="email" value={auth.user?.email ?? ''} readOnly /></label>
              <label>Phone number<Input type="tel" placeholder="09 xxx xxx xxx" value={form.data.phone} onChange={event => form.setData('phone', event.target.value)} required />{form.errors.phone && <small className="form-error">{form.errors.phone}</small>}</label>
              <label>Street address<Input placeholder="House number, street and township" value={form.data.address} onChange={event => form.setData('address', event.target.value)} required />{form.errors.address && <small className="form-error">{form.errors.address}</small>}</label>
              <label className="checkout-city-field">City / Township<select value={form.data.city} onChange={event => form.setData('city', event.target.value)} required>{cities.map(city => <option key={city} value={city}>{city}</option>)}</select>{form.errors.city && <small className="form-error">{form.errors.city}</small>}</label>
            </div>
          </section>

          <section className="checkout-panel">
            <div className="checkout-panel-heading"><span className="checkout-icon"><CreditCard size={17} /></span><div><span className="eyebrow">02 · PAYMENT</span><h2>Choose how you’ll pay</h2></div></div>
            <div className="checkout-payment-options">
              {wallets.map(wallet => <label className={`checkout-payment-option ${form.data.payment_method === wallet.id ? 'is-selected' : ''}`} key={wallet.id}>
                <input type="radio" name="payment_method" value={wallet.id} checked={form.data.payment_method === wallet.id} onChange={() => form.setData('payment_method', wallet.id)} />
                <span><b>{wallet.name}</b><small>Transfer through your wallet app</small></span>
                {form.data.payment_method === wallet.id && <Check size={16} />}
              </label>)}
              <label className={`checkout-payment-option ${form.data.payment_method === 'cod' ? 'is-selected' : ''}`}>
                <input type="radio" name="payment_method" value="cod" checked={form.data.payment_method === 'cod'} onChange={() => form.setData('payment_method', 'cod')} />
                <span><b>Cash on delivery</b><small>Pay when your order arrives</small></span>
                {form.data.payment_method === 'cod' && <Check size={16} />}
              </label>
            </div>
            {form.errors.payment_method && <small className="form-error">{form.errors.payment_method}</small>}

            {selectedWallet && <div className="wallet-transfer-card">
              <div className="wallet-transfer-title"><WalletCards size={18} /><div><b>Send your payment to this wallet</b><small>{selectedWallet.name}</small></div></div>
              <div className="wallet-account-details"><span>ACCOUNT NAME</span><b>{selectedWallet.account_name}</b><span>WALLET PHONE NUMBER</span><strong>{selectedWallet.account_number}</strong></div>
              {selectedWallet.is_sample && <p className="demo-account-note">Demo account details only. Replace these sample values in <code>.env</code> with your real merchant wallet name and number before accepting payments.</p>}
              {selectedWallet.qr_url && <div className="wallet-qr-option"><img src={selectedWallet.qr_url} alt={`${selectedWallet.name} payment QR`} /><span><b>{selectedWallet.qr_is_sample ? 'Sample QR placeholder' : `Scan with ${selectedWallet.name}`}</b><small>{selectedWallet.qr_is_sample ? 'Not scannable. Replace this image with your official merchant QR.' : 'You can scan this code or transfer to the wallet number above.'}</small></span></div>}
              <p className="wallet-transfer-hint">You can scan the QR or transfer directly to the wallet number above. Then upload a clear screenshot of your payment confirmation.</p>
              <label className="checkout-sender-field">Your wallet phone number<Input type="tel" placeholder="09 xxx xxx xxx" value={form.data.wallet_phone} onChange={event => form.setData('wallet_phone', event.target.value)} required />{form.errors.wallet_phone && <small className="form-error">{form.errors.wallet_phone}</small>}</label>
              <label className="checkout-slip-upload"><UploadCloud size={19} /><span><b>Upload payment slip</b><small>JPG, PNG or WEBP · up to 5 MB</small></span><input type="file" accept="image/jpeg,image/png,image/webp" required onChange={event => form.setData('payment_slip', event.target.files?.[0] ?? null)} /></label>
              {form.data.payment_slip && <small className="checkout-file-name">{form.data.payment_slip.name}</small>}
              {form.errors.payment_slip && <small className="form-error">{form.errors.payment_slip}</small>}
            </div>}
          </section>
        </div>

        <aside className="checkout-order-panel">
          <span className="eyebrow">ORDER SUMMARY</span>
          <h2>Your selection <small>({items.reduce((sum, item) => sum + Number(item.quantity ?? 1), 0)})</small></h2>
          <div className="checkout-summary-items">{items.map((item, index) => <article className="checkout-summary-item" key={`${item.product_id ?? item.id}-${item.size}-${index}`}>
            <img src={item.image} alt="" />
            <span><b>{item.name}</b><small>{item.color ?? 'Oat'} · EU {item.size} · Qty {item.quantity ?? 1}</small></span>
            <strong>{money(Number(item.price) * Number(item.quantity ?? 1))}</strong>
          </article>)}</div>
          <div className="checkout-summary-totals"><p>Subtotal <b>{money(subtotal)}</b></p><p>Delivery <b>{shipping ? money(shipping) : 'Complimentary'}</b></p><p className="checkout-grand-total">Total <b>{money(subtotal + shipping)}</b></p></div>
          <Button type="submit" disabled={form.processing}>{form.processing ? 'Submitting order…' : 'Place order'} <ArrowRight size={16} /></Button>
          <small className="checkout-safe-note"><ShieldCheck size={14} /> Your order and payment slip are sent securely.</small>
        </aside>
      </form>}

      <footer className="checkout-page-footer">GUU SAN FOOT WEAR · MADE WITH INTENTION</footer>
    </main>
  </>;
}
