'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Lock, Mail, ArrowRight } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@arluxe.pk');
  const [password, setPassword] = useState('arluxe2026');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('arluxe_admin_token', data.token);
        localStorage.setItem('arluxe_admin_user', JSON.stringify(data.user));
        router.push('/admin');
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (e) {
      setError('An error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-white p-8 rounded-lg border-2 border-gold/40 shadow-2xl space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-maroon text-gold rounded-full flex items-center justify-center mx-auto border-2 border-gold shadow">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-ink tracking-wide">AR LUXE Owner Portal</h1>
          <p className="text-xs text-muted-grey">Enter admin credentials to manage store configuration and orders.</p>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-300 text-rose-800 rounded text-xs font-bold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-ink">Admin Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gold absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 bg-ivory text-ink text-sm rounded border border-gold/30 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-ink">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gold absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 bg-ivory text-ink text-sm rounded border border-gold/30 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-maroon text-ivory font-bold text-xs uppercase tracking-widest rounded hover:bg-gold hover:text-ink transition-all flex items-center justify-center gap-2 shadow"
          >
            {loading ? 'Authenticating...' : 'Login to Dashboard'} <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="p-3 bg-ivory rounded border border-gold/20 text-[11px] text-muted-grey text-center">
          Default Owner Access: <span className="font-bold text-ink">admin@arluxe.pk</span> | Pass: <span className="font-bold text-ink">arluxe2026</span>
        </div>

      </div>
    </div>
  );
}
