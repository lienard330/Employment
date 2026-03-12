/**
 * WorkBridge PH — Admin module
 */

import { getJobs, getCompanies } from './store.js';
import { getReports } from './store.js';

export function getPendingVerifications() {
  return getCompanies().filter(c => c.verifiedStatus === 'Pending');
}

export function getPendingJobReviews() {
  return getJobs().filter(j => j.status === 'Pending');
}

export function getOpenReports() {
  return getReports().filter(r => r.status !== 'Resolved');
}
