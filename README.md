# WorkBridge PH

Web-Based Unified Employment Platform for Decent Work Access (Philippines)

A complete, professional, interactive HTML/CSS/JavaScript prototype — **frontend only**, no backend.

## Quick Start

1. **Run the prototype**  
   Open `index.html` in a modern browser.  
   For ES modules to work over `file://`, use a local server if needed:
   ```bash
   npx serve .
   # or: python -m http.server 8000
   ```
   Then visit `http://localhost:3000` (or `http://localhost:8000`).

2. **Demo accounts**  
   On the login page (`auth/login.html`):
   - **Seeker:** `seeker@demo.com` / `demo123`
   - **Employer:** `employer@demo.com` / `demo123`
   - **Admin:** `admin@demo.com` / `demo123`

## Features

### Public
- **index.html** — Hero search, featured jobs, categories, how it works
- **jobs.html** — Filters (type, setup, salary, experience), search, sort, pagination
- **job-detail.html** — Tabs (Overview, Responsibilities, Qualifications, Benefits), apply/save
- **companies.html** — Search, filter verified
- **company-detail.html** — Company info, open jobs
- **about.html, help.html, safety.html, terms.html, privacy.html**

### Auth
- **login.html** — Demo accounts, redirect after login
- **register.html** — Choose role (Seeker/Employer)
- **forgot.html, reset.html** — Password reset flow (simulated)

### Seeker
- **Dashboard** — Stats (saved jobs, applications, profile strength), recommended jobs
- **Jobs** — Browse with save/apply
- **Saved Jobs** — List, remove, apply
- **Applications** — Filter chips, status badges, timeline
- **Application Detail** — Timeline, notes (localStorage)
- **Profile** — Editable sections, strength
- **Resume** — Upload simulation
- **Notifications, Messages, Settings**

### Employer
- **Dashboard** — KPI cards, applicants chart
- **Post Job** — Form with validation, preview
- **Manage Jobs** — Table, edit/close
- **Applicants** — Per-job list, status actions
- **Applicant Detail** — Resume preview, notes, shortlist/interview/reject
- **Company Profile, Verification, Messages, Settings**

### Admin
- **Dashboard** — Queues (verifications, job reviews, reports)
- **Employer Verification** — Table, verification detail (Verify/Reject/Suspend)
- **Job Moderation** — Table, approve/reject, job review split view
- **Reports** — List, detail, resolution
- **Users** — Search, view, suspend (simulated)
- **Analytics** — Cards, charts, top categories/locations, issue reports
- **Categories** — CRUD for job categories
- **Audit Logs** — Filter by action, date

## Page Map

```
/index.html              → Landing
/jobs.html               → Public job search
/job-detail.html?id=     → Job detail
/companies.html          → Company list
/company-detail.html?id= → Company detail
/auth/login.html         → Login
/auth/register.html      → Register
/seeker/*                → Seeker dashboard
/employer/*              → Employer dashboard
/admin/*                 → Admin dashboard
```

## Tech Stack

- HTML5, CSS3, Vanilla JavaScript (ES modules)
- Bootstrap 5 + Bootstrap Icons (CDN)
- localStorage for data and auth simulation

## Data

- Seed data in `assets/js/data.seed.js`
- 24 jobs, 10 companies, 12 applications, 8 reports, 20 audit logs
- Stored in localStorage on first load

## Converting to PHP

1. Replace `index.html` with `index.php` (or router) and serve via Apache/Nginx.
2. Swap `store.js` and mock auth with PHP sessions + MySQL/PostgreSQL.
3. Convert `data.seed.js` into SQL migrations or seed scripts.
4. Add API endpoints for jobs, companies, applications, etc.
5. Replace client-side filtering/search with server-side queries.

## License

MIT
