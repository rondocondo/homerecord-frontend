import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import { Card, Badge, ScoreRing, Spinner, Button } from '../components/ui';
import { properties } from '../services/api';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [query,   setQuery]   = useState(searchParams.get('address') || '');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    const addr = searchParams.get('address');
    if (addr) { setQuery(addr); doSearch(addr); }
  }, []);

  async function doSearch(addr) {
    if (!addr?.trim()) return;
    setLoading(true); setError(null); setResults(null);
    try {
      const data = await properties.search(addr);
      setResults(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    navigate(`/search?address=${encodeURIComponent(query)}`);
    doSearch(query);
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar dark />

      {/* SEARCH BAR */}
      <div style={{ background: 'var(--ink)', padding: '20px 40px', display: 'flex', gap: 16, alignItems: 'center' }}>
        <form onSubmit={handleSubmit} style={{ flex: 1, display: 'flex', maxWidth: 560, border: '1.5px solid #333', borderRadius: 8, overflow: 'hidden', background: '#1a1a18' }}>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Enter any address…"
            style={{ flex: 1, padding: '12px 18px', background: 'transparent', border: 'none', outline: 'none', color: 'var(--cream)', fontSize: 14 }}
          />
          <button type="submit" style={{ background: 'var(--gold)', color: 'var(--ink)', border: 'none', padding: '12px 22px', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
            Search
          </button>
        </form>
        <span style={{ fontSize: 12, color: '#555', marginLeft: 'auto' }}>Live Chicago permit data</span>
      </div>

      {/* MAIN */}
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr' }}>

        {/* SIDEBAR FILTERS */}
        <div style={{ background: '#fff', borderRight: '1px solid var(--border)', padding: '24px', minHeight: 'calc(100vh - 108px)' }}>
          <div style={{ fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--mid)', marginBottom: 20 }}>Filter results</div>
          <FilterGroup label="Score">
            {['Any','80–100','60–79','Below 60'].map(opt => (
              <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--mid)', marginBottom: 8, cursor: 'pointer' }}>
                <input type="radio" name="score" defaultChecked={opt==='Any'} /> {opt}
              </label>
            ))}
          </FilterGroup>
          <FilterGroup label="Property type">
            {['Single-family','Multi-family','Condo','Commercial'].map(opt => (
              <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--mid)', marginBottom: 8, cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked /> {opt}
              </label>
            ))}
          </FilterGroup>
          <FilterGroup label="Flags">
            {['Hide flagged','Open violations only','Prior foreclosure'].map(opt => (
              <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--mid)', marginBottom: 8, cursor: 'pointer' }}>
                <input type="checkbox" /> {opt}
              </label>
            ))}
          </FilterGroup>
        </div>

        {/* RESULTS */}
        <div style={{ padding: '28px 32px' }}>
          {loading && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[1,2,3].map(i => <SkeletonCard key={i} />)}
            </div>
          )}

          {error && (
            <div style={{ background: 'var(--red-bg)', border: '1px solid #f5b4b4', borderRadius: 10, padding: '20px 24px', color: 'var(--red)' }}>
              <strong>Error:</strong> {error}
            </div>
          )}

          {results && !loading && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ fontSize: 14, color: 'var(--mid)' }}>
                  {results.source === 'database'
                    ? <><strong style={{ color: 'var(--ink)' }}>{results.properties.length}</strong> properties found</>
                    : <><strong style={{ color: 'var(--ink)' }}>Live permit data</strong> from Chicago Open Data API</>
                  }
                </div>
                <select style={{ padding: '8px 14px', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, background: '#fff', color: 'var(--ink)', outline: 'none' }}>
                  <option>Sort: Best score first</option>
                  <option>Sort: Most flags</option>
                  <option>Sort: Newest data</option>
                </select>
              </div>

              {/* Database results */}
              {results.properties?.map(prop => (
                <PropertyCard key={prop.property_id} property={prop} />
              ))}

              {/* Live API results (no DB record yet) */}
              {results.live_events?.length > 0 && (
                <Card style={{ padding: '20px 24px', marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    <div>
                      <div style={{ fontSize: 17, fontWeight: 500, marginBottom: 4 }}>{query}</div>
                      <div style={{ fontSize: 13, color: 'var(--mid)' }}>Live data from Chicago permit API · {results.live_events.length} events found</div>
                    </div>
                    <Badge color="blue">Live API data</Badge>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                    <Badge color="green">✓ {results.live_events.filter(e=>e.verified_auto).length} verified</Badge>
                    <Badge color={results.permit_score >= 80 ? 'green' : results.permit_score >= 60 ? 'amber' : 'red'}>
                      Permit score: {results.permit_score}/100
                    </Badge>
                  </div>
                  {results.live_events.slice(0,4).map((e,i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', borderTop: '1px solid var(--border)', fontSize: 13, alignItems: 'center' }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)', flexShrink: 0 }}></div>
                      <span style={{ color: 'var(--mid)', minWidth: 80 }}>{e.event_date}</span>
                      <span style={{ flex: 1 }}>{e.title}</span>
                      {e.verified_auto && <Badge color="blue">✓</Badge>}
                    </div>
                  ))}
                  <div style={{ marginTop: 16 }}>
                    <Button variant="primary" size="sm">Get full report — $39</Button>
                  </div>
                </Card>
              )}

              {!results.properties?.length && !results.live_events?.length && (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--mid)' }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
                  <div style={{ fontSize: 18, fontWeight: 500, color: 'var(--ink)', marginBottom: 8 }}>No results found</div>
                  <div style={{ fontSize: 14 }}>Try a different address format — e.g. "4821 N ELMWOOD" or include the city and state.</div>
                </div>
              )}
            </>
          )}

          {!results && !loading && !error && (
            <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--mid)' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🏙️</div>
              <div style={{ fontSize: 20, fontWeight: 500, color: 'var(--ink)', marginBottom: 8 }}>Search any property</div>
              <div style={{ fontSize: 15, maxWidth: 400, margin: '0 auto', lineHeight: 1.7 }}>Enter a Chicago address above to pull live building permit data, ownership history, and risk scores.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ label, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 10 }}>{label}</div>
      {children}
      <div style={{ height: 1, background: 'var(--border)', marginTop: 16 }}></div>
    </div>
  );
}

function PropertyCard({ property }) {
  const navigate = useNavigate();
  const score = property.score_overall;
  const borderColor = score >= 80 ? 'var(--green)' : score >= 60 ? 'var(--gold)' : 'var(--red)';

  return (
    <Card
      hover
      onClick={() => navigate(`/report/${property.property_id}`)}
      style={{ marginBottom: 14, borderLeft: `3px solid ${borderColor}` }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 20, padding: '20px 22px', alignItems: 'start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 17, fontWeight: 500, marginBottom: 2 }}>{property.address_full}</div>
              <div style={{ fontSize: 13, color: 'var(--mid)' }}>{property.city}, {property.state} {property.zip}</div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
              <Badge color="gray">{property.property_type || 'SFR'}</Badge>
              {parseInt(property.flag_count) > 0 && <Badge color="red">⚑ {property.flag_count} flags</Badge>}
              {parseInt(property.event_count) > 0 && <Badge color="blue">✓ {property.event_count} events</Badge>}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--mid)', marginBottom: 12, flexWrap: 'wrap' }}>
            {property.year_built && <span>Built <strong style={{ color: 'var(--ink)' }}>{property.year_built}</strong></span>}
            {property.sq_ft      && <span><strong style={{ color: 'var(--ink)' }}>{property.sq_ft?.toLocaleString()}</strong> sq ft</span>}
            {property.bedrooms   && <span><strong style={{ color: 'var(--ink)' }}>{property.bedrooms}</strong> bed / <strong style={{ color: 'var(--ink)' }}>{property.bathrooms}</strong> bath</span>}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
          <ScoreRing score={score} label="Overall" />
          <div style={{ display: 'flex', gap: 10 }}>
            <SubScore val={property.score_repair}  label="Repair" />
            <SubScore val={property.score_permits} label="Permit" />
            <SubScore val={property.score_disaster}label="Risk"   />
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid var(--border)', padding: '10px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--cream)' }}>
        <span style={{ fontSize: 12, color: 'var(--mid)' }}>Last synced: {property.last_synced_at ? new Date(property.last_synced_at).toLocaleDateString() : 'Never'}</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="ghost" size="sm">Preview</Button>
          <Button variant="primary" size="sm">Full report — $39</Button>
        </div>
      </div>
    </Card>
  );
}

function SubScore({ val, label }) {
  const color = val >= 80 ? 'var(--green)' : val >= 60 ? 'var(--amber)' : 'var(--red)';
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 13, fontWeight: 500, color }}>{val ?? '—'}</div>
      <div style={{ fontSize: 10, color: 'var(--mid)' }}>{label}</div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 22px', marginBottom: 14 }}>
      <div className="skeleton" style={{ height: 18, width: '40%', marginBottom: 8 }}></div>
      <div className="skeleton" style={{ height: 13, width: '25%', marginBottom: 16 }}></div>
      <div className="skeleton" style={{ height: 13, width: '60%' }}></div>
    </div>
  );
}
