import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRight, UserRound } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

export default function Register() {
  const form = useForm({ name: '', email: '', password: '', password_confirmation: '' });
  function submit(event) { event.preventDefault(); form.post('/register', { onSuccess: () => form.reset() }); }
  return <><Head title="Create an account — Guu San"/><main className="admin-login-page"><Link className="brand-wordmark" href="/">Guu San<small>FOOT WEAR</small></Link><section className="admin-login-card"><UserRound size={22}/><span className="eyebrow">JOIN THE GUU SAN FAMILY</span><h1>Make it <em>yours.</em></h1><p>Create an account to check out and keep track of your orders.</p><form onSubmit={submit}><label>Your name<Input autoComplete="name" value={form.data.name} onChange={e=>form.setData('name',e.target.value)} required/>{form.errors.name&&<small className="form-error">{form.errors.name}</small>}</label><label>Email address<Input type="email" autoComplete="email" value={form.data.email} onChange={e=>form.setData('email',e.target.value)} required/>{form.errors.email&&<small className="form-error">{form.errors.email}</small>}</label><label>Password<Input type="password" autoComplete="new-password" value={form.data.password} onChange={e=>form.setData('password',e.target.value)} required minLength={10}/>{form.errors.password&&<small className="form-error">{form.errors.password}</small>}</label><label>Confirm password<Input type="password" autoComplete="new-password" value={form.data.password_confirmation} onChange={e=>form.setData('password_confirmation',e.target.value)} required/>{form.errors.password_confirmation&&<small className="form-error">{form.errors.password_confirmation}</small>}</label><Button disabled={form.processing}>Create account <ArrowRight size={16}/></Button></form><small className="auth-footnote">Already have an account? <Link href="/login">Sign in</Link></small></section><small className="login-foot">GUU SAN FOOT WEAR</small></main></>;
}
