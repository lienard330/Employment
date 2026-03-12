import { renderLayout } from './layout.js';
import { getEmployerJobs } from './employer.module.js';
import { getCurrentUser } from './store.js';
import { getJobs, setJobs } from './store.js';
import { toastSuccess } from './ui.toast.js';

renderLayout('employer', 'Manage Jobs');

const user = getCurrentUser();
const companyId = user?.id || 'c1';
let statusFilter = '';

function render() {
  let jobs = getEmployerJobs(companyId);
  if (statusFilter) jobs = jobs.filter(j => j.status === statusFilter);

  document.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('active', c.dataset.status === statusFilter);
    c.onclick = () => { statusFilter = c.dataset.status; render(); };
  });

  const tbody = document.getElementById('jobs-tbody');
  tbody.innerHTML = jobs.map(j => {
    const badge = j.status === 'Active' ? 'verified' : j.status === 'Pending' ? 'pending' : 'rejected';
    return '<tr><td><a href="../job-detail.html?id=' + j.id + '">' + j.title + '</a></td><td>' + j.location + '</td><td><span class="badge badge-' + badge + '">' + j.status + '</span></td><td>' + new Date(j.postedAt).toLocaleDateString() + '</td><td><a href="job-edit.html?id=' + j.id + '" class="btn btn-ghost btn-sm">Edit</a>' + (j.status === 'Active' ? ' <button class="btn btn-ghost btn-sm close-job" data-id="' + j.id + '">Close</button>' : '') + '</td></tr>';
  }).join('');

  tbody.querySelectorAll('.close-job').forEach(b => {
    b.onclick = () => {
      const jobs = getJobs();
      const idx = jobs.findIndex(j => j.id === b.dataset.id);
      if (idx >= 0) { jobs[idx].status = 'Closed'; setJobs(jobs); toastSuccess('Job closed'); render(); }
    };
  });
}
render();
