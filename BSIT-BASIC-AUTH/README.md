# BSIT Basic Auth — 3-Role RBAC

| Role    | Username | Password   | Redirects to                        |
|---------|----------|------------|-------------------------------------|
| Admin   | admin    | admin123   | dashboard/admin-dashboard.html      |
| Staff   | staff    | staff123   | dashboard/staff-dashboard.html      |
| Student | student  | student123 | dashboard/student-dashboard.html    |

- Roles, users, and dashboard paths live in `js/auth.js`.
- Every dashboard calls `requireRole("<role>")`. No session sends you to login. The wrong role sends you to your own dashboard.
- Front-end only demo: passwords are stored in plain JavaScript, which is not secure for real apps.
