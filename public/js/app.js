const API_BASE = window.location.origin;
const STORAGE_KEY = 'astryns_keyauth_app';

function getApp() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : null;
}

function saveApp(app) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(app));
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

async function apiCall(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  return res.json();
}

async function sellerCall(action, params = {}) {
  const app = getApp();
  if (!app) throw new Error('No app found');
  const query = new URLSearchParams({ action, ownerid: app.ownerId, secret: app.secret, ...params });
  return apiCall(`/api/seller?${query}`);
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard!'));
}

async function autoCreateApp() {
  const res = await apiCall('/api/app/create', {
    method: 'POST',
    body: JSON.stringify({}),
  });

  if (res.success) {
    saveApp(res.app);
    return res.app;
  }
  throw new Error(res.message || 'Failed to create application');
}

function showError(message) {
  document.getElementById('loadingSection').style.display = 'none';
  document.getElementById('errorSection').style.display = 'block';
  document.getElementById('errorText').textContent = message;
}

async function ensureApp() {
  const existing = getApp();
  if (existing) {
    window.location.replace('/dashboard.html');
    return;
  }

  try {
    await autoCreateApp();
    window.location.replace('/dashboard.html');
  } catch (err) {
    showError(err.message || 'Could not connect to the server. Is DATABASE_URL configured?');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const retryBtn = document.getElementById('retryBtn');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      document.getElementById('errorSection').style.display = 'none';
      document.getElementById('loadingSection').style.display = 'block';
      ensureApp();
    });
  }
  ensureApp();
});
