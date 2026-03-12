/**
 * WorkBridge PH — Mock Auth
 */

import { setCurrentUser, getCurrentUser } from './store.js';

const DEMO_ACCOUNTS = {
  'seeker@demo.com': { role: 'seeker', password: 'demo123', userId: 's1', name: 'Juan Dela Cruz' },
  'employer@demo.com': { role: 'employer', password: 'demo123', userId: 'c1', name: 'XYZ Enterprises' },
  'admin@demo.com': { role: 'admin', password: 'demo123', userId: 'admin1', name: 'Admin User' },
};

export function mockLogin(email, password) {
  const acc = DEMO_ACCOUNTS[email?.toLowerCase()];
  if (!acc || acc.password !== password) return { ok: false, error: 'Invalid email or password' };
  const user = {
    id: acc.userId,
    email: email.toLowerCase(),
    name: acc.name,
    role: acc.role,
  };
  setCurrentUser(user);
  return { ok: true, user };
}

export function mockLogout() {
  setCurrentUser(null);
}

export function mockRegister(data) {
  const existing = Object.keys(DEMO_ACCOUNTS).includes(data.email?.toLowerCase());
  if (existing) return { ok: false, error: 'Email already registered' };
  const userId = 'u' + Date.now();
  const user = {
    id: userId,
    email: data.email,
    name: data.name,
    role: data.role || 'seeker',
  };
  setCurrentUser(user);
  return { ok: true, user };
}

export function isAuthenticated() {
  return !!getCurrentUser();
}

export function requireRole(role) {
  const user = getCurrentUser();
  if (!user) return false;
  if (Array.isArray(role)) return role.includes(user.role);
  return user.role === role;
}

export function getRedirectAfterLogin(user) {
  switch (user.role) {
    case 'seeker': return '/seeker/dashboard.html';
    case 'employer': return '/employer/dashboard.html';
    case 'admin': return '/admin/dashboard.html';
    default: return '/index.html';
  }
}
