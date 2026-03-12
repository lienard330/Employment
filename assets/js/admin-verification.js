import { renderLayout } from './layout.js';
import { getCompanies } from './store.js';

renderLayout('admin', 'Employer Verification');

function render() {
  const q = (document.getElementById('search-company').value || '').toLowerCase();
  const status = document.getElementById('filter-status').value;
  let list = getCompanies();
  if (q) list = list.filter(c => (c.name || '').toLowerCase().includes(q));
  if (status) list = list.filter(c => c.verifiedStatus === status);

  const tbody = document.getElementById('verify-tbody');
  tbody.innerHTML = list.map(c => {
    const badge = c.verifiedStatus === 'Verified' ? 'verified' : c.verifiedStatus === 'Rejected' ? 'rejected' : 'pending';
    return '<tr role="button" onclick="location.href=\'verification-detail.html?id=' + c.id + '\'"><td>' + c.name + '</td><td>' + (c.industry || '-') + '</td><td>' + c.location + '</td><td><span class="badge badge-' + badge + '">' + c.verifiedStatus + '</span></td></tr>';
  }).join('');
}

document.getElementById('search-company').oninput = render;
document.getElementById('filter-status').onchange = render;
render();
