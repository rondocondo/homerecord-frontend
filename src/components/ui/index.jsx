import { useState } from 'react';

// ── Button ────────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', loading, onClick, type = 'button', style, disabled }) {
  const styles = {
    primary: { background: 'var(--ink)', color: 'var(--cream)', border: 'none' },
    ghost:   { background: 'transparent', color: 'var(--mid)', border: '1px solid var(--border)' },
    gold:    { background: 'var(--gold)', color: 'var(--ink)', border: 'none' },
    danger:  { background: 'var(--red-bg)', color: 'var(--red)', border: '1px solid #f5b4b4' },
    success: { background: 'var(--green-bg)', color: 'var(--green)', border: '1px solid #9FE1CB' },
  };
  const sizes = {
    sm: { padding: '7px 14px', fontSize: '12px', borderRadius: '6px' },
    md: { padding: '10px 20px', fontSize: '13px', borderRadius: '8px' },
    lg: { padding: '14px 28px', fontSize: '15px', borderRadius: '10px' },
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        ...styles[variant],
        ...sizes[size],
        fontWeight: 500,
        cursor: (disabled || loading) ? 'not-allowed' : 'pointer',
        opacity: (disabled || loading) ? 0.6 : 1,
        transition: 'all .15s',
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        ...style
      }}
    >
      {loading && <Spinner size={14} />}
      {children}
    </button>
  );
}

// ── Input ─────────────────────────────────────────────────────────────────────
export function Input({ label, error, hint, required, ...props }) {
  return (
    <div style={{ marginBottom: '16px' }}>
      {label && (
        <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: 'var(--mid)', marginBottom: '6px' }}>
          {label}{required && <span style={{ color: 'var(--red)', marginLeft: 2 }}>*</span>}
        </label>
      )}
      <input
        {...props}
        style={{
          width: '100%', padding: '10px 14px',
          border: `1px solid ${error ? 'var(--red)' : 'var(--border)'}`,
          borderRadius: '8px', fontSize: '13px',
          background: 'var(--cream)', color: 'var(--ink)', outline: 'none',
          transition: 'border-color .15s',
          ...props.style
        }}
      />
      {error && <div style={{ fontSize: '11px', color: 'var(--red)', marginTop: 4 }}>{error}</div>}
      {hint  && <div style={{ fontSize: '11px', color: 'var(--mid)', marginTop: 4 }}>{hint}</div>}
    </div>
  );
}

// ── Select ────────────────────────────────────────────────────────────────────
export function Select({ label, options, error, ...props }) {
  return (
    <div style={{ marginBottom: '16px' }}>
      {label && <label style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: 'var(--mid)', marginBottom: '6px' }}>{label}</label>}
      <select
        {...props}
        style={{
          width: '100%', padding: '10px 14px',
          border: `1px solid ${error ? 'var(--red)' : 'var(--border)'}`,
          borderRadius: '8px', fontSize: '13px',
          background: 'var(--cream)', color: 'var(--ink)', outline: 'none',
          ...props.style
        }}
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

// ── Badge ─────────────────────────────────────────────────────────────────────
export function Badge({ children, color = 'gray' }) {
  const colors = {
    green:  { background: 'var(--green-bg)',  color: 'var(--green)'  },
    amber:  { background: 'var(--amber-bg)',  color: 'var(--amber)'  },
    red:    { background: 'var(--red-bg)',    color: 'var(--red)'    },
    blue:   { background: 'var(--blue-bg)',   color: 'var(--blue)'   },
    purple: { background: 'var(--purple-bg)', color: 'var(--purple)' },
    gray:   { background: 'var(--warm)',      color: 'var(--mid)'    },
    ink:    { background: 'var(--ink)',       color: 'var(--cream)'  },
  };
  return (
    <span style={{
      ...colors[color],
      fontSize: '10px', fontWeight: 500,
      padding: '2px 8px', borderRadius: '20px',
      display: 'inline-block', whiteSpace: 'nowrap'
    }}>
      {children}
    </span>
  );
}

// ── Score Ring ────────────────────────────────────────────────────────────────
export function ScoreRing({ score, label, size = 72 }) {
  const color = score >= 80 ? 'var(--green)' : score >= 60 ? '#e8c97e' : '#e87e7e';
  const bg    = score >= 80 ? 'var(--green-bg)' : score >= 60 ? 'var(--amber-bg)' : 'var(--red-bg)';
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      border: `3px solid ${color}`, background: bg,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center'
    }}>
      <span style={{ fontFamily: 'var(--font-serif)', fontSize: size * 0.33, color, lineHeight: 1 }}>{score ?? '—'}</span>
      {label && <span style={{ fontSize: 9, color: 'var(--mid)', textTransform: 'uppercase', letterSpacing: '.04em' }}>{label}</span>}
    </div>
  );
}

// ── Spinner ───────────────────────────────────────────────────────────────────
export function Spinner({ size = 20, color = 'currentColor' }) {
  return (
    <span style={{
      display: 'inline-block', width: size, height: size,
      border: `2px solid ${color}`, borderTopColor: 'transparent',
      borderRadius: '50%', animation: 'spin .7s linear infinite', flexShrink: 0
    }} />
  );
}

// ── Card ──────────────────────────────────────────────────────────────────────
export function Card({ children, style, onClick, hover = false }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{
        background: '#fff', border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)', overflow: 'hidden',
        transition: 'box-shadow .15s, transform .15s',
        cursor: onClick ? 'pointer' : 'default',
        boxShadow: hovered ? '0 6px 24px rgba(15,14,12,0.09)' : 'none',
        transform: hovered ? 'translateY(-2px)' : 'none',
        ...style
      }}
    >
      {children}
    </div>
  );
}

// ── Alert ─────────────────────────────────────────────────────────────────────
export function Alert({ children, type = 'info', action, onAction }) {
  const types = {
    info:    { bg: 'var(--blue-bg)',  border: '#b5d4f4', titleColor: 'var(--blue)',  icon: '💡' },
    success: { bg: 'var(--green-bg)', border: '#9FE1CB', titleColor: 'var(--green)', icon: '✓'  },
    warning: { bg: 'var(--amber-bg)', border: '#f5d49a', titleColor: 'var(--amber)', icon: '⚠️' },
    error:   { bg: 'var(--red-bg)',   border: '#f5b4b4', titleColor: 'var(--red)',   icon: '⚑'  },
  };
  const t = types[type];
  return (
    <div style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: 10, padding: '14px 18px', marginBottom: 14, display: 'flex', gap: 12 }}>
      <span style={{ fontSize: 18, flexShrink: 0 }}>{t.icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, color: t.titleColor }}>{children}</div>
        {action && <div onClick={onAction} style={{ fontSize: 12, color: t.titleColor, textDecoration: 'underline', cursor: 'pointer', marginTop: 4 }}>{action}</div>}
      </div>
    </div>
  );
}

// ── Modal ─────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, subtitle, children }) {
  if (!open) return null;
  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(15,14,12,0.65)',
        zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24, animation: 'fadeIn .2s ease'
      }}
    >
      <div style={{
        background: '#fff', borderRadius: 16, width: '100%', maxWidth: 560,
        maxHeight: '85vh', overflowY: 'auto',
        boxShadow: '0 24px 80px rgba(15,14,12,0.25)',
        animation: 'fadeUp .25s ease'
      }}>
        <div style={{
          padding: '22px 28px 16px', borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
          position: 'sticky', top: 0, background: '#fff', zIndex: 10,
          borderRadius: '16px 16px 0 0'
        }}>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, marginBottom: 3 }}>{title}</div>
            {subtitle && <div style={{ fontSize: 12, color: 'var(--mid)' }}>{subtitle}</div>}
          </div>
          <button onClick={onClose} style={{
            width: 30, height: 30, borderRadius: '50%', background: 'var(--warm)',
            border: 'none', cursor: 'pointer', fontSize: 14, color: 'var(--mid)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginLeft: 12
          }}>✕</button>
        </div>
        <div style={{ padding: '20px 28px' }}>{children}</div>
      </div>
    </div>
  );
}

// ── Toast ─────────────────────────────────────────────────────────────────────
let toastTimeout;
export function showToast(message, type = 'success') {
  const existing = document.getElementById('hr-toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'hr-toast';
  const bg = type === 'success' ? 'var(--green)' : type === 'error' ? 'var(--red)' : 'var(--ink)';
  toast.style.cssText = `position:fixed;bottom:24px;right:24px;background:${bg};color:#fff;padding:13px 20px;border-radius:10px;font-size:13px;font-family:var(--font-sans);box-shadow:0 8px 32px rgba(15,14,12,.2);z-index:9999;animation:fadeUp .3s ease;display:flex;align-items:center;gap:8px;`;
  toast.innerHTML = `<span>${type === 'success' ? '✓' : '⚑'}</span><span>${message}</span>`;
  document.body.appendChild(toast);
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.remove(), 3500);
}
