import { renderLayout } from './layout.js';
import { getSeekers } from './store.js';
import { getCompanies } from './store.js';

renderLayout('admin', 'Users');

const seekers = getSeekers();
const companies = getCompanies();
const users = seekers.map(s => ({ id: s.id, name: s.name, email: s.email, role: 'seeker' }));
companies.slice(0, 6).forEach(c => users.push({ id: c.id, name: c.name, email: c.contacts?.email || '-', role: 'employer' }));

function render() {
  const q = (document.getElementById('search-user').value || '').toLowerCase();
  const list = users.filter(u => (u.name || '').toLowerCase().includes(q) || (u.email || '').toLowerCase().includes(q));
  document.getElementById('users-tbody').innerHTML = list.map(u => 
    '<tr onclick="location.href=\'user-detail.html?id=' + u.id + '&role=' + u.role + '\'" role="button"><td>' + u.name + '</td><td>' + u.email + '</td><td><span class="badge badge-teal">' + u.role + '</span></td><td><a href="user-detail.html?id=' + u.id + '&role=' + u.role + '" class="btn btn-ghost btn-sm">View</a></td></tr>'
  ).join('');
}
document.getElementById('search-user').oninput = render;
render();
