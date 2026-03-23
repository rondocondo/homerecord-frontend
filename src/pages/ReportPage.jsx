// ReportPage — Full interactive property report
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import { Card, Badge, ScoreRing, Spinner, Button, Modal, Alert, showToast } from '../components/ui';
import { reports, payments } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ReportPage() {
  const { id }  = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [locked,  setLocked]  = useState(false);
  const [modal,   setModal]   = useState(null);

  useEffect(() => {
    reports.get(id)
      .then(setData)
      .catch(e => {
        if (e.message.includes('Purchase required') || e.message.includes('402')) setLocked(true);
        else showToast(e.message, 'error');
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div><Navbar dark />
      <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}><Spinner size={32} /></div>
    </div>
  );

  if (locked) return (
    <div><Navbar dark />
      <div style={{ maxWidth: 540, margin: '80px auto', textAlign: 'center', padding: '0 24px' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, marginBottom: 12 }}>Full report locked</div>
        <div style={{ fontSize: 15, color: 'var(--mid)', marginBottom: 32, lineHeight: 1.7 }}>Unlock the complete timeline, all verified events, deep dive details, contractor info, and warranty documents.</div>
        {user
          ? <Button variant="gold" size="lg" onClick={() => navigate(`/checkout/${id}`)}>Unlock full report — $39</Button>
          : <Button variant="gold" size="lg" onClick={() => navigate('/register')}>Sign up to purchase — $39</Button>
        }
        <div style={{ fontSize: 12, color: 'var(--mid)', marginTop: 12 }}>Or upgrade to Pro for unlimited reports — $79/mo</div>
      </div>
    </div>
  );

  if (!data) return null;

  const { property, events = [], flags = [], scores, risk } = data;
  const score = scores?.score_overall ?? property?.score_overall;

  return (
    <div>
      <Navbar dark />

      {/* HEADER */}
      <div style={{ background: 'var(--ink)', color: 'var(--cream)', padding: '32px 40px 0' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 30, marginBottom: 6 }}>{property.address_full}</div>
            <div style={{ fontSize: 13, color: '#888', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <span>{property.city}, {property.state} {property.zip}</span>
              <span>{property.property_type}</span>
              {property.year_built && <span>Built {property.year_built}</span>}
              {property.sq_ft && <span>{property.sq_ft?.toLocaleString()} sq ft</span>}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Button variant="ghost" size="sm" style={{ color: '#888', borderColor: '#333' }} onClick={() => window.print()}>Save PDF</Button>
          </div>
        </div>

        {/* SCORES */}
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', paddingBottom: 24 }}>
          <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 14, padding: '18px 28px' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 54, lineHeight: 1, color: score >= 80 ? '#7ed4a0' : score >= 60 ? '#e8c97e' : '#e87e7e' }}>{score ?? '—'}</div>
            <div style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '.06em', marginTop: 4 }}>Overall score</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[['Repair health', scores?.score_repair ?? property.score_repair],['Permit compliance', scores?.score_permits ?? property.score_permits],['Disaster risk', scores?.score_disaster ?? property.score_disaster]].map(([label, val]) => (
              <ScoreBar key={label} label={label} val={val} />
            ))}
          </div>
        </div>

        {/* TABS */}
        <div style={{ display: 'flex', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          {['Full timeline','Repairs','Permits','Disaster risk'].map(tab => (
            <button key={tab} style={{ padding: '12px 20px', fontSize: 13, fontWeight: 500, background: 'transparent', border: 'none', color: '#666', borderBottom: '2px solid transparent', cursor: 'pointer' }}>{tab}</button>
          ))}
        </div>
      </div>

      {/* FLAGS */}
      {flags.length > 0 && (
        <div style={{ background: '#fff8f0', borderBottom: '1px solid #f5d49a', padding: '12px 40px', display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--amber)', textTransform: 'uppercase', letterSpacing: '.06em' }}>⚑ Attention items</span>
          {flags.map(f => (
            <div key={f.event_id} onClick={() => setModal(f)} style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#fff', border: `1px solid ${f.flag_severity==='critical'?'#f5b4b4':'#f5d49a'}`, borderRadius: 20, padding: '4px 12px', fontSize: 12, color: f.flag_severity==='critical'?'var(--red)':'var(--amber)', cursor: 'pointer' }}>
              ⚑ {f.title}
            </div>
          ))}
        </div>
      )}

      {/* BODY */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px' }}>
        <div style={{ padding: '28px 40px' }}>

          {/* TIMELINE */}
          <div style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: 18 }}>📅</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20 }}>Full property timeline</div>
              <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--mid)', background: 'var(--warm)', padding: '3px 10px', borderRadius: 20 }}>{events.length} events</div>
            </div>
            {events.map(event => (
              <TimelineItem key={event.event_id} event={event} onClick={() => setModal(event)} />
            ))}
          </div>

          {/* DISASTER RISK */}
          {risk && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontSize: 18 }}>🌊</div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20 }}>Disaster &amp; environmental risk</div>
              </div>
              {[['FEMA flood zone', risk.fema_flood_zone || 'Zone X', 'green'],['Flood claims', risk.flood_claims_count || 0,'green'],['Fire incidents', risk.fire_incidents_count || 0,'green'],['Earthquake zone', risk.earthquake_zone || 'Low','green']].map(([key,val,color]) => (
                <div key={key} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                  <span style={{ color: 'var(--mid)' }}>{key}</span>
                  <Badge color={color}>{val}</Badge>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SIDEBAR */}
        <div style={{ background: '#fff', borderLeft: '1px solid var(--border)', padding: '24px' }}>
          <Button variant="primary" size="md" style={{ width: '100%', justifyContent: 'center', marginBottom: 8 }}>Unlock deep dives</Button>
          <Button variant="ghost" size="md" style={{ width: '100%', justifyContent: 'center', marginBottom: 24 }}>Save to watchlist</Button>
          <SidebarSection title="Property details">
            {[['Type', property.property_type],['Year built', property.year_built],['Sq ft', property.sq_ft?.toLocaleString()],['Parcel', property.parcel_number]].filter(([,v])=>v).map(([k,v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                <span style={{ color: 'var(--mid)' }}>{k}</span><strong>{v}</strong>
              </div>
            ))}
          </SidebarSection>
          <SidebarSection title="Data sources">
            {['Chicago permit API','Cook County deeds','FEMA OpenFEMA','MLS data'].map(s => (
              <div key={s} style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 6, color: 'var(--mid)', marginBottom: 6 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', flexShrink: 0 }}></div>{s}
              </div>
            ))}
          </SidebarSection>
        </div>
      </div>

      {/* EVENT MODAL */}
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.title} subtitle={`${modal?.event_date} · ${modal?.event_type} · ${modal?.source_type}`}>
        {modal && (
          <div>
            {modal.verified_by && (
              <div style={{ background: 'var(--blue-bg)', borderRadius: 8, padding: '12px 14px', marginBottom: 16, display: 'flex', gap: 10, fontSize: 12, color: 'var(--blue)' }}>
                <span style={{ fontSize: 16 }}>✓</span>
                <div><strong style={{ display: 'block', fontSize: 13 }}>Verified via public record</strong>{modal.verification_method}</div>
              </div>
            )}
            {['description','cost_estimate','category','source_ref_id','contractor_name','warranty_term','inspection_result'].map(key => modal[key] ? (
              <div key={key} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                <span style={{ color: 'var(--mid)', textTransform: 'capitalize' }}>{key.replace(/_/g,' ')}</span>
                <strong style={{ textAlign: 'right', maxWidth: '55%' }}>{key==='cost_estimate'?`$${Number(modal[key]).toLocaleString()}`:modal[key]}</strong>
              </div>
            ) : null)}
          </div>
        )}
      </Modal>
    </div>
  );
}

function ScoreBar({ label, val }) {
  const color = val >= 80 ? '#7ed4a0' : val >= 60 ? '#e8c97e' : '#e87e7e';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ fontSize: 12, color: '#888', minWidth: 120 }}>{label}</div>
      <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.1)', borderRadius: 3, minWidth: 120 }}>
        <div style={{ height: '100%', borderRadius: 3, background: color, width: `${val||0}%`, transition: 'width .8s ease' }}></div>
      </div>
      <div style={{ fontSize: 13, fontWeight: 500, color, minWidth: 28, textAlign: 'right' }}>{val ?? '—'}</div>
    </div>
  );
}

function TimelineItem({ event, onClick }) {
  const dotColors = { repair: 'var(--green)', permit: '#7eb8e8', violation: '#e87e7e', sale: '#e8c97e', ownership: '#b07ee8', damage: '#e87e7e', other: '#aaa' };
  const tagColors = { repair: 'green', permit: 'blue', violation: 'red', sale: 'amber', ownership: 'purple', damage: 'red', other: 'gray' };
  return (
    <div onClick={onClick} style={{ display: 'flex', gap: 12, padding: '12px 14px', borderRadius: 10, marginBottom: 6, border: '1px solid transparent', transition: 'all .15s', cursor: 'pointer' }}
      onMouseEnter={e => { e.currentTarget.style.background='#fff'; e.currentTarget.style.borderColor='var(--border)'; }}
      onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.borderColor='transparent'; }}
    >
      <div style={{ width: 10, height: 10, borderRadius: '50%', background: dotColors[event.event_type] || '#aaa', marginTop: 4, flexShrink: 0 }}></div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
          <div style={{ fontSize: 14, fontWeight: 500 }}>{event.title}</div>
          <Badge color={tagColors[event.event_type]}>{event.event_type}</Badge>
          {event.verified_by && <Badge color="blue">✓ Verified</Badge>}
          {event.flag_severity === 'critical' && <Badge color="red">⚑ Flag</Badge>}
        </div>
        <div style={{ fontSize: 12, color: 'var(--mid)' }}>{event.description?.slice(0,120)}</div>
      </div>
      <div style={{ fontSize: 11, color: 'var(--mid)', whiteSpace: 'nowrap' }}>{event.event_date}</div>
    </div>
  );
}

function SidebarSection({ title, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--mid)', marginBottom: 12 }}>{title}</div>
      {children}
    </div>
  );
}
