// Thin fetch wrapper: adds the JWT, parses the uniform error body, and turns every
// failure (including "server unreachable") into an ApiError the UI can display.
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.message || `Request failed (${status})`);
    this.status = status;
    this.fieldErrors = body?.fieldErrors || {};
  }
}

let onUnauthorized = null;
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

async function request(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  let res;
  try {
    res = await fetch(BASE_URL + path, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, { message: 'Cannot reach the server. Please check your connection and try again.' });
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && token && onUnauthorized) onUnauthorized();
    throw new ApiError(res.status, data);
  }
  return data;
}

export const api = {
  googleLogin: (idToken) => request('/api/auth/google', { method: 'POST', body: { idToken } }),
  me: () => request('/api/auth/me'),
  listDomains: (search = '') => request(`/api/domains${search ? `?search=${encodeURIComponent(search)}` : ''}`),
  createDomain: (payload) => request('/api/domains', { method: 'POST', body: payload }),
  updateDomain: (id, payload) => request(`/api/domains/${id}`, { method: 'PUT', body: payload }),
  deleteDomain: (id) => request(`/api/domains/${id}`, { method: 'DELETE' }),
  domainStudents: (id) => request(`/api/domains/${id}/students`),
};
