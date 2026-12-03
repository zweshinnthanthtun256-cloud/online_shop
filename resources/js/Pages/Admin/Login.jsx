import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRight, LockKeyhole } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

export default function Login() {
  const form = useForm({ email: '', password: '', remember: false });
  function submit(event) { event.preventDefault(); form.post('/admin/login', { onFinish: () => form.reset('password') }); }
  return <><Head title="Administration sign in — Guu San"/><main className="admin-login-page"><Link className="brand-wordmark" href="/">Guu San<small>ADMINISTRATION</small></Link><section className="admin-login-card"><LockKeyhole size={22}/><span className="eyebrow">PRIVATE ADMINISTRATION</span><h1>Welcome <em>back.</em></h1><p>Sign in to review customer orders and verify uploaded payment slips.</p><form onSubmit={submit}><label>Admin email<Input type="email" autoComplete="username" value={form.data.email} onChange={e=>form.setData('email',e.target.value)} required/>{form.errors.email&&<small className="form-error">{form.errors.email}</small>}</label><label>Password<Input type="password" autoComplete="current-password" value={form.data.password} onChange={e=>form.setData('password',e.target.value)} required/>{form.errors.password&&<small className="form-error">{form.errors.password}</small>}</label><label className="remember-me"><input type="checkbox" checked={form.data.remember} onChange={e=>form.setData('remember',e.target.checked)}/> Remember me</label><Button disabled={form.processing}>Sign in securely <ArrowRight size={16}/></Button></form><small className="auth-footnote">Administrator accounts are provisioned by the system owner.</small></section><small className="login-foot">GUU SAN FOOT WEAR · SECURE ADMIN</small></main></>;
}
