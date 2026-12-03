import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Check, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function OrderConfirmation({ order, has_payment_slip }) { return <><Head title={`Order ${order.order_number} — Guu San`}/><main className="confirmation-page"><div className="confirmation-mark"><Check/></div><span className="eyebrow">ORDER {order.order_number}</span><h1>Thank you for<br/><em>choosing Guu San.</em></h1><p>Your order is in. {has_payment_slip ? 'Our team will verify your payment slip and update your order shortly.' : 'We will be in touch as your order makes its way to you.'}</p><section className="confirmation-summary">{order.items.map((item,i)=><div key={i}><span>{item.name} · EU {item.size} · ×{item.quantity}</span><b>${Number(item.price*item.quantity).toFixed(2)}</b></div>)}<div className="confirm-total"><span>Order total</span><b>${Number(order.total).toFixed(2)}</b></div><small>STATUS · {order.status}</small></section><Button asChild><Link href="/account/orders">View your order history <ArrowRight size={16}/></Link></Button></main></>; }
