import { renderLayout } from './layout.js';
import { getJobsWithCompanies } from './jobs.module.js';
import { getQueryParams, buildQueryString } from './router.js';
import { getCurrentUser, getSavedJobs, setSavedJobs } from './store.js';
import { getApplications } from './store.js';
import { toastSuccess } from './ui.toast.js';

renderLayout('seeker', 'Jobs');

const user = getCurrentUser();
const PER_PAGE = 9;

function render() {
  const params = getQueryParams();
  const jobs = getJobsWithCompanies(params);
  const page = parseInt(params.page) || 1;
  const start = (page - 1) * PER_PAGE;
  const pageJobs = jobs.slice(start, start + PER_PAGE);
  const totalPages = Math.ceil(jobs.length / PER_PAGE);
  const saved = user ? getSavedJobs(user.id) : [];
  const applications = getApplications();

  const ids = ['keyword','location','type','setup','sort'];
  ids.forEach(k => { const e = document.getElementById('f-' + k); if (e) e.value = params[k] || ''; });

  const grid = document.getElementById('jobs-list');
  let html = '';
  pageJobs.forEach(j => {
    const applied = user && applications.some(a => a.jobId === j.id && a.seekerId === user.id);
    const savedIcon = saved.includes(j.id) ? 'bookmark-fill' : 'bookmark';
    html += '<div class="card card-lift"><div class="card-body"><div class="d-flex justify-content-between"><a href="../job-detail.html?id=' + j.id + '" class="text-dark text-decoration-none"><h4 class="card-title">' + j.title + '</h4></a><button class="btn btn-ghost btn-sm save-job" data-id="' + j.id + '"><i class="bi bi-' + savedIcon + '"></i></button></div><p class="text-secondary small">' + (j.company?.name || 'Company') + '</p><p class="text-primary fw-bold">₱' + (j.salaryMin/1000).toFixed(0) + 'k - ₱' + (j.salaryMax/1000).toFixed(0) + 'k</p><a href="../job-detail.html?id=' + j.id + '" class="btn btn-primary btn-sm ' + (applied ? 'disabled' : '') + '">' + (applied ? 'Applied' : 'Apply') + '</a></div></div>';
  });
  grid.innerHTML = html;

  grid.querySelectorAll('.save-job').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.id;
      let list = getSavedJobs(user.id);
      if (list.includes(id)) list = list.filter(x => x !== id);
      else list.push(id);
      setSavedJobs(user.id, list);
      toastSuccess(list.includes(id) ? 'Saved' : 'Removed');
      render();
    };
  });

  const pag = document.getElementById('pagination');
  if (totalPages <= 1) pag.innerHTML = '';
  else {
    let ph = '';
    for (let i = 1; i <= totalPages; i++) ph += '<button class="' + (i === page ? 'active' : '') + '" data-page="' + i + '">' + i + '</button>';
    pag.innerHTML = ph;
    pag.querySelectorAll('button').forEach(b => b.onclick = () => window.location.search = buildQueryString(Object.assign({}, params, { page: b.dataset.page })));
  }
}

document.getElementById('filter-form').onsubmit = (e) => {
  e.preventDefault();
  const p = { keyword: document.getElementById('f-keyword').value, location: document.getElementById('f-location').value, type: document.getElementById('f-type').value, setup: document.getElementById('f-setup').value, sort: document.getElementById('f-sort').value };
  window.location.href = 'jobs.html' + buildQueryString(p);
};
render();
