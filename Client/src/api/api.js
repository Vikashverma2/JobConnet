const API_BASE = 'http://localhost:5190/api';

const getStoredUser = () => {
  const raw = localStorage.getItem('jc_user');
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
};

const authHeaders = (withAuth = false) => {
  const headers = { 'Content-Type': 'application/json' };
  if (withAuth) {
    const token = getStoredUser().token;
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  return headers;
};

const request = async (url, options = {}) => {
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => ({}));

    if (res.ok) {
      return { ok: true, data };
    }
    return { ok: false, error: data.message || `Request failed (${res.status})` };
  } catch {
    return { ok: false, error: 'Network error. Please check if the server is running.' };
  }
};

const getJson = (url, withAuth = false) =>
  request(url, { headers: authHeaders(withAuth) });

const postJson = (url, body, withAuth = false) =>
  request(url, {
    method: 'POST',
    headers: authHeaders(withAuth),
    body: JSON.stringify(body),
  });

const patchJson = (url, body, withAuth = false) =>
  request(url, {
    method: 'PATCH',
    headers: authHeaders(withAuth),
    body: JSON.stringify(body),
  });

const deleteJson = (url, withAuth = false) =>
  request(url, {
    method: 'DELETE',
    headers: authHeaders(withAuth),
  });

// ── AUTH ─────────────────────────────────────────────────────────────────
export const apiRegister = (data) => postJson(`${API_BASE}/auth/register`, data);
export const apiLogin = (data) => postJson(`${API_BASE}/auth/login`, data);
export const apiForgotPassword = (data) => postJson(`${API_BASE}/auth/forgot-password`, data);
export const apiResetPassword = (data) => postJson(`${API_BASE}/auth/reset-password`, data);

// ── JOBS ─────────────────────────────────────────────────────────────────
export const apiGetJobs = () => getJson(`${API_BASE}/jobs`);
export const apiGetJobById = (id) => getJson(`${API_BASE}/jobs/${id}`);
export const apiGetJobsByCompany = (companyId) => getJson(`${API_BASE}/jobs/company/${companyId}`, true);
export const apiCreateJob = (job) => postJson(`${API_BASE}/jobs`, job, true);
export const apiDeleteJob = (id, companyId) => deleteJson(`${API_BASE}/jobs/${id}?companyId=${companyId}`, true);

// ── JOB APPLICATIONS ─────────────────────────────────────────────────────
export const apiApplyJob = (application) => postJson(`${API_BASE}/applications`, application, true);
export const apiGetMyApplications = (userId) => getJson(`${API_BASE}/applications/user/${userId}`, true);
export const apiGetJobApplications = (jobId) => getJson(`${API_BASE}/applications/job/${jobId}`, true);
export const apiGetCompanyApplications = (companyId) => getJson(`${API_BASE}/applications/company/${companyId}`, true);
export const apiCheckApplied = (jobId, userId) => getJson(`${API_BASE}/applications/check?jobId=${jobId}&userId=${userId}`, true);
export const apiUpdateApplicationStatus = (appId, status) => patchJson(`${API_BASE}/applications/${appId}/status`, { status }, true);
