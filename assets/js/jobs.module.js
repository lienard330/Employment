/**
 * WorkBridge PH — Jobs module (public + shared)
 */

import { getJobs, getCompanies } from './store.js';
import { buildQueryString } from './router.js';

export function getJobsWithCompanies(filters = {}) {
  const jobs = getJobs();
  const companies = getCompanies();
  const compMap = Object.fromEntries(companies.map(c => [c.id, c]));

  let result = jobs
    .filter(j => j.status === 'Active')
    .map(j => ({ ...j, company: compMap[j.companyId] }));

  if (filters.keyword) {
    const k = filters.keyword.toLowerCase();
    result = result.filter(j =>
      j.title.toLowerCase().includes(k) ||
      (j.company?.name || '').toLowerCase().includes(k) ||
      (j.tags || []).some(t => t.toLowerCase().includes(k))
    );
  }
  if (filters.location) {
    result = result.filter(j => j.location.toLowerCase().includes(filters.location.toLowerCase()));
  }
  if (filters.type) result = result.filter(j => j.type === filters.type);
  if (filters.setup) result = result.filter(j => j.setup === filters.setup);
  if (filters.experience) result = result.filter(j => j.experience === filters.experience);
  if (filters.salaryMin) result = result.filter(j => (j.salaryMax || j.salaryMin) >= parseInt(filters.salaryMin));
  if (filters.sort === 'salary') result.sort((a, b) => (b.salaryMax || 0) - (a.salaryMax || 0));
  if (filters.sort === 'newest') result.sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));

  return result;
}

export function getJobById(id) {
  const jobs = getJobs();
  const companies = getCompanies();
  const job = jobs.find(j => j.id === id);
  if (!job) return null;
  const company = companies.find(c => c.id === job.companyId);
  return { ...job, company };
}

export function getCompanyById(id) {
  const companies = getCompanies();
  const jobs = getJobs();
  const company = companies.find(c => c.id === id);
  if (!company) return null;
  const openJobs = jobs.filter(j => j.companyId === id && j.status === 'Active');
  return { ...company, openJobs };
}

export function jobsPageUrl(filters) {
  return '/jobs.html' + buildQueryString(filters);
}
