// CheckoutPage — Stripe payment for report
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { payments } from '../services/api';
import { Button, Alert, Spinner } from '../components/ui';
import Navbar from '../components/layout/Navbar';

export function CheckoutPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  // In production this uses Stripe Elements
  // For now shows the payment intent creation + a mock card form
  async function handlePay(e) {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const { client_secret } = await payments.createIntent(id);
      // In production: use Stripe.js to confirm payment with client_secret
      // stripe.confirmCardPayment(client_secret, { payment_method: { card: cardElement } })
      // For demo, simulate success:
      await new Promise(r => setTimeout(r, 1500));
      navigate(`/report/${id}`);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Navbar />
      <div style={{ maxWidth: 480, margin: '60px auto', padding: '0 24px' }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, marginBottom: 8 }}>Complete your purchase</div>
        <div style={{ fontSize: 14, color: 'var(--mid)', marginBottom: 32 }}>Full property report — one-time purchase</div>

        <div style={{ background: 'var(--warm)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 24px', marginBottom: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
            <span>Full property report</span><strong>$39.00</strong>
          </div>
          <div style={{ fontSize: 12, color: 'var(--mid)', marginTop: 6 }}>Complete timeline · Verified events · Deep dive details</div>
        </div>

        {error && <Alert type="error">{error}</Alert>}

        <form onSubmit={handlePay}>
          <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 10, padding: '16px', marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: 'var(--mid)', marginBottom: 10 }}>Card details</div>
            <input placeholder="4242 4242 4242 4242" style={{ width: '100%', padding: '10px 0', border: 'none', outline: 'none', fontSize: 15, background: 'transparent', marginBottom: 12, borderBottom: '1px solid var(--border)' }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <input placeholder="MM / YY" style={{ padding: '8px 0', border: 'none', outline: 'none', fontSize: 14, background: 'transparent', borderBottom: '1px solid var(--border)' }} />
              <input placeholder="CVC" style={{ padding: '8px 0', border: 'none', outline: 'none', fontSize: 14, background: 'transparent', borderBottom: '1px solid var(--border)' }} />
            </div>
          </div>
          <Button type="submit" variant="gold" size="lg" loading={loading} style={{ width: '100%', justifyContent: 'center' }}>
            Pay $39.00
          </Button>
          <p style={{ fontSize: 11, color: 'var(--mid)', textAlign: 'center', marginTop: 12 }}>Secured by Stripe · 30-day refund guarantee</p>
        </form>
      </div>
    </div>
  );
}

// ── PortalPage — homeowner dashboard ─────────────────────────────────────────
import { useAuth } from '../context/AuthContext';
import { submissions } from '../services/api';
import { Modal, showToast, Card, Badge } from '../components/ui';

export function PortalPage() {
  const { user } = useAuth();
  const [mySubmissions, setMySubmissions] = useState([]);
  const [modalOpen,  setModalOpen]  = useState(false);
  const [form,       setForm]       = useState({ title: '', category: 'Roof', event_date: '', cost: '', description: '', contractor_name: '', warranty_term: 'None' });
  const [submitting, setSubmitting] = useState(false);
  const [loading,    setLoading]    = useState(true);

  useEffect(() => {
    submissions.mine().then(setMySubmissions).catch(console.error).finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submissions.create({ property_id: 'demo-property-id', event_type: 'repair', raw_data: form });
      setMySubmissions(prev => [{ submission_id: Date.now(), review_status: 'pending', raw_data: form, created_at: new Date().toISOString(), ...form }, ...prev]);
      setModalOpen(false);
      showToast('Record submitted — under review within 48 hours');
    } catch (e) {
      showToast(e.message, 'error');
    } finally {
      setSubmitting(false);
    }
  }

  const statusColor = { pending: 'amber', approved: 'green', rejected: 'red', needs_info: 'blue' };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', minHeight: 'calc(100vh - 56px)' }}>
        {/* Sidebar */}
        <div style={{ background: '#fff', borderRight: '1px solid var(--border)', padding: '28px 0' }}>
          <div style={{ padding: '0 20px 20px', borderBottom: '1px solid var(--border)', marginBottom: 12 }}>
            <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--mid)', marginBottom: 6 }}>Account</div>
            <div style={{ fontSize: 14, fontWeight: 500 }}>{user?.full_name || 'My Account'}</div>
            <div style={{ fontSize: 12, color: 'var(--mid)' }}>{user?.email}</div>
            <Badge color={user?.plan === 'pro' ? 'green' : 'gray'} style={{ marginTop: 6 }}>{user?.plan} plan</Badge>
          </div>
          {[['🏠','Dashboard'],['📋','My records'],['➕','Add a record'],['⚑','Open flags'],['📄','View report']].map(([icon,label]) => (
            <div key={label} onClick={label==='Add a record'?()=>setModalOpen(true):undefined} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 20px', fontSize: 13, color: 'var(--mid)', cursor: 'pointer', transition: 'all .15s' }}
              onMouseEnter={e => e.currentTarget.style.background='var(--warm)'}
              onMouseLeave={e => e.currentTarget.style.background='transparent'}
            >
              <span style={{ fontSize: 15 }}>{icon}</span>{label}
            </div>
          ))}
        </div>

        {/* Main */}
        <div style={{ padding: '32px 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 26, marginBottom: 4 }}>Property dashboard</div>
              <div style={{ fontSize: 13, color: 'var(--mid)' }}>Manage your property records and track your score</div>
            </div>
            <Button variant="primary" onClick={() => setModalOpen(true)}>➕ Add a record</Button>
          </div>

          <Alert type="info" action="→ Add repair details" onAction={() => setModalOpen(true)}>
            Add repair records to boost your score by up to 12 points
          </Alert>

          <div style={{ marginTop: 28 }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, marginBottom: 16 }}>My submitted records</div>
            {loading ? <Spinner /> : mySubmissions.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--mid)', background: '#fff', borderRadius: 12, border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>📋</div>
                <div style={{ fontWeight: 500, marginBottom: 6 }}>No records yet</div>
                <div style={{ fontSize: 13 }}>Add your first repair or permit record to improve your property score.</div>
              </div>
            ) : mySubmissions.map(sub => (
              <Card key={sub.submission_id} style={{ padding: '16px 18px', marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: 14, marginBottom: 3 }}>{sub.raw_data?.title || sub.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--mid)' }}>{sub.raw_data?.category || sub.category} · {new Date(sub.created_at).toLocaleDateString()}</div>
                </div>
                <Badge color={statusColor[sub.review_status] || 'gray'}>{sub.review_status}</Badge>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Submit modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add a property record" subtitle="Submitted records are reviewed within 48 hours">
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--mid)', display: 'block', marginBottom: 6 }}>Record title *</label>
            <input required value={form.title} onChange={e => setForm(p=>({...p,title:e.target.value}))} placeholder="e.g. Roof replacement" style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, background: 'var(--cream)', outline: 'none' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--mid)', display: 'block', marginBottom: 6 }}>Category</label>
              <select value={form.category} onChange={e => setForm(p=>({...p,category:e.target.value}))} style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, background: 'var(--cream)', outline: 'none' }}>
                {['Roof','HVAC / Heating','Plumbing / Sewer','Electrical','Kitchen remodel','Bathroom remodel','Windows / Doors','Flooring','Exterior / Siding','Other'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--mid)', display: 'block', marginBottom: 6 }}>Date of work</label>
              <input type="date" value={form.event_date} onChange={e => setForm(p=>({...p,event_date:e.target.value}))} style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, background: 'var(--cream)', outline: 'none' }} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 14 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--mid)', display: 'block', marginBottom: 6 }}>Cost (optional)</label>
              <input type="number" value={form.cost} onChange={e => setForm(p=>({...p,cost:e.target.value}))} placeholder="8400" style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, background: 'var(--cream)', outline: 'none' }} />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--mid)', display: 'block', marginBottom: 6 }}>Contractor name</label>
              <input value={form.contractor_name} onChange={e => setForm(p=>({...p,contractor_name:e.target.value}))} placeholder="Midwest Comfort LLC" style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, background: 'var(--cream)', outline: 'none' }} />
            </div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--mid)', display: 'block', marginBottom: 6 }}>Description</label>
            <textarea value={form.description} onChange={e => setForm(p=>({...p,description:e.target.value}))} placeholder="Describe the work done…" rows={3} style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, background: 'var(--cream)', outline: 'none', resize: 'vertical' }} />
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 16, borderTop: '1px solid var(--border)' }}>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary" loading={submitting}>Submit record →</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

// ── AdminPage — review queue ───────────────────────────────────────────────────
import { admin } from '../services/api';

export function AdminPage() {
  const [queue,   setQueue]   = useState([]);
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [notes,   setNotes]   = useState({});

  useEffect(() => {
    Promise.all([admin.getSubmissions('pending'), admin.stats()])
      .then(([q, s]) => { setQueue(q); setStats(s); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  async function handleReview(id, status) {
    try {
      await admin.review(id, status, notes[id] || '');
      setQueue(prev => prev.filter(s => s.submission_id !== id));
      showToast(status === 'approved' ? 'Record approved ✓' : status === 'rejected' ? 'Record rejected' : 'More info requested');
    } catch (e) { showToast(e.message, 'error'); }
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      <div style={{ background: 'var(--ink)', color: 'var(--cream)', padding: '12px 28px', display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 700 }}>Home<span style={{ color: 'var(--gold)' }}>Record</span></div>
        <Badge color="gray" style={{ background: 'rgba(201,168,76,0.2)', color: 'var(--gold)' }}>Admin panel</Badge>
        {stats && (
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 24 }}>
            {[['Pending', stats.pending, 'var(--gold)'],['Approved today', stats.approved_today, '#7ed4a0'],['Rejected', stats.rejected_today, '#e87e7e']].map(([l,v,c]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: c, lineHeight: 1 }}>{v}</div>
                <div style={{ fontSize: 10, color: '#666', textTransform: 'uppercase', letterSpacing: '.04em' }}>{l}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ padding: '28px 32px' }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, marginBottom: 6 }}>Pending review</div>
        <div style={{ fontSize: 13, color: 'var(--mid)', marginBottom: 24 }}>{queue.length} submissions awaiting approval</div>

        {loading ? <Spinner size={32} /> : queue.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--mid)', background: '#fff', borderRadius: 12, border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>✓</div>
            <div style={{ fontWeight: 500 }}>Queue is empty — all caught up!</div>
          </div>
        ) : queue.map(sub => (
          <Card key={sub.submission_id} style={{ marginBottom: 14, padding: '18px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 3 }}>{sub.raw_data?.title || '(no title)'}</div>
                <div style={{ fontSize: 12, color: 'var(--mid)' }}>{sub.address_full} · {sub.submitter_name || sub.submitter_email} · {new Date(sub.created_at).toLocaleString()}</div>
              </div>
              <Badge color="amber">Pending</Badge>
            </div>
            <div style={{ background: 'var(--warm)', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: 'var(--mid)', marginBottom: 14 }}>
              <strong style={{ color: 'var(--ink)' }}>Submitted data:</strong> {JSON.stringify(sub.raw_data).slice(0, 200)}…
            </div>
            <div style={{ marginBottom: 14 }}>
              <textarea
                placeholder="Reviewer notes (optional)…"
                value={notes[sub.submission_id] || ''}
                onChange={e => setNotes(p => ({ ...p, [sub.submission_id]: e.target.value }))}
                rows={2}
                style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12, outline: 'none', resize: 'vertical', background: 'var(--cream)' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <Button variant="success" size="sm" onClick={() => handleReview(sub.submission_id, 'approved')}>✓ Approve</Button>
              <Button variant="danger" size="sm" onClick={() => handleReview(sub.submission_id, 'rejected')}>✕ Reject</Button>
              <Button variant="ghost" size="sm" onClick={() => handleReview(sub.submission_id, 'needs_info')}>↩ Request info</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default CheckoutPage;
