import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import { Button } from '../components/ui';

export default function HomePage() {
  const [address, setAddress] = useState('');
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    if (address.trim()) navigate(`/search?address=${encodeURIComponent(address.trim())}`);
  }

  return (
    <div>
      <Navbar dark />

      {/* HERO */}
      <section style={{
        background: 'var(--ink)', color: 'var(--cream)',
        display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 'calc(100vh - 56px)'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '80px 64px 80px 80px' }}>
          <div className="fade-up" style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 28, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 28, height: 1, background: 'var(--gold)', display: 'inline-block' }}></span>
            The Carfax for real estate
          </div>
          <h1 className="fade-up" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(42px,5vw,66px)', lineHeight: 1.08, letterSpacing: '-1px', marginBottom: 28 }}>
            Know every wall,<br />wire &amp; <em style={{ fontStyle: 'italic', color: 'var(--rust)' }}>warranty</em><br />before you buy.
          </h1>
          <p className="fade-up" style={{ fontSize: 17, lineHeight: 1.7, color: '#aaa', maxWidth: 440, marginBottom: 48 }}>
            HomeRecord pulls together ownership history, building permits, repair records, violations, and disaster risk into one verified report — on any property in the US.
          </p>
          <form onSubmit={handleSearch} className="fade-up" style={{ maxWidth: 480 }}>
            <div style={{ display: 'flex', border: '1.5px solid #333', borderRadius: 8, overflow: 'hidden', background: '#1a1a18', boxShadow: '4px 4px 0 var(--ink)' }}>
              <input
                value={address}
                onChange={e => setAddress(e.target.value)}
                placeholder="Enter any property address…"
                style={{ flex: 1, padding: '16px 20px', background: 'transparent', border: 'none', outline: 'none', color: 'var(--cream)', fontSize: 15 }}
              />
              <button type="submit" style={{ background: 'var(--gold)', color: 'var(--ink)', border: 'none', padding: '16px 28px', fontSize: 14, fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap' }}>
                Search records
              </button>
            </div>
            <p style={{ fontSize: 12, color: '#555', marginTop: 12 }}>Try: 320 N Clark St, Chicago IL · No account required</p>
          </form>
        </div>

        {/* MINI REPORT CARD */}
        <div style={{ background: 'var(--warm)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 48px', borderLeft: '1px solid rgba(255,255,255,0.06)' }}>
          <MiniReportCard />
        </div>
      </section>

      {/* STATS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        {[['150M+','US properties covered'],['18+','Data points per report'],['48hr','Data refreshed every'],['$0','To search any address']].map(([num, label]) => (
          <div key={label} style={{ padding: '40px 32px', borderRight: '1px solid var(--border)', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 44, lineHeight: 1, marginBottom: 8 }}>{num}</div>
            <div style={{ fontSize: 13, color: 'var(--mid)' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* HOW IT WORKS */}
      <section style={{ padding: '96px 80px' }}>
        <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 28, height: 1, background: 'var(--gold)', display: 'inline-block' }}></span>
          How it works
        </div>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px,4vw,52px)', lineHeight: 1.1, marginBottom: 64, maxWidth: 560 }}>
          Three steps to knowing exactly what you're buying.
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 40 }}>
          {[
            ['01', 'Search any address', 'Enter a property address and we instantly pull all available public records — permits, deeds, violations, flood maps, and more.'],
            ['02', 'Get a verified report', 'We cross-reference city, county, and federal databases and score the property across repair health, permit compliance, and disaster risk.'],
            ['03', 'Deep dive any event', 'Unlock contractor details, warranty info, inspection results, and original documents for any repair or permit on the timeline.'],
          ].map(([num, title, desc]) => (
            <div key={num}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 64, color: 'var(--gold-light)', lineHeight: 1, marginBottom: 16, fontWeight: 700 }}>{num}</div>
              <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 12 }}>{title}</div>
              <div style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--mid)' }}>{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="pricing" style={{ background: 'var(--ink)', color: 'var(--cream)', padding: '96px 80px' }}>
        <div style={{ fontSize: 12, fontWeight: 500, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 28, height: 1, background: 'var(--gold)', display: 'inline-block' }}></span>
          Pricing
        </div>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(32px,4vw,52px)', lineHeight: 1.1, marginBottom: 56, color: 'var(--cream)' }}>
          Simple, transparent pricing.
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
          {[
            { plan: 'Search', price: '$0', period: 'Always free', features: ['Search any US address','Basic property summary','Score preview'], noFeatures: ['Full timeline','Verified data','Deep dive events'], cta: 'Start searching', ctaTo: '/search', featured: false },
            { plan: 'Full Report', price: '$39', period: 'per report', features: ['Everything in Search','Complete timeline','All verified data','Flags & attention items','Disaster risk detail'], noFeatures: ['Deep dive events'], cta: 'Get a report', ctaTo: '/search', featured: true },
            { plan: 'Pro', price: '$79', period: 'per month · unlimited', features: ['Unlimited full reports','Deep dive all events','Contractor details','Warranty tracking','PDF export'], noFeatures: [], cta: 'Start free trial', ctaTo: '/register', featured: false },
          ].map(card => (
            <div key={card.plan} style={{
              background: card.featured ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${card.featured ? 'var(--gold)' : 'rgba(255,255,255,0.1)'}`,
              borderRadius: 14, padding: '36px 32px',
              boxShadow: card.featured ? '0 0 0 1px var(--gold)' : 'none',
              position: 'relative'
            }}>
              {card.featured && <div style={{ position: 'absolute', top: -12, left: 32, background: 'var(--gold)', color: 'var(--ink)', fontSize: 11, fontWeight: 500, padding: '3px 12px', borderRadius: 20, letterSpacing: '.04em' }}>Most popular</div>}
              <div style={{ fontSize: 13, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--gold)', marginBottom: 12 }}>{card.plan}</div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 48, lineHeight: 1, marginBottom: 6 }}>{card.price}</div>
              <div style={{ fontSize: 13, color: '#777', marginBottom: 28 }}>{card.period}</div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
                {card.features.map(f => <li key={f} style={{ fontSize: 14, display: 'flex', gap: 10, color: '#ccc' }}><span style={{ color: 'var(--gold)' }}>✓</span>{f}</li>)}
                {card.noFeatures.map(f => <li key={f} style={{ fontSize: 14, display: 'flex', gap: 10, color: '#444' }}><span>–</span>{f}</li>)}
              </ul>
              <a href={card.ctaTo}>
                <button style={{
                  display: 'block', width: '100%', padding: 14, borderRadius: 8, fontSize: 14, fontWeight: 500,
                  background: card.featured ? 'var(--gold)' : 'transparent',
                  color: card.featured ? 'var(--ink)' : '#aaa',
                  border: card.featured ? 'none' : '1px solid rgba(255,255,255,0.2)',
                  cursor: 'pointer'
                }}>{card.cta}</button>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div style={{ background: 'var(--rust)', color: 'var(--cream)', padding: '80px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 48 }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(28px,3.5vw,46px)', lineHeight: 1.15, maxWidth: 540 }}>
          Stop buying homes blind. Get the full story on any property.
        </div>
        <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-end' }}>
          <a href="/search">
            <button style={{ background: 'var(--cream)', color: 'var(--rust)', border: 'none', padding: '16px 36px', borderRadius: 8, fontSize: 15, fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap' }}>
              Search an address free →
            </button>
          </a>
          <span style={{ fontSize: 13, color: 'rgba(247,244,239,0.6)' }}>No account required · Results in seconds</span>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background: 'var(--ink)', color: 'var(--cream)', padding: '56px 80px 40px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 700, marginBottom: 14 }}>Home<span style={{ color: 'var(--gold)' }}>Record</span></div>
          <div style={{ fontSize: 13, color: '#666', lineHeight: 1.6, maxWidth: 280 }}>The complete property history report. Know every wall, wire &amp; warranty before you buy.</div>
        </div>
        {[['Product',['How it works','Sample report','Pricing','For agents']],['Company',['About','Blog','Careers','Contact']],['Legal',['Privacy policy','Terms','Data sources','FCRA']]].map(([title, links]) => (
          <div key={title}>
            <div style={{ fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--gold)', marginBottom: 16 }}>{title}</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {links.map(l => <li key={l}><a href="#" style={{ fontSize: 13, color: '#666' }}>{l}</a></li>)}
            </ul>
          </div>
        ))}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginTop: 48, paddingTop: 24, fontSize: 12, color: '#444', display: 'flex', justifyContent: 'space-between', gridColumn: '1/-1' }}>
          <span>© 2026 HomeRecord Inc. All rights reserved.</span>
          <span>Built for buyers, agents &amp; investors who do their homework.</span>
        </div>
      </footer>
    </div>
  );
}

function MiniReportCard() {
  return (
    <div style={{ background: '#fff', border: '1px solid rgba(0,0,0,.08)', borderRadius: 14, width: '100%', maxWidth: 400, boxShadow: '8px 12px 40px rgba(15,14,12,0.12)', overflow: 'hidden', animation: 'fadeUp .7s .3s ease both' }}>
      <div style={{ background: 'var(--ink)', color: 'var(--cream)', padding: '20px 24px 18px' }}>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 13, color: 'var(--gold)', marginBottom: 12 }}>HomeRecord</div>
        <div style={{ fontSize: 17, fontWeight: 500, marginBottom: 3 }}>4821 Elmwood Drive</div>
        <div style={{ fontSize: 12, color: '#999', marginBottom: 16 }}>Chicago, IL 60614 · Single-family · Built 1962</div>
        <div style={{ display: 'flex', gap: 10 }}>
          {[['74','Overall','warn'],['88','Repairs','good'],['61','Permits','warn']].map(([val,lbl,type]) => (
            <div key={lbl} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 8, padding: '10px 12px', flex: 1, textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 26, color: type === 'good' ? '#7ed4a0' : '#e8c97e' }}>{val}</div>
              <div style={{ fontSize: 10, color: '#888', textTransform: 'uppercase', letterSpacing: '.04em', marginTop: 2 }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: '16px 20px' }}>
        <div style={{ background: '#fff5f5', border: '1px solid #fdd', borderRadius: 8, padding: '10px 12px', marginBottom: 12, fontSize: 12 }}>
          <div style={{ fontWeight: 500, color: '#a83232', marginBottom: 2 }}>⚑ Unpermitted addition detected</div>
          <div style={{ color: '#888' }}>Rear room (~240 sq ft) — no permit on file</div>
        </div>
        {[['2023','HVAC replaced — Carrier 3-ton','green'],['2022','Sewer line replaced','green'],['2019','Roof — GAF 25-yr warranty','green'],['2017','Ownership transfer — $412,000','purple']].map(([yr,txt,dot]) => (
          <div key={yr} style={{ display: 'flex', gap: 10, padding: '6px 0', borderBottom: '1px solid #f5f2ee', fontSize: 12, alignItems: 'flex-start' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: dot === 'green' ? 'var(--green)' : '#b07ee8', marginTop: 3, flexShrink: 0 }}></div>
            <div style={{ color: '#bbb', minWidth: 32 }}>{yr}</div>
            <div>{txt}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
