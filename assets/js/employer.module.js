/**
 * WorkBridge PH — Employer module
 */

import { getJobs, getCompanies } from './store.js';
import { getApplications } from './store.js';

export function getEmployerJobs(companyId) {
  return getJobs().filter(j => j.companyId === companyId);
}

export function getApplicantCounts(companyId) {
  const jobs = getEmployerJobs(companyId);
  const apps = getApplications();
  const byStatus = { Submitted: 0, Reviewed: 0, Interview: 0, Hired: 0, Rejected: 0 };
  let total = 0, shortlisted = 0;
  apps.forEach(a => {
    const job = jobs.find(j => j.id === a.jobId);
    if (!job) return;
    total++;
    if (a.status === 'Interview' || a.status === 'Hired') shortlisted++;
    byStatus[a.status] = (byStatus[a.status] || 0) + 1;
  });
  return { total, shortlisted, byStatus };
}
