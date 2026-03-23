// LoginPage + RegisterPage in one file
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Input, Button, Alert } from '../components/ui';

function AuthLayout({ children, title, subtitle, toggleText, toggleLink, toggleLabel }) {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      {/* LEFT — branding */}
      <div style={{ background: 'var(--ink)', color: 'var(--cream)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '80px', position: 'relative' }}>
        <Link to="/" style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 700, color: 'var(--cream)', marginBottom: 60, display: 'block' }}>
          Home<span style={{ color: 'var(--gold)' }}>Record</span>
        </Link>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 36, lineHeight: 1.2, marginBottom: 24 }}>
          Know every wall,<br />wire &amp; warranty.
        </div>
        <div style={{ fontSize: 15, color: '#888', lineHeight: 1.7, maxWidth: 360 }}>
          Join thousands of buyers, agents, and investors who use HomeRecord to make smarter property decisions.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 48 }}>
          {['✓ Search any US address free','✓ Verified permit & repair history','✓ Deep dive with contractor details'].map(t => (
            <div key={t} style={{ fontSize: 14, color: '#888' }}>{t}</div>
          ))}
        </div>
      </div>

      {/* RIGHT — form */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 80px', background: 'var(--cream)' }}>
        <div style={{ width: '100%', maxWidth: 400 }}>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, marginBottom: 8 }}>{title}</div>
          <div style={{ fontSize: 14, color: 'var(--mid)', marginBottom: 36 }}>
            {subtitle} <Link to={toggleLink} style={{ color: 'var(--ink)', fontWeight: 500, textDecoration: 'underline' }}>{toggleLabel}</Link>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form,    setForm]    = useState({ email: '', password: '' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const from = location.state?.from?.pathname || '/portal';

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(from, { replace: true });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Don't have an account?" toggleLink="/register" toggleLabel="Sign up free">
      {error && <Alert type="error">{error}</Alert>}
      <form onSubmit={handleSubmit}>
        <Input label="Email" type="email" required value={form.email} onChange={e => setForm(p=>({...p,email:e.target.value}))} placeholder="you@example.com" />
        <Input label="Password" type="password" required value={form.password} onChange={e => setForm(p=>({...p,password:e.target.value}))} placeholder="••••••••" />
        <Button type="submit" variant="primary" size="lg" loading={loading} style={{ width: '100%', justifyContent: 'center' }}>
          Sign in
        </Button>
      </form>
    </AuthLayout>
  );
}

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form,    setForm]    = useState({ email: '', password: '', full_name: '', role: 'buyer' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await register(form.email, form.password, form.full_name, form.role);
      navigate('/portal');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Create your account" subtitle="Already have one?" toggleLink="/login" toggleLabel="Sign in">
      {error && <Alert type="error">{error}</Alert>}
      <form onSubmit={handleSubmit}>
        <Input label="Full name" required value={form.full_name} onChange={e => setForm(p=>({...p,full_name:e.target.value}))} placeholder="Marcus Rivera" />
        <Input label="Email" type="email" required value={form.email} onChange={e => setForm(p=>({...p,email:e.target.value}))} placeholder="you@example.com" />
        <Input label="Password" type="password" required value={form.password} onChange={e => setForm(p=>({...p,password:e.target.value}))} placeholder="Min. 8 characters" hint="At least 8 characters" />
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--mid)', marginBottom: 6 }}>I am a</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
            {[['buyer','🏠 Buyer'],['agent','🤝 Agent'],['investor','📈 Investor'],['lender','🏦 Lender']].map(([val,label]) => (
              <label key={val} style={{ border: `1.5px solid ${form.role===val ? 'var(--ink)' : 'var(--border)'}`, borderRadius: 8, padding: '10px 8px', textAlign: 'center', fontSize: 12, cursor: 'pointer', background: form.role===val ? 'var(--ink)' : '#fff', color: form.role===val ? 'var(--cream)' : 'var(--ink)', transition: 'all .15s' }}>
                <input type="radio" name="role" value={val} checked={form.role===val} onChange={e => setForm(p=>({...p,role:e.target.value}))} style={{ display: 'none' }} />
                {label}
              </label>
            ))}
          </div>
        </div>
        <Button type="submit" variant="primary" size="lg" loading={loading} style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
          Create account
        </Button>
        <p style={{ fontSize: 11, color: 'var(--mid)', textAlign: 'center', marginTop: 12 }}>By signing up you agree to our Terms of Service and Privacy Policy.</p>
      </form>
    </AuthLayout>
  );
}

export default LoginPage;
