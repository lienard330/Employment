/**
 * WorkBridge PH — Seeker module
 */

import { getJobs, getCompanies } from './store.js';
import { getSavedJobs, getApplications } from './store.js';

export function getRecommendedJobs(userId, limit = 6) {
  const jobs = getJobs();
  const companies = getCompanies();
  const compMap = Object.fromEntries(companies.map(c => [c.id, c]));
  const apps = getApplications();
  const appliedIds = apps.filter(a => a.seekerId === userId).map(a => a.jobId);

  return jobs
    .filter(j => j.status === 'Active' && !appliedIds.includes(j.id))
    .slice(0, limit)
    .map(j => ({ ...j, company: compMap[j.companyId] }));
}
