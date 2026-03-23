// HomeRecord — API service
// All calls to the backend go through here

const BASE = '/api';

async function request(method, path, body) {
  const token = localStorage.getItem('hr_token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

const api = {
  get:    (path)        => request('GET',    path),
  post:   (path, body)  => request('POST',   path, body),
  patch:  (path, body)  => request('PATCH',  path, body),
  delete: (path)        => request('DELETE', path),
};

// ── Property endpoints ────────────────────────────────────────────────────────
export const properties = {
  search:    (address)  => api.get(`/properties/search?address=${encodeURIComponent(address)}`),
  getById:   (id)       => api.get(`/properties/${id}`),
  getEvents: (id, opts) => {
    const params = new URLSearchParams(opts || {});
    return api.get(`/properties/${id}/events?${params}`);
  },
  sync:      (id)       => api.post(`/properties/${id}/sync`),
};

// ── Report endpoints ──────────────────────────────────────────────────────────
export const reports = {
  get: (propertyId) => api.get(`/reports/${propertyId}`),
};

// ── Payment endpoints ─────────────────────────────────────────────────────────
export const payments = {
  createIntent: (propertyId) => api.post('/payments/create-intent', { property_id: propertyId }),
};

// ── Submission endpoints ──────────────────────────────────────────────────────
export const submissions = {
  create: (data)  => api.post('/submissions', data),
  mine:   ()      => api.get('/submissions/mine'),
};

// ── Admin endpoints ───────────────────────────────────────────────────────────
export const admin = {
  getSubmissions: (status = 'pending') => api.get(`/admin/submissions?status=${status}`),
  review:  (id, status, notes)  => api.patch(`/admin/submissions/${id}`, { review_status: status, reviewer_notes: notes }),
  stats:   ()                   => api.get('/admin/stats'),
};

export default api;
