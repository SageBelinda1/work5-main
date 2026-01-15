// Lightweight API client wrapper. Uses fetch and reads base URL from Vite env.
const BASE = import.meta.env.VITE_API_URL ?? '';

async function request(path: string, opts: RequestInit = {}) {
  const url = `${BASE}/api${path}`; // in dev the /api prefix is proxied and rewritten

  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Request failed ${res.status}: ${text}`);
  }

  // try to parse json, but allow empty responses
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return res.json();
  }
  return null;
}

export async function getServerTime() {
  // server root returns DB time in this project
  return request('/');
}

export async function getEmployees() {
  return request('/employees');
}

export async function addEmployee(payload: any) {
  return request('/employees', { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateEmployee(id: string | number, payload: any) {
  return request(`/employees/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
}

export async function deleteEmployee(id: string | number) {
  return request(`/employees/${id}`, { method: 'DELETE' });
}

export default { getServerTime, getEmployees, addEmployee, updateEmployee, deleteEmployee };
