/**
 * WorkBridge PH — Main App
 */

import { runSeed } from './data.seed.js';
import { getCurrentUser, getTheme, setTheme } from './store.js';
import { checkRouteGuard } from './router.js';
import { initDropdowns } from './ui.dropdown.js';

// Seed data on first load
runSeed();

// Apply theme
const theme = getTheme();
if (theme === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
}

// Route guard for protected pages
if (!checkRouteGuard()) {
  // Redirect happened
} else {
  // Init dropdowns
  document.addEventListener('DOMContentLoaded', () => {
    initDropdowns();
  });
}

export function switchRole(role) {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'auth/login.html';
    return;
  }
  const path = role === 'seeker' ? 'seeker/dashboard.html' : role === 'employer' ? 'employer/dashboard.html' : 'admin/dashboard.html';
  const prefix = location.pathname.includes('/seeker/') || location.pathname.includes('seeker') ? '../' :
    location.pathname.includes('/employer/') || location.pathname.includes('employer') ? '../' :
    location.pathname.includes('/admin/') || location.pathname.includes('admin') ? '../' : '';
  window.location.href = prefix + path;
}

export function toggleDarkMode() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  setTheme(isDark ? 'light' : 'dark');
}
