import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui';

export default function Navbar({ dark = false }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const bg     = dark ? 'var(--ink)' : '#fff';
  const color  = dark ? 'var(--cream)' : 'var(--ink)';
  const border = dark ? 'none' : '1px solid var(--border)';

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav style={{
      background: bg, color, borderBottom: border,
      padding: '14px 40px', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 200
    }}>
      <Link to="/" style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 700, color }}>
        Home<span style={{ color: 'var(--gold)' }}>Record</span>
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        <Link to="/search" style={{ fontSize: 13, color: dark ? '#aaa' : 'var(--mid)' }}>Search</Link>
        <a href="#pricing" style={{ fontSize: 13, color: dark ? '#aaa' : 'var(--mid)' }}>Pricing</a>
        {user?.role === 'admin' && (
          <Link to="/admin" style={{ fontSize: 13, color: 'var(--gold)' }}>Admin</Link>
        )}
      </div>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        {user ? (
          <>
            <Link to="/portal">
              <Button variant="ghost" size="sm">My portal</Button>
            </Link>
            <div style={{ position: 'relative' }}>
              <div
                onClick={() => setMenuOpen(!menuOpen)}
                style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: 'var(--gold)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontWeight: 500, fontSize: 13,
                  color: 'var(--ink)', cursor: 'pointer'
                }}
              >
                {user.full_name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
              </div>
              {menuOpen && (
                <div style={{
                  position: 'absolute', top: '110%', right: 0,
                  background: '#fff', border: '1px solid var(--border)',
                  borderRadius: 10, padding: '8px 0', minWidth: 180,
                  boxShadow: '0 8px 24px rgba(15,14,12,.12)', zIndex: 300
                }}>
                  <div style={{ padding: '8px 16px 10px', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{user.full_name || 'Account'}</div>
                    <div style={{ fontSize: 11, color: 'var(--mid)' }}>{user.email}</div>
                    <div style={{ fontSize: 10, color: 'var(--gold)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '.04em' }}>{user.plan} plan</div>
                  </div>
                  <Link to="/portal" onClick={() => setMenuOpen(false)} style={{ display: 'block', padding: '8px 16px', fontSize: 13, color: 'var(--ink)' }}>My portal</Link>
                  <div onClick={handleLogout} style={{ padding: '8px 16px', fontSize: 13, color: 'var(--red)', cursor: 'pointer' }}>Sign out</div>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <Link to="/login">
              <Button variant="ghost" size="sm" style={{ color: dark ? '#aaa' : 'var(--mid)', borderColor: dark ? '#333' : 'var(--border)' }}>Sign in</Button>
            </Link>
            <Link to="/register">
              <Button variant="gold" size="sm">Get started</Button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
